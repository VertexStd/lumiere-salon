import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1F2937",
        gold: {
          DEFAULT: "#C8A96A",
          soft: "#E3CFA0",
          dark: "#B9975A",
        },
        rose: "#F8E9EC",
        cream: "#FAF7F2",
        bodytext: "#374151",
        borderc: "#E5E7EB",
        success: "#16A34A",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        container: "1240px",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-22px)" },
        },
        scrolldown: {
          "0%": { transform: "scaleY(0)", transformOrigin: "top" },
          "50%": { transform: "scaleY(1)", transformOrigin: "top" },
          "51%": { transformOrigin: "bottom" },
          "100%": { transform: "scaleY(0)", transformOrigin: "bottom" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        scrolldown: "scrolldown 1.8s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
