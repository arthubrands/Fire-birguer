import type { Illustration } from "@/data/menu";

/**
 * Efeitos sobre a foto de cada tipo de produto:
 * fumaça nos lanches e batatas.
 * Ficam suaves em repouso e mais intensos ao passar o mouse no card.
 */
export function FoodFx({ kind }: { kind: Illustration }) {
  // bebidas e açaí: só a foto real, sem efeitos desenhados por cima
  if (kind === "drink" || kind === "acai") return null;

  // lanches, combos e batatas: fumaça subindo
  return (
    <div className="fx fx-steam" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span key={i} style={{ left: `${36 + i * 12}%`, animationDelay: `${i * 0.9}s` }} />
      ))}
    </div>
  );
}
