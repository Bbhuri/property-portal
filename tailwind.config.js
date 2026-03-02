/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f4f6f8",
          100: "#e1e7ec",
          200: "#d0d8e0",
          300: "#a1abb8",
          400: "#728190",
          500: "#435668",
          600: "#3c4d5e",
          700: "#32404e",
          800: "#28343f",
          900: "#212a33",
        },
        accent: {
          DEFAULT: "#d4af37",
          light: "#dfc36b",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        headings: ["Outfit", "sans-serif"],
      },
    },
  },
  plugins: [],
};
