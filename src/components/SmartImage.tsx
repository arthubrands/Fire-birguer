"use client";

import Image from "next/image";
import { useState } from "react";
import type { Illustration } from "@/data/menu";
import { FoodArt } from "./FoodArt";

interface Props {
  src: string;
  alt: string;
  illustration: Illustration;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

/** Foto com ilustração da marca por baixo: some a ilustração quando a foto carrega. */
export function SmartImage({ src, alt, illustration, sizes = "(max-width: 768px) 100vw, 33vw", priority, className = "", imgClassName = "" }: Props) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");

  return (
    <div className={`relative overflow-hidden bg-[radial-gradient(circle_at_50%_60%,#2e2e2e,#161616)] ${className}`}>
      {state !== "ok" && (
        <div className="absolute inset-0 grid place-items-center p-[8%]">
          <FoodArt kind={illustration} className="h-full w-full" />
        </div>
      )}
      {state !== "error" && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onLoad={() => setState("ok")}
          onError={() => setState("error")}
          className={`object-cover transition-[opacity,transform] duration-700 ${state === "ok" ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      )}
    </div>
  );
}
