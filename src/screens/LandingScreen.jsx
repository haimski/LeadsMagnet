import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

const badges = [
  { icon: '🤖', text: 'מבוסס על AI ואוטומציה מתקדמת' },
  { icon: '✓', text: 'ללא התחייבות' },
  { icon: '🔒', text: '100% חינמי ומאובטח' },
  { icon: '⏱', text: '3 דקות בלבד' },
]

const features = [
  { icon: '⚡', title: 'גלה את הנזילויות', desc: 'נמצא בדיוק איפה הכסף והזמן שלך הולכים לאיבוד — בלי ניחושים.' },
  { icon: '🤖', title: 'אוטומציה ו-AI בשבילך', desc: 'נראה לך איזה תהליכים ניתן להפעיל על טייס אוטומטי — כדי שאתה תתפנה לדברים שבאמת צומחים.' },
  { icon: '💰', title: 'תרוויח יותר, תעבד פחות', desc: 'תוכנית פעולה ממוקדת: מה לשנות, באיזה סדר, וכמה כסף זה שווה לך בפועל.' },
]

export default function LandingScreen() {
  const navigate = useNavigate()
  return (
    <>
      <Header />
      <main className="animate-fadeInUp">
        <div className="max-w-2xl mx-auto px-5 py-14 sm:py-20 text-center">

          {/* Eyebrow */}
          <p className="text-primary font-bold text-sm uppercase tracking-widest mb-4">
            ניתוח עסקי חינמי · מבוסס AI
          </p>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-navy leading-tight mb-5">
            גלה אם אתה יכול<br />
            <span className="text-primary">לעבוד פחות ולהרוויח יותר</span><br />
            באמצעות אוטומציה ובינה מלאכותית
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate mb-2 max-w-lg mx-auto leading-relaxed">
            שאלון חינמי של 3 דקות שחושף לך בדיוק אילו תהליכים בעסק שלך אפשר להפוך לאוטומטיים —
            ומה זה שווה לך בכסף ובשעות כל חודש.
          </p>
          <p className="text-base text-slate mb-10 max-w-md mx-auto">
            בסוף תקבל תוכנית פעולה אישית: מה לאוטומט, באיזה סדר, וכמה זה יחזיר לך.
          </p>

          {/* CTA */}
          <button
            onClick={() => navigate('/quiz')}
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-xl px-10 py-4 rounded-full transition-all hover:-translate-y-0.5 animate-pulseRing shadow-lg">
            <span>גלה את הפוטנציאל שלך</span>
            <span>◄</span>
          </button>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-3 mt-10 mb-14">
            {badges.map(b => (
              <div key={b.text} className="flex items-center gap-2 bg-white border border-borderClr rounded-full px-4 py-2 text-sm text-slate shadow-card">
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-right">
            {features.map(f => (
              <div key={f.title} className="bg-white border border-borderClr rounded-2xl p-5 shadow-card hover:shadow-cardHover hover:-translate-y-1 transition-all">
                <div className="text-3xl mb-3">{f.icon}</div>
                <p className="font-bold text-navy text-base mb-1">{f.title}</p>
                <p className="text-slate text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </>
  )
}
