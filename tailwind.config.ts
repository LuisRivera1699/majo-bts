import type { Config } from "tailwindcss";

/** Paleta campaña (púrpura / rosa sobre oscuro). `disco` queda como alias para migración gradual. */
const campaign = {
  void: "#0c0a12",
  surface: "#14101f",
  surfaceSoft: "#1c1529",
  accent: "#e879f9",
  accentSoft: "#f5d0fe",
  muted: "#b4a5d6",
  mutedDark: "#7e7199",
  cream: "#faf5ff",
} as const;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        campaign,
        /** @deprecated usar `campaign` en componentes nuevos */
        disco: {
          black: campaign.void,
          blackSoft: campaign.surface,
          gold: campaign.accent,
          goldLight: campaign.accentSoft,
          silver: campaign.muted,
          silverDark: campaign.mutedDark,
          cream: campaign.cream,
          deep: campaign.accent,
          beige: campaign.surfaceSoft,
          soft: campaign.accent,
          gray: campaign.muted,
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
