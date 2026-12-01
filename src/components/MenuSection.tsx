"use client";

import { useState } from "react";
import { CategoryId, acaiAddons, burgerAddons, categories, productsBy } from "@/data/menu";
import { formatBRL } from "@/lib/format";
import { ProductCard } from "./ProductCard";
import { SectionTitle } from "./SectionTitle";

export function MenuSection() {
  const [active, setActive] = useState<CategoryId>("lanches");
  const current = categories.find((c) => c.id === active)!;
  const extras = active === "acai" ? acaiAddons : active === "lanches" || active === "combos" ? burgerAddons : [];

  return (
    <section id="cardapio" className="relative bg-coal py-20 sm:py-28">
      <div className="grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="section relative">
        <SectionTitle
          eyebrow="Cardápio oficial"
          title={<>Escolha o seu <span className="text-fire">favorito</span></>}
          text="Lanches montados na hora, porções, combos, bebidas e açaí. Toque em um item para personalizar."
        />

        <div className="sticky top-[68px] z-20 -mx-5 mb-8 bg-coal/90 px-5 py-3 backdrop-blur-xl sm:mx-0 sm:rounded-full sm:border sm:border-white/5 sm:px-2 sm:py-2">
          <div className="no-scrollbar flex gap-2 overflow-x-auto" role="tablist" aria-label="Categorias do cardápio">
            {categories.map((c) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(c.id)}
                  className={`flex-none rounded-full px-5 py-2.5 text-[15px] font-bold transition-all duration-300 ${
                    selected ? "bg-fire text-ink shadow-[0_8px_24px_-10px_rgba(245,181,27,0.9)]" : "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                  data-testid={`tab-${c.id}`}
                >
                  {c.label}
                  <span className={`ml-2 text-xs ${selected ? "text-ink/60" : "text-ash"}`}>{productsBy(c.id).length}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mb-6 text-smoke" key={`hint-${active}`}>
          <span className="font-semibold text-white">{current.label}:</span> {current.hint}
        </p>

        {/* todas as abas ficam montadas (fotos já carregadas); só a ativa aparece */}
        {categories.map((c) => {
          const on = c.id === active;
          return (
            <div
              key={c.id}
              className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 ${on ? "" : "hidden"}`}
              role="tabpanel"
              aria-hidden={!on}
              data-testid={on ? "menu-grid" : undefined}
            >
              {productsBy(c.id).map((p, i) => (
                <div key={p.id} className="hero-in" style={{ animationDelay: `${i * 60}ms` }}>
                  <ProductCard product={p} eager />
                </div>
              ))}
            </div>
          );
        })}

        {extras.length > 0 && (
          <div className="mt-10 rounded-3xl border border-white/[0.07] bg-graphite/60 p-6">
            <h3 className="font-display text-xl uppercase tracking-wide">
              Adicionais {active === "acai" ? "do açaí" : "dos lanches"}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {extras.map((a) => (
                <li key={a.id} className="rounded-full border border-white/10 px-4 py-2 text-sm">
                  {a.name} <span className="ml-1 font-bold text-fire">+{formatBRL(a.price)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ash">Escolha os adicionais ao montar o seu item, antes de colocar no carrinho.</p>
          </div>
        )}
      </div>
    </section>
  );
}
