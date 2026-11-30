"use client";

import { Check, Plus } from "lucide-react";
import { Addon, MAX_ADDON_QTY } from "@/data/menu";
import { formatBRL } from "@/lib/format";
import { QtyStepper } from "./QtyStepper";

export type AddonQty = Record<string, number>;

export function AddonPicker({ addons, value, onChange }: { addons: Addon[]; value: AddonQty; onChange: (v: AddonQty) => void }) {
  const set = (id: string, qty: number) => onChange({ ...value, [id]: qty });

  return (
    <ul className="grid gap-2" data-testid="addon-list">
      {addons.map((a) => {
        const qty = value[a.id] ?? 0;
        const on = qty > 0;
        return (
          <li
            key={a.id}
            className={`flex items-center justify-between gap-3 rounded-2xl border p-2 pl-4 transition-all duration-300 ${
              on ? "border-fire/60 bg-fire/[0.08]" : "border-white/[0.08] bg-white/[0.02] hover:border-white/20"
            }`}
          >
            <button type="button" className="flex min-w-0 flex-1 items-center gap-3 py-1 text-left" onClick={() => set(a.id, on ? 0 : 1)} data-testid={`addon-${a.id}`}>
              <span
                className={`grid h-6 w-6 flex-none place-items-center rounded-md border transition ${
                  on ? "border-fire bg-fire text-ink" : "border-white/25 text-transparent"
                }`}
              >
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold">{a.name}</span>
                <span className="block text-sm font-bold text-fire">+ {formatBRL(a.price)}</span>
              </span>
            </button>
            {on ? (
              <QtyStepper size="sm" value={qty} min={0} max={MAX_ADDON_QTY} onChange={(v) => set(a.id, v)} label={a.name} />
            ) : (
              <button
                type="button"
                onClick={() => set(a.id, 1)}
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-fire hover:text-fire"
                aria-label={`Adicionar ${a.name}`}
              >
                <Plus className="h-4 w-4" />
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Converte o mapa {id: qtd} na lista de adicionais do item. */
export const toSelected = (addons: Addon[], value: AddonQty) =>
  addons.filter((a) => (value[a.id] ?? 0) > 0).map((a) => ({ id: a.id, name: a.name, price: a.price, qty: value[a.id] }));
