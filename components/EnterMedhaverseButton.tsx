"use client";

import { motion } from "framer-motion";

interface EnterMedhaverseButtonProps {
  onClick: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  demoMode?: boolean;
  compactLabel?: boolean;
}

const sizeClasses = {
  sm: "px-4 py-2 text-xs gap-1.5 sm:px-5 sm:py-2.5 sm:text-sm sm:gap-2",
  md: "px-7 py-3.5 text-sm gap-2",
  lg: "px-8 py-4 text-base gap-3",
};

export default function EnterMedhaverseButton({
  onClick,
  size = "md",
  className = "",
  demoMode = false,
  compactLabel = false,
}: EnterMedhaverseButtonProps) {
  const hideBranding = demoMode || compactLabel;
  // Full spelling — never truncate “Medhaverse”
  const label = hideBranding ? "Enter" : "Enter Medhaverse";

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Enter Medhaverse"
      className={`enter-medhaverse-btn relative inline-flex items-center justify-center rounded-full font-semibold tracking-wide ${sizeClasses[size]} ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Shine clipped separately so label never gets cut off */}
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full" aria-hidden>
        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/10 via-white/5 to-primary/10 animate-enter-btn-shine" />
      </span>
      {!hideBranding && (
        <span className="relative z-10 text-primary/90 text-sm sm:text-base leading-none shrink-0" aria-hidden>
          ॐ
        </span>
      )}
      <span className="relative z-10 text-white whitespace-nowrap">{label}</span>
      <span className="relative z-10 text-white/50 text-xs sm:text-sm shrink-0">→</span>
    </motion.button>
  );
}
