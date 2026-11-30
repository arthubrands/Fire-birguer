import { roundMoney } from "./format";

export interface SelectedAddon {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface CartItem {
  /** Identificador único da linha no carrinho. */
  key: string;
  productId: string;
  name: string;
  basePrice: number;
  addons: SelectedAddon[];
  qty: number;
  notes: string;
}

export type OrderMode = "entrega" | "retirada";

export interface CheckoutData {
  name: string;
  phone: string;
  mode: OrderMode;
  street: string;
  number: string;
  district: string;
  complement: string;
  reference: string;
  payment: string;
  needsChange: boolean;
  changeFor: string;
  notes: string;
}

export const emptyCheckout: CheckoutData = {
  name: "",
  phone: "",
  mode: "entrega",
  street: "",
  number: "",
  district: "",
  complement: "",
  reference: "",
  payment: "",
  needsChange: false,
  changeFor: "",
  notes: "",
};

/** Preço de uma unidade, com adicionais. */
export const unitPrice = (item: Pick<CartItem, "basePrice" | "addons">) =>
  roundMoney(item.basePrice + item.addons.reduce((sum, a) => sum + a.price * a.qty, 0));

/** Preço da linha: unidade × quantidade. */
export const lineTotal = (item: CartItem) => roundMoney(unitPrice(item) * item.qty);

export const cartSubtotal = (items: CartItem[]) => roundMoney(items.reduce((sum, i) => sum + lineTotal(i), 0));

export const cartCount = (items: CartItem[]) => items.reduce((sum, i) => sum + i.qty, 0);

/** Taxa aplicada ao pedido: 0 na retirada; null quando a taxa é "a confirmar". */
export const deliveryFeeFor = (mode: OrderMode, fee: number | null) => (mode === "retirada" ? 0 : fee);

export const orderTotal = (items: CartItem[], mode: OrderMode, fee: number | null) =>
  roundMoney(cartSubtotal(items) + (deliveryFeeFor(mode, fee) ?? 0));

/** Itens com mesmo produto, mesmos adicionais e mesma observação viram uma linha só. */
export const signatureOf = (productId: string, addons: SelectedAddon[], notes: string) =>
  [
    productId,
    addons
      .filter((a) => a.qty > 0)
      .map((a) => `${a.id}x${a.qty}`)
      .sort()
      .join(","),
    notes.trim().toLowerCase(),
  ].join("|");

export const newKey = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
