import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0F0D",
        card: "#0F1613",
        "card-hover": "#131A17",
        accent: "#14D9A0",
        "accent-dim": "#0FA87C",
        "accent-muted": "rgba(20,217,160,0.12)",
        border: "rgba(20,217,160,0.12)",
        "border-subtle": "rgba(255,255,255,0.06)",
        "text-primary": "#F0FAF6",
        "text-secondary": "#8BA89A",
        "text-muted": "#4D6459",
        confirmed: "#14D9A0",
        pending: "#F5A623",
        declined: "#E5534B",
        "confirmed-bg": "rgba(20,217,160,0.12)",
        "pending-bg": "rgba(245,166,35,0.12)",
        "declined-bg": "rgba(229,83,75,0.12)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      spacing: {
        "1": "8px",
        "2": "16px",
        "3": "24px",
        "4": "32px",
        "5": "40px",
        "6": "48px",
        "7": "56px",
        "8": "64px",
        "9": "72px",
        "10": "80px",
      },
      borderRadius: {
        DEFAULT: "12px",
        xl: "12px",
        "2xl": "16px",
        full: "9999px",
      },
      animation: {
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
        shimmer: "shimmer 1.5s infinite",
      },
      keyframes: {
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.75)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backgroundImage: {
        "shimmer-gradient":
          "linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
