import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-navy mt-12 py-8 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="font-bold text-white text-lg">Synergix Tech</p>
          <p className="text-sm text-white/50 mt-0.5">© Synergix Tech Solutions 2024. כל הזכויות שמורות.</p>
        </div>
        <div className="flex items-center gap-5 text-sm text-white/70">
          <Link to="/privacy" className="hover:text-white transition-colors">מדיניות פרטיות</Link>
          <Link to="/terms" className="hover:text-white transition-colors">תנאי שימוש</Link>
          <Link to="/" className="hover:text-white transition-colors">הצהרת נגישות</Link>
        </div>
      </div>
      <div className="max-w-5xl mx-auto mt-4 pt-4 border-t border-white/10">
        <p className="text-xs text-white/40 text-center">הניתוח מיועד להמחשה בלבד ואינו מהווה ייעוץ מקצועי | SYNERGIX TECH SOLUTIONS | AI AUTOMATION SYSTEMS</p>
      </div>
    </footer>
  )
}
