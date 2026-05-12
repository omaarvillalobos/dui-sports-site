"use client";

import { motion } from "motion/react";

const CITIES = [
  {
    name: "CDMX",
    eta: "2–3 días hábiles",
    sub: "Envío seguro · cobertura total Ciudad de México",
  },
  {
    name: "Puebla",
    eta: "3–4 días hábiles",
    sub: "Envío seguro · zona metropolitana",
  },
];

export function Shipping() {
  return (
    <section className="border-t border-[var(--color-border)] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-12"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-muted)]">
            Cobertura
          </p>
          <h2 className="mt-1 font-display text-5xl uppercase leading-none tracking-tight sm:text-6xl">
            Llegamos a ti
          </h2>
        </motion.header>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid gap-4 md:grid-cols-2"
        >
          {CITIES.map((c) => (
            <motion.div
              key={c.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 lg:p-10"
            >
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-1 bg-[var(--color-accent)]"
              />
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-muted)]">
                Ciudad
              </p>
              <h3 className="mt-2 font-display text-6xl uppercase leading-none tracking-tight lg:text-7xl">
                {c.name}
              </h3>
              <p className="mt-5 font-display text-xl text-[var(--color-accent)]">
                {c.eta}
              </p>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{c.sub}</p>
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-8 text-sm text-[var(--color-muted)]">
          ¿Estás fuera de estas zonas?{" "}
          <a
            href="https://wa.me/527774608675?text=Hola%20DUI%20Sports%2C%20quiero%20cotizar%20env%C3%ADo%20a%20otra%20ciudad"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--color-accent)] underline decoration-transparent underline-offset-4 transition-colors hover:decoration-[var(--color-accent)]"
          >
            Mándanos WhatsApp y cotizamos.
          </a>
        </p>
      </div>
    </section>
  );
}
