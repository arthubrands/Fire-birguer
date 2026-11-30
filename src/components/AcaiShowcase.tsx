"use client";

import { ShoppingBag } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { acaiAddons, getProduct } from "@/data/menu";
import { unitPrice } from "@/lib/cart";
import { formatBRL } from "@/lib/format";
import { flyToCart } from "@/lib/motion";
import { AcaiCup } from "./AcaiCup";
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
          <div ref={cupRef} className="relative mx-auto h-[220px] w-full max-w-[460px] sm:h-[340px] lg:aspect-[5/6] lg:h-auto">
            <AcaiCup size={size.ml} toppings={addonQty} className="h-full w-full drop-shadow-[0_30px_60px_rgba(177,76,209,0.35)]" />
            {/* foto real do copo escolhido */}
            <div key={product.id} className="chip-pop absolute -right-2 bottom-4 hidden w-32 sm:block overflow-hidden rounded-2xl border border-white/15 bg-ink shadow-2xl sm:w-40">
              <SmartImage src={product.image} alt={product.name} illustration="acai" className="aspect-square" sizes="160px" />
              <p className="px-3 py-2 text-xs font-bold">
                {product.name} · <span className="text-fire">{formatBRL(product.price)}</span>
              </p>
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
          <p className="mt-4 max-w-xl text-lg text-white/70">Escolha o tamanho e veja o copo encher. Cada cobertura cai por cima na hora.</p>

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
