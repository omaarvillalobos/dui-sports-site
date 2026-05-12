"use client";

import { motion, useReducedMotion } from "motion/react";

const ITEMS = [
  "ENVÍOS A CDMX",
  "ENVÍOS A PUEBLA",
  "NUEVOS DROPS CADA MES",
  "WHATSAPP +52 777 460 8675",
];

function Row({ reverse = false }: { reverse?: boolean }) {
  const reduce = useReducedMotion();
  const text = ITEMS.join("  ·  ");
  const repeated = `${text}  ·  ${text}  ·  ${text}  ·  ${text}`;

  return (
    <div className="flex w-full overflow-hidden">
      <motion.div
        className="flex shrink-0 whitespace-nowrap"
        animate={
          reduce
            ? undefined
            : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }
        }
        transition={{
          duration: 38,
          ease: "linear",
          repeat: Infinity,
        }}
        aria-hidden
      >
        <span className="px-4 font-display text-2xl uppercase tracking-[0.12em] text-[var(--color-text)]">
          {repeated}
        </span>
        <span className="px-4 font-display text-2xl uppercase tracking-[0.12em] text-[var(--color-text)]">
          {repeated}
        </span>
      </motion.div>
    </div>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Información de envíos y contacto"
      className="border-y border-[var(--color-border)] bg-black py-3"
    >
      <Row />
    </section>
  );
}
