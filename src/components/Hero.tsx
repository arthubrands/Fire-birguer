"use client";

import { ArrowRight, ChevronLeft, ChevronRight, Clock, Flame, UtensilsCrossed } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { getProduct } from "@/data/menu";
import { formatBRL } from "@/lib/format";
import { useOpenStatus } from "@/lib/hours";
import { prefersReducedMotion } from "@/lib/motion";
import { CountUp } from "./AnimatedNumber";
import { SmartImage } from "./SmartImage";

/** Lanches que se revezam no destaque do topo (foto quadrada em /public/images). */
const featured = [
  { id: "fire-supremo", image: "/images/hero.jpg", label: "Estrela da casa", chips: ["2x blend 160g", "Bacon", "Cheddar"] },
  { id: "cheddar-duplo", image: "/images/hero-cheddar-duplo.jpg", label: "Para os fortes", chips: ["Cheddar cremoso", "Cebola caramelizada", "2x blend 160g"] },
  { id: "bacon-bbq", image: "/images/hero-bacon-bbq.jpg", label: "Mais pedido", chips: ["Barbecue", "Bacon crocante", "Mussarela"] },
];

const embers = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  delay: `${(i * 0.7) % 6}s`,
  duration: `${6 + (i % 5)}s`,
  size: 3 + (i % 3) * 2,
}));

const words = ["O", "verdadeiro", "sabor", "do"];
const accent = ["hambúrguer", "artesanal."];

