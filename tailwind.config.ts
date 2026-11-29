import type { Config } from "tailwindcss";
const c = (v: string) => `rgb(var(--${v}) / <alpha-value>)`;
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { bg: c("bg"), bg2: c("bg2"), card: c("card"), line: c("line"), fg: c("fg"), mut: c("mut"), acc: c("acc") },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"], hand: ["var(--font-hand)", "cursive"] },
    },
  },
  plugins: [],
};
export default config;
