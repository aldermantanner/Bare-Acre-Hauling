/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#1F3D2B',
        'forest-mid': '#2C4A35',
        cream: '#F5F1E8',
        'cream-deep': '#E7E1D4',
        ink: '#241F1A',
        ember: '#B84312',
        'ember-deep': '#8E320C',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', '"Arial Narrow"', 'Impact', 'sans-serif'],
        body: ['"Source Sans 3"', '"Segoe UI"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
