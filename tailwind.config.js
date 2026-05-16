/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1B2A4A',
        gold: '#C8880A',
        crimson: '#A83228',
        cream: '#F7F3EC',
        slate: '#4A5568',
        'light-gold': '#FBF5E6',
        border: '#DDD5C4',
        teal: '#0A5E48',
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
