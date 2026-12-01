"use client";

import { Plus, SlidersHorizontal } from "lucide-react";
import { useRef } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/data/menu";
import { formatBRL } from "@/lib/format";
import { flyToCart } from "@/lib/motion";
import { FoodFx } from "./FoodFx";
import { SmartImage } from "./SmartImage";
import { Tilt } from "./Tilt";

/** Animação da foto em repouso, por tipo de produto. */
const idleMotion: Record<Product["illustration"], string> = {
  burger: "food-burger",
  double: "food-burger",
  combo: "food-burger",
  fries: "food-fries",
  drink: "food-drink",
  acai: "food-acai",
};

export function ProductCard({ product, featured = false, eager = false }: { product: Product; featured?: boolean; eager?: boolean }) {
  const { openProduct, addItem } = useCart();
  const imgRef = useRef<HTMLButtonElement>(null);
  const customizable = Boolean(product.addonGroup);

  const quickAdd = () => {
    if (customizable) return openProduct(product.id);
    flyToCart(imgRef.current, product.image);
    addItem({ productId: product.id, name: product.name, basePrice: product.price, addons: [], qty: 1, notes: "" });
  };

  return (
    <Tilt className="h-full">
      <article
        className={`card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-graphite transition-[border-color,box-shadow] duration-500 hover:border-fire/40 hover:shadow-[0_30px_60px_-30px_rgba(245,181,27,0.45)] ${idleMotion[product.illustration]}`}
        data-testid={`product-${product.id}`}
      >
        <button
          ref={imgRef}
          type="button"
          onClick={() => openProduct(product.id)}
          className="relative block w-full overflow-hidden text-left"
          aria-label={`Ver detalhes de ${product.name}`}
        >
          <SmartImage
            src={product.image}
            alt={product.name}
            eager={eager}
            fit="contain"
            className={`food-photo ${featured ? "aspect-[16/10]" : "aspect-[16/9]"}`}
            imgClassName="food-img"
          />
          <FoodFx kind={product.illustration} />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-graphite to-transparent" />
          {product.badge && (
            <span className="badge-glow absolute left-4 top-4 rounded-full bg-fire px-3 py-1 text-xs font-extrabold text-ink">{product.badge}</span>
          )}
          {product.bestSeller && !product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-fire backdrop-blur">Mais pedido</span>
          )}
        </button>

        <div className="flex flex-1 flex-col gap-3 p-5 pt-3">
          <h3 className="font-display text-2xl uppercase tracking-wide transition-colors duration-300 group-hover:text-fire">{product.name}</h3>
          <p className="flex-1 text-[15px] leading-relaxed text-smoke">{product.description}</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <span className="price-tag whitespace-nowrap font-display text-[1.7rem] text-fire" data-testid="product-price">
              {formatBRL(product.price)}
            </span>
            <button
              type="button"
              onClick={quickAdd}
              className="btn-shine inline-flex h-11 items-center gap-2 rounded-full bg-fire pl-4 pr-5 text-sm font-extrabold uppercase text-ink transition-all duration-300 hover:bg-fire-soft hover:shadow-[0_10px_24px_-8px_rgba(245,181,27,0.8)] active:scale-90"
              data-testid={`add-${product.id}`}
            >
              {customizable ? (
                <SlidersHorizontal className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
              ) : (
                <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
              )}
              {customizable ? "Escolher" : "Adicionar"}
            </button>
          </div>
        </div>
        {/* reflexo de luz que segue o mouse */}
        <div className="card-shine pointer-events-none absolute inset-0" aria-hidden="true" />
      </article>
    </Tilt>
  );
}
