import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx,js,jsx,mdx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', lg: '2rem' },
      screens: { '2xl': '1280px' },
    },
    extend: {
      colors: {
        brand: {
          50: '#eefbf3',
          100: '#d6f5e1',
          200: '#b0eac8',
          300: '#7cd8a7',
          400: '#46bf82',
          500: '#22a366',
          600: '#12834f',
          700: '#0f6941',
          800: '#105436',
          900: '#0e452e',
          950: '#06261a',
        },
        slate: {
          50: '#f6f8f7',
          100: '#eef2f0',
          200: '#dfe6e2',
          300: '#c6d0ca',
          400: '#94a39b',
          500: '#66756d',
          600: '#4b5852',
          700: '#39443f',
          800: '#232c28',
          900: '#151c19',
          950: '#0b100e',
        },
        accent: {
          50: '#fffbea',
          100: '#fff3c4',
          200: '#fce588',
          300: '#fadb5f',
          400: '#f7c948',
          500: '#f0b429',
          600: '#de911d',
          700: '#cb6e17',
          800: '#b44d12',
          900: '#8d2b0b',
        },
        ink: {
          50: '#f6f8f7',
          100: '#ebefed',
          200: '#d6deda',
          300: '#b3bfb9',
          400: '#87968e',
          500: '#66766e',
          600: '#515f58',
          700: '#414d47',
          800: '#2c3731',
          900: '#18211d',
          950: '#0e1512',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
        display: ['var(--font-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(14,30,22,.04), 0 8px 30px rgba(14,30,22,.07)',
        lift: '0 10px 40px -12px rgba(15,105,65,.4)',
        glow: '0 0 0 1px rgba(34,163,102,.25), 0 18px 50px -18px rgba(34,163,102,.55)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        grow: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
      },
      animation: {
        'fade-up': 'fade-up .6s cubic-bezier(.21,.6,.35,1) both',
        'fade-in': 'fade-in .5s ease both',
        marquee: 'marquee 32s linear infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
