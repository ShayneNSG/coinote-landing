import type { Config } from "tailwindcss";

// Palette matches the iPhone app's Theme.swift. See DESIGN.md before changing anything here.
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
        // Backgrounds
        background: "#1A130D", // app bgPrimary
        surface: "#1F1C18", // app bgSurface: input fill, heatmap card
        divider: "#2A2622", // app bgBorder
        "input-border": "#6A6155", // 3:1 against the page, so the field reads as a field
        // Text
        primary: "#F5F1E8",
        secondary: "#D4CFC2",
        tertiary: "#8A8378", // smallest readable text (4.5:1 or better on page and surface)
        muted: "#6B665C", // decorative only, never for text people must read
        // Gold
        accent: "#C9986A", // app goldStandard
        "accent-hover": "#D6A777",
        // Heatmap: gold only, never category colors
        "cell-empty": "#2E281E",
        "gold-mid": "#8B6F45",
        "gold-standard": "#C9986A",
        "gold-bright": "#F5C98A",
      },
      fontSize: {
        // Type ramp (see DESIGN.md)
        wordmark: ["clamp(4rem, 17vw, 5rem)", { lineHeight: "1" }],
        headline: ["clamp(1.75rem, 7.2vw, 2.25rem)", { lineHeight: "1.2" }],
        lead: ["1.125rem", { lineHeight: "1.6" }],
        body: ["1rem", { lineHeight: "1.65" }],
        label: ["0.875rem", { lineHeight: "1.5" }],
        fine: ["0.8125rem", { lineHeight: "1.5" }],
        // Day card (sizes from the app's Day Detail rows)
        amount: ["1.0625rem", { lineHeight: "1.4" }],
        row: ["0.9375rem", { lineHeight: "1.35" }],
        caption: ["0.75rem", { lineHeight: "1" }], // "Sample month" and the tap hint
        micro: ["0.5625rem", { lineHeight: "1", letterSpacing: "0.08em" }],
      },
    },
  },
  // hover: styles apply only on devices that really hover, so a tap on iPhone doesn't leave a sticky hover.
  future: { hoverOnlyWhenSupported: true },
  plugins: [],
};

export default config;
