"use client";

interface TextRevealProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: "words" | "chars";
}

/** Plain visible text — no fade/hide animations. */
export default function TextReveal({
  children,
  as: Tag = "p",
  className = "",
}: TextRevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
