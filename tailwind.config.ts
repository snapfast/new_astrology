import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#FF5900",
        "on-primary": "#FFFFFF",
        "primary-fixed": "#FFE0CC",
        "on-primary-fixed": "#3D1400",
        "accent": "#FF9900",
        "on-accent": "#000000",
        "surface": "#FFFFFF",
        "on-surface": "#000000",
        "surface-bright": "#F9F9FB",
        "surface-container-low": "#F0F1F3",
        "surface-container-lowest": "#F7F8F9",
        "surface-container": "#F3F4F6",
        "surface-container-high": "#EBECEE",
        "surface-container-highest": "#E5E7EB",
        "secondary": "#FF5900",
        "outline": "#E2E2E2",
        "background": "#F9F9FB",
        "error": "#DC2626",
        "on-error": "#FFFFFF",
        "success": "#15803D",
        "info": "#1D4ED8",
        "warning": "#B45309",
        "text-muted": "#52525B"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      fontFamily: {
        "headline": ["var(--font-primary)", "var(--font-secondary)", "sans-serif"],
        "body": ["var(--font-primary)", "var(--font-secondary)", "sans-serif"],
        "label": ["var(--font-primary)", "var(--font-secondary)", "sans-serif"],
        "hindi": ["var(--font-akshar)", "serif"],
        "sen": ["var(--font-sen)", "sans-serif"]
      }
    },
  },
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("@tailwindcss/forms"),
  ],
} satisfies Config;
