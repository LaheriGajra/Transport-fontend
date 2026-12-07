import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        navy: "var(--navy)",
        ink: "var(--ink)",
        muted: "var(--muted)",
        line: "var(--line)",
        panel: "var(--panel)",
        "panel-soft": "var(--panel-soft)",
        accent: "var(--accent)",
        "accent-dark": "var(--accent-dark)",
        "accent-soft": "var(--accent-soft)",
        teal: "var(--teal)",
        good: "var(--good)",
        warn: "var(--warn)",
        info: "var(--info)",
        bg: "var(--bg)",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 14px 40px var(--shadow)",
        glass: "0 20px 50px rgba(7, 17, 31, 0.14)",
        lift: "0 28px 70px rgba(16, 28, 46, 0.18)",
        glow: "0 18px 40px rgba(225, 29, 56, 0.28)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.65)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(1000px 520px at 78% -5%, rgba(225, 29, 56, 0.14), transparent 55%), radial-gradient(800px 420px at 8% 10%, rgba(37, 99, 235, 0.12), transparent 50%)",
        "desk-glow":
          "radial-gradient(700px 280px at 100% 0%, rgba(225, 29, 56, 0.08), transparent 50%), radial-gradient(600px 240px at 0% 0%, rgba(37, 99, 235, 0.08), transparent 45%)",
      },
      keyframes: {
        roadMove: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "120px 0" },
        },
        floatY: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.85)", opacity: "0.7" },
          "100%": { transform: "scale(1.45)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        road: "roadMove 1.1s linear infinite",
        float: "floatY 4.5s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
        "pulse-ring": "pulseRing 2.2s ease-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
