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
        matte: "#0A0A0A",
        espresso: "#3B2314",
        cream: "#F5F0E8",
        gold: "#C9A962",
        beige: "#D4C4A8",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 25px 50px -12px rgba(0, 0, 0, 0.55)",
        glow: "0 0 40px rgba(201, 169, 98, 0.18)",
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(180deg, rgba(10,10,10,0.35) 0%, rgba(10,10,10,0.92) 100%)",
        "gold-gradient": "linear-gradient(135deg, #C9A962 0%, #8B7340 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
