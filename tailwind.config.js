/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lemonade': '#B8FB3C',
        'electric': '#03045E',
      }
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        toytopia: {
          "primary": "#03045E",
          "secondary": "#B8FB3C",
          "accent": "#B8FB3C",
          "neutral": "#1f2937",
          "base-100": "#ffffff",
          "info": "#3abff8",
          "success": "#36d399",
          "warning": "#fbbd23",
          "error": "#f87272",
        },
      },
    ],
  },
}
