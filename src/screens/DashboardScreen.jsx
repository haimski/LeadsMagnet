import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar, Radar } from 'react-chartjs-2'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useApp } from '../store'
import { computeScores, formatNIS } from '../utils/scoring'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
)

function GaugeCircle({ score, size = 140 }) {
  const radius = 54
  const circ = 2 * Math.PI * radius
  const strokeDashoffset = circ - (circ * Math.min(score, 100)) / 100
  const color = score >= 60 ? '#DC2626' : score >= 30 ? '#D97706' : '#2563EB'
  const label = score >= 60 ? 'קריטי' : score >= 30 ? 'בינוני' : 'סביר'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 120 120" className="-rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#DBEAFE" strokeWidth="10" />
        <circle
          cx="60" cy="60" r={radius} fill="none"
          stroke={color}
          strokeWidth="10"
          strokeDasharray={circ}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.2s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold text-navy">{score}</span>
        <span className="text-xs font-semibold" style={{ color }}>{label}</span>
      </div>
    </div>
  )
}

function AnimatedNumber({ target, prefix = '', suffix = '' }) {
  const [current, setCurrent] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    const start = Date.now()
    const duration = 1200
    const animate = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCurrent(Math.round(eased * target))
      if (progress < 1) rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => rafRef.current && cancelAnimationFrame(rafRef.current)
  }, [target])

  return (
    <span>
      {prefix}{current.toLocaleString('he-IL')}{suffix}
    </span>
  )
}

// Pain point definitions with personal advisory tone
const PAIN_DEFS = [
  {
    key: 'leadsMgmt',
    label: 'ניהול לידים',
    icon: '📋',
    advisory: (score) =>
      score >= 60
        ? 'לידים שלא מקבלים מענה תוך שעה מאבדים 80% מהסיכוי לסגירה — זה לא תיאוריה, זה נתון שאני רואה שוב ושוב. כאן יש כסף שנופל ברצפה.'
        : 'זמן המענה ללידים שלך יכול לשפר משמעותית את אחוז הסגירה. כל שיפור קטן כאן שווה הרבה בסוף החודש.',
  },
  {
    key: 'salesScore',
    label: 'תהליך מכירה',
    icon: '📉',
    advisory: (score) =>
      score >= 60
        ? 'אחוז הסגירה שלך מספר לי שהלידים טובים, אבל התהליך מאבד אותם בדרך. זה לא בעיה של מוצר — זה בעיה של מעקב ומבנה. זה ניתן לפתרון.'
        : 'יש מקום לחזק את תהליך המכירה. פולואפ ממוקד ושיטתי יכול להעלות את אחוז הסגירה שלך בצורה ניכרת.',
  },
  {
    key: 'adminScore',
    label: 'עבודה אדמיניסטרטיבית',
    icon: '⏰',
    advisory: (score) =>
      score >= 60
        ? 'כל שעת אדמין ידנית היא שעה שלא הולכת ללקוחות ולצמיחה. עם כל הכבוד לסדר — חלק גדול מהעבודה הזו אפשר פשוט להוריד לאוטומציה.'
        : 'יש עבודה ידנית שחוזרת על עצמה ואפשר לפשט אותה. גם שינוי קטן כאן ישחרר לך זמן יקר.',
  },
  {
    key: 'retentionScore',
    label: 'שימור לקוחות',
    icon: '🔄',
    advisory: (score) =>
      score >= 60
        ? 'הלקוחות שלך כבר סומכים עליך — הם רק צריכים סיבה לחזור. מערכת שימור פשוטה תכפיל את הערך מכל לקוח בלי לגייס לקוחות חדשים.'
        : 'שיפור קל בתהליך השימור יניב תוצאות מהירות. לקוחות קיימים הם ההשקעה הכי טובה שלך.',
  },
  {
    key: 'marketingScore',
    label: 'שיווק שוטף',
    icon: '📣',
    advisory: (score) =>
      score >= 60
        ? 'בלי נוכחות שיווקית קבועה, אתה נעלם מהמודעות של הלקוחות שלך בין עסקה לעסקה. זה ניתן לתיקון בלי מאמץ — ובלי לכתוב תוכן בעצמך.'
        : 'הגברת תדירות התקשורת עם לקוחות קיימים ופוטנציאליים תשמור אותך רלוונטי ותביא יותר הפניות.',
  },
]

