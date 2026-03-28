import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: "#f6eee1",
        dune: "#e4cda1",
        bronze: "#a7742b",
        night: "#14120f"
      },
      boxShadow: {
        glow: "0 24px 54px -28px rgba(167, 116, 43, 0.55)"
      }
    }
  },
  plugins: []
};

export default config;
