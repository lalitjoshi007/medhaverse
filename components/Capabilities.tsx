"use client";

/**
 * Mobile: horizontal left→right card rail (less vertical scroll).
 * Desktop: full alternating chapters.
 */

const capabilities = [
  {
    id: "ai",
    label: "Artificial Intelligence",
    title: "Build with intelligence without limits",
    description:
      "Integrating LLMs and generative agents into your core product — from conversational interfaces to intelligent automation that compounds over time.",
    accent: "#9D7CFF",
    points: ["LLM & agent integrations", "Generative product features", "Cognitive UX patterns"],
  },
  {
    id: "saas",
    label: "SaaS Platforms",
    title: "Ship platforms built to scale",
    description:
      "Custom multi-tenant platforms with billing, identity, tenancy, and the operational backbone modern products need.",
    accent: "#7C8CFF",
    points: ["Multi-tenant architecture", "Subscription systems", "Admin & ops tooling"],
  },
  {
    id: "web",
    label: "Web Experiences",
    title: "Bring brands into motion",
    description:
      "Cinematic, AI-aware websites — storytelling that still converts and performs.",
    accent: "#C4A574",
    points: ["Cinematic marketing sites", "Motion & interaction", "Performance-first delivery"],
  },
  {
    id: "arch",
    label: "Architecture",
    title: "Elevate systems at any scale",
    description:
      "Distributed systems optimized for performance and cost — resilient infrastructure that grows with ambition.",
    accent: "#9AA8FF",
    points: ["Distributed design", "Cost-aware scaling", "Cloud-native patterns"],
  },
  {
    id: "data",
    label: "Data Intelligence",
    title: "Turn signals into decisions",
    description:
      "Cognitive analytics and insight pipelines that give teams and products clarity.",
    accent: "#6B5CE7",
    points: ["Analytics platforms", "Insight pipelines", "Decision support"],
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className="relative bg-black overflow-hidden">
      <div className="px-6 pt-16 md:pt-28 pb-6 md:pb-12 max-w-[1440px] mx-auto">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="type-eyebrow mb-4">Capabilities</p>
            <h2 className="type-section text-[clamp(1.75rem,5.5vw,4.25rem)] text-white max-w-4xl">
              Full-cycle engineering for the intelligent age
            </h2>
            <p className="mt-4 text-text-secondary text-sm md:text-lg max-w-xl normal-case tracking-normal font-normal">
              We don&apos;t just build software — we architect ecosystems that thrive.
            </p>
          </div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-white/35 shrink-0 pb-1 lg:hidden">
            Swipe →
          </p>
        </div>
      </div>

      {/* Mobile / tablet: horizontal rail */}
      <div className="lg:hidden overflow-x-auto snap-x snap-mandatory pb-10 -mx-0">
        <div className="flex gap-3 px-6 min-w-min">
          {capabilities.map((cap) => (
            <article
              key={cap.id}
              className="snap-center shrink-0 w-[85vw] max-w-[360px] rounded-2xl border border-white/10 overflow-hidden bg-[#0a0a10]"
            >
              <div
                className="h-28 relative"
                style={{
                  background: `
                    radial-gradient(circle at 30% 40%, ${cap.accent}55, transparent 55%),
                    linear-gradient(160deg, #12121a, #000)
                  `,
                }}
              >
                <p className="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.28em] text-white/50">
                  {cap.label}
                </p>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white tracking-tight leading-snug mb-3">
                  {cap.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed mb-4 line-clamp-3">
                  {cap.description}
                </p>
                <ul className="space-y-2">
                  {cap.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-xs text-white/75">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ background: cap.accent }}
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Desktop: stacked chapters */}
      <div className="hidden lg:flex lg:flex-col">
        {capabilities.map((cap, i) => {
          const flip = i % 2 === 1;
          return (
            <article
              key={cap.id}
              className="border-t border-white/10 min-h-[70svh] grid grid-cols-2"
            >
              <div
                className={`relative flex flex-col justify-center px-12 xl:px-16 py-20 ${
                  flip ? "order-2" : ""
                }`}
              >
                <p
                  className="text-[10px] uppercase tracking-[0.3em] mb-5"
                  style={{ color: cap.accent }}
                >
                  {cap.label}
                </p>
                <h3 className="text-4xl xl:text-5xl font-bold text-white tracking-tight leading-[1.05] mb-6 max-w-lg">
                  {cap.title}
                </h3>
                <p className="text-text-secondary text-lg leading-relaxed mb-8 max-w-md">
                  {cap.description}
                </p>
                <ul className="space-y-3">
                  {cap.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-white/80">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ background: cap.accent }}
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`relative min-h-full overflow-hidden ${flip ? "order-1" : ""}`}>
                <div
                  className="absolute inset-0"
                  style={{
                    background: `
                      radial-gradient(circle at ${flip ? "70%" : "30%"} 40%, ${cap.accent}44, transparent 50%),
                      radial-gradient(circle at 60% 80%, rgba(196,165,116,0.12), transparent 45%),
                      linear-gradient(160deg, #0c0c14, #000)
                    `,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-[55%] max-w-[280px] aspect-square rounded-full border"
                    style={{ borderColor: `${cap.accent}55` }}
                  />
                  <div
                    className="absolute w-[28%] max-w-[140px] aspect-square rounded-full"
                    style={{
                      background: `radial-gradient(circle, ${cap.accent}77, transparent 70%)`,
                    }}
                  />
                  <p className="absolute bottom-8 left-8 right-8 text-xs uppercase tracking-[0.28em] text-white/40">
                    Medhaverse · {cap.label}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
