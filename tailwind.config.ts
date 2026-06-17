import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        noir:  { DEFAULT: "#06050a", 2: "#0d0b18", 3: "#130f20", 800: "#0d0b18", 900: "#06050a" },
        gold:  { DEFAULT: "#c8a96e", 2: "#dfc08a", light: "#dfc08a", muted: "#9a7840" },
        rose:  { DEFAULT: "#c0406f", 2: "#d45585", light: "#d45585", dark: "#7a1a40" },
        ivory: { DEFAULT: "#f4f0e8", 2: "#e8e2d4", muted: "#c0b8a8" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        refined: ["var(--font-refined)", "Georgia", "serif"],
        sans:    ["var(--font-sans)", "system-ui", "sans-serif"],
        mono:    ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        wa:  "0 6px 28px rgba(37,211,102,.32)",
        nav: "0 4px 40px rgba(6,5,10,.8)",
        luxury: "0 8px 48px rgba(6,5,10,.65)",
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        scrollLine: {
          "0%":   { opacity: "0", transform: "scaleY(0) translateY(-100%)" },
          "35%":  { opacity: "1" },
          "100%": { opacity: "0", transform: "scaleY(1)" },
        },
        shimmer: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":       { backgroundPosition: "100% 50%" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        marquee:    "marquee 65s linear infinite",
        scrollLine: "scrollLine 3s ease-in-out infinite",
        shimmer:    "shimmer 7s ease infinite",
        fadeUp:     "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
