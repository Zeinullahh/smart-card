import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1b1938",
        "primary-deep": "#0e0c1f",
        "on-primary": "#ffffff",
        ink: "#292827",
        "ink-mute": "#73706d",
        "ink-faint": "#9a9794",
        canvas: "#ffffff",
        "canvas-soft": "#fafaf8",
        "surface-violet-soft": "#c9b4fa",
        "surface-teal-deep": "#0e3030",
        "surface-teal-mid": "#155555",
        /* Short aliases for the same DESIGN.md tokens */
        "violet-soft": "#c9b4fa",
        "teal-deep": "#0e3030",
        "teal-mid": "#155555",
        hairline: "#e8e4dd",
        "hairline-dark": "#3f3a52",
        "on-dark-mute": "#bcbac9",
        "on-dark-faint": "#5a5772",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
      spacing: {
        xxs: "2px",
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        xxl: "32px",
        huge: "64px",
      },
      borderRadius: {
        xs: "4px",
        sm: "6px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        full: "9999px",
      },
      fontSize: {
        "display-xxl": ["64px", { lineHeight: "0.96", letterSpacing: "0" }],
        "display-xl": ["48px", { lineHeight: "0.96", letterSpacing: "-1.32px" }],
        "display-lg": ["28px", { lineHeight: "1.14", letterSpacing: "-0.63px" }],
        "display-md": ["22px", { lineHeight: "1.1", letterSpacing: "-0.315px" }],
        "heading-lg": ["20px", { lineHeight: "1.2", letterSpacing: "-0.4px" }],
        "body-lg": ["18px", { lineHeight: "1.5", letterSpacing: "-0.135px" }],
        "body-md": ["16px", { lineHeight: "1.5", letterSpacing: "0" }],
        "body-strong": ["18.72px", { lineHeight: "1.5", letterSpacing: "0" }],
        "button-md": ["16px", { lineHeight: "1.0", letterSpacing: "0" }],
        "button-cap": ["14px", { lineHeight: "1.0", letterSpacing: "0" }],
        caption: ["14px", { lineHeight: "1.4", letterSpacing: "0" }],
        micro: ["12px", { lineHeight: "1.4", letterSpacing: "0" }],
      },
      fontWeight: {
        display: "540",
        body: "460",
        "button-md": "700",
        "button-cap": "600",
        strong: "700",
      },
      maxWidth: {
        content: "1100px",
      },
    },
  },
  plugins: [],
};
export default config;
