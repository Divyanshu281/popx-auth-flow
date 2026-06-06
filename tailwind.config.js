/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        rubik: ["Rubik", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#6C25FF",
          light: "#6C25FF4B",
        },
        dark: "#1D2226",
        muted: "#CBCBCB",
        surface: "#F7F8F9",
      },
      borderRadius: {
        input: "6px",
      },
    },
  },
  plugins: [],
};
