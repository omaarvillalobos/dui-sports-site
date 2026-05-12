"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useCart, selectTotalPrice, buildWhatsAppURL } from "@/lib/cart";
import { getProductById } from "@/lib/products";
import { formatMXN } from "@/lib/format";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const items = useCart((s) => s.items);
  const increment = useCart((s) => s.increment);
  const decrement = useCart((s) => s.decrement);
  const remove = useCart((s) => s.remove);
  const total = useCart(selectTotalPrice);

  function handleCheckout() {
    if (items.length === 0) return;
    const url = buildWhatsAppURL(items);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100]"
          role="dialog"
          aria-modal="true"
          aria-label="Carrito"
        >
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            aria-label="Cerrar carrito"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-[var(--color-border)] px-6 py-5">
              <h2 className="font-display text-2xl uppercase tracking-tight">
                Tu pedido
              </h2>
              <button
                onClick={close}
                className="text-2xl leading-none text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
                aria-label="Cerrar"
              >
                ×
              </button>
            </header>

            <div className="flex-1 overflow-y-auto">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
                  <p className="font-display text-3xl uppercase text-[var(--color-text)]">
                    Vacío
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">
                    Agrega piezas del catálogo y aparecen aquí.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--color-border)]">
                  {items.map((line) => {
                    const p = getProductById(line.id);
                    if (!p) return null;
                    return (
                      <li
                        key={line.id}
                        className="flex gap-3 px-6 py-4"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[var(--color-border)] bg-black">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col gap-1.5">
                          <p className="text-sm font-semibold leading-tight">
                            {p.name}
                          </p>
                          <p className="text-xs text-[var(--color-muted)]">
                            {formatMXN(p.price)} c/u
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            <button
                              onClick={() => decrement(line.id)}
                              className="grid h-7 w-7 place-items-center rounded-md bg-[var(--color-surface-2)] text-base leading-none hover:bg-[var(--color-border)]"
                              aria-label="Restar"
                            >
                              −
                            </button>
                            <span className="min-w-[1.5rem] text-center text-sm font-semibold">
                              {line.quantity}
                            </span>
                            <button
                              onClick={() => increment(line.id)}
                              className="grid h-7 w-7 place-items-center rounded-md bg-[var(--color-surface-2)] text-base leading-none hover:bg-[var(--color-border)]"
                              aria-label="Sumar"
                            >
                              +
                            </button>
                            <span className="ml-auto font-display text-lg leading-none">
                              {formatMXN(p.price * line.quantity)}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => remove(line.id)}
                          className="self-start text-lg leading-none text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
                          aria-label={`Quitar ${p.name}`}
                        >
                          ×
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <footer className="border-t border-[var(--color-border)] px-6 py-5">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-sm uppercase tracking-[0.15em] text-[var(--color-muted)]">
                  Total
                </span>
                <span className="font-display text-3xl leading-none">
                  {formatMXN(total)}
                </span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={items.length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-3.5 font-bold uppercase tracking-[0.08em] text-[var(--color-bg)] transition-colors hover:bg-[#b8ff3a] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.52-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                Pedir por WhatsApp
              </button>
              <p className="mt-3 text-center text-[11px] text-[var(--color-muted)]">
                Te llevamos a WhatsApp con tu pedido prellenado.
              </p>
            </footer>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
