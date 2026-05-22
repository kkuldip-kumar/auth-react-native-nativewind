// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
    presets: [require("nativewind/preset")],
    theme: {
      extend: {
        colors: {
          brand: {
            DEFAULT: "#4B3FE4",
            light: "#6C63FF",
            dark: "#3730A3",
          },
        },
        fontFamily: {
          sans: ["System"],
        },
      },
    },
    plugins: [],
  };