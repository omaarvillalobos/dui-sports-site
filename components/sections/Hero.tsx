"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const headlineWords = ["VISTE", "COMO", "ENTRENAS."];

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.07,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };
  const child = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--color-border)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(900px 500px at 85% -10%, rgba(163,255,18,0.10), transparent 60%), radial-gradient(700px 400px at -10% 110%, rgba(163,255,18,0.05), transparent 60%), linear-gradient(180deg, #0f0f0f 0%, #050505 100%)",
        }}
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col"
        >
          <motion.p
            variants={child}
            className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[var(--color-accent)]"
          >
            NEW DROP · 2026
          </motion.p>

          <h1 className="font-display text-7xl uppercase leading-[0.92] tracking-tight sm:text-8xl lg:text-[8.5rem]">
            {headlineWords.map((w, i) => (
              <motion.span
                key={w + i}
                variants={child}
                className="mr-3 inline-block"
              >
                {i === 2 ? <span className="text-[var(--color-accent)]">{w}</span> : w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            variants={child}
            className="mt-6 max-w-[40ch] text-base text-[var(--color-muted)] sm:text-lg"
          >
            Streetwear y gymwear inspirado en las marcas que te gustan.
            Envíos a CDMX y Puebla.
          </motion.p>

          <motion.div variants={child} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#playeras"
              className="inline-flex items-center justify-center rounded-full bg-[var(--color-accent)] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-[var(--color-bg)] transition-colors hover:bg-[#b8ff3a]"
            >
              Ver catálogo
            </a>
            <a
              href="#hoodies"
              className="inline-flex items-center justify-center rounded-full border border-[var(--color-border)] bg-transparent px-6 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-[var(--color-text)] transition-colors hover:border-[var(--color-text)]"
            >
              Hoodies destacados
            </a>
          </motion.div>

          <motion.div
            variants={child}
            className="mt-12 grid grid-cols-3 gap-6 border-t border-[var(--color-border)] pt-6"
          >
            <div className="flex flex-col">
              <span className="font-display text-3xl leading-none">17</span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Modelos
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl leading-none">$300+</span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Desde
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl leading-none">MX</span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
                Envíos
              </span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as const, delay: 0.15 }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-black"
        >
          <Image
            src="/images/playera-alas-rosas.jpeg"
            alt="Playera negra con alas rosas y cruz gótica — destacado del catálogo DUI Sports"
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            priority
            className="object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 to-transparent p-5">
            <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Destacado
            </span>
            <span className="font-display text-xl text-[var(--color-accent)]">
              $300
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
