import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        "serif-jp": ["var(--font-noto-serif-jp)", "Hiragino Mincho ProN", "Yu Mincho", "serif"],
        "sans-jp": ["var(--font-noto-sans-jp)", "Hiragino Sans", "Yu Gothic UI", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
