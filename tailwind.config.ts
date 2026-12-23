import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#070D19",
          900: "#0B1528",
          850: "#0F1D36",
          800: "#142646",
          700: "#1E3660",
          600: "#2B4A7E",
        },
        steel: {
          50: "#F4F6F9",
          100: "#E6EBF2",
          200: "#CDD5E1",
          300: "#AAB6C8",
          400: "#8291A9",
          500: "#607089",
          600: "#49566B",
          700: "#354051",
          800: "#232B38",
          900: "#161B24",
        },
        accent: {
          50: "#FFF5ED",
          100: "#FFE8D4",
          200: "#FFCEA8",
          400: "#F48A3B",
          500: "#E86A17",
          600: "#C9550D",
          700: "#A3420A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-barlow)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-steel":
          "linear-gradient(to right, rgba(170, 182, 200, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(170, 182, 200, 0.08) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgba(15, 29, 54, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 29, 54, 0.05) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "48px 48px",
      },
      boxShadow: {
        industrial: "0 18px 48px -18px rgba(7, 13, 25, 0.35)",
        "card-hover": "0 20px 44px -16px rgba(11, 21, 40, 0.18)",
        "glow-accent": "0 10px 30px -10px rgba(232, 106, 23, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
