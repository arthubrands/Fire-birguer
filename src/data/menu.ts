/**
 * CARDÁPIO DA FIRE BURGER
 * ------------------------------------------------------------------
 * Para alterar preços, nomes, descrições ou fotos, edite apenas este arquivo.
 * Preços em reais (number). Fotos: troque a URL por "/images/arquivo.jpg"
 * depois de colocar a foto real na pasta /public/images.
 */

export type CategoryId = "lanches" | "combos" | "porcoes" | "bebidas" | "acai";
export type AddonGroupId = "burger" | "acai";
export type Illustration = "burger" | "double" | "fries" | "drink" | "acai" | "combo";

export interface Product {
  id: string;
  category: CategoryId;
  name: string;
  description: string;
  price: number;
  image: string;
  /** Desenho usado enquanto a foto não carrega (ou se ela falhar). */
  illustration: Illustration;
  /** Grupo de adicionais que o cliente pode escolher para este item. */
  addonGroup?: AddonGroupId;
  badge?: string;
  bestSeller?: boolean;
  /** true = descrição precisa ser conferida com o cardápio impresso. */
  needsReview?: boolean;
}

export interface Addon {
  id: string;
  name: string;
  price: number;
}

export interface Category {
  id: CategoryId;
  label: string;
  hint: string;
}

export const categories: Category[] = [
  { id: "lanches", label: "Lanches", hint: "Pão, blend artesanal e molho da casa" },
  { id: "combos", label: "Combos", hint: "Lanche + batata 250g + refrigerante lata" },
  { id: "porcoes", label: "Porções", hint: "Batatas sequinhas e crocantes" },
  { id: "bebidas", label: "Bebidas", hint: "Bebidas não alcoólicas" },
  { id: "acai", label: "Açaí", hint: "Para fechar a noite" },
];

export const images = {
  hero: "/images/hero.jpg",
  about: "/images/especial.jpg",
  gallery: [
    "/images/fire-supremo.jpg",
    "/images/egg-burger.jpg",
    "/images/banana-cheese.jpg",
    "/images/cheddar-duplo.jpg",
    "/images/batata-cheddar-bacon-400.jpg",
    "/images/bacon-bbq.jpg",
  ],
};

