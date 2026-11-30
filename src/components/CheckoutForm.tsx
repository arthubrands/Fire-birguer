"use client";

import { Banknote, Bike, CreditCard, QrCode, Store } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CheckoutData } from "@/lib/cart";
import { formatBRL, maskPhone, parseBRL } from "@/lib/format";

type Errors = Partial<Record<keyof CheckoutData, string>>;

export function validateCheckout(d: CheckoutData, total: number, feePending: boolean): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Informe seu nome.";
  const digits = d.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 11) e.phone = "Informe um telefone com DDD.";
  if (d.mode === "entrega") {
    if (!d.street.trim()) e.street = "Informe a rua.";
    if (!d.number.trim()) e.number = "Informe o número (ou S/N).";
    if (!d.district.trim()) e.district = "Informe o bairro.";
  }
  if (!d.payment) e.payment = "Escolha a forma de pagamento.";
  if (d.payment === "Dinheiro" && d.needsChange) {
    const v = parseBRL(d.changeFor);
    if (!Number.isFinite(v) || v <= 0) e.changeFor = "Informe para quanto é o troco.";
    else if (!feePending && v < total) e.changeFor = `O valor precisa ser maior que o total (${formatBRL(total)}).`;
    else if (feePending && v < total) e.changeFor = `O valor precisa ser maior que ${formatBRL(total)} + entrega.`;
  }
  return e;
}

const payIcons: Record<string, typeof CreditCard> = {
  Pix: QrCode,
  "Cartão de crédito": CreditCard,
  "Cartão de débito": CreditCard,
  Dinheiro: Banknote,
};

interface Props {
  data: CheckoutData;
  setData: React.Dispatch<React.SetStateAction<CheckoutData>>;
  errors: Errors;
  total: number;
  feePending: boolean;
}

