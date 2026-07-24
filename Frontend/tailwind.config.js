/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FFF9E6',
          100: '#FFF0BF',
          200: '#FFE699',
          300: '#FFD966',
          400: '#FFCC33',
          500: '#D4AF37',
          600: '#B8860B',
          700: '#996515',
          800: '#7A4F10',
          900: '#5C3A0A',
        },
        cream: {
          50: '#FFFDF7',
          100: '#FFF8E7',
          200: '#FFF3D6',
          300: '#FFEDC4',
          400: '#FFE6B0',
        },
        luxury: {
          black: '#1A1A1A',
          dark: '#2D2D2D',
          gray: '#6B6B6B',
          light: '#F5F5F5',
        },
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
        accent: ['Cormorant Garamond', 'serif'],
      },
    },
  },
  plugins: [],
}
