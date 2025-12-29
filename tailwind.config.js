/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nivara-red': '#8b0000',
        'nivara-dark-red': '#660000',
        'nivara-green': '#2e8b57', // SeaGreen as a trustworthy green
        'soft-bg': '#f9fafb',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

