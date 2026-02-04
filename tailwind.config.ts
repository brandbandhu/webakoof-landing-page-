import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#0a0a0a",
        neon: "#ff2e63",
        "neon-glow": "rgba(255, 46, 99, 0.5)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(255, 46, 99, 0.5), 0 0 40px rgba(255, 46, 99, 0.3)",
        "glow-sm": "0 0 15px rgba(255, 46, 99, 0.4)",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(255, 46, 99, 0.5)" },
          "50%": { boxShadow: "0 0 30px rgba(255, 46, 99, 0.8)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
        marquee: "marquee 60s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
