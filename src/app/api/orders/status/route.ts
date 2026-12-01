import { CODE_RE } from "@/lib/orders";
import { json } from "@/lib/server/auth";
import { statusesFor, storeConfigured } from "@/lib/server/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Etapa dos pedidos do cliente: /api/orders/status?codes=ABC234,XYZ789
 * Devolve só a etapa — nenhum dado pessoal.
 */
export async function GET(req: Request) {
  const codes = (new URL(req.url).searchParams.get("codes") ?? "")
    .split(",")
    .map((c) => c.trim().toUpperCase())
    .filter((c) => CODE_RE.test(c))
    .slice(0, 20);
  if (!codes.length || !storeConfigured()) return json({ statuses: {} });
  try {
    return json({ statuses: await statusesFor(codes) });
  } catch (e) {
    console.error("Falha ao ler etapas", e);
    return json({ statuses: {} }, 500);
  }
}
