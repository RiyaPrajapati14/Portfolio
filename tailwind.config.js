/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        rose: { DEFAULT: '#C2185B', light: '#F8BBD9', dark: '#880E4F' },
        lavender: { DEFAULT: '#9C27B0', light: '#EEEDFE', dark: '#6A1B9A' },
        navy: { DEFAULT: '#0B0A14', surface: '#13122A', card: '#1A1935' },
        gold: { DEFAULT: '#F59E0B', muted: '#FDE68A' }
      },
      fontFamily: {
        sans: ['Space Grotesk', 'sans-serif']
      }
    },
  },
  plugins: [],
}
