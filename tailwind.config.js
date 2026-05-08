/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        space: {
          900: '#0a0e1a',
          800: '#0f1629',
          700: '#151d35',
          600: '#1e2a4a',
        },
        accent: {
          cyan: '#22d3ee',
          purple: '#a855f7',
          blue: '#3b82f6',
          pink: '#ec4899',
          green: '#34d399',
          orange: '#f97316',
        },
      },
    },
  },
  plugins: [],
};
