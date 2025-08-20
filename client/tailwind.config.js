/** @type {import('tailwindcss').Config} */
export default {
  animation: {
    'fade-in': 'fadeIn 0.8s ease-out both',
  },
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
  boxShadow: {
    'inner': 'inset 0 2px 4px 0 rgba(0,0,0,0.06)',
  },
}



