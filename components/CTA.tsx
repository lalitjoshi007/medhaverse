"use client";

import MagneticButton from "./motion/MagneticButton";

const CONTACT_EMAIL = "medhaverse.4.u@gmail.com";

/** Leonardo closing frame — oversized type, one CTA, atmospheric void. */
export default function CTA() {
  return (
    <section id="cta" className="relative min-h-0 md:min-h-[70svh] flex items-center overflow-hidden px-6 py-16 md:py-24">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,140,255,0.14), transparent 60%)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="relative max-w-[1440px] mx-auto w-full text-center">
        <p className="type-eyebrow mb-8">Begin</p>
        <h2 className="type-section text-[clamp(2.5rem,9vw,7rem)] text-white mb-8 max-w-5xl mx-auto leading-[0.92]">
          Let&apos;s build the future of intelligence
        </h2>
        <p className="text-text-secondary text-base md:text-lg mb-12 max-w-xl mx-auto normal-case tracking-normal font-normal">
          Ready to engineer something extraordinary? Tell us what you&apos;re building.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <MagneticButton>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Request%20Demo%20-%20Medhaverse`}
              className="inline-flex px-10 py-4 rounded-full bg-white text-black font-semibold text-sm tracking-wide hover:bg-white/90 transition-colors"
            >
              Request Demo
            </a>
          </MagneticButton>
          <a
            href="#product"
            className="inline-flex px-8 py-4 rounded-full border border-white/15 text-white/80 text-sm font-medium hover:border-white/35 hover:text-white transition-colors"
          >
            See Bake My Trip
          </a>
        </div>
      </div>
    </section>
  );
}
