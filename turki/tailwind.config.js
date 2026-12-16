/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        ar: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        en: ['"Space Grotesk"', '"Syne"', 'sans-serif'],
      },
      colors: {
        turki: {
          black: '#0A0A0A',
          dark: '#141414',
          white: '#F5F5F2',
          accent: '#FF4500',
          muted: '#737373'
        }
      }
    },
  },
  plugins: [],
}
