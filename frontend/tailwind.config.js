/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#F97316",
          glow: "#FB923C",
          dark: "#EA580C",
        },
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.37)",
        glow: "0 0 24px rgba(249, 115, 22, 0.45)",
        card: "0 4px 24px rgba(15, 23, 42, 0.5)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 12px rgba(249, 115, 22, 0.3)" },
          "50%": { boxShadow: "0 0 28px rgba(249, 115, 22, 0.6)" },
        },
      },
    },
  },
  plugins: [],
};
