"use client";

import { Minus, Plus } from "lucide-react";

interface Props {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  label?: string;
}

export function QtyStepper({ value, onChange, min = 0, max = 99, size = "md", label = "quantidade" }: Props) {
  const btn =
    size === "sm"
      ? "h-9 w-9"
      : "h-11 w-11";
  return (
    <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04]" role="group" aria-label={label}>
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full text-white transition hover:bg-white/10 hover:text-fire disabled:opacity-30`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Diminuir ${label}`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className={`min-w-7 text-center font-bold tabular-nums ${size === "sm" ? "text-sm" : ""}`} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className={`${btn} grid place-items-center rounded-full text-white transition hover:bg-white/10 hover:text-fire disabled:opacity-30`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`Aumentar ${label}`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
