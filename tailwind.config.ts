import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        garnet: {
          DEFAULT: '#6B0F1A',
          dark: '#4A0A12',
          light: '#8A1B27',
        },
        ink: '#2A1D1F',
        blush: '#FBEAEC',
        gold: {
          DEFAULT: '#C9A15A',
          soft: '#E3CB98',
        },
        night: '#0B0908',
      },
      fontFamily: {
        script: ['"Great Vibes"', 'cursive'],
        display: ['"Playfair Display"', 'serif'],
        body: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'grain': "url('/images/grain.png')",
      },
      boxShadow: {
        soft: '0 8px 40px -12px rgba(107, 15, 26, 0.25)',
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.12)',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(-14px) translateX(6px)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        drift: 'drift 8s ease-in-out infinite',
        shimmer: 'shimmer 3s ease-in-out infinite',
        fadeUp: 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
} satisfies Config;
