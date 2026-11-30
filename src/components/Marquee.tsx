import { Flame } from "lucide-react";

const top = ["Blend artesanal", "Molho da casa", "Pão macio", "Cheddar cremoso", "Bacon crocante", "Cebola caramelizada", "Feito na hora"];
const bottom = ["Batata crocante", "Açaí cremoso", "Combos completos", "Peça pelo WhatsApp", "Entrega ou retirada", "Monte o seu"];

function Row({ words, reverse = false, dark = false }: { words: string[]; reverse?: boolean; dark?: boolean }) {
  const row = [...words, ...words];
  return (
    <div className={`overflow-hidden py-3.5 ${dark ? "bg-ink text-fire" : "bg-fire text-ink"}`}>
      <div className={`flex w-max animate-marquee gap-8 whitespace-nowrap ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 font-display text-2xl uppercase tracking-wide">
            {w}
            <Flame className="h-5 w-5 animate-flame" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Duas faixas cruzadas correndo em sentidos opostos. */
export function Marquee() {
  return (
    <div className="relative z-10 -my-6 overflow-hidden py-8" aria-hidden="true">
      <div className="-mx-4 -rotate-2 shadow-2xl">
        <Row words={top} />
      </div>
      <div className="-mx-4 -mt-3 rotate-[1.5deg] border-y border-fire/30">
        <Row words={bottom} reverse dark />
      </div>
    </div>
  );
}
