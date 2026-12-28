/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5faf8",
          100: "#e3f0ea",
          200: "#d3e9e1",
          400: "#6fb3a3",
          500: "#4fa393",
          600: "#2f8f7a",
          700: "#457c71",
          800: "#2d5c52",
          900: "#1e3a34",
        },
        peach: { 100: "#fff0dc", 300: "#ffc88e", 400: "#ffb86b" },
        rose: { 50: "#fdeaea", 100: "#ffe1e6", 300: "#f6a3b4", 400: "#f27c7c", 500: "#ec6b6b" },
        ink: { DEFAULT: "#3f5a53", soft: "#7c928c", faint: "#a9bab5" },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(31,58,52,.04), 0 6px 20px rgba(31,58,52,.04)",
        frame: "0 20px 60px rgba(31,58,52,.10)",
        btn: "0 8px 18px rgba(79,163,147,.35)",
        peach: "0 8px 18px rgba(255,184,107,.40)",
      },
      borderRadius: { blob: "58% 42% 55% 45% / 48% 55% 45% 52%" },
    },
  },
  plugins: [],
};
