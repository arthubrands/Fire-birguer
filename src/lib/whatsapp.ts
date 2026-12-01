import { WHATSAPP_NUMBER, siteConfig } from "@/config/site";
import { CartItem, CheckoutData, cartSubtotal, deliveryFeeFor, lineTotal, orderTotal, unitPrice } from "./cart";
import { formatBRL, parseBRL } from "./format";

/** Monta a mensagem de pedido organizada para o WhatsApp. */
export function buildOrderMessage(items: CartItem[], data: CheckoutData, fee: number | null = siteConfig.delivery.fee, code?: string) {
  const L: string[] = [];
  const isDelivery = data.mode === "entrega";
  const subtotal = cartSubtotal(items);
  const appliedFee = deliveryFeeFor(data.mode, fee);
  const total = orderTotal(items, data.mode, fee);

  L.push("🔥 *NOVO PEDIDO — FIRE BURGER*");
  if (code) L.push(`🧾 *Pedido nº ${code}*`);
  L.push("");
  L.push(`👤 *Cliente:* ${data.name.trim()}`);
  L.push(`📱 *Telefone:* ${data.phone.trim()}`);
  L.push(`🛵 *Modalidade:* ${isDelivery ? "Entrega" : "Retirada no balcão"}`);

  if (isDelivery) {
    const line1 = [data.street.trim(), data.number.trim()].filter(Boolean).join(", ");
    L.push(`📍 *Endereço:* ${line1} — ${data.district.trim()}`);
    if (data.complement.trim()) L.push(`   Complemento: ${data.complement.trim()}`);
    if (data.reference.trim()) L.push(`   Referência: ${data.reference.trim()}`);
  }

  L.push("");
  L.push("━━━━━━━━━━━━━━━");
  L.push("🍔 *ITENS DO PEDIDO*");
  L.push("━━━━━━━━━━━━━━━");

  items.forEach((item, idx) => {
    L.push("");
    L.push(`*${idx + 1}. ${item.qty}x ${item.name}* — ${formatBRL(lineTotal(item))}`);
    const addons = item.addons.filter((a) => a.qty > 0);
    L.push(`   ${addons.length ? "Preço base" : "Valor unitário"}: ${formatBRL(item.basePrice)}`);
    if (addons.length) {
      L.push("   ➕ Adicionais:");
      addons.forEach((a) => L.push(`      • ${a.qty}x ${a.name} (+${formatBRL(a.price * a.qty)})`));
      L.push(`   Unidade com adicionais: ${formatBRL(unitPrice(item))}`);
    }
    if (item.notes.trim()) L.push(`   📝 Obs.: ${item.notes.trim()}`);
  });

  L.push("");
  L.push("━━━━━━━━━━━━━━━");
  L.push(`Subtotal: ${formatBRL(subtotal)}`);
  if (isDelivery) {
    L.push(`Taxa de entrega: ${appliedFee === null ? "a confirmar" : formatBRL(appliedFee)}`);
  }
  L.push(`💰 *TOTAL: ${formatBRL(total)}*${isDelivery && appliedFee === null ? " + entrega" : ""}`);
  L.push("");
  L.push(`💳 *Pagamento:* ${data.payment}`);

  if (data.payment === "Dinheiro") {
    if (data.needsChange) {
      const value = parseBRL(data.changeFor);
      const change = value - total;
      L.push(`💵 Troco para ${formatBRL(value)}${appliedFee === null && isDelivery ? "" : ` (troco: ${formatBRL(change)})`}`);
    } else {
      L.push("💵 Não precisa de troco");
    }
  }

  if (data.notes.trim()) {
    L.push("");
    L.push(`📝 *Observações:* ${data.notes.trim()}`);
  }

  return L.join("\n");
}

export const whatsappUrl = (message: string, number: string = WHATSAPP_NUMBER) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const whatsappChatUrl = (text = "Olá, Fire Burger! Gostaria de fazer um pedido.") =>
  whatsappUrl(text);
