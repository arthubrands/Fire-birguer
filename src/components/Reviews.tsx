import { Star } from "lucide-react";
import { reviews } from "@/data/menu";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

/** Só aparece quando houver avaliações reais cadastradas em data/menu.ts. */
export function Reviews() {
  if (reviews.length === 0) return null;
  return (
    <section className="bg-ink py-20 sm:py-28">
      <div className="section">
        <SectionTitle eyebrow="Avaliações" title={<>Quem provou, <span className="text-fire">aprovou</span></>} />
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={i * 80}>
              <figure className="h-full rounded-3xl border border-white/[0.07] bg-graphite p-7">
                <div className="flex gap-1 text-fire" aria-label={`${r.rating} de 5 estrelas`}>
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star key={s} className={`h-5 w-5 ${s < r.rating ? "fill-fire" : "opacity-30"}`} />
                  ))}
                </div>
                <blockquote className="mt-4 text-white/85">{r.text}</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-bold">{r.name}</span> <span className="text-ash">· {r.source}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
