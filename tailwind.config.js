/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff',
          100: '#d9e6ff',
          200: '#bcd3ff',
          300: '#8eb6ff',
          400: '#598dff',
          500: '#3366ff',
          600: '#1f47f5',
          700: '#1736e1',
          800: '#192eb6',
          900: '#1a2d8f',
          950: '#141b57',
        },
        navy: {
          50: '#f4f6fb',
          100: '#eaeef7',
          200: '#d3dbed',
          300: '#adbbe0',
          400: '#7f93c9',
          500: '#5a72b0',
          600: '#44599a',
          700: '#38487d',
          800: '#1f2a4a',
          900: '#0f1830',
          950: '#080d1e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(15, 24, 48, 0.06), 0 1px 2px rgba(15, 24, 48, 0.04)',
        'card-hover': '0 8px 24px rgba(15, 24, 48, 0.10), 0 2px 6px rgba(15, 24, 48, 0.06)',
      },
      keyframes: {
        'slide-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(-12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'slide-in': 'slide-in 0.25s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'toast-in': 'toast-in 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
