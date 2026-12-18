/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B1B18',
        panel: '#122823',
        raised: '#1A362F',
        line: '#2B4A42',
        mist: '#EAF3EE',
        muted: '#A9BFB7',
        gold: { DEFAULT: '#F7BC42', light: '#FFD27A' },
        leaf: '#7ED0A8',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
