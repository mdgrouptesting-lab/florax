import type { Config } from 'tailwindcss';
import colors from 'tailwindcss/colors';
import plugin from 'tailwindcss/plugin';

/*
 * Dark mode swaps CSS variables, so components need no dark: classes.
 * Neutrals flip completely. In coloured palettes only the pale tints (50-200)
 * and the dark text shades (600-950) flip; solid colours stay the same.
 */
type Scale = Record<string, string>;

const scale = (hexes: string): Scale =>
  Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950].map((k, i) => [k, `#${hexes.split(' ')[i]}`]));

// From the FlowRax logo: green leads, the water blue is an accent.
const brand = scale('f1faec def3d3 bfe7aa 95d576 6cbd49 4aa329 37831d 2b661a 26511a 1c3f14 0e260a');
const water = scale('eef6ff d9eafd b5d6fb 82b9f5 4794ea 1c74d8 0f5cba 0d4a98 0f3d7c 0e2f60 081c3d');
const slateDark = scale('171f14 1c2618 2b3825 40503a 7c8a75 9aa893 b9c5b3 d3dccf e5ebe2 f3f7f1 ffffff');

const PALETTES: Record<string, Scale> = {
  brand,
  water,
  amber: colors.amber,
  emerald: colors.emerald,
  rose: colors.rose,
  red: colors.red,
};
const TINTS: Record<string, string> = { 50: '950', 100: '900', 200: '800' };
const TEXTS: Record<string, string> = { 600: '400', 700: '300', 800: '200', 900: '100', 950: '50' };

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(' ');
const use = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const light: Scale = { '--surface': '255 255 255' };
const dark: Scale = { '--surface': '17 24 15' };
const slate: Scale = {};
const tinted: Record<string, Scale> = {};
const text: Record<string, Scale> = {};

for (const shade of Object.keys(slateDark)) {
  light[`--slate-${shade}`] = rgb((colors.slate as Scale)[shade]);
  dark[`--slate-${shade}`] = rgb(slateDark[shade]);
  slate[shade] = use(`slate-${shade}`);
}
for (const [name, palette] of Object.entries(PALETTES)) {
  tinted[name] = { ...palette };
  text[name] = {};
  for (const [from, to] of Object.entries(TINTS)) {
    light[`--${name}-${from}`] = rgb(palette[from]);
    dark[`--${name}-${from}`] = rgb(palette[to]);
    tinted[name][from] = use(`${name}-${from}`);
    // Pale text sits on solid colours, which do not flip.
    text[name][from] = palette[from];
  }
  for (const [from, to] of Object.entries(TEXTS)) {
    light[`--${name}-text-${from}`] = rgb(palette[from]);
    dark[`--${name}-text-${from}`] = rgb(palette[to]);
    text[name][from] = use(`${name}-text-${from}`);
  }
}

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
        ...tinted,
        slate,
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
      textColor: text,
      // Only backgrounds: white text and white borders stay white.
      backgroundColor: { white: use('surface') },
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
        grow: 'grow 6s linear both',
      },
    },
  },
  plugins: [plugin(({ addBase }) => addBase({ ':root': light, '.dark': { ...dark, 'color-scheme': 'dark' } }))],
};

export default config;
