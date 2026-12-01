"use client";

import type { Order, OrderInput, OrderStatus } from "./orders";

/** Histórico de pedidos do cliente, salvo só no aparelho dele. */
const KEY = "fireburger:orders:v1";
const MAX = 30;

export type SavedOrder = Order & { message: string; whatsappUrl: string };

export function loadMyOrders(): SavedOrder[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveMyOrder(order: SavedOrder) {
  try {
    const list = [order, ...loadMyOrders().filter((o) => o.code !== order.code)].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* sem armazenamento: o pedido segue pelo WhatsApp normalmente */
  }
}

export function removeMyOrder(code: string) {
  try {
    localStorage.setItem(KEY, JSON.stringify(loadMyOrders().filter((o) => o.code !== code)));
  } catch {
    /* ignore */
  }
}

/** Envia o pedido para o painel da loja (não bloqueia o WhatsApp se falhar). */
export function sendOrderToStore(input: OrderInput) {
  try {
    return fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
      keepalive: true,
    })
      .then((r) => r.ok)
      .catch(() => false);
  } catch {
    return Promise.resolve(false);
  }
}

/** Busca a etapa atual de cada pedido no servidor. */
export async function fetchStatuses(codes: string[]): Promise<Record<string, OrderStatus>> {
  if (!codes.length) return {};
  try {
    const r = await fetch(`/api/orders/status?codes=${codes.slice(0, 20).join(",")}`, { cache: "no-store" });
    if (!r.ok) return {};
    const j = await r.json();
    return j && typeof j.statuses === "object" ? j.statuses : {};
  } catch {
    return {};
  }
}
