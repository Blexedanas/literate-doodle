/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'medical-blue': {
          DEFAULT: '#0A58CA',
          light: '#E6F0FA',
          dark: '#084298',
        },
        'medical-teal': {
          DEFAULT: '#20C997',
          light: '#E8F9F5',
          dark: '#1AA179',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
