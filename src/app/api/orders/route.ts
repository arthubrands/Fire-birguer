import { priceOrder } from "@/lib/orders";
import { json } from "@/lib/server/auth";
import { saveOrder, storeConfigured } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Recebe um pedido do site, recalcula os valores e guarda para o painel. */
export async function POST(req: Request) {
  const text = await req.text();
  if (text.length > 20_000) return json({ error: "Pedido grande demais." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return json({ error: "Pedido inválido." }, 400);
  }

  const order = priceOrder(body);
  if ("error" in order) return json(order, 400);
  if (!storeConfigured()) return json({ error: "Armazenamento de pedidos não configurado." }, 503);

  try {
    await saveOrder(order);
  } catch (e) {
    console.error("Falha ao salvar pedido", e);
    return json({ error: "Não foi possível registrar o pedido." }, 500);
  }
  return json({ ok: true, code: order.code, total: order.total }, 201);
}
