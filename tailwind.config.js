/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundColor: {
        'dark-bg': '#0A0B0D',
        'card-bg': '#1E2026',
      },
      colors: {
        primary: '#0052FF',
        secondary: '#05B169',
      },
      textColor: {
        'text-primary': '#FFFFFF',
        'text-secondary': '#848E9C'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif']
      }
    },
  },
  plugins: [],
} 