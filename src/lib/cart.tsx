import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Dish } from "./data";

export type CartItem = {
  dish: Dish;
  qty: number;
  size: "250g" | "500g" | "1kg";
  addOns: string[];
};

type CartCtx = {
  items: CartItem[];
  add: (item: CartItem) => void;
  remove: (dishId: string) => void;
  updateQty: (dishId: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const Ctx = createContext<CartCtx | null>(null);

const sizeMultiplier: Record<CartItem["size"], number> = { "250g": 1, "500g": 1.8, "1kg": 3.2 };

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce(
      (s, i) => s + Math.round(i.dish.price * sizeMultiplier[i.size]) * i.qty,
      0,
    );
    return {
      items,
      count,
      subtotal,
      add: (item) =>
        setItems((prev) => {
          const idx = prev.findIndex((p) => p.dish.id === item.dish.id && p.size === item.size);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
            return next;
          }
          return [...prev, item];
        }),
      remove: (id) => setItems((prev) => prev.filter((p) => p.dish.id !== id)),
      updateQty: (id, qty) =>
        setItems((prev) =>
          prev
            .map((p) => (p.dish.id === id ? { ...p, qty } : p))
            .filter((p) => p.qty > 0),
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
}

export function lineTotal(item: CartItem) {
  return Math.round(item.dish.price * sizeMultiplier[item.size]) * item.qty;
}
