"use client";

import type { ReactNode } from "react";

interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  y?: number;
  delay?: number;
}

/** Stable wrapper — no opacity hides. Content always visible. */
export default function ScrollSection({
  children,
  className = "",
}: ScrollSectionProps) {
  return <div className={className}>{children}</div>;
}
