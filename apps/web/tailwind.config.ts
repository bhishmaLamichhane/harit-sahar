import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2D6A4F',
          50:  '#F0F9F4',
          100: '#D8F0E3',
          150: '#B7E4C7',
          200: '#95D5B2',
          300: '#74C69D',
          400: '#52B788',
          500: '#40916C',
          600: '#2D6A4F',
          700: '#1B4332',
          800: '#0D2B1D',
          900: '#071A12',
        },
        accent: {
          DEFAULT: '#52B788',
          lime:   '#A3D977',
          gold:   '#F4C542',
          sky:    '#7EC8E3',
        },
        surface: {
          DEFAULT: '#F8FAF9',
          card:    '#FFFFFF',
          dark:    '#1B4332',
        },
        earth: {
          50:  '#FDFAF5',
          100: '#F5EDD9',
          200: '#EAD9B0',
          300: '#D4B483',
        },
      },
      fontFamily: {
        inter: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        ne:    ['var(--font-devanagari)', 'sans-serif'],
        display: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'card':    '0 1px 3px 0 rgb(0 0 0 / 0.07), 0 1px 2px -1px rgb(0 0 0 / 0.07)',
        'card-md': '0 4px 16px 0 rgb(45 106 79 / 0.10), 0 1px 4px -1px rgb(0 0 0 / 0.06)',
        'card-lg': '0 8px 32px 0 rgb(45 106 79 / 0.14), 0 2px 8px -2px rgb(0 0 0 / 0.08)',
        'glow-sm': '0 0 12px 0 rgb(82 183 136 / 0.35)',
        'glow':    '0 0 24px 0 rgb(82 183 136 / 0.45)',
        'glow-lg': '0 0 48px 0 rgb(82 183 136 / 0.35)',
        'inner-green': 'inset 0 2px 8px 0 rgb(45 106 79 / 0.12)',
      },
      backgroundImage: {
        'hero-gradient':     'linear-gradient(135deg, #1B4332 0%, #2D6A4F 50%, #40916C 100%)',
        'hero-radial':       'radial-gradient(ellipse at 70% 50%, #52B788 0%, transparent 60%)',
        'card-gradient':     'linear-gradient(135deg, #FFFFFF 0%, #F0F9F4 100%)',
        'primary-gradient':  'linear-gradient(135deg, #2D6A4F 0%, #52B788 100%)',
        'accent-gradient':   'linear-gradient(135deg, #52B788 0%, #74C69D 100%)',
        'dark-gradient':     'linear-gradient(180deg, #1B4332 0%, #0D2B1D 100%)',
        'glass-gradient':    'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 100%)',
        'leaf-pattern':      "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2352b788' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      keyframes: {
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-down': {
          '0%':   { opacity: '0', transform: 'translateY(-16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-left': {
          '0%':   { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-right': {
          '0%':   { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-8px) rotate(3deg)' },
        },
        'spin-slow': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'pulse-green': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgb(82 183 136 / 0.4)' },
          '50%':      { boxShadow: '0 0 0 12px rgb(82 183 136 / 0)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'count-up': {
          '0%':   { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'leaf-drift': {
          '0%':         { transform: 'translateX(0) translateY(0) rotate(0deg)', opacity: '0' },
          '10%':        { opacity: '1' },
          '90%':        { opacity: '1' },
          '100%':       { transform: 'translateX(40px) translateY(-120px) rotate(45deg)', opacity: '0' },
        },
        'progress-fill': {
          '0%':   { width: '0%' },
          '100%': { width: 'var(--progress)' },
        },
        'ripple': {
          '0%':   { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
      },
      animation: {
        'fade-in':       'fade-in 0.5s ease-out both',
        'fade-up':       'fade-up 0.6s ease-out both',
        'fade-up-slow':  'fade-up 0.9s ease-out both',
        'fade-down':     'fade-down 0.5s ease-out both',
        'slide-left':    'slide-left 0.6s ease-out both',
        'slide-right':   'slide-right 0.6s ease-out both',
        'scale-in':      'scale-in 0.5s ease-out both',
        'float':         'float 4s ease-in-out infinite',
        'float-slow':    'float-slow 6s ease-in-out infinite',
        'float-delayed': 'float 4s ease-in-out 1.5s infinite',
        'spin-slow':     'spin-slow 20s linear infinite',
        'pulse-green':   'pulse-green 2s ease-in-out infinite',
        'shimmer':       'shimmer 2s linear infinite',
        'leaf-drift':    'leaf-drift 8s ease-in-out infinite',
        'progress-fill': 'progress-fill 1.2s ease-out forwards',
        'ripple':        'ripple 0.6s ease-out forwards',
      },
      transitionTimingFunction: {
        'bounce-gentle': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth-out':    'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '88': '22rem',
        '100': '25rem',
        '112': '28rem',
        '128': '32rem',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;
