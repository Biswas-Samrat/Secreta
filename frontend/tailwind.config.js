/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF8A80', // Soft coral/red
        secondary: '#A7FFEB', // Mint
        accent: '#FFD180', // Soft orange
        dark: '#2D3748',
        light: '#F7FAFC',
        'soft-bg': '#FFF5F5', // Very light pinkish component bg
        'booking-teal': '#005C53',
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
}
