import { bestSellers } from "@/data/menu";
import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

export function BestSellers() {
  const items = bestSellers();
  return (
    <section id="mais-pedidos" className="relative bg-ink py-20 sm:py-28">
      <div className="section">
        <SectionTitle
          eyebrow="Mais pedidos"
          title={<>Os queridinhos <span className="text-fire">da casa</span></>}
          text="Os lanches e combos que mais saem da chapa. Escolha, personalize e mande direto para o carrinho."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <ProductCard product={p} featured />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
