/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#8b5cf6",
          primaryHover: "#7c3aed",
          darkBg: "#0b0f19",
          darkSurface: "#151c2c",
          darkSurfaceHover: "#1e293b",
          lightBg: "#f8fafc",
          lightSurface: "#ffffff",
          lightSurfaceHover: "#f1f5f9"
        }
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
