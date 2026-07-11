import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        void: "#05080F",
        abyss: "#080D18",
        panel: "#0C1322",
        "panel-light": "#111A2E",
        hairline: "#1C2740",
        cyan: {
          DEFAULT: "#22D3EE",
          soft: "#67E8F9",
          dim: "#0E7490",
        },
        electric: {
          DEFAULT: "#3B82F6",
          soft: "#60A5FA",
          dim: "#1D4ED8",
        },
        risk: {
          safe: "#22C55E",
          low: "#84CC16",
          watch: "#EAB308",
          elevated: "#F59E0B",
          high: "#F97316",
          critical: "#EF4444",
          severe: "#FB2C56",
        },
        ink: {
          DEFAULT: "#E7EDF9",
          muted: "#93A0BD",
          faint: "#5C6786",
        },
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% -10%, rgba(59,130,246,0.18), transparent 45%), radial-gradient(circle at 90% 10%, rgba(34,211,238,0.12), transparent 40%)",
        scanline:
          "linear-gradient(180deg, transparent 0%, rgba(34,211,238,0.05) 50%, transparent 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.04)",
        "glow-cyan": "0 0 24px rgba(34,211,238,0.35)",
        "glow-critical": "0 0 24px rgba(239,68,68,0.4)",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.8" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        scan: {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "0% 200%" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      animation: {
        pulseRing: "pulseRing 2s cubic-bezier(0.4,0,0.6,1) infinite",
        scan: "scan 6s linear infinite",
        flicker: "flicker 1.6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
