"use client";

import { MessageSquareText, ShoppingBag, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { addonGroups, getProduct } from "@/data/menu";
import { unitPrice } from "@/lib/cart";
import { formatBRL, roundMoney } from "@/lib/format";
import { flyToCart } from "@/lib/motion";
import { AcaiCup } from "./AcaiCup";
import { AddonPicker, AddonQty, toSelected } from "./AddonPicker";
import { AnimatedNumber } from "./AnimatedNumber";
import { FoodFx } from "./FoodFx";
import { QtyStepper } from "./QtyStepper";
import { SmartImage } from "./SmartImage";

export function ProductModal() {
  const { activeProductId, closeProduct, addItem } = useCart();
  const product = activeProductId ? getProduct(activeProductId) : undefined;
  const group = product?.addonGroup ? addonGroups[product.addonGroup] : undefined;

  const [addonQty, setAddonQty] = useState<AddonQty>({});
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAddonQty({});
    setQty(1);
    setNotes("");
  }, [activeProductId]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeProduct();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, closeProduct]);

  const selected = useMemo(() => (group ? toSelected(group.addons, addonQty) : []), [group, addonQty]);
  const unit = product ? unitPrice({ basePrice: product.price, addons: selected }) : 0;
  const total = roundMoney(unit * qty);

  if (!product) return null;

  const submit = () => {
    flyToCart(mediaRef.current, product.image);
    addItem({ productId: product.id, name: product.name, basePrice: product.price, addons: selected, qty, notes: notes.trim() });
    closeProduct();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-labelledby="pm-title" data-testid="product-modal">
      <button type="button" className="absolute inset-0 bg-black/75 backdrop-blur-sm [animation:fade_.3s_ease]" onClick={closeProduct} aria-label="Fechar" />

      <div className="relative flex max-h-[92svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-[2rem] border border-white/10 bg-ink shadow-2xl [animation:sheet_.45s_cubic-bezier(.2,.8,.2,1)] sm:rounded-[2rem] md:grid md:max-h-[86vh] md:grid-cols-[0.9fr_1.1fr]">
        <button
          type="button"
          onClick={closeProduct}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-ink/80 text-white backdrop-blur transition hover:bg-fire hover:text-ink"
          aria-label="Fechar"
          data-testid="close-modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div ref={mediaRef} className="relative h-48 flex-none overflow-hidden sm:h-60 md:h-full">
          {product.category === "acai" ? (
            <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_50%_60%,#3a1544,#140a17_75%)]">
              <AcaiCup size={product.id.includes("500") ? "500" : "300"} toppings={addonQty} className="h-full max-h-[420px] w-full" />
            </div>
          ) : (
            <>
              <SmartImage
                src={product.image}
                alt={product.name}
                illustration={product.illustration}
                sizes="(max-width: 768px) 100vw, 380px"
                className="modal-photo h-full w-full"
              />
              <FoodFx kind={product.illustration} />
              {selected.length > 0 && (
                <div className="absolute inset-x-3 bottom-3 flex flex-wrap gap-1.5">
                  {selected.map((a) => (
                    <span key={a.id} className="chip-pop rounded-full bg-fire px-2.5 py-1 text-xs font-extrabold text-ink shadow-lg">
                      +{a.qty} {a.name}
                    </span>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-7">
            <h3 id="pm-title" className="pr-10 font-display text-3xl uppercase tracking-wide">
              {product.name}
            </h3>
            <p className="mt-2 text-smoke">{product.description}</p>
            <p className="mt-3 font-display text-3xl text-fire">{formatBRL(product.price)}</p>

            {group && (
              <div className="mt-7">
                <div className="mb-3 flex items-baseline justify-between">
                  <h4 className="font-bold">{group.title}</h4>
                  <span className="text-xs text-ash">Opcional</span>
                </div>
                <AddonPicker addons={group.addons} value={addonQty} onChange={setAddonQty} />
              </div>
            )}

            <label className="mt-7 block">
              <span className="mb-2 flex items-center gap-2 font-bold">
                <MessageSquareText className="h-4 w-4 text-fire" /> Observações
              </span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value.slice(0, 200))}
                rows={2}
                placeholder={product.category === "bebidas" ? "Ex.: sabor guaraná, bem gelado" : "Ex.: sem cebola, ponto da carne bem passado"}
                className="field resize-none"
                data-testid="item-notes"
              />
            </label>
          </div>

          <div className="flex items-center gap-3 border-t border-white/10 bg-graphite/60 p-4 sm:p-5">
            <QtyStepper value={qty} min={1} onChange={setQty} />
            <button type="button" onClick={submit} className="btn-primary btn-shine flex-1 !px-4" data-testid="modal-add">
              <ShoppingBag className="h-5 w-5" />
              <span>Adicionar</span>
              <AnimatedNumber value={total} format={formatBRL} className="whitespace-nowrap" data-testid="modal-total" data-value={total} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
