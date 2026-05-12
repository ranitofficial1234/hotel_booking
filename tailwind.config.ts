/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        airbnb: "#FF385C",
        "airbnb-dark": "#E31C5F",
      },
      fontFamily: {
        sans: ["var(--font-cereal)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
