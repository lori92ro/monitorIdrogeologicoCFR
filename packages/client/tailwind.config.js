/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f0ff',
          100: '#b3d1ff',
          500: '#003366',
          600: '#002952',
          700: '#001f3d',
        },
        alert: {
          normal: '#22c55e',
          warning: '#ff9900',
          critical: '#cc0000',
        },
      },
    },
  },
  plugins: [],
};
