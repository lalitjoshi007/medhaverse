import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import SpaceBackground from "@/components/SpaceBackground";
import CursorEffects from "@/components/CursorEffects";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { EnterMedhaverseProvider } from "@/context/EnterMedhaverseContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Medhaverse Innovations | The Universe of Intelligence",
  description:
    "Medhaverse Innovations Pvt Ltd — intelligence beyond boundaries. Where ancient wisdom meets artificial intelligence.",
  openGraph: {
    title: "Medhaverse Innovations | The Universe of Intelligence",
    description:
      "Medhaverse Innovations Pvt Ltd — intelligence beyond boundaries. Where ancient wisdom meets artificial intelligence.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} font-display antialiased bg-space-black text-white min-h-screen`}
      >
        <EnterMedhaverseProvider>
          <SmoothScroll>
            <SpaceBackground />
            <div className="relative z-10 min-h-screen smooth-layer">{children}</div>
            <CursorEffects />
          </SmoothScroll>
        </EnterMedhaverseProvider>
      </body>
    </html>
  );
}
