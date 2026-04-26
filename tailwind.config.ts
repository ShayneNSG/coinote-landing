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
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "serif"],
      },
      colors: {
        background: "#0F0E0C",
        primary: "#F5F1E8",
        secondary: "#D4CFC2",
        tertiary: "#8A8378",
        muted: "#6B665C",
        input: "#1A1816",
        "input-border": "#2A2622",
        accent: "#D4A574",
        "accent-hover": "#C29560",
      },
    },
  },
  plugins: [],
};

export default config;
