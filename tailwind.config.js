/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        kb: {
          yellow: '#FFCC00',
          brown: '#6B4E16',
          dark: '#1A1A1A',
        },
      },
    },
  },
  plugins: [],
}
