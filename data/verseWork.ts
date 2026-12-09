export type VerseWorkKind = "product" | "website";

export type VerseWorkItem = {
  id: string;
  name: string;
  nameSanskrit?: string;
  tagline: string;
  description: string;
  href: string;
  iconPath?: string;
  color: string;
  features?: string[];
  kind: VerseWorkKind;
  featured?: boolean;
};

export const verseWork: VerseWorkItem[] = [
  {
    id: "bakemytrip",
    name: "Bake My Trip",
    tagline: "AI trip planner & itinerary maker",
    description:
      "Our flagship web app. Chat with mixie, bake day-by-day plans that fit your budget, and travel better with your crew — an itinerary you can actually follow.",
    href: "https://bakemytrip.in",
    iconPath: "/work/bakemytrip-logo.png",
    color: "amber",
    kind: "product",
    featured: true,
    features: ["mixie AI trip baker", "Budget-fit itineraries", "Crew collaboration", "Discover trips"],
  },
  {
    id: "nutrino",
    name: "Nutrino",
    nameSanskrit: "न्यूट्रिनो",
    tagline: "Your personal health companion",
    description:
      'Product in the Verse — turns "what I eat" and "what my labs say" into "what I should do next."',
    href: "/verse",
    iconPath: "/nutrino-logo.png",
    color: "emerald",
    kind: "product",
    features: ["Food scan", "Lab analytics", "AI consultant"],
  },
  {
    id: "zynapse",
    name: "Zynapse",
    tagline: "Where Intelligence Meets Innovation",
    description:
      "AI platform work — neural analytics, assistants, and intelligent automation.",
    href: "https://zynapse-ten.vercel.app",
    iconPath: "/zynapse-logo.png",
    color: "cyan",
    kind: "website",
    features: ["Neural analytics", "AI assistant", "Automation"],
  },
  {
    id: "pathak",
    name: "Pathak Physiotherapy",
    tagline: "Clinic website & booking presence",
    description:
      "Evidence-based physiotherapy and fitness care site for Mayur Vihar — sports rehab, pain management, appointments.",
    href: "https://pathak-physiotherapy-fitness.vercel.app/",
    iconPath: "/work/pathak-logo.svg",
    color: "emerald",
    kind: "website",
    features: ["Sports rehab", "Pain management", "Clinic booking"],
  },
  {
    id: "poolverse",
    name: "Pool Verse",
    tagline: "Find a snooker or pool table near you",
    description:
      "Local availability web app — live slots nearby, no sign-up, call to book.",
    href: "https://poolverse.medhaverse.co.in/",
    iconPath: "/work/poolverse-logo.svg",
    color: "violet",
    kind: "website",
    features: ["Live slots", "Nearby venues", "Call to book"],
  },
];

export const featuredProduct = verseWork.find((w) => w.featured) ?? verseWork[0];
export const products = verseWork.filter((w) => w.kind === "product" && !w.featured);
export const websites = verseWork.filter((w) => w.kind === "website");