export const products: Product[] = [
  // ---------------- LANCHES ----------------
  {
    id: "kids",
    category: "lanches",
    name: "Kids",
    description: "Hambúrguer 100g, pão, cheddar, mussarela e molho da casa.",
    price: 19.0,
    image: "/images/kids.jpg",
    illustration: "burger",
    addonGroup: "burger",
  },
  {
    id: "salada",
    category: "lanches",
    name: "Salada",
    description: "Hambúrguer 160g, pão, mussarela, cebola caramelizada, alface, tomate e molho da casa.",
    price: 27.9,
    image: "/images/salada.jpg",
    illustration: "burger",
    addonGroup: "burger",
  },
  {
    id: "egg-burger",
    category: "lanches",
    name: "Egg Burger",
    description: "Hambúrguer 160g, pão, ovo, mussarela, alface, tomate e molho da casa.",
    price: 31.9,
    image: "/images/egg-burger.jpg",
    illustration: "burger",
    addonGroup: "burger",
  },
  {
    id: "bacon-bbq",
    category: "lanches",
    name: "Bacon BBQ",
    description: "Hambúrguer 160g, pão, bacon, barbecue, mussarela e molho da casa.",
    price: 32.9,
    image: "/images/bacon-bbq.jpg",
    illustration: "burger",
    addonGroup: "burger",
    bestSeller: true,
  },
  {
    id: "banana-cheese",
    category: "lanches",
    name: "Banana Cheese",
    description: "Hambúrguer 160g, banana-da-terra, cheddar, mussarela e molho da casa.",
    price: 35.9,
    image: "/images/banana-cheese.jpg",
    illustration: "burger",
    addonGroup: "burger",
    badge: "Diferentão",
  },
  {
    id: "especial",
    category: "lanches",
    name: "Especial",
    description: "Hambúrguer 160g, bacon, mussarela e cebola caramelizada.",
    price: 35.9,
    image: "/images/especial.jpg",
    illustration: "burger",
    addonGroup: "burger",
  },
  {
    id: "cheddar-duplo",
    category: "lanches",
    name: "Cheddar Duplo",
    description: "Pão, dois hambúrgueres de 160g, cheddar, bacon, cebola caramelizada e molho da casa.",
    price: 42.9,
    image: "/images/cheddar-duplo.jpg",
    illustration: "double",
    addonGroup: "burger",
    bestSeller: true,
  },
  {
    id: "fire-supremo",
    category: "lanches",
    name: "Fire Supremo",
    description:
      "Pão, dois hambúrgueres de 160g, mussarela, cheddar, bacon, cebola caramelizada, alface, tomate e molho da casa.",
    price: 49.9,
    image: "/images/fire-supremo.jpg",
    illustration: "double",
    addonGroup: "burger",
    badge: "O mais completo",
    bestSeller: true,
  },

  // ---------------- COMBOS ----------------
  {
    id: "combo-salada",
    category: "combos",
    name: "Combo Salada",
    description: "Salada + batata 250g + refrigerante lata.",
    price: 45.9,
    image: "/images/salada.jpg",
    illustration: "combo",
    addonGroup: "burger",
  },
  {
    id: "combo-bacon-bbq",
    category: "combos",
    name: "Combo Bacon BBQ",
    description: "Bacon BBQ + batata 250g + refrigerante lata.",
    price: 49.9,
    image: "/images/bacon-bbq.jpg",
    illustration: "combo",
    addonGroup: "burger",
    bestSeller: true,
  },
  {
    id: "combo-duplo-cheddar",
    category: "combos",
    name: "Combo Duplo Cheddar",
    description: "Duplo Cheddar Bacon BBQ + batata 250g + refrigerante lata.",
    price: 59.9,
    image: "/images/cheddar-duplo.jpg",
    illustration: "combo",
    addonGroup: "burger",
  },
  {
    id: "combo-supremo",
    category: "combos",
    name: "Combo Supremo",
    description: "Fire Supremo + batata 250g + refrigerante lata.",
    price: 62.9,
    image: "/images/fire-supremo.jpg",
    illustration: "combo",
    addonGroup: "burger",
    badge: "Fome de verdade",
  },

  // ---------------- PORÇÕES ----------------
  {
    id: "batata-250",
    category: "porcoes",
    name: "Batata frita 250g",
    description: "Batata frita crocante, na medida para acompanhar o lanche.",
    price: 16.9,
    image: "/images/batata-250.jpg",
    illustration: "fries",
  },
  {
    id: "batata-cheddar-bacon-250",
    category: "porcoes",
    name: "Batata cheddar e bacon 250g",
    description: "Batata frita coberta com cheddar cremoso e bacon.",
    price: 26.9,
    image: "/images/batata-cheddar-bacon-250.jpg",
    illustration: "fries",
  },
  {
    id: "batata-400",
    category: "porcoes",
    name: "Batata frita 400g",
    description: "Porção grande de batata frita para dividir.",
    price: 27.9,
    image: "/images/batata-400.jpg",
    illustration: "fries",
  },
  {
    id: "batata-cheddar-bacon-400",
    category: "porcoes",
    name: "Batata cheddar e bacon 400g",
    description: "Porção grande com cheddar cremoso e bacon.",
    price: 37.9,
    image: "/images/batata-cheddar-bacon-400.jpg",
    illustration: "fries",
  },

  // ---------------- BEBIDAS ----------------
  {
    id: "agua",
    category: "bebidas",
    name: "Água mineral",
    description: "Garrafa de água mineral.",
    price: 5.0,
    image: "/images/agua.jpg",
    illustration: "drink",
  },
  {
    id: "refri-lata",
    category: "bebidas",
    name: "Refrigerante lata 350ml",
    description: "Consulte os sabores disponíveis no campo de observações.",
    price: 7.0,
    image: "/images/refri-lata.jpg",
    illustration: "drink",
  },
  {
    id: "suco-del-valle",
    category: "bebidas",
    name: "Suco Del Valle lata",
    description: "Suco em lata. Informe o sabor nas observações.",
    price: 8.0,
    image: "/images/suco-del-valle.jpg",
    illustration: "drink",
  },
  {
    id: "refri-600",
    category: "bebidas",
    name: "Refrigerante 500/600ml",
    description: "Garrafa de 500 ou 600ml, conforme disponibilidade.",
    price: 9.0,
    image: "/images/refri-600.jpg",
    illustration: "drink",
  },
  {
    id: "refri-1l",
    category: "bebidas",
    name: "Refrigerante 1 litro",
    description: "Garrafa de 1 litro para a mesa toda.",
    price: 14.0,
    image: "/images/refri-1l.jpg",
    illustration: "drink",
  },

  // ---------------- AÇAÍ ----------------
  {
    id: "acai-300",
    category: "acai",
    name: "Açaí 300ml",
    description: "Açaí cremoso no copo de 300ml. Turbine com os adicionais.",
    price: 15.9,
    image: "/images/acai-300.jpg",
    illustration: "acai",
    addonGroup: "acai",
  },
  {
    id: "acai-500",
    category: "acai",
    name: "Açaí 500ml",
    description: "Açaí cremoso no copo de 500ml. Turbine com os adicionais.",
    price: 21.9,
    image: "/images/acai-500.jpg",
    illustration: "acai",
    addonGroup: "acai",
  },
];

/** Adicionais de lanche ("Monte seu hambúrguer"). */
export const burgerAddons: Addon[] = [
  { id: "carne", name: "Carne", price: 9.0 },
  { id: "mussarela", name: "Mussarela", price: 4.0 },
  { id: "bacon", name: "Bacon", price: 5.0 },
  { id: "ovo", name: "Ovo", price: 3.0 },
  { id: "catupiry", name: "Catupiry", price: 5.0 },
  { id: "cheddar", name: "Cheddar", price: 7.0 },
  { id: "saladas", name: "Saladas", price: 2.0 },
  { id: "cebola-caramelizada", name: "Cebola caramelizada", price: 6.0 },
];

/** Adicionais de açaí. */
export const acaiAddons: Addon[] = [
  { id: "leite-po", name: "Leite em pó extra", price: 2.0 },
  { id: "leite-condensado", name: "Leite condensado extra", price: 2.0 },
  { id: "ovomaltine", name: "Ovomaltine", price: 3.0 },
];

export const addonGroups: Record<AddonGroupId, { title: string; addons: Addon[] }> = {
  burger: { title: "Adicionais do lanche", addons: burgerAddons },
  acai: { title: "Adicionais do açaí", addons: acaiAddons },
};

/** Máximo de porções do mesmo adicional em um item. */
export const MAX_ADDON_QTY = 5;

/**
 * Avaliações de clientes. Deixe vazio até ter avaliações REAIS
 * (copiadas do Google ou Instagram, com autorização). A seção só
 * aparece quando houver pelo menos uma.
 */
export const reviews: { name: string; text: string; source: string; rating: number }[] = [];

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const productsBy = (category: CategoryId) => products.filter((p) => p.category === category);
export const bestSellers = () => products.filter((p) => p.bestSeller);
