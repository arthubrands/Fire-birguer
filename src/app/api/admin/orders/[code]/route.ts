import { CODE_RE, isOrderStatus } from "@/lib/orders";
import { isAdmin, json } from "@/lib/server/auth";
import { setStatus } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Muda a etapa de um pedido: { "status": "preparo" } */
export async function PATCH(req: Request, { params }: { params: Promise<{ code: string }> }) {
  if (!isAdmin(req)) return json({ error: "Faça login no painel." }, 401);
  const { code } = await params;
  if (!CODE_RE.test(code)) return json({ error: "Pedido inválido." }, 400);
  let status: unknown;
  try {
    status = (await req.json())?.status;
  } catch {
    status = undefined;
  }
  if (!isOrderStatus(status)) return json({ error: "Etapa inválida." }, 400);
  try {
    const ok = await setStatus(code, status);
    return ok ? json({ ok: true, code, status }) : json({ error: "Pedido não encontrado." }, 404);
  } catch (e) {
    console.error("Falha ao mudar etapa", e);
    return json({ error: "Não foi possível atualizar o pedido." }, 500);
  }
}
