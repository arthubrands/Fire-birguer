"use client";

/** true quando o visitante pediu menos animações no sistema. */
export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Alvo visível do carrinho: a barra inferior no celular ou o ícone do topo. */
function cartTarget(): HTMLElement | null {
  const bar = document.querySelector<HTMLElement>("[data-cart-target=bar]");
  if (bar && bar.getBoundingClientRect().height > 0) return bar;
  return document.querySelector<HTMLElement>("[data-testid=cart-button]");
}

/** Faz o ícone do carrinho dar um "pulinho". */
export function bumpCart() {
  const el = document.querySelector<HTMLElement>("[data-testid=cart-button]");
  if (!el || prefersReducedMotion()) return;
  el.animate(
    [
      { transform: "scale(1) rotate(0)" },
      { transform: "scale(1.25) rotate(-12deg)" },
      { transform: "scale(0.95) rotate(8deg)" },
      { transform: "scale(1) rotate(0)" },
    ],
    { duration: 520, easing: "cubic-bezier(.34,1.56,.64,1)" },
  );
}

/**
 * Anima uma cópia da foto do produto voando até o carrinho.
 * source: elemento de onde a foto sai (a imagem do card, por exemplo).
 */
export function flyToCart(source: Element | null, imageSrc?: string) {
  if (!source || prefersReducedMotion()) return bumpCart();
  const target = cartTarget();
  if (!target) return;
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const size = Math.min(140, Math.max(70, from.width * 0.45));

  const ghost = document.createElement("div");
  Object.assign(ghost.style, {
    position: "fixed",
    left: `${from.left + from.width / 2 - size / 2}px`,
    top: `${from.top + from.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "999px",
    zIndex: "80",
    pointerEvents: "none",
    backgroundColor: "#252525",
    backgroundImage: imageSrc ? `url("${imageSrc}")` : "none",
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "0 0 0 3px #f5b51b, 0 20px 40px -10px rgba(245,181,27,.7)",
  });
  document.body.appendChild(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const anim = ghost.animate(
    [
      { transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 120}px) scale(.75) rotate(160deg)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.12) rotate(360deg)`, opacity: 0.4 },
    ],
    { duration: 800, easing: "cubic-bezier(.5,0,.3,1)" },
  );
  anim.onfinish = () => {
    ghost.remove();
    bumpCart();
  };
}
