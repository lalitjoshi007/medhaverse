"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useEnterMedhaverse } from "@/context/EnterMedhaverseContext";
import EnterMedhaverseButton from "./EnterMedhaverseButton";
import { useReducedMotion } from "./motion/useReducedMotion";
import { isDemoMode } from "@/lib/demoMode";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Evolute-style opening: living figure + layered brand.
 * Robot breathes, LEDs pulse, ambient haze drifts — feels alive.
 */
export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLParagraphElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLElement>(null);
  const { play } = useEnterMedhaverse();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    let destroyed = false;
    let ctx: { revert: () => void } | undefined;
    let cleanupMove: (() => void) | undefined;

    const run = async () => {
      const gsap = (await import("gsap")).default;
      const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
      gsap.registerPlugin(ScrollTrigger);
      if (destroyed) return;

      ctx = gsap.context(() => {
        gsap.to(figureRef.current, {
          y: -10,
          duration: 3.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.to(figureRef.current, {
          scale: 1.025,
          duration: 4.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        const journey = gsap.timeline({
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        });

        journey
          .to(visualRef.current, { scale: 1.28, ease: "none", duration: 1 }, 0)
          .to(logoRef.current, { scale: 0.9, y: -36, ease: "none", duration: 1 }, 0)
          .to(scrollHintRef.current, { autoAlpha: 0, duration: 0.2 }, 0);
      }, rootRef);

      const onMove = (e: MouseEvent) => {
        if (!figureRef.current) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 16;
        const y = (e.clientY / window.innerHeight - 0.5) * 8;
        figureRef.current.style.translate = `${x}px ${y}px`;
      };
      window.addEventListener("mousemove", onMove, { passive: true });
      cleanupMove = () => window.removeEventListener("mousemove", onMove);
    };

    run();

    return () => {
      destroyed = true;
      ctx?.revert();
      cleanupMove?.();
    };
  }, [reduced]);

  return (
    <>
      <section
        ref={rootRef}
        className="relative h-[115vh] md:h-[150vh] lg:h-[165vh]"
        aria-label="Medhaverse opening"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-black">
          <div
            ref={visualRef}
            className="absolute inset-0 z-0 origin-center will-change-transform"
          >
            {/* Living figure stage */}
            <div
              ref={figureRef}
              className="absolute inset-[-4%] will-change-transform transition-[translate] duration-300 ease-out"
            >
              <Image
                src={`${basePath}/hero/medhaverse-cinematic.jpg`}
                alt=""
                fill
                priority
                unoptimized
                className="object-cover object-[center_18%] md:object-[center_22%] hero-figure-alive"
                sizes="100vw"
              />
            </div>

            {/* Amber “LED / energy” pulses — robot doing work */}
            {!reduced && (
              <>
                <span className="hero-led hero-led-a" aria-hidden />
                <span className="hero-led hero-led-b" aria-hidden />
                <span className="hero-led hero-led-c" aria-hidden />
                <span className="hero-scan" aria-hidden />
                <span className="hero-haze" aria-hidden />
              </>
            )}

            {/* Light vignette — keep figure readable, not crushed to black */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75 pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.35)_100%)] pointer-events-none" />
          </div>

          {/* Layered brand — evolute style depth */}
          <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6 pointer-events-none">
            <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-white/50">
              Intelligence · Beyond boundaries
            </p>
            <p
              ref={logoRef}
              className="type-display text-fluid-brand text-white text-center pr-1 will-change-transform drop-shadow-[0_12px_48px_rgba(0,0,0,0.75)]"
            >
              Medhaverse
            </p>
            <p className="mt-5 max-w-md text-center text-sm md:text-base text-white/55 normal-case tracking-normal font-normal">
              Ancient wisdom. Artificial intelligence. One living system.
            </p>
          </div>

          <div
            ref={scrollHintRef}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40 pointer-events-none"
          >
            <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
            <span className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent animate-scroll-hint" />
          </div>
        </div>
      </section>

      <section ref={afterRef} className="relative z-10 -mt-[4vh] px-6 pb-16 md:pb-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="type-section text-fluid-3xl text-white mb-4 max-w-2xl">
            Intelligence Beyond{" "}
            <span className="text-primary">Boundaries.</span>
          </h1>
          <p className="text-[15px] md:text-lg text-text-secondary max-w-lg leading-relaxed mb-8 font-normal tracking-normal normal-case">
            Where ancient wisdom meets artificial intelligence to engineer the future.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {isDemoMode ? (
              <Link
                href="/verse"
                className="inline-flex items-center px-5 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-white/90 transition-colors"
              >
                Explore Medhaverse
              </Link>
            ) : (
              <EnterMedhaverseButton onClick={play} size="sm" />
            )}
            <a
              href="#product"
              className="inline-flex items-center px-5 py-2.5 rounded-full border border-white/15 text-white text-sm font-medium hover:border-[#F43F5E]/50 transition-colors"
            >
              Bake My Trip →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
