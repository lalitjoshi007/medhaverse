"use client";

import ScrollSection from "@/components/motion/ScrollSection";
import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  once?: boolean;
  amount?: number;
}

/** Compatibility wrapper — delegates to GSAP ScrollSection. */
export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  return (
    <ScrollSection className={className} delay={delay}>
      {children}
    </ScrollSection>
  );
}
