import { useNavigate } from 'react-router-dom'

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
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(135deg, #1A6FE8 0%, #0D1B3E 60%)' }}>
      {/* dot grid decorations */}
      <div className="absolute top-4 left-4 grid grid-cols-5 gap-1.5 opacity-15 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => <div key={i} className="w-1 h-1 rounded-full bg-white" />)}
      </div>
      <div className="absolute bottom-4 right-4 grid grid-cols-5 gap-1.5 opacity-15 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => <div key={i} className="w-1 h-1 rounded-full bg-white" />)}
      </div>

      {/* badge top-right */}
      <div className="flex justify-end px-6 sm:px-12 pt-5">
        <span className="border border-white/30 text-white/80 text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5">
          🔍 סריקה עסקית חינמית
        </span>
      </div>

      {/* Main content — centered, fills viewport */}
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-5xl mx-auto px-5 sm:px-10 py-4 flex flex-col-reverse sm:flex-row items-center gap-8">
          {/* Left: dashboard mockup */}
          <div className="w-full sm:w-1/2 animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
            <DashboardMockup />
          </div>

          {/* Right: headline + CTA */}
          <div className="w-full sm:w-1/2 text-right animate-fadeInUp">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white leading-tight mb-3">
              גלה איך לעבוד פחות ולהרוויח יותר — תוך 3 דקות
            </h1>
            <p className="text-white/75 text-sm sm:text-base mb-4 leading-relaxed">
              נתח את העסק שלך בחינם וגלה אילו תהליכים גוזלים ממך זמן וכסף — עם תוכנית פעולה מותאמת אישית.
            </p>

            {/* checkmarks */}
            <div className="flex flex-col gap-1.5 mb-5">
              {checkmarks.map(c => (
                <div key={c} className="flex items-center justify-end gap-2">
                  <span className="text-white/85 text-sm font-medium">{c}</span>
                  <div className="w-4 h-4 rounded-full bg-ok flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold leading-none">✓</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/quiz')}
              className="inline-flex items-center gap-3 bg-white text-primary font-extrabold text-base px-8 py-3.5 rounded-full hover:bg-primary-light transition-all hover:-translate-y-0.5 shadow-xl animate-pulseRing">
              התחל סריקה עכשיו <span>←</span>
            </button>

            {/* Feature cards */}
            <div className="grid grid-cols-3 gap-2 mt-5">
              {[
                { icon: '⚡', title: 'גלה את הנזילויות', desc: 'בדיוק איפה הכסף והזמן שלך הולכים לאיבוד.' },
                { icon: '🤖', title: 'אוטומציה ו-AI', desc: 'אילו תהליכים אפשר להפעיל על טייס אוטומטי.' },
                { icon: '💰', title: 'תוכנית פעולה', desc: 'מה לשנות, באיזה סדר, וכמה זה שווה לך.' },
              ].map(f => (
                <div key={f.title} className="rounded-xl p-3 text-right" style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
                  <div className="text-xl mb-1">{f.icon}</div>
                  <p className="font-bold text-white text-xs mb-0.5">{f.title}</p>
                  <p className="text-white/55 text-xs leading-snug">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slim footer */}
      <footer className="px-6 py-3 flex items-center justify-between border-t border-white/10">
        <p className="text-white/30 text-xs">© Synergix Tech Solutions 2024</p>
        <div className="flex gap-4 text-xs text-white/40">
          <a href="/privacy" className="hover:text-white/70 transition-colors">מדיניות פרטיות</a>
          <a href="/terms" className="hover:text-white/70 transition-colors">תנאי שימוש</a>
        </div>
      </footer>
    </div>
  )
}
