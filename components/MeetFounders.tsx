"use client";

import Image from "next/image";
import { useState } from "react";
import TextReveal from "./motion/TextReveal";
import ScrollSection from "./motion/ScrollSection";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const getImageSrc = (path: string) => (path ? `${basePath}${path}` : "");

const founders = [
  {
    name: "Manish Joshi",
    role: "Managing Director",
    description:
      "Leading Medhaverse's vision to bridge ancient wisdom with cutting-edge technology. Driving strategy and growth for intelligent, scalable platforms.",
    image: "/founders/manish-joshi.png",
    initials: "MJ",
    hidden: true,
  },
  {
    name: "Lalit Joshi",
    role: "Chief Technical Officer",
    description:
      "Architecting the technical foundation of Medhaverse. Spearheading AI solutions, scalable systems, and the fusion of cognitive science with modern engineering.",
    image: "/founders/lalit-joshi.png",
    initials: "LJ",
  },
];

function FounderAvatar({
  imagePath,
  initials,
  name,
}: {
  imagePath: string | null;
  initials: string;
  name: string;
}) {
  const [imgError, setImgError] = useState(false);
  const showPhoto = imagePath && !imgError;
  const src = getImageSrc(imagePath || "");

  return (
    <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden bg-primary/15 border border-white/15 flex items-center justify-center shrink-0">
      {showPhoto ? (
        <Image
          src={src}
          alt={name}
          width={176}
          height={176}
          unoptimized
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="text-4xl font-bold text-cosmic-purple/80">{initials}</span>
      )}
    </div>
  );
}

export default function MeetFounders() {
  const visible = founders.filter((f) => !f.hidden);

  return (
    <section id="founders" className="relative py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <ScrollSection className="mb-12 md:mb-16 max-w-2xl">
          <p className="text-premium-gold text-xs font-semibold uppercase tracking-[0.28em] mb-4">
            Leadership
          </p>
          <TextReveal as="h2" className="text-fluid-3xl font-bold tracking-tight text-white mb-4">
            Meet the minds behind Medhaverse
          </TextReveal>
          <p className="text-text-secondary text-lg">
            Uniting vision and technology to build the future of intelligence.
          </p>
        </ScrollSection>

        <div className="grid gap-10">
          {visible.map((founder) => (
            <ScrollSection key={founder.name}>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 p-8 md:p-10 rounded-2xl border border-white/10 bg-secondary-bg/60">
                <FounderAvatar
                  imagePath={founder.image}
                  initials={founder.initials}
                  name={founder.name}
                />
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-bold text-white mb-1">{founder.name}</h3>
                  <p className="text-premium-gold text-sm font-medium tracking-wide mb-4">
                    {founder.role}
                  </p>
                  <p className="text-text-secondary leading-relaxed max-w-2xl">
                    {founder.description}
                  </p>
                </div>
              </div>
            </ScrollSection>
          ))}
        </div>
      </div>
    </section>
  );
}
