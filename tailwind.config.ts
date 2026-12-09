import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "space-black": "#000000",
        "secondary-bg": "#0a0a0a",
        primary: "#7C8CFF",
        "cosmic-purple": "#9AA8FF",
        "premium-gold": "#C4A574",
        "text-secondary": "#8B8B93",
        "galaxy-purple": "#7C8CFF",
        "nebula-blue": "#7C8CFF",
        "ai-cyan": "#9AA8FF",
        "energy-glow": "#9AA8FF",
        accent: "#C4A574",
        "background-light": "#f6f6f8",
        "background-dark": "#000000",
        "cosmic-blue": "#0a0a0a",
        "glow-violet": "#7C8CFF",
        surface: "#111114",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        sans: ["var(--font-space-grotesk)", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
      },
      fontSize: {
        "fluid-xl": "clamp(1.25rem, 2vw, 1.5rem)",
        "fluid-2xl": "clamp(1.5rem, 3vw, 2.25rem)",
        "fluid-3xl": "clamp(2.25rem, 5.5vw, 4.25rem)",
        "fluid-4xl": "clamp(2.75rem, 7vw, 5.5rem)",
        "fluid-5xl": "clamp(3.25rem, 10vw, 7.5rem)",
        "fluid-brand": "clamp(2.75rem, 11vw, 7.5rem)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
