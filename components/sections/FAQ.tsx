"use client";

import { motion } from "motion/react";

const ITEMS: { q: string; a: string }[] = [
  {
    q: "¿Cuánto tarda mi envío?",
    a: "A CDMX entre 2 y 3 días hábiles, a Puebla entre 3 y 4 días hábiles. Te mandamos guía de rastreo en cuanto sale tu pedido.",
  },
  {
    q: "¿Qué formas de pago aceptan?",
    a: "Transferencia bancaria, depósito en OXXO y pago contra entrega en zonas seleccionadas. Apartado con 50%, el resto al recibir.",
  },
  {
    q: "¿Hacen cambios o devoluciones?",
    a: "Sí. Dentro de los 7 días naturales después de recibir tu pedido, siempre que la prenda esté sin uso y con sus etiquetas originales.",
  },
  {
    q: "¿Cómo sé qué talla pedir?",
    a: "Mándanos tu peso y estatura por WhatsApp y te recomendamos la talla. Si dudas entre dos, vamos por la grande — los fits son oversize.",
  },
  {
    q: "¿Tienen tienda física?",
    a: "Por ahora solo online. Envíos directos a tu casa en CDMX y Puebla.",
  },
  {
    q: "¿Mandan a otras ciudades?",
    a: "Sí, cotizamos por WhatsApp en menos de 5 minutos. Mándanos tu CP.",
  },
];

const Chevron = () => (
  <svg
    className="chevron transition-transform duration-300"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export function FAQ() {
  return (
    <section className="border-t border-[var(--color-border)] py-24">
      <div className="mx-auto max-w-3xl px-6">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
          className="mb-10"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--color-muted)]">
            FAQ
          </p>
          <h2 className="mt-1 font-display text-5xl uppercase leading-none tracking-tight sm:text-6xl">
            Preguntas frecuentes
          </h2>
        </motion.header>

        <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {ITEMS.map((it) => (
            <details key={it.q} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-6 py-5 text-left">
                <span className="text-[15px] font-semibold leading-snug">
                  {it.q}
                </span>
                <span className="shrink-0 text-[var(--color-accent)]">
                  <Chevron />
                </span>
              </summary>
              <p className="pb-5 pr-12 text-sm leading-relaxed text-[var(--color-muted)]">
                {it.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
