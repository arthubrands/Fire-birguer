/**
 * Armazenamento dos pedidos no Vercel Blob (loja PRIVADA: nada fica público).
 *
 *   orders/<data-hora>-<código>.json  → o pedido completo (nunca muda)
 *   status/<código>/<etapa>           → a etapa atual (trocada pelo painel)
 *
 * Guardar a etapa no próprio nome do arquivo permite ler todas as etapas
 * com uma única listagem, sem abrir arquivo por arquivo.
 */
import { del, get, list, put } from "@vercel/blob";
import { ORDER_STATUSES, Order, OrderStatus, isOrderStatus } from "@/lib/orders";

const ORDERS = "orders/";
const STATUS = "status/";

/** A loja de arquivos está ligada ao projeto na Vercel? */
export const storeConfigured = () => Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);

const stamp = (iso: string) => iso.replace(/[-:TZ.]/g, "").slice(0, 14);

type BlobItem = { pathname: string; url: string; uploadedAt: Date };

async function listAll(prefix: string, max = 5000): Promise<BlobItem[]> {
  const out: BlobItem[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    out.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor && out.length < max);
  return out;
}

export async function saveOrder(order: Order) {
  await put(`${ORDERS}${stamp(order.createdAt)}-${order.code}.json`, JSON.stringify(order), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
  });
  await put(`${STATUS}${order.code}/novo`, "1", {
    access: "private",
    contentType: "text/plain",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

/** Lê a etapa de cada pedido a partir dos nomes dos arquivos. */
function statusesFromBlobs(blobs: BlobItem[]) {
  const map: Record<string, { status: OrderStatus; at: number }> = {};
  for (const b of blobs) {
    const [, code, status] = b.pathname.split("/");
    if (!code || !isOrderStatus(status)) continue;
    const at = new Date(b.uploadedAt).getTime();
    // se houver mais de um registro, vale o mais recente
    if (!map[code] || at > map[code].at) map[code] = { status, at };
  }
  return map;
}

export async function statusesFor(codes: string[]) {
  const results = await Promise.all(codes.map((c) => list({ prefix: `${STATUS}${c}/`, limit: 10 })));
  const map = statusesFromBlobs(results.flatMap((r) => r.blobs));
  return Object.fromEntries(Object.entries(map).map(([c, v]) => [c, v.status]));
}

/** Troca a etapa de um pedido. Retorna false se o pedido não existir. */
export async function setStatus(code: string, status: OrderStatus) {
  const current = await list({ prefix: `${STATUS}${code}/`, limit: 10 });
  if (current.blobs.length === 0) return false;
  const path = `${STATUS}${code}/${status}`;
  await put(path, "1", { access: "private", contentType: "text/plain", addRandomSuffix: false, allowOverwrite: true });
  const old = current.blobs.filter((b) => b.pathname !== path).map((b) => b.url);
  if (old.length) await del(old);
  return true;
}

async function readOrder(pathname: string): Promise<Order | null> {
  try {
    const r = await get(pathname, { access: "private" });
    if (!r || r.statusCode !== 200 || !r.stream) return null;
    return JSON.parse(await new Response(r.stream).text()) as Order;
  } catch {
    return null;
  }
}

/** Pedidos mais recentes primeiro, já com a etapa atual. */
export async function listOrders(limit = 100): Promise<Order[]> {
  const [orderBlobs, statusBlobs] = await Promise.all([listAll(ORDERS), listAll(STATUS)]);
  const latest = orderBlobs.sort((a, b) => b.pathname.localeCompare(a.pathname)).slice(0, limit);
  const statuses = statusesFromBlobs(statusBlobs);
  const orders = await Promise.all(latest.map((b) => readOrder(b.pathname)));
  return orders
    .filter((o): o is Order => o !== null)
    .map((o) => ({ ...o, status: statuses[o.code]?.status ?? ORDER_STATUSES[0] }));
}
