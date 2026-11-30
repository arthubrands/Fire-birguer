"use client";

import { Layers, RotateCcw, ShoppingBag } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { burgerAddons, productsBy } from "@/data/menu";
import { unitPrice } from "@/lib/cart";
import { formatBRL, roundMoney } from "@/lib/format";
import { flyToCart } from "@/lib/motion";
import { AddonPicker, AddonQty, toSelected } from "./AddonPicker";
import { AnimatedNumber } from "./AnimatedNumber";
import { BurgerStack, Layer, addonLayers } from "./BurgerStack";
import { QtyStepper } from "./QtyStepper";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";
import { SmartImage } from "./SmartImage";

/** Até 3 camadas visíveis por adicional, para o desenho não ficar gigante. */
const MAX_VISUAL = 3;

export function BuildYourBurger() {
  const bases = productsBy("lanches");
  const { addItem } = useCart();
  const [baseId, setBaseId] = useState(bases[1]?.id ?? bases[0].id);
  const [addonQty, setAddonQty] = useState<AddonQty>({});
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [exploded, setExploded] = useState(false);
  const stackRef = useRef<HTMLDivElement>(null);

  const base = bases.find((b) => b.id === baseId)!;
  const selected = useMemo(() => toSelected(burgerAddons, addonQty), [addonQty]);
  const unit = unitPrice({ basePrice: base.price, addons: selected });
  const total = roundMoney(unit * qty);

  // camadas extras na ordem em que os adicionais aparecem no cardápio
  const extras = useMemo<Layer[]>(
    () => selected.flatMap((a) => Array.from({ length: Math.min(MAX_VISUAL, a.qty) }, () => addonLayers[a.id] ?? []).flat()),
    [selected],
  );

  const reset = () => {
    setAddonQty({});
    setQty(1);
    setNotes("");
  };

  const submit = () => {
    flyToCart(stackRef.current, base.image);
    addItem({ productId: base.id, name: base.name, basePrice: base.price, addons: selected, qty, notes: notes.trim() });
    reset();
  };

  return (
    <section id="monte" className="relative overflow-clip bg-ink py-20 sm:py-28">
      <div className="absolute -left-32 top-1/3 h-96 w-96 animate-flicker rounded-full bg-fire/10 blur-[120px]" />
      <div className="section relative">
        <SectionTitle
          eyebrow="Monte seu hambúrguer"
          title={<>Do seu jeito, <span className="text-fire">camada por camada</span></>}
          text="Escolha a base e veja cada ingrediente cair no lugar. O valor atualiza na hora."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          {/* montagem animada */}
          <Reveal className="sticky top-[68px] z-10 lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] bg-[radial-gradient(circle_at_50%_70%,#2b2219,#161616_70%)] shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)]">
              <div className="grain absolute inset-0 opacity-50" />
              <div className="relative flex items-center justify-between gap-3 p-4 pb-0 sm:p-6 sm:pb-0">
                <div className="flex items-center gap-3">
                  <SmartImage src={base.image} alt={base.name} illustration={base.illustration} className="h-11 w-11 flex-none rounded-full ring-2 ring-fire/60 sm:h-14 sm:w-14" sizes="56px" />
                  <div>
                    <p className="text-xs font-semibold text-smoke">Base escolhida</p>
                    <h3 key={base.id} className="font-display text-2xl uppercase tracking-wide [animation:hero-in_.5s_ease_both]">
                      {base.name}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setExploded((v) => !v)}
                  aria-pressed={exploded}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition ${exploded ? "border-fire bg-fire text-ink" : "border-white/15 hover:border-fire hover:text-fire"}`}
                >
                  <Layers className="h-4 w-4" /> {exploded ? "Juntar" : "Ver camadas"}
                </button>
              </div>

              <div ref={stackRef} className="relative mx-auto h-[170px] w-full max-w-[420px] sm:h-[300px] lg:h-[380px]">
                <BurgerStack base={baseId} extras={extras} exploded={exploded} className="h-full w-full" />
              </div>

              <div className="relative border-t border-white/10 bg-ink/40 px-5 py-3 backdrop-blur sm:p-6">
                <ul className="hidden space-y-1.5 text-[15px] lg:block" data-testid="build-summary">
                  <li className="flex justify-between gap-3">
                    <span>{base.name}</span>
                    <span className="whitespace-nowrap font-semibold">{formatBRL(base.price)}</span>
                  </li>
                  {selected.map((a) => (
                    <li key={a.id} className="flex justify-between gap-3 [animation:hero-in_.4s_ease_both]">
                      <span className="text-white/80">
                        + {a.qty}x {a.name}
                      </span>
                      <span className="whitespace-nowrap font-semibold text-fire">+ {formatBRL(a.price * a.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-end justify-between lg:mt-4 lg:border-t lg:border-dashed lg:border-white/10 lg:pt-4">
                  <span className="text-smoke">Total {qty > 1 ? `(${qty} unidades)` : ""}</span>
                  <AnimatedNumber value={total} format={formatBRL} className="font-display text-3xl text-fire sm:text-4xl" data-testid="build-total" data-value={total} />
                </div>
              </div>
            </div>
          </Reveal>

          {/* escolhas */}
          <Reveal delay={120} className="flex flex-col gap-8">
            <div>
              <h4 className="mb-3 font-bold">1. Escolha a base</h4>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {bases.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setBaseId(b.id)}
                    className={`rounded-2xl border px-3 py-3 text-left transition-all duration-300 hover:-translate-y-0.5 ${
                      b.id === baseId ? "scale-[1.03] border-fire bg-fire text-ink shadow-[0_10px_30px_-12px_rgba(245,181,27,0.9)]" : "border-white/10 bg-white/[0.03] hover:border-white/30"
                    }`}
                    aria-pressed={b.id === baseId}
                    data-testid={`base-${b.id}`}
                  >
                    <span className="block text-[15px] font-bold leading-tight">{b.name}</span>
                    <span className={`text-sm font-semibold ${b.id === baseId ? "text-ink/70" : "text-fire"}`}>{formatBRL(b.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-bold">2. Turbine com adicionais</h4>
                {selected.length > 0 && (
                  <button type="button" onClick={() => setAddonQty({})} className="inline-flex items-center gap-1 text-sm text-smoke hover:text-fire">
                    <RotateCcw className="h-4 w-4" /> Limpar
                  </button>
                )}
              </div>
              <div data-testid="build-addons">
                <AddonPicker addons={burgerAddons} value={addonQty} onChange={setAddonQty} />
              </div>
            </div>

            <label className="block">
              <span className="mb-3 block font-bold">3. Alguma observação?</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value.slice(0, 200))}
                rows={2}
                className="field resize-none"
                placeholder="Ex.: sem tomate, molho à parte"
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <QtyStepper value={qty} min={1} onChange={setQty} />
              <button type="button" onClick={submit} className="btn-primary flex-1" data-testid="build-add">
                <ShoppingBag className="h-5 w-5" /> Adicionar ao carrinho • {formatBRL(total)}
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
