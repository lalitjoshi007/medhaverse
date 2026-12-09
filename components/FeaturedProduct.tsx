"use client";

import Image from "next/image";
import { featuredProduct } from "@/data/verseWork";
import MagneticButton from "./motion/MagneticButton";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Leonardo feature-stage: full-bleed product world.
 * Sticky visual + scrolling copy — one product, one job.
 */
export default function FeaturedProduct() {
  const item = featuredProduct;

  return (
    <section id="product" className="relative bg-black">
      {/* Tall opening title band */}
      <div className="relative px-6 pt-24 md:pt-32 pb-10 md:pb-14 max-w-[1440px] mx-auto">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <p className="type-eyebrow mb-0">Our product</p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F43F5E]/40 bg-[#F43F5E]/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F43F5E]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F43F5E]" />
            Live
          </span>
        </div>
        <h2 className="type-section text-[clamp(2.5rem,8vw,6.5rem)] text-white leading-[0.9]">
          Bake My Trip
        </h2>
        <p className="mt-5 max-w-xl text-text-secondary text-base md:text-lg normal-case tracking-normal font-normal">
          The web app we ship and own — not a client site.
        </p>
      </div>

      {/* Sticky stage */}
      <div className="relative lg:grid lg:grid-cols-12 lg:min-h-[140vh]">
        <div className="lg:col-span-7 relative lg:sticky lg:top-0 lg:h-[100svh] overflow-hidden">
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block h-[56vw] min-h-[320px] max-h-[520px] lg:h-full lg:max-h-none lg:min-h-0"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#F43F5E]/35 via-[#12080c] to-black" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_30%,rgba(244,63,94,0.35),transparent_55%)]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8">
              <div className="relative w-[32%] max-w-[180px] min-w-[110px] aspect-square transition-transform duration-500 group-hover:scale-105">
                {item.iconPath && (
                  <Image
                    src={`${basePath}${item.iconPath}`}
                    alt={item.name}
                    fill
                    unoptimized
                    priority
                    className="object-contain drop-shadow-[0_24px_48px_rgba(244,63,94,0.45)]"
                  />
                )}
              </div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-white/50">
                bakemytrip.in
              </p>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-black via-black/70 to-transparent">
              <p className="text-[10px] uppercase tracking-[0.28em] text-white/40 mb-2">
                Flagship · Web app
              </p>
              <p className="text-lg font-semibold text-white group-hover:text-[#F43F5E] transition-colors">
                Launch app →
              </p>
            </div>
          </a>
        </div>

        <div className="lg:col-span-5 px-6 md:px-10 lg:px-14 py-14 lg:py-28 flex flex-col justify-center gap-16 md:gap-24">
          <div>
            <p className="text-sm font-medium text-[#F43F5E] mb-4 tracking-wide">{item.tagline}</p>
            <p className="text-white/75 text-lg md:text-xl leading-relaxed">{item.description}</p>
          </div>

          {item.features && (
            <ul className="space-y-0 border-t border-white/10">
              {item.features.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-4 py-5 border-b border-white/10 text-base text-white/85"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F43F5E] shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <MagneticButton>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#F43F5E] text-white font-semibold text-sm tracking-wide hover:bg-[#e11d48] transition-colors"
            >
              Open Bake My Trip
              <span aria-hidden>→</span>
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
