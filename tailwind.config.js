/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#050B14',
          soft: '#0A1424',
        },
        ocean: {
          DEFAULT: '#0E3A47',
          deep: '#07222B',
          mist: '#164E5E',
        },
        seafoam: '#A3C4C7',
        sand: {
          DEFAULT: '#E9DCC6',
          light: '#F6F1E7',
        },
        amber: {
          gold: '#D9A55B',
          warm: '#B87E36',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Manrope"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
