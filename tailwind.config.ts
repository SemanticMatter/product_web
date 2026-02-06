import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          850: "#172033", // Deep navy custom
          900: "#0f172a",
          950: "#020617",
        },
        primary: {
          400: "#22d3ee", // Cyan
          500: "#06b6d4",
          600: "#0891b2",
        },
        accent: {
          400: "#fbbf24", // Amber
          500: "#f59e0b",
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #1e293b 0deg, #0f172a 180deg, #1e293b 360deg)',
      },
    },
  },
  plugins: [],
};
export default config;