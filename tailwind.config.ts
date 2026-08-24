import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070A11",
        surface: "#0D111B",
        surface2: "#121826",
        line: "#1D2534",
        lineBright: "#2B3547",
        body: "#E9EDF5",
        muted: "#8A97AE",
        dim: "#5C6880",
        teal: "#3ED6C0",
        violet: "#7C6FF5",
        amber: "#F0A868",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: { shell: "1120px" },
      keyframes: {
        pulseDot: {
          "0%,100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(62,214,192,.5)" },
          "50%": { opacity: ".65", boxShadow: "0 0 0 5px rgba(62,214,192,0)" },
        },
      },
      animation: { pulseDot: "pulseDot 2.4s ease-in-out infinite" },
    },
  },
  plugins: [],
};

export default config;
