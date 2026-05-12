"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { formatMXN } from "@/lib/format";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-accent)]"
    >
      <div className="relative aspect-square overflow-hidden bg-black">
        <span className="absolute top-3 left-3 z-10 inline-flex items-center rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
          {product.category}
        </span>
        <Image
          src={product.image}
          alt={product.name}
          width={800}
          height={800}
          loading="lazy"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="text-[15px] font-semibold leading-tight text-[var(--color-text)]">
          {product.name}
        </h3>

        <div className="mt-auto flex items-center justify-between">
          <span className="font-display text-2xl leading-none tracking-tight text-[var(--color-text)]">
            {formatMXN(product.price)}
          </span>

          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.96 }}
            animate={added ? { scale: [1, 1.08, 1] } : { scale: 1 }}
            transition={{ duration: 0.2 }}
            className={`rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors ${
              added
                ? "bg-[var(--color-text)] text-[var(--color-bg)]"
                : "bg-[var(--color-accent)] text-[var(--color-bg)] hover:bg-[#b8ff3a]"
            }`}
            aria-label={`Agregar ${product.name}`}
          >
            {added ? "✓ Agregado" : "Agregar"}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
