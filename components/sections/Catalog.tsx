"use client";

import { motion } from "motion/react";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  getProductsByCategory,
  type Category,
} from "@/lib/products";
import { formatMXN } from "@/lib/format";

function CategorySection({ cat }: { cat: Category }) {
  const meta = CATEGORY_META[cat];
  const items = getProductsByCategory(cat);

  return (
    <section id={cat} className="mb-20 scroll-mt-24">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-border)] pb-4"
      >
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Categoría
          </p>
          <h2 className="mt-1 font-display text-5xl uppercase leading-none tracking-tight">
            {meta.label}
          </h2>
        </div>
        <p className="text-sm text-[var(--color-muted)]">
          Desde{" "}
          <strong className="font-display text-xl text-[var(--color-text)]">
            {formatMXN(meta.priceFrom)}
          </strong>
        </p>
      </motion.header>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
        }}
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5"
      >
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </motion.div>
    </section>
  );
}

export function Catalog() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      {CATEGORY_ORDER.map((c) => (
        <CategorySection key={c} cat={c} />
      ))}
    </div>
  );
}
