"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./motion/useReducedMotion";

/** Minimal cursor — updates only on move (no perpetual RAF). */
export default function CursorEffects() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    setEnabled(fine && wide && !reduced);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove("cursor-effects-active");
      return;
    }

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.documentElement.classList.add("cursor-effects-active");

    const handleMove = (e: MouseEvent) => {
      cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.classList.remove("cursor-effects-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className={`pointer-events-none fixed left-0 top-0 z-[9999] w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-difference transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      style={{ background: "#fff", willChange: "transform" }}
      aria-hidden
    />
  );
}
