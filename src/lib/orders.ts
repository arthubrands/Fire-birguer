/**
 * PEDIDOS — tipos e cálculo de preço compartilhados entre o site e o servidor.
 * O servidor sempre recalcula os valores a partir do cardápio, para que
 * ninguém consiga mandar um pedido com preço alterado.
 */
import { siteConfig } from "@/config/site";
import { MAX_ADDON_QTY, addonGroups, getProduct } from "@/data/menu";
import { CartItem, CheckoutData, OrderMode, SelectedAddon, deliveryFeeFor } from "./cart";
import { parseBRL, roundMoney } from "./format";

export type OrderStatus = "novo" | "preparo" | "entrega" | "concluido" | "cancelado";

export const ORDER_STATUSES: OrderStatus[] = ["novo", "preparo", "entrega", "concluido", "cancelado"];

/** Textos de cada etapa: para a loja e para o cliente. */
export const statusInfo: Record<OrderStatus, { label: string; customer: string; color: string }> = {
  novo: { label: "Novo", customer: "Pedido recebido", color: "#f5b51b" },
  preparo: { label: "Em preparo", customer: "Na chapa! Estamos preparando", color: "#e2541b" },
  entrega: { label: "Saiu / Pronto", customer: "Saiu para entrega ou pronto para retirada", color: "#38bdf8" },
  concluido: { label: "Concluído", customer: "Pedido entregue", color: "#34d399" },
  cancelado: { label: "Cancelado", customer: "Pedido cancelado", color: "#a3a3a3" },
};

export const isOrderStatus = (v: unknown): v is OrderStatus => typeof v === "string" && (ORDER_STATUSES as string[]).includes(v);

export interface OrderItem {
  productId: string;
  name: string;
  qty: number;
  basePrice: number;
  addons: SelectedAddon[];
  notes: string;
  lineTotal: number;
}

export interface Order {
  code: string;
  createdAt: string;
  customer: { name: string; phone: string };
  mode: OrderMode;
  address: { street: string; number: string; district: string; complement: string; reference: string } | null;
  payment: string;
  changeFor: number | null;
  notes: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status?: OrderStatus;
}

/** O que o navegador envia: só identificadores e quantidades, nunca preços. */
export interface OrderInput {
  code: string;
  customer: { name: string; phone: string };
  mode: OrderMode;
  address: Order["address"];
  payment: string;
  changeFor: number | null;
  notes: string;
  items: { productId: string; qty: number; addons: { id: string; qty: number }[]; notes: string }[];
}

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export const CODE_RE = /^[A-HJ-NP-Z2-9]{6}$/;

/** Código curto e fácil de ler em voz alta, ex.: K7QX3M */
export function newOrderCode() {
  const bytes = new Uint8Array(6);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) crypto.getRandomValues(bytes);
  else for (let i = 0; i < 6; i++) bytes[i] = Math.floor(Math.random() * 256);
  return Array.from(bytes, (b) => CODE_CHARS[b % CODE_CHARS.length]).join("");
}

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Monta o pedido a enviar a partir do carrinho e do checkout. */
export function toOrderInput(code: string, items: CartItem[], data: CheckoutData): OrderInput {
  const changeValue = data.payment === "Dinheiro" && data.needsChange ? parseBRL(data.changeFor) : NaN;
  return {
    code,
    customer: { name: data.name, phone: data.phone },
    mode: data.mode,
    address:
      data.mode === "entrega"
        ? { street: data.street, number: data.number, district: data.district, complement: data.complement, reference: data.reference }
        : null,
    payment: data.payment,
    changeFor: Number.isFinite(changeValue) ? changeValue : null,
    notes: data.notes,
    items: items.map((i) => ({ productId: i.productId, qty: i.qty, addons: i.addons.map((a) => ({ id: a.id, qty: a.qty })), notes: i.notes })),
  };
}

/**
 * Valida e calcula o pedido usando os preços do cardápio.
 * Retorna o pedido pronto ou uma mensagem de erro.
 */
export function priceOrder(input: unknown, now = new Date()): Order | { error: string } {
  if (!input || typeof input !== "object") return { error: "Pedido inválido." };
  const i = input as OrderInput;
  if (typeof i.code !== "string" || !CODE_RE.test(i.code)) return { error: "Código do pedido inválido." };
  const name = clip(i.customer?.name, 80);
  const phone = clip(i.customer?.phone, 20);
  if (name.length < 2 || phone.replace(/\D/g, "").length < 10) return { error: "Nome ou telefone inválido." };
  const mode: OrderMode = i.mode === "retirada" ? "retirada" : "entrega";
  const payment = clip(i.payment, 40);
  if (!(siteConfig.paymentMethods as readonly string[]).includes(payment)) return { error: "Forma de pagamento inválida." };

  let address: Order["address"] = null;
  if (mode === "entrega") {
    address = {
      street: clip(i.address?.street, 120),
      number: clip(i.address?.number, 20),
      district: clip(i.address?.district, 80),
      complement: clip(i.address?.complement, 80),
      reference: clip(i.address?.reference, 120),
    };
    if (!address.street || !address.number || !address.district) return { error: "Endereço incompleto." };
  }

  if (!Array.isArray(i.items) || i.items.length === 0 || i.items.length > 50) return { error: "Carrinho vazio." };
  const items: OrderItem[] = [];
  for (const raw of i.items) {
    const product = getProduct(String(raw?.productId));
    const qty = Math.floor(Number(raw?.qty));
    if (!product || !(qty >= 1 && qty <= 99)) return { error: "Item inválido no pedido." };
    const group = product.addonGroup ? addonGroups[product.addonGroup].addons : [];
    const addons: SelectedAddon[] = [];
    for (const a of Array.isArray(raw.addons) ? raw.addons : []) {
      const def = group.find((g) => g.id === a?.id);
      const aq = Math.floor(Number(a?.qty));
      if (!def || !(aq >= 1 && aq <= MAX_ADDON_QTY)) return { error: "Adicional inválido." };
      addons.push({ id: def.id, name: def.name, price: def.price, qty: aq });
    }
    const unit = roundMoney(product.price + addons.reduce((s, a) => s + a.price * a.qty, 0));
    items.push({ productId: product.id, name: product.name, qty, basePrice: product.price, addons, notes: clip(raw.notes, 200), lineTotal: roundMoney(unit * qty) });
  }

  const subtotal = roundMoney(items.reduce((s, it) => s + it.lineTotal, 0));
  const deliveryFee = deliveryFeeFor(mode, siteConfig.delivery.fee) ?? 0;
  const total = roundMoney(subtotal + deliveryFee);
  const changeFor = payment === "Dinheiro" && typeof i.changeFor === "number" && Number.isFinite(i.changeFor) && i.changeFor > 0 ? roundMoney(i.changeFor) : null;

  return {
    code: i.code,
    createdAt: now.toISOString(),
    customer: { name, phone },
    mode,
    address,
    payment,
    changeFor,
    notes: clip(i.notes, 300),
    items,
    subtotal,
    deliveryFee,
    total,
  };
}
