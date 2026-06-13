import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-primary-light border-t border-borderClr mt-12 py-6 px-4 text-center text-sm text-slate">
      <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mb-2">
        <Link to="/privacy" className="text-primary hover:underline">מדיניות פרטיות</Link>
        <span className="text-borderClr">|</span>
        <Link to="/terms" className="text-primary hover:underline">תנאי שימוש</Link>
        <span className="text-borderClr">|</span>
        <span>© 2025 כל הזכויות שמורות</span>
      </div>
      <p className="text-xs text-slate">הניתוח מיועד להמחשה בלבד ואינו מהווה ייעוץ מקצועי</p>
    </footer>
  )
}
