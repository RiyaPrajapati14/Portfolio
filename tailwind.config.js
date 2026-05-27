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
        lavender: { DEFAULT: '#9C6FDE', light: '#EEEDFE', dark: '#6A3FB5' },
        navy: { DEFAULT: '#0D0D1A', surface: '#13132A', card: '#1A1A35' },
        gold: { DEFAULT: '#FFD700', muted: '#F5C842' },
        mint: { DEFAULT: '#B2DFDB' }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Poppins', 'sans-serif']
      }
    },
  },
  plugins: [],
}
