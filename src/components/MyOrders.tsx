"use client";

import { Bike, Check, ChefHat, ClipboardList, PackageCheck, RotateCcw, Store, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { getProduct } from "@/data/menu";
import { formatBRL } from "@/lib/format";
import { SavedOrder, fetchStatuses, loadMyOrders, removeMyOrder } from "@/lib/myOrders";
import { OrderStatus, statusInfo } from "@/lib/orders";
import { WhatsAppIcon } from "./BrandIcons";
import { SmartImage } from "./SmartImage";

const steps: { id: OrderStatus; label: string; icon: typeof Check }[] = [
  { id: "novo", label: "Recebido", icon: ClipboardList },
  { id: "preparo", label: "Na chapa", icon: ChefHat },
  { id: "entrega", label: "A caminho", icon: Bike },
  { id: "concluido", label: "Entregue", icon: PackageCheck },
];

const dateFmt = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

function Progress({ status, mode }: { status: OrderStatus; mode: SavedOrder["mode"] }) {
  if (status === "cancelado") {
    return (
      <p className="flex items-center gap-2 rounded-2xl bg-white/5 px-4 py-3 text-sm font-semibold text-smoke">
        <X className="h-4 w-4" /> Este pedido foi cancelado. Fale com a gente pelo WhatsApp se tiver dúvidas.
      </p>
    );
  }
  const current = steps.findIndex((s) => s.id === status);
  return (
    <ol className="grid grid-cols-4 gap-1" aria-label={`Etapa: ${statusInfo[status].customer}`}>
      {steps.map((s, i) => {
        const done = i <= current;
        const Icon = s.id === "entrega" && mode === "retirada" ? Store : s.icon;
        const label = s.id === "entrega" && mode === "retirada" ? "Pronto" : s.id === "concluido" && mode === "retirada" ? "Retirado" : s.label;
        return (
          <li key={s.id} className="flex flex-col items-center gap-1.5 text-center">
            <span className="relative flex w-full items-center">
              <span className={`h-1 flex-1 rounded-full ${i === 0 ? "opacity-0" : done ? "bg-fire" : "bg-white/10"}`} />
              <span
                className={`grid h-10 w-10 flex-none place-items-center rounded-full border-2 transition-all duration-500 ${
                  done ? "border-fire bg-fire text-ink" : "border-white/15 text-ash"
                } ${i === current ? "shadow-[0_0_0_6px_rgba(245,181,27,0.18)] [animation:badge_2.4s_ease-in-out_infinite]" : ""}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className={`h-1 flex-1 rounded-full ${i === steps.length - 1 ? "opacity-0" : i < current ? "bg-fire" : "bg-white/10"}`} />
            </span>
            <span className={`text-xs font-semibold ${done ? "text-white" : "text-ash"}`}>{label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function MyOrders() {
  const { addItem, openCart } = useCart();
  const [orders, setOrders] = useState<SavedOrder[] | null>(null);
  const [statuses, setStatuses] = useState<Record<string, OrderStatus>>({});

  useEffect(() => setOrders(loadMyOrders()), []);

  // atualiza as etapas dos pedidos a cada 20 segundos
  const refresh = useCallback(async () => {
    const s = await fetchStatuses(loadMyOrders().map((o) => o.code));
    if (Object.keys(s).length) setStatuses((prev) => ({ ...prev, ...s }));
  }, []);

  const count = orders?.length ?? 0;
  useEffect(() => {
    if (!count) return;
    refresh();
    const t = setInterval(refresh, 20_000);
    return () => clearInterval(t);
  }, [count, refresh]);

  const reorder = (o: SavedOrder) => {
    let added = 0;
    for (const it of o.items) {
      const p = getProduct(it.productId);
      if (!p) continue;
      addItem({ productId: p.id, name: p.name, basePrice: p.price, addons: it.addons, qty: it.qty, notes: it.notes });
      added++;
    }
    if (added) openCart();
  };

  const remove = (code: string) => {
    removeMyOrder(code);
    setOrders(loadMyOrders());
  };

  return (
    <main className="relative min-h-[100svh] bg-coal pb-24 pt-28 sm:pt-32">
      <div className="grain pointer-events-none absolute inset-0 opacity-50" />
      <div className="section relative max-w-4xl">
        <span className="eyebrow">
          <span className="h-px w-8 bg-fire" /> Meus pedidos
        </span>
        <h1 className="heading mt-4">
          Acompanhe o seu <span className="text-fire">pedido</span>
        </h1>
        <p className="mt-3 max-w-2xl text-smoke">Veja em que etapa está cada pedido e repita o seu favorito com um toque. O histórico fica salvo neste aparelho.</p>

        {orders === null ? null : orders.length === 0 ? (
          <div className="mt-12 flex flex-col items-center gap-4 rounded-[2rem] border border-white/[0.07] bg-graphite p-10 text-center" data-testid="orders-empty">
            <ClipboardList className="h-12 w-12 text-fire" />
            <p className="font-display text-2xl uppercase">Nenhum pedido por aqui ainda</p>
            <p className="text-smoke">Quando você finalizar um pedido pelo site, ele aparece nesta página.</p>
            <a href="/#cardapio" className="btn-primary mt-2">
              Ver cardápio
            </a>
          </div>
        ) : (
          <ul className="mt-10 flex flex-col gap-6" data-testid="orders-list">
            {orders.map((o, idx) => {
              const status = statuses[o.code] ?? o.status ?? "novo";
              return (
                <li
                  key={o.code}
                  className="cart-in overflow-hidden rounded-[2rem] border border-white/[0.07] bg-graphite"
                  style={{ animationDelay: `${idx * 80}ms` }}
                  data-testid="my-order"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 p-5 sm:p-6">
                    <div>
                      <p className="font-display text-2xl tracking-wider">
                        Nº <span className="text-fire">{o.code}</span>
                      </p>
                      <p className="text-sm text-smoke">
                        {dateFmt.format(new Date(o.createdAt))} · {o.mode === "entrega" ? "Entrega" : "Retirada"} · {o.payment}
                      </p>
                    </div>
                    <span className="rounded-full px-3 py-1 text-sm font-bold text-ink" style={{ background: statusInfo[status].color }} data-testid="order-status">
                      {statusInfo[status].customer}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6">
                    <Progress status={status} mode={o.mode} />

                    <ul className="mt-6 space-y-3">
                      {o.items.map((it, i) => {
                        const p = getProduct(it.productId);
                        return (
                          <li key={i} className="flex gap-3">
                            {p && <SmartImage src={p.image} alt="" illustration={p.illustration} className="h-12 w-12 flex-none rounded-xl" sizes="48px" />}
                            <div className="min-w-0 flex-1">
                              <p className="font-semibold">
                                {it.qty}x {it.name}
                              </p>
                              {it.addons.length > 0 && (
                                <p className="text-sm text-smoke">+ {it.addons.map((a) => `${a.qty}x ${a.name}`).join(", ")}</p>
                              )}
                              {it.notes && <p className="text-sm text-ash">Obs.: {it.notes}</p>}
                            </div>
                            <span className="whitespace-nowrap font-semibold">{formatBRL(it.lineTotal)}</span>
                          </li>
                        );
                      })}
                    </ul>

                    <dl className="mt-5 space-y-1 border-t border-dashed border-white/10 pt-4 text-[15px]">
                      <div className="flex justify-between text-smoke">
                        <dt>Subtotal</dt>
                        <dd>{formatBRL(o.subtotal)}</dd>
                      </div>
                      {o.mode === "entrega" && (
                        <div className="flex justify-between text-smoke">
                          <dt>Entrega</dt>
                          <dd>{formatBRL(o.deliveryFee)}</dd>
                        </div>
                      )}
                      <div className="flex items-end justify-between pt-1">
                        <dt className="font-bold">Total</dt>
                        <dd className="font-display text-2xl text-fire">{formatBRL(o.total)}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                      <button type="button" onClick={() => reorder(o)} className="btn-primary btn-shine flex-1" data-testid="reorder">
                        <RotateCcw className="h-4 w-4" /> Pedir de novo
                      </button>
                      <a href={o.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                        <WhatsAppIcon className="h-4 w-4" /> Reenviar no WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => remove(o.code)}
                        className="grid h-12 place-items-center rounded-full border border-white/10 px-4 text-smoke transition hover:border-ember hover:text-ember sm:w-12 sm:px-0"
                        aria-label={`Remover pedido ${o.code} do histórico`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </main>
  );
}
