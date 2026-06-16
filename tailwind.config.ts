import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17211b",
        paper: "#f8f7f2",
        moss: "#4c6b4f",
        tomato: "#d95f45",
        sky: "#4f7ca8",
      },
    },
  },
  plugins: [],
};

export default config;
