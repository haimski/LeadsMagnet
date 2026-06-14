import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'

function DashboardMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-sm mx-auto">
      {/* mock top bar */}
      <div className="bg-navy/95 px-4 py-2.5 flex items-center justify-between">
        <span className="text-white/60 text-xs font-mono">ANALYTICS_DASHBOARD_v4</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
          <div className="w-2.5 h-2.5 rounded-full bg-white/50" />
          <div className="w-2.5 h-2.5 rounded-full bg-danger" />
        </div>
      </div>
      {/* mock content */}
      <div className="p-4 bg-pageBg">
        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* bar chart mini */}
          <div className="bg-white rounded-xl p-3 shadow-card">
            <div className="flex items-end gap-1 h-14 mb-2">
              {[40, 65, 50, 80, 60].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 3 ? '#1A6FE8' : '#93C5FD' }} />
              ))}
            </div>
            <p className="text-xs text-slate text-center">יעול תהליכים</p>
          </div>
          {/* donut mini */}
          <div className="bg-white rounded-xl p-3 shadow-card flex flex-col items-center justify-center">
            <div className="relative w-16 h-16">
              <svg viewBox="0 0 36 36" className="-rotate-90 w-full h-full">
                <circle cx="18" cy="18" r="14" fill="none" stroke="#D1D9F0" strokeWidth="4" />
                <circle cx="18" cy="18" r="14" fill="none" stroke="#DC2626" strokeWidth="4"
                  strokeDasharray="87.96" strokeDashoffset="22.9" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-extrabold text-navy">74%</span>
              </div>
            </div>
            <p className="text-xs text-slate mt-1 text-center">נזילת תקציב שנתית</p>
          </div>
        </div>
        {/* savings row */}
        <div className="bg-white rounded-xl p-3 shadow-card flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-white text-sm font-bold">₪</span>
            </div>
            <div>
              <p className="text-xs text-slate">פוטנציאל חיסכון חודשי</p>
              <p className="font-extrabold text-navy text-sm">₪42,500</p>
            </div>
          </div>
          <span className="text-ok text-lg">↗</span>
        </div>
      </div>
      {/* dots */}
      <div className="bg-pageBg px-4 pb-3 flex justify-center gap-1.5">
        {[0,1,2].map(i => <div key={i} className={`w-1.5 h-1.5 rounded-full ${i===0?'bg-primary':'bg-borderClr'}`}/>)}
      </div>
    </div>
  )
}

const checkmarks = ['ללא התחייבות', 'תוצאות מיידיות', 'מבוסס על 200+ עסקים']

export default function LandingScreen() {
  const navigate = useNavigate()

  return (
    <>
      <Header />
      <main>
        {/* Hero — dark blue gradient */}
        <section style={{ background: 'linear-gradient(135deg, #1A6FE8 0%, #0D1B3E 60%)' }} className="relative overflow-hidden">
          {/* dot grid decoration */}
          <div className="absolute top-6 left-6 grid grid-cols-5 gap-1.5 opacity-20">
            {Array.from({ length: 25 }).map((_, i) => <div key={i} className="w-1 h-1 rounded-full bg-white" />)}
          </div>

          {/* badge top-right */}
          <div className="absolute top-6 right-0 left-0 flex justify-end px-6 sm:px-12">
            <span className="border border-white/40 text-white/90 text-sm font-medium px-4 py-1.5 rounded-full flex items-center gap-2">
              🔍 סריקה עסקית חינמית
            </span>
          </div>

          <div className="max-w-5xl mx-auto px-5 sm:px-10 pt-20 pb-16 flex flex-col-reverse sm:flex-row items-center gap-10">
            {/* Left: dashboard mockup */}
            <div className="w-full sm:w-1/2 animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
              <DashboardMockup />
            </div>

            {/* Right: headline + CTA */}
            <div className="w-full sm:w-1/2 text-right animate-fadeInUp">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
                גלה כמה כסף העסק שלך מפסיד בכל חודש
              </h1>
              <p className="text-white/80 text-base sm:text-lg mb-6 leading-relaxed">
                סקר חינמי של 3 דקות שחושף את הנזילויות הנסתרות בעסק שלך, ומציע פתרונות אוטומציה מבוססי AI לחיסכון מיידי.
              </p>

              {/* checkmarks */}
              <div className="flex flex-col gap-2 mb-8">
                {checkmarks.map(c => (
                  <div key={c} className="flex items-center justify-end gap-2">
                    <span className="text-white/90 text-sm font-medium">{c}</span>
                    <div className="w-5 h-5 rounded-full bg-ok flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold leading-none">✓</span>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={() => navigate('/quiz')}
                className="inline-flex items-center gap-3 bg-white text-primary font-extrabold text-lg px-10 py-4 rounded-full hover:bg-primary-light transition-all hover:-translate-y-0.5 shadow-xl animate-pulseRing">
                התחל סריקה עכשיו <span>←</span>
              </button>
            </div>
          </div>
        </section>

        {/* Social proof strip */}
        <section className="bg-white border-b border-borderClr py-8 px-5 text-center">
          <p className="text-slate text-sm font-medium mb-5 uppercase tracking-widest">טכנולוגיה בשירות המובילים בשוק</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-40">
            {['ChatGPT', 'Make.com', 'Zapier', 'HubSpot', 'Monday'].map(name => (
              <span key={name} className="font-bold text-navy text-sm tracking-wide">{name}</span>
            ))}
          </div>
        </section>

        {/* Feature cards */}
        <section className="max-w-4xl mx-auto px-5 py-14">
          <h2 className="text-2xl font-extrabold text-navy text-center mb-2">מה תקבל בסוף הסריקה?</h2>
          <p className="text-slate text-center mb-8 text-sm">תוכנית פעולה ממוקדת — מה לשנות, באיזה סדר, וכמה זה שווה לך</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-right">
            {[
              { icon: '⚡', title: 'גלה את הנזילויות', desc: 'נמצא בדיוק איפה הכסף והזמן שלך הולכים לאיבוד — בלי ניחושים.' },
              { icon: '🤖', title: 'אוטומציה ו-AI בשבילך', desc: 'נראה לך איזה תהליכים ניתן להפעיל על טייס אוטומטי כדי שאתה תתפנה לצמיחה.' },
              { icon: '💰', title: 'תרוויח יותר, תעבד פחות', desc: 'תוכנית פעולה ממוקדת: מה לשנות, באיזה סדר, וכמה כסף זה שווה לך בפועל.' },
            ].map(f => (
              <div key={f.title} className="bg-white border border-borderClr rounded-2xl p-6 shadow-card hover:shadow-cardHover hover:-translate-y-1 transition-all">
                <div className="text-3xl mb-3">{f.icon}</div>
                <p className="font-bold text-navy text-base mb-2">{f.title}</p>
                <p className="text-slate text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
