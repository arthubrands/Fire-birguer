import { images } from "@/data/menu";
import { Reveal } from "./Reveal";
import { SmartImage } from "./SmartImage";

/** Texto institucional: ajuste com a história real da casa. */
export function About() {
  return (
    <section id="sobre" className="relative bg-coal py-20 sm:py-28">
      <div className="section grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="relative">
          <SmartImage
            src={images.about}
            alt="Ambiente da Fire Burger"
            illustration="burger"
            className="aspect-[4/5] rounded-[2rem] ring-1 ring-white/10 sm:aspect-[5/4] lg:aspect-[4/5]"
            sizes="(max-width: 1024px) 100vw, 600px"
          />
          <div className="absolute -bottom-6 -right-2 rounded-3xl bg-fire p-6 text-ink shadow-2xl sm:right-6">
            <p className="font-display text-5xl leading-none">100%</p>
            <p className="mt-1 max-w-[9rem] text-sm font-bold leading-tight">montado na hora do seu pedido</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <span className="eyebrow">
            <span className="h-px w-8 bg-fire" /> Sobre a Fire Burger
          </span>
          <h2 className="heading mt-4">
            Fogo alto, <span className="text-fire">sabor de verdade</span>
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-white/75">
            <p>
              A Fire Burger é uma hamburgueria artesanal feita para quem leva hambúrguer a sério. Cada lanche sai da chapa na hora,
              com blend suculento, pão macio e o nosso molho da casa.
            </p>
            <p>
              Do clássico Salada ao Fire Supremo com dois hambúrgueres de 160g, cada combinação foi pensada para equilibrar
              ingredientes selecionados e muito sabor em cada mordida.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              ["Blend 160g", "nos lanches tradicionais"],
              ["Molho da casa", "receita própria"],
            ].map(([t, s]) => (
              <div key={t} className="rounded-2xl border border-white/[0.07] bg-graphite p-5">
                <p className="font-display text-2xl uppercase text-fire">{t}</p>
                <p className="text-sm text-smoke">{s}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
