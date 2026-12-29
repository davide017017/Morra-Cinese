import type { Config } from "tailwindcss";

export default {
  content: ["./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2b1118",
        paper: "#fff8ec",
        cream: "#ffecc8",
        crimson: "#b3202c",
        gold: "#f2b632",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Arial", "sans-serif"],
        title: ["Georgia", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
