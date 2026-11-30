/**
 * CONFIGURAÇÕES GERAIS DA FIRE BURGER
 * ------------------------------------------------------------------
 * Tudo o que muda com frequência fica aqui. Os itens marcados com
 * "CONFERIR" são dados de exemplo e precisam ser trocados pelos reais.
 */

/** Número do WhatsApp que recebe os pedidos: DDI + DDD + número, só dígitos. */
export const WHATSAPP_NUMBER = "5565999999999"; // CONFERIR

export const siteConfig = {
  name: "Fire Burger",
  tagline: "Hamburgueria Artesanal",

  /** Telefone exibido no site (formato livre). */
  phoneDisplay: "(65) 99999-9999", // CONFERIR

  instagram: {
    handle: "@fireburger", // CONFERIR
    url: "https://instagram.com/fireburger", // CONFERIR
  },

  address: {
    street: "Rua Exemplo, 123", // CONFERIR
    district: "Centro", // CONFERIR
    city: "Sua Cidade — UF", // CONFERIR
    /** Link usado no botão "Como chegar". */
    mapsUrl: "https://maps.google.com/?q=Fire+Burger", // CONFERIR
    /** URL de incorporação do Google Maps (Compartilhar > Incorporar mapa). Deixe vazio para ocultar o mapa. */
    mapsEmbedUrl: "", // CONFERIR
  },

  /** Horários de funcionamento. day: 0 = domingo ... 6 = sábado. */
  hours: [
    { day: 1, label: "Segunda", open: null, close: null },
    { day: 2, label: "Terça", open: "18:00", close: "23:30" },
    { day: 3, label: "Quarta", open: "18:00", close: "23:30" },
    { day: 4, label: "Quinta", open: "18:00", close: "23:30" },
    { day: 5, label: "Sexta", open: "18:00", close: "00:30" },
    { day: 6, label: "Sábado", open: "18:00", close: "00:30" },
    { day: 0, label: "Domingo", open: "18:00", close: "23:30" },
  ] as { day: number; label: string; open: string | null; close: string | null }[], // CONFERIR

  delivery: {
    /**
     * Taxa de entrega fixa em reais. Use null quando a taxa depender do bairro:
     * o pedido sai com "taxa de entrega a confirmar".
     */
    fee: null as number | null, // CONFERIR
    estimate: "40 a 60 min", // CONFERIR
    pickupEstimate: "20 a 30 min", // CONFERIR
  },

  paymentMethods: ["Pix", "Cartão de crédito", "Cartão de débito", "Dinheiro"],
} as const;

/** Links do menu de navegação. */
export const navLinks = [
  { href: "#cardapio", label: "Cardápio" },
  { href: "#monte", label: "Monte o seu" },
  { href: "#sobre", label: "Sobre" },
  { href: "#galeria", label: "Galeria" },
  { href: "#contato", label: "Horários e local" },
];

export type SiteConfig = typeof siteConfig;