export function CheckoutForm({ data, setData, errors, total, feePending }: Props) {
  const set = <K extends keyof CheckoutData>(k: K, v: CheckoutData[K]) => setData((d) => ({ ...d, [k]: v }));

  const field = (k: keyof CheckoutData, label: string, opts: { placeholder?: string; type?: string; inputMode?: "text" | "tel" | "numeric" | "decimal"; autoComplete?: string; className?: string; optional?: boolean } = {}) => (
    <label className={`block ${opts.className ?? ""}`}>
      <span className="mb-1.5 block text-sm font-semibold">
        {label} {opts.optional && <span className="font-normal text-ash">(opcional)</span>}
      </span>
      <input
        id={`ck-${k}`}
        type={opts.type ?? "text"}
        inputMode={opts.inputMode}
        autoComplete={opts.autoComplete}
        placeholder={opts.placeholder}
        value={data[k] as string}
        onChange={(e) => set(k, (k === "phone" ? maskPhone(e.target.value) : e.target.value) as never)}
        className={`field ${errors[k] ? "field-error" : ""}`}
        aria-invalid={Boolean(errors[k])}
        data-testid={`ck-${k}`}
      />
      {errors[k] && <span className="mt-1 block text-sm text-ember">{errors[k]}</span>}
    </label>
  );

  return (
    <form className="flex flex-col gap-6 p-5" onSubmit={(e) => e.preventDefault()} noValidate>
      <fieldset className="grid gap-3">
        <legend className="mb-3 font-display text-lg uppercase tracking-wide text-fire">Seus dados</legend>
        {field("name", "Nome", { placeholder: "Como podemos te chamar?", autoComplete: "name" })}
        {field("phone", "Telefone / WhatsApp", { placeholder: "(00) 00000-0000", type: "tel", inputMode: "tel", autoComplete: "tel" })}
      </fieldset>

      <fieldset>
        <legend className="mb-3 font-display text-lg uppercase tracking-wide text-fire">Modalidade</legend>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              ["entrega", "Entrega", Bike],
              ["retirada", "Retirada", Store],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => set("mode", id)}
              aria-pressed={data.mode === id}
              className={`flex items-center justify-center gap-2 rounded-2xl border p-3 font-bold transition ${data.mode === id ? "border-fire bg-fire/10 text-fire" : "border-white/10 hover:border-white/30"}`}
              data-testid={`ck-mode-${id}`}
            >
              <Icon className="h-5 w-5" /> {label}
            </button>
          ))}
        </div>
        {data.mode === "retirada" && (
          <p className="mt-3 rounded-xl bg-white/[0.04] p-3 text-sm text-smoke">
            Retire no balcão: {siteConfig.address.street}, {siteConfig.address.district}. Previsão: {siteConfig.delivery.pickupEstimate}.
          </p>
        )}
      </fieldset>

      {data.mode === "entrega" && (
        <fieldset className="grid grid-cols-[1fr_6.5rem] gap-3">
          <legend className="mb-3 font-display text-lg uppercase tracking-wide text-fire">Endereço de entrega</legend>
          {field("street", "Rua", { placeholder: "Rua / Avenida", autoComplete: "address-line1" })}
          {field("number", "Número", { placeholder: "123", inputMode: "text" })}
          {field("district", "Bairro", { placeholder: "Bairro", className: "col-span-2" })}
          {field("complement", "Complemento", { placeholder: "Apto, bloco, casa", className: "col-span-2", optional: true })}
          {field("reference", "Ponto de referência", { placeholder: "Perto de…", className: "col-span-2", optional: true })}
          {feePending && <p className="col-span-2 text-sm text-smoke">A taxa de entrega é confirmada pelo WhatsApp, de acordo com o seu bairro.</p>}
        </fieldset>
      )}

      <fieldset>
        <legend className="mb-3 font-display text-lg uppercase tracking-wide text-fire">Pagamento</legend>
        <div className="grid grid-cols-2 gap-2" id="ck-payment" tabIndex={-1}>
          {siteConfig.paymentMethods.map((m) => {
            const Icon = payIcons[m] ?? CreditCard;
            const on = data.payment === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => set("payment", m)}
                aria-pressed={on}
                className={`flex items-center gap-2 rounded-2xl border p-3 text-left text-sm font-bold transition ${on ? "border-fire bg-fire/10 text-fire" : "border-white/10 hover:border-white/30"} ${errors.payment && !on ? "border-ember/60" : ""}`}
                data-testid={`pay-${m}`}
              >
                <Icon className="h-5 w-5 flex-none" /> {m}
              </button>
            );
          })}
        </div>
        {errors.payment && <span className="mt-1 block text-sm text-ember">{errors.payment}</span>}

        {data.payment === "Dinheiro" && (
          <div className="mt-4 rounded-2xl border border-white/10 p-4">
            <p className="mb-3 text-sm font-semibold">Vai precisar de troco?</p>
            <div className="flex gap-2">
              {[
                [false, "Não"],
                [true, "Sim"],
              ].map(([v, l]) => (
                <button
                  key={String(v)}
                  type="button"
                  onClick={() => set("needsChange", v as boolean)}
                  aria-pressed={data.needsChange === v}
                  className={`flex-1 rounded-full border py-2.5 font-bold transition ${data.needsChange === v ? "border-fire bg-fire text-ink" : "border-white/10"}`}
                  data-testid={`change-${l}`}
                >
                  {l as string}
                </button>
              ))}
            </div>
            {data.needsChange && (
              <div className="mt-3">
                {field("changeFor", "Troco para quanto?", { placeholder: "Ex.: 100,00", inputMode: "decimal" })}
              </div>
            )}
          </div>
        )}
      </fieldset>

      <label className="block">
        <span className="mb-1.5 block font-display text-lg uppercase tracking-wide text-fire">Observações do pedido</span>
        <textarea
          value={data.notes}
          onChange={(e) => set("notes", e.target.value.slice(0, 300))}
          rows={3}
          placeholder="Ex.: interfone com defeito, me ligue ao chegar"
          className="field resize-none"
          data-testid="ck-notes"
        />
      </label>
    </form>
  );
}
