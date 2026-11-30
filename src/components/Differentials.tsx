import { Beef, ChefHat, Flame, MessageCircle, Sandwich, Timer } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./SectionTitle";

const items = [
  { icon: Beef, title: "Blend artesanal", text: "Hambúrgueres de 160g nos lanches tradicionais, suculentos e bem temperados." },
  { icon: Flame, title: "Direto da chapa", text: "Nada fica esperando: o seu lanche é montado quando o pedido chega." },
  { icon: ChefHat, title: "Molho da casa", text: "Receita própria que acompanha todos os nossos lanches." },
  { icon: Sandwich, title: "Do seu jeito", text: "Adicione carne, bacon, cheddar, catupiry e mais em poucos toques." },
  { icon: Timer, title: "Entrega ou retirada", text: "Receba em casa ou passe para buscar, como for melhor para você." },
  { icon: MessageCircle, title: "Pedido sem erro", text: "Seu pedido chega organizado no nosso WhatsApp, com tudo o que você escolheu." },
];

export function Differentials() {
  return (
    <section className="relative bg-ink py-20 sm:py-28">
      <div className="section">
        <SectionTitle eyebrow="Diferenciais" title={<>Por que a Fire Burger <span className="text-fire">é diferente</span></>} align="center" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 80}>
              <div className="group h-full rounded-3xl border border-white/[0.07] bg-graphite p-7 transition-all duration-500 hover:-translate-y-1 hover:border-fire/40">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-fire/10 text-fire transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-fire group-hover:text-ink">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-2xl uppercase tracking-wide">{title}</h3>
                <p className="mt-2 text-smoke">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
