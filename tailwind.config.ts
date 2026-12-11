import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFDF8",
          100: "#FBF8F2",
          200: "#F7F1E7",
          300: "#EDE4D3",
          400: "#DED5C5",
          500: "#C9BCA8",
        },
        brown: {
          900: "#242119",
          800: "#3A3629",
          700: "#4E4A3A",
          600: "#716A5D",
          500: "#8A8070",
        },
        gold: {
          400: "#C9A84C",
          500: "#B8893D",
          600: "#A87528",
          700: "#8A5F1E",
        },
        olive: {
          500: "#777A55",
          600: "#5C5F40",
          700: "#3F432A",
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "float-slow": "float 8s ease-in-out 1s infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "path-draw": "path-draw 2s ease forwards",
        "grain": "grain 8s steps(10) infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        "path-draw": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "20%": { transform: "translate(1%, 2%)" },
          "30%": { transform: "translate(3%, -1%)" },
          "40%": { transform: "translate(-1%, 3%)" },
          "50%": { transform: "translate(2%, -2%)" },
          "60%": { transform: "translate(-3%, 1%)" },
          "70%": { transform: "translate(1%, -3%)" },
          "80%": { transform: "translate(-2%, 2%)" },
          "90%": { transform: "translate(3%, 1%)" },
        },
      },
      backgroundImage: {
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};
export default config;
