"use client";

import Link from "next/link";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#product", label: "Product" },
  { href: "/#capabilities", label: "Capabilities" },
  { href: "/#work", label: "Work" },
];

const CONTACT_EMAIL = "medhaverse.4.u@gmail.com";

export default function Footer() {
  const year = new Date().getFullYear();

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 pt-20 pb-10 px-6 overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-50 atmosphere" />

      <div className="max-w-[1440px] mx-auto">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <span className="text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-8 h-8"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-[0.18em] text-white uppercase">
                Medhaverse
              </span>
            </Link>
            <p className="text-xs text-white/45 tracking-wide mb-3">
              Medhaverse Innovations Pvt Ltd
            </p>
            <p className="text-text-secondary max-w-sm leading-relaxed mb-2">
              <span className="block text-premium-gold/80 font-medium mb-1">
                आ नो भद्राः क्रतवो यन्तु विश्वतः
              </span>
              Let noble ideas come to us from every direction.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">Navigation</h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-secondary hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-white/50 mb-4">Connect</h3>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li>
                <a
                  href="https://bakemytrip.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F43F5E] transition-colors"
                >
                  Bake My Trip →
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-white transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="leading-relaxed">
                D-103, 2nd Floor, West Vinod Nagar, East Delhi, Delhi-110092, New Delhi
              </li>
            </ul>
          </div>
        </div>

        <div className="overflow-hidden mb-10 select-none" aria-hidden>
          <p className="text-[clamp(3rem,14vw,10rem)] font-bold tracking-[-0.05em] leading-none text-white/[0.06] uppercase whitespace-nowrap">
            Medhaverse
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-xs text-text-secondary">
            © {year} Medhaverse Innovations Pvt Ltd. All rights reserved.
          </p>
          <button
            type="button"
            onClick={backToTop}
            className="text-xs uppercase tracking-[0.2em] text-text-secondary hover:text-primary transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
