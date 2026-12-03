import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          deep: "#071B22",
          darker: "#071B22",
          dark: "#0E3A45",
          light: "#165261",
          teal: "#1DBF9F",
          accent: "#35D6B2",
          tealHover: "#17A589",
          tealMuted: "#E6F8F4",
          muted: "#A7BEC0",
          surface: "#0B2630",
          surfaceLight: "#F4F7F8",
          border: "#184654",
          borderLight: "#DCE5E8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 24px -2px rgba(0, 0, 0, 0.35)",
        card: "0 16px 40px -8px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(29, 191, 159, 0.12)",
        elevated: "0 24px 60px -12px rgba(0, 0, 0, 0.65), 0 0 32px -6px rgba(29, 191, 159, 0.18)",
        glow: "0 0 28px rgba(29, 191, 159, 0.35)",
        "glow-lg": "0 0 48px rgba(53, 214, 178, 0.42)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-glow":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(29, 191, 159, 0.22), rgba(14, 58, 69, 0.35) 45%, rgba(7, 27, 34, 0) 80%)",
        "card-shine":
          "linear-gradient(135deg, rgba(53, 214, 178, 0.12) 0%, rgba(14, 58, 69, 0.45) 50%, rgba(7, 27, 34, 0.85) 100%)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        "float-slow": "floatSlow 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 3.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
