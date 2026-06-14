import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const badges = [
  { icon: '👥', text: 'מבוסס על ניתוח של 200+ עסקים' },
  { icon: '✓', text: 'ללא התחייבות' },
  { icon: '🔒', text: '100% חינמי ומאובטח' },
  { icon: '⏱', text: '3 דקות בלבד' },
]

export default function LandingScreen() {
  const navigate = useNavigate()
  return (
    <>
      <Header />
      <main className="animate-fadeInUp">
        <div className="max-w-2xl mx-auto px-5 py-16 sm:py-24 text-center">
          <p className="text-primary font-bold text-sm uppercase tracking-widest mb-3">ניתוח עסקי חינמי · 3 דקות בלבד</p>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-navy leading-tight mb-5">
            תעבד פחות.<br /><span className="text-primary">תרוויח יותר.</span>
          </h1>
          <p className="text-lg sm:text-xl text-slate mb-3 max-w-lg mx-auto leading-relaxed">
            ניתוח חכם שמגלה לך בדיוק איפה העסק שלך מאבד כסף — ואיך לעצור את זה עכשיו.
          </p>
          <p className="text-base text-slate mb-10 max-w-md mx-auto">
            בסוף תקבל תוכנית פעולה אישית: מה לשנות, באיזה סדר, ומה תרוויח מזה.
          </p>
          <button
            onClick={() => navigate('/quiz')}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-xl px-10 py-4 rounded-full transition-all hover:-translate-y-0.5 animate-pulseRing shadow-lg">
            <span>קבל את הניתוח שלך</span>
            <span>◄</span>
          </button>

          <div className="flex flex-wrap justify-center gap-3 mt-12">
            {badges.map(b => (
              <div key={b.text} className="flex items-center gap-2 bg-white border border-borderClr rounded-full px-4 py-2 text-sm text-slate shadow-card">
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