export function Hero() {
  const { openProduct } = useCart();
  const open = useOpenStatus();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const current = featured[idx];
  const product = getProduct(current.id)!;

  const go = useCallback((d: number) => setIdx((i) => (i + d + featured.length) % featured.length), []);

  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setTimeout(() => go(1), 5200);
    return () => clearTimeout(t);
  }, [idx, paused, go]);

  // profundidade: o lanche e os elementos ao redor seguem o mouse em ritmos diferentes
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch" || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--px", `${((e.clientX - r.left) / r.width - 0.5) * 2}`);
    stage.current.style.setProperty("--py", `${((e.clientY - r.top) / r.height - 0.5) * 2}`);
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--px", "0");
    stage.current?.style.setProperty("--py", "0");
  };

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-coal pt-28 pb-16 sm:pt-32 lg:min-h-[100svh] lg:pb-24">
      <div className="grain absolute inset-0 -z-10 opacity-60" />
      <div className="absolute -right-40 top-10 -z-10 h-[38rem] w-[38rem] animate-flicker rounded-full bg-fire/25 blur-[120px]" />
      <div className="absolute -left-40 bottom-0 -z-10 h-96 w-96 animate-flicker rounded-full bg-ember/20 blur-[120px] [animation-delay:1.2s]" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {embers.map((e, i) => (
          <span key={i} className="ember absolute bottom-[-10px] rounded-full bg-fire" style={{ left: e.left, width: e.size, height: e.size, animationDelay: e.delay, animationDuration: e.duration }} />
        ))}
      </div>

      <div className="section grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <div className="relative z-10 max-w-2xl">
          <div className="hero-in mb-6 flex flex-wrap items-center gap-3" style={{ animationDelay: "0ms" }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-fire/30 bg-fire/10 px-4 py-1.5 text-sm font-semibold text-fire">
              <Flame className="h-4 w-4 animate-flame" /> Hamburgueria artesanal
            </span>
            {open !== null && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-semibold text-white/80">
                <span className={`h-2 w-2 rounded-full ${open ? "animate-pulse bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" : "bg-ash"}`} />
                {open ? "Aberto agora" : "Fechado agora — veja os horários"}
              </span>
            )}
          </div>

          <h1 className="font-display text-[clamp(2.9rem,7.4vw,6.2rem)] leading-[0.95] uppercase" aria-label="O verdadeiro sabor do hambúrguer artesanal.">
            {words.map((w, i) => (
              <span key={w} className="word-wrap" aria-hidden="true">
                <span className="word" style={{ animationDelay: `${150 + i * 90}ms` }}>{w}</span>{" "}
              </span>
            ))}
            {accent.map((w, i) => (
              <span key={w} className="word-wrap" aria-hidden="true">
                <span className="word text-fire" style={{ animationDelay: `${150 + (words.length + i) * 90}ms` }}>
                  {w}
                </span>{" "}
              </span>
            ))}
          </h1>

          <p className="hero-in mt-6 max-w-xl text-lg text-white/70 sm:text-xl" style={{ animationDelay: "750ms" }}>
            Ingredientes selecionados, combinações especiais e muito sabor em cada mordida.
          </p>

          <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "880ms" }}>
            <a href="/#cardapio" className="btn-primary btn-shine group text-base" data-testid="hero-order">
              Fazer meu pedido
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="/#cardapio" className="btn-ghost group text-base">
              <UtensilsCrossed className="h-5 w-5 transition-transform duration-500 group-hover:rotate-[20deg]" />
              Conhecer cardápio
            </a>
          </div>

          <dl className="hero-in mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-8" style={{ animationDelay: "1000ms" }}>
            {[
              [160, "g", "blend na chapa"],
              [8, "", "lanches da casa"],
              [100, "%", "pedido online"],
            ].map(([n, s, l]) => (
              <div key={l as string}>
                <dt className="font-display text-3xl text-fire sm:text-4xl">
                  <CountUp to={n as number} suffix={s as string} />
                </dt>
                <dd className="mt-1 text-sm text-smoke">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* palco do lanche em destaque */}
        <div
          ref={stage}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="hero-stage hero-in relative mx-auto w-full max-w-[560px]"
          style={{ animationDelay: "300ms" }}
        >
          <div className="depth-1 absolute inset-[8%] rounded-full border border-fire/20" />
          <div className="absolute inset-[-2%] rounded-full border border-dashed border-white/10 [animation:spin_60s_linear_infinite]" />
          <div className="absolute inset-[-8%] rounded-full border border-fire/10 [animation:spin_90s_linear_infinite_reverse]">
            <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fire shadow-[0_0_20px_4px_rgba(245,181,27,0.7)]" />
          </div>

          {/* fumaça */}
          <div className="steam-hero pointer-events-none absolute inset-x-[25%] -top-[6%] z-20 h-1/3" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} style={{ left: `${15 + i * 22}%`, animationDelay: `${i * 0.8}s` }} />
            ))}
          </div>

          <div className="depth-3"><div className="animate-float">
            <div className="relative aspect-square overflow-hidden rounded-full shadow-[0_40px_120px_-30px_rgba(245,181,27,0.5)] ring-1 ring-white/10">
              {featured.map((f, i) => (
                <div key={f.id} className={`hero-slide absolute inset-0 ${i === idx ? "is-active" : ""}`} aria-hidden={i !== idx}>
                  <SmartImage
                    src={f.image}
                    alt={getProduct(f.id)!.name}
                    illustration="double"
                    priority={i === 0}
                    sizes="(max-width: 1024px) 90vw, 560px"
                    className="h-full w-full"
                  />
                </div>
              ))}
            </div>
          </div></div>

          {/* ingredientes em órbita */}
          <div key={current.id} className="depth-2 pointer-events-none absolute inset-0" aria-hidden="true">
            {current.chips.map((c, i) => (
              <span
                key={c}
                className="chip-pop absolute rounded-full border border-fire/40 bg-ink/85 px-3 py-1.5 text-xs font-bold text-fire shadow-xl backdrop-blur sm:text-sm"
                style={{ ...[{ left: "-4%", top: "30%" }, { right: "-6%", top: "52%" }, { left: "6%", top: "72%" }][i], animationDelay: `${200 + i * 140}ms` }}
              >
                {c}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openProduct(product.id)}
            className="depth-2 group absolute -bottom-2 left-0 z-30 flex items-center gap-3 rounded-2xl border border-white/10 bg-graphite/90 p-3 pr-5 text-left shadow-2xl backdrop-blur transition hover:border-fire/60 sm:left-4"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-fire text-ink transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110">
              <Flame className="h-6 w-6" />
            </span>
            <span key={product.id} className="[animation:hero-in_.5s_ease_both]">
              <span className="block text-xs font-semibold text-smoke">{current.label}</span>
              <span className="block font-display text-lg uppercase tracking-wide">{product.name}</span>
              <span className="block font-bold text-fire">{formatBRL(product.price)}</span>
            </span>
          </button>

          <div className="depth-1 absolute -top-2 right-0 z-30 flex items-center gap-2 rounded-2xl border border-white/10 bg-graphite/90 px-4 py-3 shadow-2xl backdrop-blur sm:right-4">
            <Clock className="h-5 w-5 text-fire" />
            <span className="text-sm font-semibold">Peça e finalize no WhatsApp</span>
          </div>

          <div className="absolute -bottom-14 right-0 z-30 flex items-center gap-2 sm:right-4">
            <button type="button" onClick={() => go(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-fire hover:text-fire" aria-label="Lanche anterior">
              <ChevronLeft className="h-5 w-5" />
            </button>
            {featured.map((f, i) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setIdx(i)}
                aria-label={`Ver ${getProduct(f.id)!.name}`}
                aria-current={i === idx}
                className={`h-2.5 rounded-full transition-all duration-500 ${i === idx ? "w-8 bg-fire" : "w-2.5 bg-white/25 hover:bg-white/50"}`}
              />
            ))}
            <button type="button" onClick={() => go(1)} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:border-fire hover:text-fire" aria-label="Próximo lanche">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
