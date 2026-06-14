import { Link } from 'react-router-dom'

function SxLogo() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8" fill="none">
      <rect width="32" height="32" rx="6" fill="#1A6FE8" />
      <text x="16" y="22" textAnchor="middle" fill="white" fontSize="14" fontWeight="800" fontFamily="Assistant,sans-serif">SX</text>
    </svg>
  )
}

export default function Header({ backLink = false }) {
  return (
    <header className="bg-white border-b border-borderClr sticky top-0 z-50 px-4 sm:px-8 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 no-underline">
        <SxLogo />
        <span className="font-bold text-primary text-lg leading-tight">Synergix Tech</span>
      </Link>
      {backLink ? (
        <Link to="/" className="text-primary font-semibold text-sm flex items-center gap-1 hover:text-primary-hover transition-colors">
          <span>→</span> חזור לסקר
        </Link>
      ) : (
        <nav className="hidden sm:flex items-center gap-6 text-sm text-slate font-medium">
          <span className="hover:text-navy cursor-pointer transition-colors">פתרונות</span>
          <span className="hover:text-navy cursor-pointer transition-colors">סיפורי הצלחה</span>
          <span className="hover:text-navy cursor-pointer transition-colors">עלינו</span>
          <Link to="/quiz" className="bg-primary hover:bg-primary-hover text-white font-bold px-4 py-1.5 rounded-full text-sm transition-colors">
            התחל סריקה
          </Link>
        </nav>
      )}
    </header>
  )
}
