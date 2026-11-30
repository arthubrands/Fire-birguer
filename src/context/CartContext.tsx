"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";
import { getProduct } from "@/data/menu";
import { CartItem, SelectedAddon, cartCount, cartSubtotal, newKey, signatureOf } from "@/lib/cart";

const STORAGE_KEY = "fireburger:cart:v1";

type Action =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; item: Omit<CartItem, "key"> }
  | { type: "qty"; key: string; qty: number }
  | { type: "notes"; key: string; notes: string }
  | { type: "remove"; key: string }
  | { type: "clear" };

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const sig = signatureOf(action.item.productId, action.item.addons, action.item.notes);
      const existing = state.find((i) => signatureOf(i.productId, i.addons, i.notes) === sig);
      if (existing) {
        return state.map((i) => (i.key === existing.key ? { ...i, qty: Math.min(99, i.qty + action.item.qty) } : i));
      }
      return [...state, { ...action.item, key: newKey() }];
    }
    case "qty":
      if (action.qty <= 0) return state.filter((i) => i.key !== action.key);
      return state.map((i) => (i.key === action.key ? { ...i, qty: Math.min(99, action.qty) } : i));
    case "notes":
      return state.map((i) => (i.key === action.key ? { ...i, notes: action.notes } : i));
    case "remove":
      return state.filter((i) => i.key !== action.key);
    case "clear":
      return [];
  }
}

/** Revalida itens salvos: descarta produtos que saíram do cardápio e atualiza preços. */
function sanitize(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((r): CartItem[] => {
    const p = r && typeof r === "object" ? getProduct(String((r as CartItem).productId)) : undefined;
    if (!p) return [];
    const item = r as CartItem;
    const addons: SelectedAddon[] = Array.isArray(item.addons)
      ? item.addons.filter((a) => a && a.qty > 0).map((a) => ({ id: a.id, name: a.name, price: Number(a.price), qty: Number(a.qty) }))
      : [];
    return [
      {
        key: String(item.key || newKey()),
        productId: p.id,
        name: p.name,
        basePrice: p.price,
        addons,
        qty: Math.max(1, Math.min(99, Number(item.qty) || 1)),
        notes: String(item.notes || ""),
      },
    ];
  });
}

interface Toast {
  id: number;
  text: string;
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "key">) => void;
  setQty: (key: string, qty: number) => void;
  setNotes: (key: string, notes: string) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  /** Produto aberto no modal de personalização. */
  activeProductId: string | null;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  toast: Toast | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) dispatch({ type: "hydrate", items: sanitize(JSON.parse(saved)) });
    } catch {
      /* localStorage indisponível: o carrinho funciona só na sessão */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  // trava a rolagem do fundo quando um painel está aberto
  useEffect(() => {
    const lock = isOpen || activeProductId !== null;
    document.documentElement.style.overflow = lock ? "hidden" : "";
  }, [isOpen, activeProductId]);

  const showToast = useCallback((text: string) => {
    clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), text });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "key">) => {
      dispatch({ type: "add", item });
      showToast(`${item.qty}x ${item.name} adicionado ao carrinho`);
    },
    [showToast],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      count: cartCount(items),
      subtotal: cartSubtotal(items),
      hydrated,
      isOpen,
      openCart: () => {
        setActiveProductId(null);
        setOpen(true);
      },
      closeCart: () => setOpen(false),
      addItem,
      setQty: (key, qty) => dispatch({ type: "qty", key, qty }),
      setNotes: (key, notes) => dispatch({ type: "notes", key, notes }),
      removeItem: (key) => dispatch({ type: "remove", key }),
      clear: () => dispatch({ type: "clear" }),
      activeProductId,
      openProduct: (id) => setActiveProductId(id),
      closeProduct: () => setActiveProductId(null),
      toast,
    }),
    [items, hydrated, isOpen, addItem, activeProductId, toast],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de <CartProvider>");
  return ctx;
}
