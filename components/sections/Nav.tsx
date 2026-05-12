"use client";

import { Logo } from "@/components/Logo";
import { useCart, selectTotalCount } from "@/lib/cart";

const LINKS = [
  { href: "#playeras", label: "Playeras" },
  { href: "#pants", label: "Pants" },
  { href: "#shorts", label: "Shorts" },
  { href: "#hoodies", label: "Hoodies" },
  { href: "#compresion", label: "Compresión" },
];

export function Nav() {
  const open = useCart((s) => s.open);
  const count = useCart(selectTotalCount);
  const hydrated = useCart((s) => s.hydrated);
  const displayCount = hydrated ? count : 0;

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5">
        <a href="#top" className="flex items-center" aria-label="DUI Sports — inicio">
          <Logo className="text-2xl" />
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Categorías">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          onClick={open}
          aria-label={`Abrir carrito (${displayCount} ${displayCount === 1 ? "pieza" : "piezas"})`}
          className="relative grid h-10 w-10 place-items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] transition-transform hover:-translate-y-0.5"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6" />
          </svg>
          {displayCount > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-[var(--color-accent)] px-1 text-[10px] font-bold text-[var(--color-bg)]">
              {displayCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
