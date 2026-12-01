"use client";

import { ArrowLeft, Bike, Check, Copy, ShoppingBag, Store, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";
import { getProduct } from "@/data/menu";
import { CheckoutData, OrderMode, deliveryFeeFor, emptyCheckout, lineTotal, orderTotal, unitPrice } from "@/lib/cart";
import { formatBRL } from "@/lib/format";
import { saveMyOrder, sendOrderToStore } from "@/lib/myOrders";
import { newOrderCode, priceOrder, toOrderInput } from "@/lib/orders";
import { buildOrderMessage, whatsappUrl } from "@/lib/whatsapp";
import { FlameMark, WhatsAppIcon } from "./BrandIcons";
import { CheckoutForm, validateCheckout } from "./CheckoutForm";
import { AnimatedNumber } from "./AnimatedNumber";
import { SmartImage } from "./SmartImage";
import { QtyStepper } from "./QtyStepper";

const CUSTOMER_KEY = "fireburger:customer:v1";
type Step = "cart" | "checkout" | "done";

export function CartDrawer() {
  const { items, isOpen, closeCart, setQty, setNotes, removeItem, clear, subtotal, count } = useCart();
  const [step, setStep] = useState<Step>("cart");
  const [data, setData] = useState<CheckoutData>(emptyCheckout);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutData, string>>>({});
  const [sent, setSent] = useState<{ message: string; url: string; code: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [editingNote, setEditingNote] = useState<string | null>(null);

  const fee = siteConfig.delivery.fee;
  const appliedFee = deliveryFeeFor(data.mode, fee);
  const total = orderTotal(items, data.mode, fee);

  // carrega dados do cliente salvos
  useEffect(() => {
    try {
      const saved = localStorage.getItem(CUSTOMER_KEY);
      if (saved) setData((d) => ({ ...d, ...JSON.parse(saved), notes: "", needsChange: false, changeFor: "" }));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (isOpen && step === "done" && !sent) setStep("cart");
    if (items.length === 0 && step === "checkout") setStep("cart");
  }, [isOpen, items.length, step, sent]);

  const setMode = (mode: OrderMode) => setData((d) => ({ ...d, mode }));

  const finalize = () => {
    const errs = validateCheckout(data, total, data.mode === "entrega" && fee === null);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`ck-${first}`)?.focus();
      return;
    }
    const code = newOrderCode();
    const message = buildOrderMessage(items, data, fee, code);
    const url = whatsappUrl(message);
    // registra o pedido: no painel da loja e no histórico do cliente
    const input = toOrderInput(code, items, data);
    sendOrderToStore(input);
    const priced = priceOrder(input);
    if (!("error" in priced)) saveMyOrder({ ...priced, status: "novo", message, whatsappUrl: url });
    try {
      const { name, phone, mode, street, number, district, complement, reference, payment } = data;
      localStorage.setItem(CUSTOMER_KEY, JSON.stringify({ name, phone, mode, street, number, district, complement, reference, payment }));
    } catch {
      /* ignore */
    }
    setSent({ message, url, code });
    setStep("done");
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch {
      /* o link na tela de confirmação resolve */
    }
  };

  const copy = async () => {
    if (!sent) return;
    try {
      await navigator.clipboard.writeText(sent.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  const finishOrder = () => {
    clear();
    setSent(null);
    setStep("cart");
    setData((d) => ({ ...d, notes: "", needsChange: false, changeFor: "" }));
    closeCart();
  };

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0"}`} onClick={closeCart} />

      <aside
        className={`absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col border-l border-white/10 bg-ink shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Carrinho de compras"
        data-testid="cart-drawer"
      >
        {/* topo */}
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          {step === "checkout" && (
            <button type="button" onClick={() => setStep("cart")} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-fire hover:text-fire" aria-label="Voltar ao carrinho">
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
          <div className="flex-1">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              {step === "cart" ? "Seu pedido" : step === "checkout" ? "Finalizar pedido" : "Pedido pronto!"}
            </h2>
            {step !== "done" && (
              <div className="mt-1 flex gap-1.5" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-fire" />
                <span className={`h-1 w-10 rounded-full ${step === "checkout" ? "bg-fire" : "bg-white/15"}`} />
              </div>
            )}
          </div>
          <button type="button" onClick={closeCart} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 hover:border-fire hover:text-fire" aria-label="Fechar carrinho" data-testid="close-cart">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* conteúdo */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {step === "cart" && items.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              <SmartImage src="/images/hero.jpg" alt="" className="h-40 w-40 rounded-full ring-2 ring-fire/30" sizes="160px" />
              <p className="font-display text-2xl uppercase">Carrinho vazio</p>
              <p className="text-smoke">Que tal começar por um Bacon BBQ ou pelo Fire Supremo?</p>
              <a href="/#cardapio" onClick={closeCart} className="btn-primary mt-2">
                Ver cardápio
              </a>
            </div>
          )}

          {step === "cart" && items.length > 0 && (
            <div className="p-5">
              <ul className="flex flex-col gap-3" data-testid="cart-items">
                {items.map((item, idx) => {
                  const p = getProduct(item.productId);
                  return (
                    <li key={item.key} className="cart-in rounded-2xl border border-white/[0.07] bg-graphite p-4" style={{ animationDelay: `${idx * 60}ms` }} data-testid="cart-item">
                      <div className="flex gap-3">
                        {p ? (
                          <SmartImage src={p.image} alt="" illustration={p.illustration} className="h-16 w-16 flex-none rounded-xl" sizes="64px" />
                        ) : (
                          <div className="grid h-16 w-16 flex-none place-items-center rounded-xl bg-coal">
                            <FlameMark className="h-8 w-8 opacity-40" />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-bold leading-tight">{item.name}</p>
                            <button type="button" onClick={() => removeItem(item.key)} className="-mr-1 -mt-1 grid h-9 w-9 flex-none place-items-center rounded-full text-smoke transition hover:bg-ember/15 hover:text-ember" aria-label={`Remover ${item.name}`} data-testid="remove-item">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-sm text-smoke">{formatBRL(item.basePrice)}</p>
                          {item.addons.length > 0 && (
                            <ul className="mt-1.5 space-y-0.5 text-sm text-white/70">
                              {item.addons.map((a) => (
                                <li key={a.id}>
                                  + {a.qty}x {a.name} <span className="text-fire">({formatBRL(a.price * a.qty)})</span>
                                </li>
                              ))}
                            </ul>
                          )}
                          {editingNote === item.key ? (
                            <textarea
                              autoFocus
                              defaultValue={item.notes}
                              onBlur={(e) => {
                                setNotes(item.key, e.target.value.trim().slice(0, 200));
                                setEditingNote(null);
                              }}
                              rows={2}
                              className="field mt-2 resize-none !py-2 text-sm"
                              placeholder="Observação do item"
                            />
                          ) : (
                            <button type="button" onClick={() => setEditingNote(item.key)} className="mt-1.5 text-left text-sm text-smoke underline decoration-white/20 underline-offset-4 hover:text-fire">
                              {item.notes ? `Obs.: ${item.notes}` : "Adicionar observação"}
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
                        <QtyStepper size="sm" value={item.qty} min={0} onChange={(v) => setQty(item.key, v)} label={`quantidade de ${item.name}`} />
                        <div className="text-right">
                          {item.qty > 1 && <p className="text-xs text-ash">{formatBRL(unitPrice(item))} cada</p>}
                          <p className="font-display text-xl text-fire" data-testid="line-total">
                            {formatBRL(lineTotal(item))}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6">
                <p className="mb-2 font-bold">Como você quer receber?</p>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ["entrega", "Entrega", Bike, siteConfig.delivery.estimate],
                      ["retirada", "Retirada", Store, siteConfig.delivery.pickupEstimate],
                    ] as const
                  ).map(([id, label, Icon, eta]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMode(id)}
                      aria-pressed={data.mode === id}
                      className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${data.mode === id ? "border-fire bg-fire/10" : "border-white/10 hover:border-white/30"}`}
                      data-testid={`mode-${id}`}
                    >
                      <Icon className={`h-6 w-6 ${data.mode === id ? "text-fire" : "text-smoke"}`} />
                      <span>
                        <span className="block font-bold">{label}</span>
                        <span className="block text-xs text-smoke">{eta}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button type="button" onClick={clear} className="mt-5 text-sm text-ash underline underline-offset-4 hover:text-ember">
                Esvaziar carrinho
              </button>
            </div>
          )}

          {step === "checkout" && (
            <CheckoutForm data={data} setData={setData} errors={errors} total={total} feePending={data.mode === "entrega" && fee === null} />
          )}

          {step === "done" && sent && (
            <div className="p-5">
              <div className="flex flex-col items-center gap-3 rounded-3xl bg-fire/10 p-6 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-fire text-ink">
                  <Check className="h-8 w-8" strokeWidth={3} />
                </span>
                <p className="text-lg font-bold">Seu pedido foi montado!</p>
                <p className="rounded-full bg-ink px-4 py-1.5 font-display text-xl tracking-widest text-fire" data-testid="order-code">
                  Nº {sent.code}
                </p>
                <p className="text-sm text-smoke">
                  Abrimos o WhatsApp da Fire Burger com a mensagem pronta. É só tocar em <b className="text-white">enviar</b> por lá.
                </p>
              </div>
              <a href={sent.url} target="_blank" rel="noopener noreferrer" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold uppercase text-white transition hover:brightness-110" data-testid="open-whatsapp">
                <WhatsAppIcon className="h-5 w-5" /> Abrir WhatsApp
              </a>
              <a href="/meus-pedidos" onClick={closeCart} className="btn-ghost mt-3 w-full" data-testid="track-order">
                Acompanhar em Meus pedidos
              </a>
              <button type="button" onClick={copy} className="btn-ghost mt-3 w-full">
                <Copy className="h-4 w-4" /> {copied ? "Copiado!" : "Copiar mensagem"}
              </button>
              <p className="mb-2 mt-6 text-sm font-bold">Resumo enviado</p>
              <pre className="max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-coal p-4 font-sans text-[13px] leading-relaxed text-white/80" data-testid="order-message">
                {sent.message}
              </pre>
            </div>
          )}
        </div>

        {/* rodapé com totais */}
        {items.length > 0 && step !== "done" && (
          <div className="border-t border-white/10 bg-graphite/60 p-5">
            <dl className="space-y-1.5 text-[15px]">
              <div className="flex justify-between">
                <dt className="text-smoke">Subtotal ({count} {count === 1 ? "item" : "itens"})</dt>
                <dd className="font-semibold"><AnimatedNumber value={subtotal} format={formatBRL} data-testid="subtotal" data-value={subtotal} /></dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-smoke">{data.mode === "entrega" ? "Taxa de entrega" : "Retirada no balcão"}</dt>
                <dd className="font-semibold" data-testid="fee">
                  {data.mode === "retirada" ? "Grátis" : appliedFee === null ? "A confirmar" : formatBRL(appliedFee)}
                </dd>
              </div>
              <div className="flex items-end justify-between pt-2">
                <dt className="font-bold">Total</dt>
                <dd className="font-display text-3xl text-fire">
                  <AnimatedNumber value={total} format={formatBRL} data-testid="total" data-value={total} />
                  {data.mode === "entrega" && appliedFee === null && <span className="ml-1 align-middle font-sans text-xs font-semibold text-smoke">+ entrega</span>}
                </dd>
              </div>
            </dl>
            {step === "cart" ? (
              <button type="button" onClick={() => setStep("checkout")} className="btn-primary mt-4 w-full" data-testid="go-checkout">
                <ShoppingBag className="h-5 w-5" /> Continuar
              </button>
            ) : (
              <button type="button" onClick={finalize} className="btn-primary mt-4 w-full" data-testid="finalize">
                <WhatsAppIcon className="h-5 w-5" /> Finalizar pedido
              </button>
            )}
          </div>
        )}

        {step === "done" && (
          <div className="border-t border-white/10 p-5">
            <button type="button" onClick={finishOrder} className="btn-primary w-full" data-testid="finish-order">
              Já enviei, fazer novo pedido
            </button>
            <button type="button" onClick={() => setStep("checkout")} className="mt-3 w-full text-sm text-smoke underline underline-offset-4 hover:text-fire">
              Voltar e editar o pedido
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
