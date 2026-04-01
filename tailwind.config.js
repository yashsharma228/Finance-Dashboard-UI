/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(15, 23, 42, 0.08), 0 4px 24px -4px rgba(15, 23, 42, 0.06)',
        'soft-lg': '0 8px 30px -8px rgba(15, 23, 42, 0.12)',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
};
