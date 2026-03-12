/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: '#3B82F6',
        emerald: '#10B981',
        indigo: '#6366F1',
      },
      borderRadius: {
        glass: '14px',
      },
      fontFamily: {
        dyslexic: ['OpenDyslexic', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
