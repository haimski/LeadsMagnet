/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pageBg: '#EEF2FF',
        primary: { DEFAULT: '#1A6FE8', hover: '#1560D4', light: '#EEF2FF' },
        borderClr: '#D1D9F0',
        navy: '#0D1B3E',
        slate: '#64748B',
        ok: '#16A34A',
        warn: '#D97706',
        danger: '#DC2626',
      },
      fontFamily: { assistant: ['Assistant', 'sans-serif'] },
      boxShadow: {
        card: '0 2px 16px rgba(26,111,232,0.08)',
        cardHover: '0 8px 32px rgba(26,111,232,0.18)',
      },
      keyframes: {
        fadeInUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseRing: { '0%,100%': { boxShadow: '0 0 0 0 rgba(26,111,232,0.5)' }, '50%': { boxShadow: '0 0 0 14px rgba(26,111,232,0)' } },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.45s ease both',
        pulseRing: 'pulseRing 2s infinite',
      },
    },
  },
  plugins: [],
}
