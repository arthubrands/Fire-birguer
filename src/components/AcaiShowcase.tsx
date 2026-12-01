"use client";

import { ShoppingBag } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { acaiAddons, getProduct } from "@/data/menu";
import { unitPrice } from "@/lib/cart";
import { formatBRL } from "@/lib/format";
import { flyToCart } from "@/lib/motion";
import { AddonPicker, AddonQty, toSelected } from "./AddonPicker";
import { AnimatedNumber } from "./AnimatedNumber";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";

const sizes = [
  { id: "acai-300", ml: "300" as const },
  { id: "acai-500", ml: "500" as const },
];

const berries = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 23) % 100}%`,
  top: `${(i * 41) % 100}%`,
  size: 8 + (i % 4) * 6,
  delay: `${(i * 0.6) % 5}s`,
  dur: `${7 + (i % 4)}s`,
}));

export function AcaiShowcase() {
  const { addItem } = useCart();
  const [sizeId, setSizeId] = useState("acai-500");
  const [addonQty, setAddonQty] = useState<AddonQty>({});
  const cupRef = useRef<HTMLDivElement>(null);

  const product = getProduct(sizeId)!;
  const size = sizes.find((s) => s.id === sizeId)!;
  const selected = useMemo(() => toSelected(acaiAddons, addonQty), [addonQty]);
  const total = unitPrice({ basePrice: product.price, addons: selected });

  const submit = () => {
    flyToCart(cupRef.current, product.image);
    addItem({ productId: product.id, name: product.name, basePrice: product.price, addons: selected, qty: 1, notes: "" });
    setAddonQty({});
  };

  return (
    <section id="acai" className="relative isolate overflow-clip bg-[#1b0a22] py-20 sm:py-28">
      {/* fundo roxo com frutinhas flutuando */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_30%_40%,#4a1858_0%,#1b0a22_60%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {berries.map((b, i) => (
          <span
            key={i}
            className="berry absolute rounded-full"
            style={{ left: b.left, top: b.top, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.dur }}
          />
        ))}
      </div>
      <svg className="absolute inset-x-0 top-0 -z-10 h-16 w-full text-ink" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H1440 V24 Q1080 64 720 32 T0 40z" fill="currentColor" />
      </svg>

      <div className="section grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <Reveal className="sticky top-[68px] z-10 -mx-5 bg-gradient-to-b from-[#1b0a22] via-[#1b0a22]/95 to-transparent px-5 pb-4 lg:static lg:mx-0 lg:bg-none lg:p-0">
          <div ref={cupRef} className="relative mx-auto w-full max-w-[560px]">
            <div className="absolute inset-[6%] -z-10 animate-flicker rounded-full bg-[#b14cd1]/30 blur-[70px]" />
            <div className="animate-float">
              <div className="relative h-[200px] overflow-hidden rounded-[2rem] bg-[#100e0c] shadow-[0_30px_80px_-20px_rgba(177,76,209,0.55)] ring-1 ring-white/10 sm:h-[280px] lg:h-auto lg:aspect-[4/3]">
                {/* fotos reais dos dois tamanhos, trocando com animação */}
                {sizes.map((s) => {
                  const p = getProduct(s.id)!;
                  return (
                    <div key={s.id} className={`hero-slide absolute inset-0 ${s.id === sizeId ? "is-active" : ""}`} aria-hidden={s.id !== sizeId}>
                      <SmartImage src={p.image} alt={p.name} eager fit="contain" className="h-full w-full" sizes="(max-width: 1024px) 100vw, 560px" />
                    </div>
                  );
                })}
                <span key={product.id} className="chip-pop absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 text-sm font-bold backdrop-blur">
                  {product.name} · <span className="text-fire">{formatBRL(product.price)}</span>
                </span>
                {selected.length > 0 && (
                  <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
                    {selected.map((a) => (
                      <span key={`${a.id}-${a.qty}`} className="topping-drop rounded-full bg-fire px-3 py-1 text-xs font-extrabold text-ink shadow-lg">
                        + {a.qty > 1 ? `${a.qty}x ` : ""}
                        {a.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="eyebrow !text-[#e2a6f2]">
            <span className="h-px w-8 bg-[#e2a6f2]" /> Shake de açaí
          </span>
          <h2 className="heading mt-4">
            Açaí cremoso, <span className="text-fire">do seu jeito</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/70">Escolha o tamanho e turbine com as coberturas. O valor atualiza na hora.</p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            {sizes.map((s) => {
              const p = getProduct(s.id)!;
              const on = s.id === sizeId;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSizeId(s.id)}
                  aria-pressed={on}
                  className={`rounded-2xl border p-4 text-left transition-all duration-300 ${on ? "scale-[1.03] border-fire bg-fire text-ink shadow-[0_12px_30px_-12px_rgba(245,181,27,0.9)]" : "border-white/15 bg-white/[0.04] hover:border-white/40"}`}
                  data-testid={`acai-size-${s.ml}`}
                >
                  <span className="block font-display text-3xl">{s.ml}ml</span>
                  <span className={`font-bold ${on ? "text-ink/70" : "text-fire"}`}>{formatBRL(p.price)}</span>
                </button>
              );
            })}
          </div>

          <h3 className="mb-3 mt-8 font-bold">Coberturas extras</h3>
          <div data-testid="acai-addons">
            <AddonPicker addons={acaiAddons} value={addonQty} onChange={setAddonQty} />
          </div>

          <button type="button" onClick={submit} className="btn-primary btn-shine mt-8 w-full sm:w-auto" data-testid="acai-add">
            <ShoppingBag className="h-5 w-5" /> Adicionar açaí •{" "}
            <AnimatedNumber value={total} format={formatBRL} data-testid="acai-total" data-value={total} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}
