"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEnterMedhaverse } from "@/context/EnterMedhaverseContext";
import EnterMedhaverseButton from "./EnterMedhaverseButton";
import MagneticButton from "./motion/MagneticButton";
import { isDemoMode } from "@/lib/demoMode";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#product", label: "Product" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#work", label: "Work" },
];

export default function Header() {
  const pathname = usePathname();
  const { play } = useEnterMedhaverse();
  const isInsideVerse = pathname === "/verse";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || open
            ? "bg-space-black/75 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group" onClick={() => setOpen(false)}>
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-primary/30 blur-md group-hover:bg-premium-gold/30 transition-colors" />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="relative w-6 h-6 text-white"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </span>
            <span className="text-sm md:text-base font-bold tracking-[0.2em] text-white uppercase">
              {isInsideVerse
                ? isDemoMode
                  ? "Work"
                  : "Medha Verse"
                : isDemoMode
                  ? "Demo"
                  : "Medhaverse"}
            </span>
          </Link>

          {isInsideVerse ? (
            <Link
              href="/"
              className="text-sm font-medium text-text-secondary hover:text-white transition-colors"
            >
              ← Back to Home
            </Link>
          ) : (
            <>
              <nav className="hidden lg:flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative text-sm font-medium text-text-secondary hover:text-white transition-colors group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-0 bg-premium-gold transition-all duration-300 group-hover:w-full" />
                  </Link>
                ))}
              </nav>

              <div className="hidden lg:block">
                <MagneticButton>
                  {isDemoMode ? (
                    <Link
                      href="/verse"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-space-black font-bold text-sm hover:bg-white/90 transition-colors"
                    >
                      View Work →
                    </Link>
                  ) : (
                    <EnterMedhaverseButton onClick={play} size="sm" />
                  )}
                </MagneticButton>
              </div>

              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="lg:hidden relative z-[60] w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                onClick={() => setOpen((v) => !v)}
              >
                <span
                  className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${
                    open ? "translate-y-2 rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-white transition-opacity duration-300 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${
                    open ? "-translate-y-2 -rotate-45" : ""
                  }`}
                />
              </button>
            </>
          )}
        </div>
      </header>

      <AnimatePresence>
        {open && !isInsideVerse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-space-black/95 backdrop-blur-2xl lg:hidden"
          >
            <motion.nav
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ delay: 0.05 }}
              className="flex flex-col items-center justify-center h-full gap-8 px-6"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-3xl font-bold tracking-tight text-white"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4">
                {isDemoMode ? (
                  <Link
                    href="/verse"
                    onClick={() => setOpen(false)}
                    className="inline-flex px-6 py-3 rounded-full bg-white text-space-black font-bold"
                  >
                    View Work
                  </Link>
                ) : (
                  <EnterMedhaverseButton
                    onClick={() => {
                      setOpen(false);
                      play();
                    }}
                    size="md"
                  />
                )}
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
