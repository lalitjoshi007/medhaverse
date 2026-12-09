"use client";

/** Quiet royal void — cool periwinkle haze, no neon. */
export default function SpaceBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 atmosphere" />
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 18% 28%, rgba(255,255,255,0.45), transparent)," +
            "radial-gradient(1px 1px at 72% 18%, rgba(154,168,255,0.55), transparent)," +
            "radial-gradient(1.2px 1.2px at 42% 68%, rgba(255,255,255,0.3), transparent)," +
            "radial-gradient(1px 1px at 88% 58%, rgba(154,168,255,0.4), transparent)," +
            "radial-gradient(1px 1px at 12% 78%, rgba(255,255,255,0.25), transparent)",
        }}
      />
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[55vw] h-[38vh] rounded-full bg-primary/[0.07] blur-[90px]" />
    </div>
  );
}
