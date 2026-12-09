"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const STAR_COUNT = 12;

function MedhaHindiGlow() {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.span
      className="relative inline-block cursor-default select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {Array.from({ length: STAR_COUNT }).map((_, i) => {
        const angle = (i / STAR_COUNT) * Math.PI * 2 + (i % 2) * 0.5;
        const dist = 70 + (i % 3) * 25;
        const x = Math.cos(angle) * dist;
        const y = Math.sin(angle) * dist;
        return (
          <motion.span
            key={i}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 flex items-center justify-center pointer-events-none"
            initial={false}
            animate={
              hovered
                ? {
                    opacity: 0.85,
                    scale: 1,
                    x,
                    y,
                    transition: {
                      duration: 0.45,
                      delay: i * 0.035,
                      ease: [0.25, 0.46, 0.45, 0.94],
                    },
                  }
                : { opacity: 0, scale: 0, x: 0, y: 0, transition: { duration: 0.25 } }
            }
          >
            <span
              className={`w-1.5 h-1.5 rounded-full bg-premium-gold shrink-0 ${
                hovered ? "animate-medha-star-twinkle" : ""
              }`}
              style={{
                boxShadow: "0 0 10px rgba(212,175,55,0.9), 0 0 20px rgba(157,124,255,0.5)",
                ...(hovered && { animationDelay: `${i * 0.12}s` }),
              }}
            />
          </motion.span>
        );
      })}
      <motion.span
        className="relative z-10 inline-block text-[clamp(5rem,16vw,9rem)] font-bold leading-none"
        animate={{
          color: hovered ? "rgba(157, 124, 255, 0.95)" : "rgba(107, 92, 231, 0.32)",
          textShadow: hovered
            ? "0 0 24px rgba(212,175,55,0.55), 0 0 48px rgba(157,124,255,0.45)"
            : "none",
          scale: hovered ? 1.02 : 1,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        मेधा
      </motion.span>
    </motion.span>
  );
}

const chapters = [
  {
    index: "01",
    title: "Ancient Sanskrit Knowledge",
    body: "Fundamental principles of logic and cognitive flow — the root of Medha.",
  },
  {
    index: "02",
    title: "Scientific Thinking",
    body: "Rigorous methodology and evidence-based reasoning applied to every system we build.",
  },
  {
    index: "03",
    title: "Modern AI Systems",
    body: "Scalable ecosystems that serve humanity — intelligence engineered with intention.",
  },
];

/** Leonardo-style manifesto: one big idea, then horizontal story panels. */
export default function About() {
  return (
    <section id="about" className="relative overflow-hidden">
      {/* Scene 1 — centered manifesto */}
      <div className="relative min-h-0 md:min-h-[75svh] flex flex-col items-center justify-center px-6 py-16 md:py-24 text-center">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 45%, rgba(124,140,255,0.12), transparent 65%)",
          }}
        />
        <p className="type-eyebrow mb-8 relative">The Medhaverse Concept</p>
        <div className="mb-10 relative">
          <MedhaHindiGlow />
        </div>
        <h2 className="type-section text-[clamp(2rem,6vw,4.5rem)] text-white max-w-4xl mb-6 relative">
          Intelligence rooted in wisdom.
          <span className="block text-white/40">Scale without limits.</span>
        </h2>
        <p className="text-text-secondary text-base md:text-lg leading-relaxed max-w-2xl relative normal-case tracking-normal font-normal">
          <strong className="text-white font-semibold">Medha</strong> — Sanskrit wisdom at the core
          of intelligence. <strong className="text-white font-semibold">Verse</strong> — the infinite
          scale of technology. We bridge both worlds.
        </p>
      </div>

      {/* Scene 2 — dual definition bands */}
      <div className="border-y border-white/10">
        <div className="grid md:grid-cols-2">
          <div className="px-8 md:px-14 py-16 md:py-24 border-b md:border-b-0 md:border-r border-white/10 bg-white/[0.015]">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4">Medha</p>
            <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              Intelligence
            </h3>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-md">
              Ancient cognitive frameworks applied to neural architectures and algorithmic logic.
            </p>
          </div>
          <div className="px-8 md:px-14 py-16 md:py-24 bg-premium-gold/[0.03]">
            <p className="text-[10px] uppercase tracking-[0.3em] text-premium-gold mb-4">Verse</p>
            <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-4">
              Universe
            </h3>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-md">
              Distributed, infinitely scalable cloud ecosystems designed for the next era of
              connectivity.
            </p>
          </div>
        </div>
      </div>

      {/* Foundations — compact filled grid, no empty tall boxes */}
      <div className="py-16 md:py-24 px-6">
        <div className="max-w-[1440px] mx-auto">
          <p className="type-eyebrow mb-8">Foundations</p>
          <div className="grid md:grid-cols-3 gap-4 md:gap-5">
            {chapters.map((c) => (
              <article
                key={c.index}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0a0a10] p-6 md:p-7"
              >
                <div
                  className="pointer-events-none absolute -right-6 -top-8 text-[7rem] md:text-[8rem] font-bold leading-none text-white/[0.04] select-none"
                  aria-hidden
                >
                  {c.index}
                </div>
                <span className="relative text-[11px] tracking-[0.3em] text-premium-gold/90">
                  {c.index}
                </span>
                <h3 className="relative mt-4 text-xl md:text-2xl font-bold text-white tracking-tight leading-snug">
                  {c.title}
                </h3>
                <p className="relative mt-3 text-sm text-white/65 leading-relaxed">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
