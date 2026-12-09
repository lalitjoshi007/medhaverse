"use client";

import Image from "next/image";
import Link from "next/link";
import { products, websites } from "@/data/verseWork";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

type WorkItem = (typeof websites)[number] | (typeof products)[number];

function WorkCard({ item, label }: { item: WorkItem; label: string }) {
  const external = item.href.startsWith("http");
  const accent =
    item.color === "amber"
      ? "#F43F5E"
      : item.color === "emerald"
        ? "#34D399"
        : item.color === "cyan"
          ? "#22D3EE"
          : item.color === "violet"
            ? "#A78BFA"
            : "#7C8CFF";

  const inner = (
    <article className="group h-full rounded-2xl border border-white/10 bg-[#0a0a10] p-5 md:p-6 hover:border-white/20 transition-colors">
      <div className="flex items-center gap-4 mb-5">
        <div
          className="relative w-14 h-14 md:w-16 md:h-16 rounded-xl border border-white/10 flex items-center justify-center shrink-0 overflow-hidden bg-white/[0.04]"
          style={{ boxShadow: `inset 0 0 0 1px ${accent}22` }}
        >
          {item.iconPath ? (
            <Image
              src={`${basePath}${item.iconPath}`}
              alt={item.name}
              width={56}
              height={56}
              unoptimized
              className="object-contain w-full h-full p-1.5"
            />
          ) : (
            <span className="text-xl font-bold text-white/70">{item.name.charAt(0)}</span>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.26em] text-white/40 mb-1">{label}</p>
          <h3 className="text-lg md:text-xl font-bold text-white tracking-tight truncate">
            {item.name}
          </h3>
        </div>
      </div>

      <p className="text-sm text-white/65 mb-2 leading-snug">{item.tagline}</p>
      <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-5">
        {item.description}
      </p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 group-hover:text-white transition-colors">
        {external ? "Visit site" : "Explore"}
        <span aria-hidden>→</span>
      </span>
    </article>
  );

  if (external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className="block h-full">
        {inner}
      </a>
    );
  }

  return (
    <Link href={item.href} className="block h-full">
      {inner}
    </Link>
  );
}

export default function Products() {
  return (
    <section id="work" className="relative bg-black py-20 md:py-28 px-6 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {products.length > 0 && (
          <div className="mb-16 md:mb-20">
            <p className="type-eyebrow mb-3">Also in the Verse</p>
            <h2 className="type-section text-[clamp(2rem,5.5vw,3.75rem)] text-white mb-3">
              More products
            </h2>
            <p className="text-text-secondary text-sm md:text-base max-w-lg mb-8 md:mb-10 normal-case tracking-normal font-normal">
              Product work beyond Bake My Trip.
            </p>
            <div
              className={`grid gap-4 md:gap-5 ${
                products.length === 1
                  ? "max-w-xl"
                  : "sm:grid-cols-2 lg:grid-cols-3"
              }`}
            >
              {products.map((item) => (
                <WorkCard key={item.id} item={item} label="Product" />
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="type-eyebrow mb-3">Websites &amp; normal work</p>
          <h2 className="type-section text-[clamp(2rem,5.5vw,3.75rem)] text-white mb-3">
            Sites we craft
          </h2>
          <p className="text-text-secondary text-sm md:text-base max-w-lg mb-8 md:mb-10 normal-case tracking-normal font-normal">
            Brand sites and everyday web work — not our core product.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {websites.map((item) => (
              <WorkCard key={item.id} item={item} label="Website" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
