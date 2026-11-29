/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        boat: {
          red: '#ed1c24',
          'red-dark': '#c81017',
          'red-light': '#ff4d4f',
          black: '#141414',
          dark: '#1a1d20',
          charcoal: '#212529',
          gray: '#f5f5f7',
          'gray-light': '#f9fafb',
          'gray-border': '#e5e7eb',
          'text-gray': '#6b7280',
          'dark-card': '#1f2428',
          gold: '#f59e0b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Metropolis', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'boat-card': '0 4px 20px -2px rgba(0, 0, 0, 0.06)',
        'boat-hover': '0 12px 28px -4px rgba(0, 0, 0, 0.12)',
        'boat-red': '0 4px 14px 0 rgba(237, 28, 36, 0.39)',
      }
    },
  },
  plugins: [],
}
