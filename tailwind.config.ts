import type { Config } from 'tailwindcss'
import forms from '@tailwindcss/forms'

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#3B82F6',
          secondary: '#06B6D4',
          accent: '#38BDF8',
          dark: '#0F172A',
          card: '#1E293B',
        },
      },
      fontFamily: {
        display: ['Sora', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at top left, rgba(59, 130, 246, 0.28), transparent 45%), radial-gradient(circle at top right, rgba(6, 182, 212, 0.18), transparent 35%), linear-gradient(180deg, rgba(15, 23, 42, 1) 0%, rgba(2, 6, 23, 1) 100%)',
        'hero-glow-light':
          'radial-gradient(circle at top left, rgba(59, 130, 246, 0.16), transparent 45%), radial-gradient(circle at top right, rgba(6, 182, 212, 0.14), transparent 35%), linear-gradient(180deg, rgba(248, 250, 252, 1) 0%, rgba(241, 245, 249, 1) 100%)',
      },
      boxShadow: {
        glass: '0 20px 50px rgba(15, 23, 42, 0.28)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.08)' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [forms],
}

export default config