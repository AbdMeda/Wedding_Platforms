import type { Config } from "tailwindcss";

/**
 * MAISON ÉTERNEL — "Maison Éternel" Design System
 * Candlelight in marble halls · champagne in crystal flutes · velvet in grand ballrooms.
 * Every visual decision in the platform flows from this file.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FDFCF8",
          100: "#FAF8F2",
          200: "#F5F1E8",
          300: "#EDE8DC",
          400: "#DDD7C9",
          500: "#C8C0B0",
        },
        champagne: {
          50: "#FBF7EE",
          100: "#F4EBD8",
          200: "#E9D9B6",
          300: "#DFC79A",
          400: "#D4B483",
          500: "#C4A46E",
          600: "#B08E55",
          700: "#9A7840",
          800: "#7D6030",
        },
        pearl: "#F8F5EE",
        "soft-black": "#1A1714",
        charcoal: "#2D2926",
        "warm-gray": "#5C5650",
        "muted-stone": "#8B847C",
        blush: {
          50: "#FDF5F5",
          100: "#FAE8E8",
          200: "#F0CECE",
          300: "#E4AEAE",
          400: "#D48888",
        },
        sage: {
          50: "#F5F7F3",
          100: "#E8EDE4",
          200: "#CDDAC5",
          300: "#A8BF9C",
          500: "#7A9E7E",
        },
        success: "#7A9E7E",
        warning: "#C4A46E",
        error: "#B07070",
        info: "#7A8FA0",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        accent: ["var(--font-accent)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
        script: ["var(--font-script)", "cursive"],
      },
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1.6" }],
        sm: ["0.875rem", { lineHeight: "1.6" }],
        base: ["1rem", { lineHeight: "1.75" }],
        lg: ["1.125rem", { lineHeight: "1.7" }],
        xl: ["1.25rem", { lineHeight: "1.6" }],
        "2xl": ["1.5rem", { lineHeight: "1.5" }],
        "3xl": ["1.875rem", { lineHeight: "1.4" }],
        "4xl": ["2.25rem", { lineHeight: "1.3" }],
        "5xl": ["3rem", { lineHeight: "1.2" }],
        "6xl": ["3.75rem", { lineHeight: "1.1" }],
        "7xl": ["4.5rem", { lineHeight: "1.05" }],
        "8xl": ["6rem", { lineHeight: "1" }],
        "9xl": ["8rem", { lineHeight: "0.95" }],
      },
      letterSpacing: {
        display: "-0.02em",
        caps: "0.08em",
        eyebrow: "0.15em",
        wide2: "0.2em",
        wide3: "0.3em",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "2xl": "32px",
        "3xl": "48px",
      },
      boxShadow: {
        "warm-xs": "0 1px 2px rgba(26,23,20,0.04)",
        "warm-sm": "0 2px 8px rgba(26,23,20,0.06), 0 1px 3px rgba(26,23,20,0.04)",
        warm: "0 4px 16px rgba(26,23,20,0.08), 0 2px 6px rgba(26,23,20,0.04)",
        "warm-md": "0 8px 32px rgba(26,23,20,0.10), 0 4px 12px rgba(26,23,20,0.06)",
        "warm-lg": "0 16px 48px rgba(26,23,20,0.12), 0 8px 20px rgba(26,23,20,0.08)",
        "warm-xl": "0 24px 64px rgba(26,23,20,0.14), 0 12px 28px rgba(26,23,20,0.08)",
        gold: "0 8px 32px rgba(196,164,110,0.20), 0 2px 8px rgba(196,164,110,0.10)",
        "gold-lg": "0 16px 48px rgba(196,164,110,0.25), 0 4px 16px rgba(196,164,110,0.12)",
        "inner-warm": "inset 0 2px 8px rgba(26,23,20,0.06)",
        glow: "0 0 40px rgba(212,180,131,0.15), 0 0 80px rgba(212,180,131,0.08)",
      },
      backgroundImage: {
        "gradient-gold":
          "linear-gradient(135deg, #D4B483 0%, #E8C87A 35%, #C4A46E 60%, #B08E55 100%)",
        "gradient-champagne": "linear-gradient(180deg, #FAF8F2 0%, #F5F1E8 100%)",
        "gradient-hero":
          "linear-gradient(160deg, #1A1714 0%, #2D2926 40%, #3D322B 70%, #1A1714 100%)",
        "gradient-card":
          "linear-gradient(145deg, rgba(253,252,248,0.9) 0%, rgba(245,241,232,0.6) 100%)",
        "gradient-shimmer":
          "linear-gradient(90deg, transparent 0%, rgba(212,180,131,0.15) 50%, transparent 100%)",
        "gradient-overlay":
          "linear-gradient(to bottom, rgba(26,23,20,0) 0%, rgba(26,23,20,0.85) 100%)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-expo": "cubic-bezier(0.7, 0, 0.84, 0)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        luxury: "cubic-bezier(0.23, 1, 0.32, 1)",
        editorial: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      transitionDuration: {
        instant: "80ms",
        fast: "150ms",
        normal: "250ms",
        slow: "400ms",
        slower: "600ms",
        cinematic: "1000ms",
        epic: "1500ms",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "50%": { transform: "translate(10px, -20px) rotate(5deg)" },
        },
        "float-slower": {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "50%": { transform: "translate(-8px, 15px) rotate(-3deg)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scroll-bounce": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.9" },
          "50%": { transform: "translateY(8px)", opacity: "0.4" },
        },
        "spin-slow": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.55" },
        },
      },
      animation: {
        shimmer: "shimmer 1.5s linear infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "float-slower": "float-slower 8s ease-in-out infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "scroll-bounce": "scroll-bounce 1.8s ease-in-out infinite",
        "spin-slow": "spin-slow 24s linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
      },
      maxWidth: {
        prose: "68ch",
      },
    },
  },
  plugins: [],
};

export default config;
