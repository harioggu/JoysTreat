/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'dancing': ['Dancing Script', 'cursive'],
      },
      colors: {
        'terracotta': '#8B4513',
        'terracotta-dark': '#6B3410',
        'terracotta-light': '#A0522D',
        'golden': '#FFD700',
        'golden-dark': '#FFA500',
        'maroon': '#800000',
        'earth-brown': '#654321',
      },
    },
  },
  plugins: [],
}

