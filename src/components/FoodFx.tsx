import type { Illustration } from "@/data/menu";

/**
 * Efeitos sobre a foto de cada tipo de produto:
 * fumaça nos lanches e batatas, bolhas nas bebidas, granulado no açaí.
 * Ficam suaves em repouso e mais intensos ao passar o mouse no card.
 */
export function FoodFx({ kind }: { kind: Illustration }) {
  if (kind === "drink") {
    return (
      <div className="fx fx-bubbles" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${30 + ((i * 41) % 40)}%`,
              width: 4 + (i % 3) * 3,
              height: 4 + (i % 3) * 3,
              animationDelay: `${(i * 0.37) % 3}s`,
              animationDuration: `${2.4 + (i % 4) * 0.5}s`,
            }}
          />
        ))}
      </div>
    );
  }
  if (kind === "acai") {
    return (
      <div className="fx fx-sprinkle" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <span
            key={i}
            className={i % 3 === 0 ? "is-milk" : i % 3 === 1 ? "is-malt" : "is-cream"}
            style={{ left: `${25 + ((i * 29) % 50)}%`, animationDelay: `${(i * 0.29) % 2.6}s`, animationDuration: `${2 + (i % 3) * 0.6}s` }}
          />
        ))}
      </div>
    );
  }
  // lanches, combos e batatas: fumaça subindo
  return (
    <div className="fx fx-steam" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ left: `${36 + i * 12}%`, animationDelay: `${i * 0.9}s` }} />
      ))}
    </div>
  );
}
