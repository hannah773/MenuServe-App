/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'surface': {
          'bg': 'white',
          'inverted': '#181819',
          'bright': '#f0f0f0',
        },
        'foreground': {
          'default': '#181819',
          'inverted': 'white',
          'subtle': '#37363b',
        },
        'border': {
          'default': '#e3e3e3',
          'subtle': '#f8f8f8',
        },
        'interactive': {
          'surface': '#f0f0f0',
        },
        'success': '#16a34a',
        'success-dark': '#15803d',
      },
      fontFamily: {
        manrope: ["Manrope", "sans-serif"],
      },
    },
  },
  plugins: [],
}
