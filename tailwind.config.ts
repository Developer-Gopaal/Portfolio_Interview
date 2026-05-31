import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "#000000",
        surface: "rgba(255,255,255,0.03)",
        glass: "rgba(255,255,255,0.05)",
        border: "rgba(255,255,255,0.08)",
        text: "#ffffff",
        muted: "#a1a1aa",
        soft: "#71717a",
      },
      boxShadow: {
        glass: "0 24px 80px rgba(0,0,0,0.45)",
      },
      backgroundImage: {
        noise: "radial-gradient(circle at top, rgba(255,255,255,0.06), transparent 30%), linear-gradient(to bottom, rgba(255,255,255,0.04), transparent 14%)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tighter: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;