"use client";

import { useEffect, useRef } from "react";

/** Barra de progresso de leitura no topo + variável --scroll para efeitos de parallax. */
export function ScrollFx() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      document.documentElement.style.setProperty("--scroll", `${window.scrollY}`);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[3px]" aria-hidden="true">
      <div ref={bar} className="h-full origin-left bg-gradient-to-r from-ember via-fire to-fire-soft shadow-[0_0_12px_rgba(245,181,27,0.8)]" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}
