const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** 32.9 -> "R$ 32,90" (com espaço comum, para funcionar bem no WhatsApp). */
export const formatBRL = (value: number) => brl.format(value).replace(/ /g, " ");

/** Converte "50", "50,00" ou "R$ 50,00" em number. Retorna NaN se inválido. */
export const parseBRL = (input: string) => {
  const clean = input.replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  return clean ? Number(clean) : NaN;
};

/** Máscara de telefone brasileiro: (65) 99999-9999 */
export const maskPhone = (input: string) => {
  const d = input.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

/** Soma com arredondamento em centavos, evitando 0.1 + 0.2 = 0.30000000000000004. */
export const roundMoney = (value: number) => Math.round(value * 100) / 100;
