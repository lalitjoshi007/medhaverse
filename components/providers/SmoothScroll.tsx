"use client";

import { useEffect } from "react";
import { useReducedMotion } from "@/components/motion/useReducedMotion";

/** Smooth but lag-free Lenis + ScrollTrigger sync. */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;

    let destroyed = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let lenis: any = null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let gsap: any = null;
    let tickerFn: ((time: number) => void) | null = null;

    const boot = async () => {
      const [{ default: Lenis }, gsapMod, stMod] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (destroyed) return;

      gsap = gsapMod.default;
      const ScrollTrigger = stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 0.85,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.88,
        touchMultiplier: 1.05,
        infinite: false,
      });

      lenis.on("scroll", ScrollTrigger.update);

      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      // Catch frame spikes without rubber-banding the scroll
      gsap.ticker.lagSmoothing(400, 16);

      ScrollTrigger.refresh();
    };

    boot();

    return () => {
      destroyed = true;
      if (gsap && tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy?.();
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
