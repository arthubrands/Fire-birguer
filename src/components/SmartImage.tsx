"use client";

import Image from "next/image";
import { useState } from "react";
import type { Illustration } from "@/data/menu";
import { FlameMark } from "./BrandIcons";

interface Props {
  src: string;
  alt: string;
  /** Mantido por compatibilidade; o site mostra sempre a foto real. */
  illustration?: Illustration;
  sizes?: string;
  priority?: boolean;
  /** Carrega a foto já, mesmo fora da tela (usado no cardápio para trocar de aba sem espera). */
  eager?: boolean;
  /** "contain" mostra a foto inteira, sem cortar (usado nos cards do cardápio). */
  fit?: "cover" | "contain";
  className?: string;
  imgClassName?: string;
}

/**
 * Foto real do produto. Enquanto carrega, mostra só um fundo escuro com brilho
 * passando (sem desenhos). Se a foto não existir, mostra o logo discreto.
 */
export function SmartImage({ src, alt, sizes = "(max-width: 768px) 100vw, 33vw", priority, eager, fit = "cover", className = "", imgClassName = "" }: Props) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");

  return (
    <div className={`relative overflow-hidden ${fit === "contain" ? "bg-[#100e0c]" : "bg-[#1a1714]"} ${className}`}>
      {state === "loading" && <div className="img-skeleton absolute inset-0" aria-hidden="true" />}
      {state === "error" && (
        <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
          <FlameMark className="h-10 w-10 opacity-30" />
        </div>
      )}
      {state !== "error" && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : eager ? "eager" : "lazy"}
          onLoad={() => setState("ok")}
          onError={() => setState("error")}
          className={`${fit === "contain" ? "object-contain" : "object-cover"} transition-[opacity,transform] duration-300 ${state === "ok" ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      )}
    </div>
  );
}
