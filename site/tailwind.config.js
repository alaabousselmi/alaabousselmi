/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: { DEFAULT: '#E8DEC6', deep: '#D8C9A6', edge: '#C7B48A' },
        ink: { DEFAULT: '#1D1C18', soft: '#4A463C', faint: '#7A7363' },
        forest: { DEFAULT: '#16241D', 2: '#1F3328', 3: '#2C4536' },
        moss: '#5B6E5A',
        gold: { DEFAULT: '#BE9E5C', dim: '#8E7746' },
        bronze: '#8C5A2E',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: { measure: '66ch' },
    },
  },
  plugins: [],
};
