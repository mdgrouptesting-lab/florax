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
      // From the FlowRax logo: green leads, the water blue is an accent.
      colors: {
        brand: {
          50: '#f1faec',
          100: '#def3d3',
          200: '#bfe7aa',
          300: '#95d576',
          400: '#6cbd49',
          500: '#4aa329',
          600: '#37831d',
          700: '#2b661a',
          800: '#26511a',
          900: '#1c3f14',
          950: '#0e260a',
        },
        water: {
          50: '#eef6ff',
          100: '#d9eafd',
          200: '#b5d6fb',
          300: '#82b9f5',
          400: '#4794ea',
          500: '#1c74d8',
          600: '#0f5cba',
          700: '#0d4a98',
          800: '#0f3d7c',
          900: '#0e2f60',
          950: '#081c3d',
        },
        ink: {
          50: '#f4f8f2',
          100: '#e6eee2',
          200: '#ccdac5',
          300: '#a5b99c',
          400: '#77906c',
          500: '#57704c',
          600: '#43583a',
          700: '#35462e',
          800: '#22301d',
          900: '#162112',
          950: '#0c140a',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
        display: ['var(--font-sans)', 'DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(22,50,14,.04), 0 8px 30px rgba(22,50,14,.07)',
        lift: '0 10px 40px -12px rgba(43,102,26,.35)',
        glow: '0 0 0 1px rgba(74,163,41,.25), 0 18px 50px -18px rgba(74,163,41,.55)',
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
