/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#E8FAF0',
          100: '#C9F4D4',
          200: '#B0EFC0',
          300: '#9DE8B0',
          400: '#A8E8BC',
        },
        text: {
          primary: '#1E5A3B',
          secondary: '#2D7A52',
          subtle: '#4A9A6A',
        },
        blush: '#FFE5EC',
        butter: '#FFF8DC',
        powder: '#D4E4F7',
        beige: '#F5F1E8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'mint-sm': '0 2px 12px rgba(201, 244, 212, 0.2)',
        'mint-md': '0 8px 24px rgba(201, 244, 212, 0.3)',
        'mint-lg': '0 16px 48px rgba(30, 90, 59, 0.1)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 8s infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}