export default function DashboardScreen() {
  const navigate = useNavigate()
  const { leadData, showToast } = useApp()

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem('bx_leadData') || '{}') } catch { return {} }
  })()
  const data = Object.keys(leadData).length > 0 ? leadData : stored

  const scores = computeScores(data)
  const { leakScore, monthlyLoss, roiPotential, leadsMgmt, salesScore, adminScore, retentionScore, marketingScore } = scores

  const firstName = data.fullName ? data.fullName.trim().split(' ')[0] : ''

  // Bar chart — RTL: reverse x-axis so bars extend from right (0) to left (max)
  const barData = {
    labels: ['ניהול לידים', 'מכירות', 'אדמיניסטרציה', 'שימור לקוחות', 'שיווק'],
    datasets: [{
      label: 'אחוז נזילות',
      data: [leadsMgmt, salesScore, adminScore, retentionScore, marketingScore],
      backgroundColor: ['#2563EB', '#3B82F6', '#60A5FA', '#93C5FD', '#BFDBFE'],
      borderRadius: 6,
      borderSkipped: false,
    }],
  }

  const barOptions = {
    indexAxis: 'y',
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { rtl: true } },
    scales: {
      x: {
        min: 0,
        max: 100,
        reverse: true, // RTL: bars open from right to left
        ticks: { callback: v => v + '%', font: { family: 'Assistant' } },
        grid: { color: '#DBEAFE' },
      },
      y: {
        position: 'right', // labels on the right side (RTL reading direction)
        ticks: { font: { family: 'Assistant', size: 12 } },
        grid: { display: false },
      },
    },
  }

  const radarData = {
    labels: ['ניהול לידים', 'מכירות', 'תפעול', 'שימור', 'שיווק'],
    datasets: [{
      label: 'בריאות עסקית',
      data: [
        Math.round((100 - leadsMgmt) / 10),
        Math.round((100 - salesScore) / 10),
        Math.round((100 - adminScore) / 10),
        Math.round((100 - retentionScore) / 10),
        Math.round((100 - marketingScore) / 10),
      ],
      backgroundColor: 'rgba(37,99,235,0.15)',
      borderColor: '#2563EB',
      borderWidth: 2,
      pointBackgroundColor: '#2563EB',
    }],
  }

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      r: {
        min: 0, max: 10,
        ticks: { stepSize: 2, font: { family: 'Assistant', size: 10 } },
        grid: { color: '#DBEAFE' },
        pointLabels: { font: { family: 'Assistant', size: 11 } },
      },
    },
  }

  // Build pain points list sorted by score
  const painPoints = PAIN_DEFS
    .map(def => ({ ...def, score: scores[def.key] }))
    .filter(p => p.score > 20)
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)

  const handleShare = () => {
    const url = window.location.origin + '?ref=share'
    navigator.clipboard.writeText(url).then(() => showToast('הקישור הועתק ללוח!'))
      .catch(() => showToast('העתק קישור: ' + url))
  }

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8 animate-fadeInUp">

        {/* Hero */}
        <div className="bg-white rounded-2xl shadow-card border border-borderClr p-6 mb-6">
          <p className="text-primary font-bold text-xs uppercase tracking-widest mb-1">הניתוח שלך מוכן</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy mb-1">
            {firstName ? `${firstName}, הנה התמונה האמיתית של העסק שלך` : 'הנה התמונה האמיתית של העסק שלך'}
          </h1>
          <p className="text-slate text-sm mb-6">
            על בסיס הנתונים שסיפקת, זיהינו את הנקודות שגובות ממך הכי הרבה — בזמן ובכסף.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <div className="flex flex-col items-center">
              <GaugeCircle score={leakScore} />
              <p className="text-sm text-slate mt-2 font-medium">מדד נזילות כולל</p>
            </div>
            <div className="flex flex-col gap-4 text-center sm:text-right w-full sm:w-auto">
              <div className="bg-red-50 rounded-xl p-4 border border-red-100">
                <p className="text-xs text-slate mb-1 font-medium">הפסד חודשי משוער</p>
                <p className="text-3xl font-extrabold text-danger">
                  <AnimatedNumber target={monthlyLoss} prefix="₪" />
                </p>
                <p className="text-xs text-slate mt-1">הולך לאיבוד בגלל תהליכים לא יעילים</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                <p className="text-xs text-slate mb-1 font-medium">פוטנציאל שיפור חודשי</p>
                <p className="text-3xl font-extrabold text-ok">
                  <AnimatedNumber target={roiPotential} prefix="₪" />
                </p>
                <p className="text-xs text-slate mt-1">ניתן להחזיר לעסק עם שינויים נכונים</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bar Chart — RTL */}
        <div className="bg-white rounded-2xl shadow-card border border-borderClr p-6 mb-6">
          <h2 className="text-lg font-bold text-navy mb-1">פירוט נזילויות לפי תחום</h2>
          <p className="text-slate text-xs mb-4">ככל שהעמודה ארוכה יותר — כך גדל הפסד הכסף בתחום הזה</p>
          <div style={{ height: 220 }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-white rounded-2xl shadow-card border border-borderClr p-6 mb-6">
          <h2 className="text-lg font-bold text-navy mb-1">מפת בריאות עסקית (0-10)</h2>
          <div style={{ height: 260 }}>
            <Radar data={radarData} options={radarOptions} />
          </div>
          <div className="mt-4 bg-primary-light rounded-xl p-3 border border-borderClr">
            <p className="text-sm text-navy leading-relaxed">
              <span className="font-bold">איך לקרוא את המפה:</span> כל ציר מייצג תחום בעסק שלך — ציון 10 אומר שהתחום עובד מצוין, ציון נמוך מסמן כי יש שם הפסד. ככל שהשטח הכחול גדול ומאוזן יותר, העסק שלך בריא ויציב יותר בכל החזיתות.
            </p>
          </div>
        </div>

        {/* Pain Points — personal advisory tone */}
        {painPoints.length > 0 && (
          <div className="bg-white rounded-2xl shadow-card border border-borderClr p-6 mb-6">
            <h2 className="text-lg font-bold text-navy mb-1">נקודות הכאב שלך — בגובה העיניים</h2>
            <p className="text-slate text-xs mb-4">אלו התחומים שמושכים אותך אחורה — עם הסבר ישיר ממה שראיתי בעסקים דומים לשלך</p>
            <div className="space-y-4">
              {painPoints.map((p, i) => (
                <div key={p.key} className="flex items-start gap-3 p-4 rounded-xl border border-borderClr bg-slate-50">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm text-white mt-0.5
                    ${p.score >= 60 ? 'bg-danger' : p.score >= 30 ? 'bg-warn' : 'bg-primary'}`}>
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{p.icon}</span>
                      <p className="font-bold text-navy text-sm">{p.label}</p>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.score >= 60 ? 'bg-red-100 text-danger' : p.score >= 30 ? 'bg-amber-100 text-warn' : 'bg-blue-100 text-primary'}`}>
                        {p.score}%
                      </span>
                    </div>
                    <p className="text-slate text-sm leading-relaxed">{p.advisory(p.score)}</p>
                    <div className="mt-2 w-full bg-borderClr rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-700 ${p.score >= 60 ? 'bg-danger' : p.score >= 30 ? 'bg-warn' : 'bg-primary'}`}
                        style={{ width: `${p.score}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="bg-primary rounded-2xl p-6 text-center text-white mb-6">
          <p className="text-sm opacity-80 mb-1 font-medium">הצעד הבא שלך</p>
          <h2 className="text-xl font-extrabold mb-2">
            {firstName ? `${firstName}, הגיע הזמן לסגור את הפערים האלו` : 'הגיע הזמן לסגור את הפערים האלו'}
          </h2>
          <p className="text-sm opacity-90 mb-5">תוכנית פעולה ממוקדת שמראה לך בדיוק מה לשנות — ומה תרוויח מכל שינוי</p>
          <button
            onClick={() => navigate('/plan')}
            className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3 rounded-full hover:bg-primary-light transition-colors">
            לתוכנית הפעולה שלי <span>◄</span>
          </button>
        </div>
      </main>

      {/* Share button */}
      <button
        onClick={handleShare}
        className="fixed bottom-6 left-6 bg-white border border-borderClr shadow-cardHover text-primary font-semibold text-sm px-4 py-2.5 rounded-full flex items-center gap-2 hover:bg-primary-light transition-colors z-50">
        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-primary">
          <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
        </svg>
        שתף
      </button>

      <Footer />
    </>
  )
}
