/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wearDark: {
          light: '#4f4f4f',
          DEFAULT: '#1f1f1f',
          dark: '#121212',
        }
      },
      fontFamily: {
        bebas: ["Bebas Neue", "sans-serif"],
        bellota: ["Bellota", "sans-serif"],
      }
    },
  },
  plugins: [],
}
