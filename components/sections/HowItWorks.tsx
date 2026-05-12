"use client";

import { motion } from "motion/react";

const STEPS = [
  {
    n: "01",
    title: "Elige tu look",
    body: "Recorre el catálogo y arma tu carrito con todas las piezas que quieras.",
  },
  {
    n: "02",
    title: "Manda tu pedido",
    body: "Confirma tu carrito y te llevamos directo a WhatsApp con todo prellenado.",
  },
  {
    n: "03",
    title: "Te llega a tu casa",
    body: "Coordinamos envío a CDMX o Puebla. Entrega en 2–4 días hábiles.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-12"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Proceso
          </p>
          <h2 className="mt-1 font-display text-5xl uppercase leading-none tracking-tight sm:text-6xl">
            Cómo pedir
          </h2>
        </motion.header>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.12 } },
          }}
          className="grid gap-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[var(--color-border)]"
        >
          {STEPS.map((s) => (
            <motion.li
              key={s.n}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="flex flex-col gap-3 md:px-8"
            >
              <span className="font-display text-7xl leading-none text-[var(--color-accent)]">
                {s.n}
              </span>
              <h3 className="font-display text-2xl uppercase tracking-tight">
                {s.title}
              </h3>
              <p className="max-w-[34ch] text-sm text-[var(--color-muted)]">
                {s.body}
              </p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
