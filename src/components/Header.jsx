import { Link } from 'react-router-dom'

export default function Header({ backLink = false }) {
  return (
    <header className="bg-white border-b border-borderClr sticky top-0 z-50 px-4 sm:px-6 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 font-bold text-navy text-lg no-underline">
        <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        <span>ניתוח עסקי | יועץ הצמיחה שלך</span>
      </Link>
      {backLink && (
        <Link to="/" className="text-primary font-semibold text-sm flex items-center gap-1 hover:text-primary-hover transition-colors">
          <span>→</span> חזור לסקר
        </Link>
      )}
    </header>
  )
}
