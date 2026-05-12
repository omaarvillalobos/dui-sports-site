"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { PRODUCTS } from "./products";

export type CartLine = { id: string; quantity: number };

type CartState = {
  items: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
  add: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setHydrated: () => void;
};

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      hydrated: false,
      add: (id) =>
        set((s) => {
          const existing = s.items.find((i) => i.id === id);
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.id === id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { items: [...s.items, { id, quantity: 1 }] };
        }),
      increment: (id) =>
        set((s) => ({
          items: s.items.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })),
      decrement: (id) =>
        set((s) => {
          const target = s.items.find((i) => i.id === id);
          if (!target) return s;
          if (target.quantity <= 1) {
            return { items: s.items.filter((i) => i.id !== id) };
          }
          return {
            items: s.items.map((i) =>
              i.id === id ? { ...i, quantity: i.quantity - 1 } : i
            ),
          };
        }),
      remove: (id) =>
        set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "dui-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ items: s.items }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);

export function selectTotalCount(s: CartState): number {
  return s.items.reduce((n, i) => n + i.quantity, 0);
}

export function selectTotalPrice(s: CartState): number {
  return s.items.reduce((sum, i) => {
    const p = PRODUCTS.find((x) => x.id === i.id);
    return sum + (p ? p.price * i.quantity : 0);
  }, 0);
}

export const WHATSAPP_NUMBER = "527774608675";

export function buildWhatsAppURL(lines: CartLine[]): string {
  if (lines.length === 0) return `https://wa.me/${WHATSAPP_NUMBER}`;
  let body = "Hola DUI Sports, quiero pedir:\n";
  let total = 0;
  for (const line of lines) {
    const p = PRODUCTS.find((x) => x.id === line.id);
    if (!p) continue;
    const sub = p.price * line.quantity;
    total += sub;
    body += `• ${line.quantity}x ${p.name} — $${sub.toLocaleString("es-MX")}\n`;
  }
  body += `\nTotal: $${total.toLocaleString("es-MX")}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(body)}`;
}
