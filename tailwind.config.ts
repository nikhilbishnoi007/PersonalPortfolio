import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#07070d",
        foreground: "#f2f2f8",
        muted: "#9898b0",
        glass: {
          DEFAULT: "rgba(255, 255, 255, 0.05)",
          border: "rgba(255, 255, 255, 0.12)",
        },
        aurora: {
          violet: "#8b5cf6",
          cyan: "#22d3ee",
          magenta: "#e879f9",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "aurora-glow":
          "radial-gradient(ellipse 60% 45% at 15% -10%, rgba(139, 92, 246, 0.38), transparent 55%), radial-gradient(ellipse 50% 40% at 90% 0%, rgba(34, 211, 238, 0.22), transparent 50%), radial-gradient(ellipse 45% 35% at 70% 100%, rgba(232, 121, 249, 0.2), transparent 55%)",
      },
      boxShadow: {
        glass: "0 8px 40px rgba(0, 0, 0, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
