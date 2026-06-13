/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        pageBg: '#F8FAFF',
        primary: { DEFAULT: '#2563EB', hover: '#1D4ED8', light: '#EFF6FF' },
        borderClr: '#DBEAFE',
        navy: '#1E3A5F',
        slate: '#64748B',
        ok: '#16A34A',
        warn: '#D97706',
        danger: '#DC2626',
      },
      fontFamily: { assistant: ['Assistant', 'sans-serif'] },
      boxShadow: {
        card: '0 2px 16px rgba(37,99,235,0.08)',
        cardHover: '0 8px 32px rgba(37,99,235,0.16)',
      },
      keyframes: {
        fadeInUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseRing: { '0%,100%': { boxShadow: '0 0 0 0 rgba(37,99,235,0.5)' }, '50%': { boxShadow: '0 0 0 14px rgba(37,99,235,0)' } },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.45s ease both',
        pulseRing: 'pulseRing 2s infinite',
      },
    },
  },
  plugins: [],
}
