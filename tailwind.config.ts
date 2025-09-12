import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/domains/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: { dark: "#2F2A24", sand: "#866F4D" },
        ocean: { 900:"#0E3A56", 700:"#045B8F", 500:"#5BA6D3", 200:"#CBE6F7", 100:"#E8F5FE" },
        cream: { 400:"#E4D2B5", 200:"#F4E9D8", 50:"#FFFFFF" },
        primary: "#045B8F",
        secondary: "#E4D2B5",
        ink: "#0B0B0C",
      },
      fontFamily: { mighty: ["Mighty", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
