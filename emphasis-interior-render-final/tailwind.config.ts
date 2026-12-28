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
        charcoal: {
          DEFAULT: "#111110",
          deep: "#0B0B0A",
          soft: "#1A1917",
          elevated: "#22201D",
        },
        ivory: {
          DEFAULT: "#F4EFE6",
          warm: "#EDE5D8",
          muted: "#C7BFB2",
          dim: "#8E877C",
        },
        gold: {
          DEFAULT: "#C8A96E",
          light: "#DEC593",
          muted: "#8E774D",
        },
        line: {
          DEFAULT: "rgba(244, 239, 230, 0.12)",
          gold: "rgba(200, 169, 110, 0.35)",
          dark: "rgba(17, 17, 16, 0.12)",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
