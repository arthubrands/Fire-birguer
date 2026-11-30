"use client";

import { useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { FlameMark } from "./BrandIcons";

/** Abertura rápida com o logo acendendo (uma vez por visita). */
export function Preloader() {
  const [state, setState] = useState<"on" | "leaving" | "off">("on");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("fb-intro") === "1";
      sessionStorage.setItem("fb-intro", "1");
    } catch {
      /* ignore */
    }
    if (seen || prefersReducedMotion()) return setState("off");
    const t1 = setTimeout(() => setState("leaving"), 1300);
    const t2 = setTimeout(() => setState("off"), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (state === "off") return null;
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-coal transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.3,1)] ${state === "leaving" ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0)]"}`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <span className="absolute inset-0 animate-ping rounded-full bg-fire/30" />
          <FlameMark className="relative h-24 w-24 [animation:pop_.6s_cubic-bezier(.34,1.56,.64,1)]" />
        </div>
        <p className="font-display text-4xl tracking-wide text-white [animation:hero-in_.6s_.2s_ease_both]">
          FIRE <span className="text-fire">BURGER</span>
        </p>
        <span className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <span className="block h-full w-full origin-left rounded-full bg-fire [animation:load-bar_1.2s_cubic-bezier(.6,0,.2,1)_both]" />
        </span>
      </div>
    </div>
  );
}
