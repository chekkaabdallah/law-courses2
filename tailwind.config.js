/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#eef3f8',
          100: '#d9e4ef',
          200: '#b6c9de',
          300: '#8aa5c4',
          400: '#5d7fa2',
          500: '#3c6084',
          600: '#2b4a68',
          700: '#1c3752',
          800: '#102C4C',
          900: '#0b2038',
          950: '#071525',
        },
        gold: {
          50: '#fbf8f1',
          100: '#f5edda',
          200: '#e9d9b3',
          300: '#dcc189',
          400: '#d0ab64',
          500: '#C6A15B',
          600: '#b08a44',
          700: '#8d6c36',
          800: '#6b512a',
          900: '#4d3a1f',
        },
        ink: {
          50: '#f4f7fa',
          100: '#e7edf3',
          200: '#c9d6e2',
          300: '#a1b6cb',
          400: '#7892ae',
          500: '#5a7592',
          600: '#465d78',
          700: '#3a4c62',
          800: '#24364B',
          900: '#1a293a',
          950: '#101c28',
        },
      },
      fontFamily: {
        arabic: ['Cairo', 'Tajawal', 'Segoe UI', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 44, 76, 0.06), 0 8px 24px -8px rgba(16, 44, 76, 0.12)',
        'card-hover': '0 2px 4px rgba(16, 44, 76, 0.08), 0 16px 40px -8px rgba(16, 44, 76, 0.2)',
        gold: '0 4px 16px -4px rgba(198, 161, 91, 0.45)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) both',
        shimmer: 'shimmer 1.8s linear infinite',
      },
    },
  },
  plugins: [],
};
