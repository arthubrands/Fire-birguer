"use client";

import { CircleCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Toast() {
  const { toast, openCart, isOpen } = useCart();
  if (!toast || isOpen) return null;
  return (
    <div
      key={toast.id}
      role="status"
      className="fixed bottom-24 left-1/2 sm:bottom-auto sm:top-24 z-[60] flex w-[calc(100%-2.5rem)] max-w-md items-center gap-3 rounded-2xl border border-fire/30 bg-graphite p-3 pl-4 shadow-2xl [animation:toast-in_.35s_ease_forwards] sm:bottom-8"
      style={{ transform: "translateX(-50%)" }}
      data-testid="toast"
    >
      <CircleCheck className="h-5 w-5 flex-none text-fire" />
      <span className="flex-1 text-sm font-semibold">{toast.text}</span>
      <button type="button" onClick={openCart} className="rounded-full bg-fire px-4 py-2 text-xs font-extrabold uppercase text-ink">
        Ver carrinho
      </button>
    </div>
  );
}
