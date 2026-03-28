import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-serif)'],
        sans: ['var(--font-sans)'],
      },
      colors: {
        navy: {
          DEFAULT: '#0f1a2e',
          900: '#0a1220',
          800: '#0f1a2e',
          700: '#1a2a45',
          600: '#253a5c',
          500: '#3a5580',
        },
        copper: {
          DEFAULT: '#B87333',
          light: '#d4915c',
          dark: '#8a5226',
        },
        warm: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#ebe3d5',
          300: '#d9cdb8',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
