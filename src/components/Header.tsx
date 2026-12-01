"use client";

import { Menu, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import { Logo } from "./Logo";
import { navLinks } from "@/config/site";


export function Header() {
  const { count, openCart, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bump, setBump] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count > 0) setBump((b) => b + 1);
  }, [count]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || mobileOpen ? "border-b border-white/5 bg-ink/90 py-3 backdrop-blur-xl" : "bg-transparent py-5"
      }`}
    >
      <div className="section flex items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative rounded-full px-4 py-2 text-[15px] font-semibold text-white/80 transition hover:text-white after:absolute after:inset-x-4 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-fire after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a href="/#cardapio" className="btn-primary hidden !px-5 !py-2.5 text-sm md:inline-flex">
            Pedir agora
          </a>
          <button
            type="button"
            onClick={openCart}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-fire hover:text-fire"
            aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
            data-testid="cart-button"
          >
            <ShoppingBag className="h-5 w-5" />
            {hydrated && count > 0 && (
              <span
                key={bump}
                className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-fire px-1 text-[11px] font-extrabold text-ink"
                data-testid="cart-count"
              >
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={`grid transition-[grid-template-rows] duration-500 lg:hidden ${mobileOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav className="overflow-hidden" aria-label="Menu móvel">
          <ul className="section flex flex-col gap-1 pb-4 pt-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 font-display text-2xl uppercase tracking-wide text-white transition hover:bg-white/5 hover:text-fire"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href="/#cardapio" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                Fazer meu pedido
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
