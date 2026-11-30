/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e6006d',
        'bg-light': '#e3edf7',
        'text-gray': '#90979f',
        'gradient-pink': '#f70178',
        'gradient-purple': '#a00c9c',
        'gradient-dark': '#630db2',
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(180deg,rgba(247,1,120,1)0%,rgba(160,8,156,1)51%,rgba(99,13,178,1)100%)',
        'gradient-white-bg': 'linear-gradient(0deg,#fff 0%,#edf4fa 51%,#e5eef7 100%)',
        'gradient-white-bg2': 'linear-gradient(98deg,#e5eef7 0%,#fff 100%)',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'hover': '0px 10px 20px rgba(0, 0, 0, 0.19), 0px 6px 6px rgba(0, 0, 0, 0.23)',
      },
      screens: {
        'xs': '320px',
        'sm': '576px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1200px',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideLeft: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideRight: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.5s ease-in-out',
        slideUp: 'slideUp 0.5s ease-out',
        slideDown: 'slideDown 0.5s ease-out',
        slideLeft: 'slideLeft 0.5s ease-out',
        slideRight: 'slideRight 0.5s ease-out',
      },
    },
  },
  plugins: [],
}
