import { isAdmin, json } from "@/lib/server/auth";
import { listOrders, storeConfigured } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Lista os pedidos mais recentes (só para quem entrou no painel). */
export async function GET(req: Request) {
  if (!isAdmin(req)) return json({ error: "Faça login no painel." }, 401);
  if (!storeConfigured()) return json({ orders: [], warning: "Armazenamento de pedidos não configurado." });
  try {
    return json({ orders: await listOrders(100) });
  } catch (e) {
    console.error("Falha ao listar pedidos", e);
    return json({ error: "Não foi possível carregar os pedidos." }, 500);
  }
}
