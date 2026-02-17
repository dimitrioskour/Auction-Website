/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'sans-serif']
      },
      colors: {
        dark: "#222831",
        graydark: "#393E46",
        primary: "#00ADB5",
        hover: "#6cc5c9ff",
        light: "#EEEEEE",
      },
    },
  },
  plugins: [],
}
