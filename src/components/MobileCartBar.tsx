"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatBRL } from "@/lib/format";

/** Barra fixa no celular quando há itens no carrinho. */
export function MobileCartBar() {
  const { count, subtotal, openCart, isOpen, activeProductId, hydrated } = useCart();
  if (!hydrated || count === 0 || isOpen || activeProductId) return null;
  return (
    <div data-cart-target="bar" className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-ink/95 p-3 backdrop-blur-xl sm:hidden [animation:sheet_.4s_ease]">
      <button type="button" onClick={openCart} className="btn-primary w-full justify-between !px-5">
        <span className="flex items-center gap-2">
          <ShoppingBag className="h-5 w-5" />
          Ver carrinho
          <span className="grid h-6 min-w-6 place-items-center rounded-full bg-ink px-1.5 text-xs text-fire">{count}</span>
        </span>
        <span>{formatBRL(subtotal)}</span>
      </button>
    </div>
  );
}
