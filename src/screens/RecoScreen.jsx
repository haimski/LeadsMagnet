import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useApp } from '../store'
import { computeScores, formatNIS } from '../utils/scoring'

/* ── Icons ─────────────────────────────────────────── */
function LeadsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
    </svg>
  )
}
function OpsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
    </svg>
  )
}
function SalesIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
    </svg>
  )
}
function RetentionIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/>
    </svg>
  )
}
function TransformIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z"/>
    </svg>
  )
}
function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
    </svg>
  )
}
function ContractIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
    </svg>
  )
}
function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7 fill-primary">
      <path d="M12 3C7.58 3 4 4.79 4 7v10c0 2.21 3.58 4 8 4s8-1.79 8-4V7c0-2.21-3.58-4-8-4zm0 2c3.87 0 6 1.5 6 2s-2.13 2-6 2-6-1.5-6-2 2.13-2 6-2zm6 12c0 .5-2.13 2-6 2s-6-1.5-6-2v-2.23c1.61.78 3.72 1.23 6 1.23s4.39-.45 6-1.23V17zm0-5c0 .5-2.13 2-6 2s-6-1.5-6-2v-2.23C7.61 10.55 9.72 11 12 11s4.39-.45 6-1.23V12z"/>
    </svg>
  )
}

/* ── Card definitions ───────────────────────────────── */
const ALL_CARDS = [
  {
    id: 'customer-service',
    icon: <ChatIcon />,
    title: 'אוטומציה של שירות לקוחות',
    type: 'שירות לקוחות',
    weight: 0.38,
    trigger: (s) => s.hasCustomerService,
    desc: (d) =>
      `שירות לקוחות ידני אוכל שעות יקרות מהצוות שלך ויוצר תגובות איטיות שמתסכלות לקוחות. בוט שירות חכם עונה לשאלות שגרתיות 24/7 — ומאפשר לצוות להתרכז בפניות שדורשות מגע אנושי אמיתי.`,
    benefits: [
      'מענה אוטומטי לשאלות שגרתיות 24/7',
      'חיסכון של 60-70% מזמן שירות הלקוחות',
      'זמן תגובה של שניות במקום שעות',
      'שביעות רצון לקוחות גבוהה יותר',
    ],
    deliverables: [
      'מיפוי 20 השאלות הנפוצות ביותר',
      'בניית בוט שירות מותאם אישית',
      'חיבור לוואטסאפ / אתר / מייל',
      'העברה חלקה לנציג אנושי כשצריך',
    ],
  },
  {
    id: 'contracts',
    icon: <ContractIcon />,
    title: 'הפקת חוזים ומסמכים אוטומטית',
    type: 'מסמכים משפטיים',
    weight: 0.32,
    trigger: (s) => s.hasContracts,
    desc: (d) =>
      `הפקת חוזים ידנית היא אחד הגורמים הכי נפוצים לעיכובים בסגירת עסקאות. כשהלקוח מוכן לחתום — אתה אמור לשלוח חוזה תוך דקות, לא ימים. מערכת אוטומטית יוצרת, שולחת וחותמת דיגיטלית בלחיצת כפתור.`,
    benefits: [
      'חוזה מוכן ונשלח תוך 3 דקות',
      'חתימה דיגיטלית חוקית מכל מכשיר',
      'תבניות מותאמות לכל סוג עסקה',
      'ארכיון מסמכים אוטומטי ומסודר',
    ],
    deliverables: [
      'בניית תבניות חוזה מותאמות לעסק',
      'חיבור למערכת חתימה דיגיטלית',
      'אוטומציה של שליחה ומעקב',
      'ניהול מסמכים בענן',
    ],
  },
  {
    id: 'data-management',
    icon: <DatabaseIcon />,
    title: 'ניהול נתונים חכם ואוטומטי',
    type: 'ניהול נתונים',
    weight: 0.28,
    trigger: (s) => s.hasDataMgmt,
    desc: (d) =>
      `עדכון ידני של רשומות, טבלאות ומאגרי מידע הוא עבודה מייגעת שגורמת לטעויות ולבזבוז זמן. אוטומציה של ניהול הנתונים שלך תחסוך שעות בשבוע, תמנע כפילויות ותיתן לך תמונה עדכנית בזמן אמת תמיד.`,
    benefits: [
      'נתונים מסונכרנים בין כל הכלים אוטומטית',
      'אפס כפילויות ואפס שגיאות הקלדה',
      'דוחות ותובנות אוטומטיים',
      'גישה לכל המידע מכל מקום',
    ],
    deliverables: [
      'מיפוי וניתוח מאגרי הנתונים הקיימים',
      'בניית אינטגרציות אוטומטיות בין מערכות',
      'דשבורד ניהולי עם נתונים חיים',
      'הדרכה וליווי הצוות',
    ],
  },
  {
    id: 'leads',
    icon: <LeadsIcon />,
    title: 'מערכת ניהול לידים אוטומטית',
    type: 'ניהול לידים',
    weight: 0.35,
    trigger: (s) => s.leadsMgmt > 25,
    desc: (d) =>
      `העסק שלך מפסיד לידים בגלל זמן מענה של ${d.responseTime || 'שעות רבות'}. מערכת אוטומטית תשיב בשניות ותגדיל את אחוז הסגירה.`,
    benefits: [
      'מענה אוטומטי ללידים תוך שניות',
      'ניקוד וסינון לידים לפי פוטנציאל',
      'פולואפ אוטומטי לאחר יצירת קשר',
      'דשבורד מכירות בזמן אמת',
    ],
    deliverables: [
      'הגדרת CRM מותאם לעסק',
      'תבניות מענה אוטומטי',
      'זרימת עבודה לניהול לידים',
      'הדרכת צוות',
    ],
  },
  {
    id: 'ops',
    icon: <OpsIcon />,
    title: 'אוטומציה של תהליכים תפעוליים',
    type: 'תפעול',
    weight: 0.30,
    trigger: (s) => s.adminScore > 25,
    desc: (d) =>
      `${d.adminHours || 10} שעות שבועיות על עבודה ידנית — זה ${Math.round((d.adminHours || 10) * 4)} שעות בחודש שאפשר לפנות לצמיחה.`,
    benefits: [
      'הנפקת הצעות מחיר וחשבוניות אוטומטית',
      'תזכורות ופולואפ ללקוחות',
      'דוחות שבועיים אוטומטיים',
      'סנכרון בין כלי העבודה',
    ],
    deliverables: [
      'מיפוי תהליכים נוכחיים',
      'בניית אוטומציות בפלטפורמה מועדפת',
      'בדיקות ואופטימיזציה',
      'תיעוד ומדריך שימוש',
    ],
  },
  {
    id: 'sales',
    icon: <SalesIcon />,
    title: 'שיפור תהליך המכירה',
    type: 'מכירות',
    weight: 0.25,
    trigger: (s) => s.salesScore > 25,
    desc: (d) =>
      `אחוז סגירה של ${d.closingRate || 30}% אומר שרוב הפניות לא הופכות ללקוחות. שיפור הסקריפט, הפולואפ ועוד יכול להכפיל את ההכנסה.`,
    benefits: [
      'סקריפט מכירה מותאם לתחום',
      'מדידת שלבים בתהליך המכירה',
      'אוטומציה של שליחת הצעות',
      'עוקב הצעות מחיר',
    ],
    deliverables: [
      'ביקורת תהליך מכירה קיים',
      'סקריפט מכירה מותאם אישית',
      'תבניות הצעות מחיר',
      'מדדי ביצוע ומעקב',
    ],
  },
  {
    id: 'retention',
    icon: <RetentionIcon />,
    title: 'תכנית שימור וחזרת לקוחות',
    type: 'שימור',
    weight: 0.20,
    trigger: (s) => s.retentionScore > 25,
    desc: (d) =>
      `עם ${d.returnRate || 40}% חזרת לקוחות, יש פוטנציאל ענק לגדול ממה שכבר יש לך. שימור עולה פחות מגיוס.`,
    benefits: [
      'מערכת ביקורות אוטומטית',
      'ניוזלטר ממוקד עם תוכן ערך',
      'תכנית נאמנות לקוחות',
      'סקרי שביעות רצון',
    ],
    deliverables: [
      'הגדרת תהליך ביקורות',
      'בניית רשימת תפוצה',
      'תבניות ניוזלטר חודשי',
      'מדדי שימור',
    ],
  },
  {
    id: 'transform',
    icon: <TransformIcon />,
    title: 'טרנספורמציה דיגיטלית מלאה',
    type: 'כולל',
    weight: 0.40,
    trigger: (s) => s.leakScore >= 50,
    desc: () =>
      `מדד נזילות גבוה מצביע על כך שהעסק שלך יכול ליהנות ממסגרת עבודה דיגיטלית מלאה — חיסכון גדול בזמן והגדלת הכנסות.`,
    benefits: [
      'ניהול לקוחות מרכזי (CRM)',
      'אוטומציה שיווקית ומכירתית',
      'דשבורד ניהולי בזמן אמת',
      'אינטגרציה של כל הכלים',
    ],
    deliverables: [
      'מיפוי מלא של העסק',
      'תכנית דיגיטל מותאמת',
      'יישום שלב אחר שלב',
      'ליווי שוטף',
    ],
  },
]

/* ── Accordion ──────────────────────────────────────── */
function Accordion({ title, items }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-borderClr rounded-xl overflow-hidden mt-3">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-navy bg-white hover:bg-primary-light transition-colors">
        <span>{title}</span>
        <span className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>
      {open && (
        <ul className="px-4 pb-3 bg-white space-y-1.5">
          {items.map((item, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-slate">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* ── Screen ─────────────────────────────────────────── */
export default function RecoScreen() {
  const { leadData, showToast } = useApp()
  const navigate = useNavigate()

  const stored = (() => {
    try { return JSON.parse(localStorage.getItem('bx_leadData') || '{}') } catch { return {} }
  })()
  const data = Object.keys(leadData).length > 0 ? leadData : stored

  const scores = computeScores(data)
  const { monthlyLoss, roiPotential } = scores

  // Sort: triggered cards first (by weight desc), fill up to 3 with non-triggered
  const triggered = ALL_CARDS.filter(c => c.trigger(scores)).sort((a, b) => b.weight - a.weight)
  const rest      = ALL_CARDS.filter(c => !c.trigger(scores))
  const displayCards = [...triggered, ...rest].slice(0, 3)

  const handleShare = () => {
    const url = window.location.origin + '?ref=share'
    navigator.clipboard.writeText(url).then(() => showToast('הקישור הועתק ללוח!'))
      .catch(() => showToast('העתק קישור: ' + url))
  }

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8 animate-fadeInUp">
        <div className="text-center mb-8">
          <p className="text-primary font-bold text-xs uppercase tracking-widest mb-2">תוכנית פעולה אישית</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy mb-2">
            המלצות אופטימיזציה מותאמות
          </h1>
          <p className="text-slate text-sm max-w-lg mx-auto">
            ניתחנו את התהליכים העסקיים שלך. הנה הצעדים הבאים למיקסום היעילות והפחתת תפעוליות.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {displayCards.map((card, idx) => {
            const roi = Math.round(monthlyLoss * card.weight / 3)
            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl shadow-card border border-borderClr overflow-hidden animate-fadeInUp flex flex-col"
                style={{ animationDelay: `${idx * 0.1}s` }}>
                {/* Blue top accent */}
                <div className="h-1 bg-primary" />
                <div className="p-5 flex flex-col flex-1">
                  {/* Icon */}
                  <div className="w-12 h-12 bg-pageBg rounded-xl flex items-center justify-center mb-3">
                    {card.icon}
                  </div>
                  <h2 className="text-base font-bold text-navy mb-2">{card.title}</h2>
                  <p className="text-slate text-sm leading-relaxed mb-3 flex-1">{card.desc(data)}</p>

                  <ul className="space-y-1.5 mb-4">
                    {card.benefits.slice(0, 2).map((b, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate">
                        <div className="w-4 h-4 rounded-full bg-ok/10 flex items-center justify-center flex-shrink-0">
                          <span className="text-ok text-xs font-bold leading-none">✓</span>
                        </div>
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="border border-borderClr rounded-xl px-4 py-2 text-center">
                    <span className="text-xs font-semibold text-navy">חיסכון: </span>
                    <span className="text-sm font-bold text-primary">{formatNIS(roi)}/חודש</span>
                  </div>

                  <Accordion title="מה כלול בשירות?" items={card.deliverables} />
                </div>
              </div>
            )
          })}
        </div>

        {/* Final CTA — Synergix dark gradient banner */}
        <div className="rounded-2xl overflow-hidden mb-6" style={{ background: 'linear-gradient(135deg, #1A6FE8 0%, #0D1B3E 70%)' }}>
          <div className="p-8 flex flex-col sm:flex-row items-center gap-6">
            {/* Tech visual placeholder */}
            <div className="hidden sm:flex w-40 h-32 rounded-xl items-center justify-center flex-shrink-0 opacity-40"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <svg viewBox="0 0 48 48" className="w-20 h-20 fill-white/50">
                <path d="M40 8H8C5.79 8 4 9.79 4 12v24c0 2.21 1.79 4 4 4h32c2.21 0 4-1.79 4-4V12c0-2.21-1.79-4-4-4zm-4 24H12v-4h24v4zm0-8H12v-4h24v4zm0-8H12v-4h24v4z"/>
              </svg>
            </div>
            <div className="flex-1 text-right">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">מוכן לעצור את נזילת הכספים?</h2>
              <p className="text-white/70 mb-6 text-sm leading-relaxed">
                ייעוץ ראשוני חינמי ללא התחייבות. נשמח להציג לך כיצד אנחנו יכולים לממש את הפוטנציאל שזיהינו בעסק שלך.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="tel:+972500000000"
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold px-6 py-3 rounded-xl transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  קבע שיחת ייעוץ חינמית
                </a>
                <a href={`mailto:info@synergix.tech?subject=ייעוץ אוטומציה עסקית&body=שלום, אני מעוניין לקבל ייעוץ לגבי אוטומציה עסקית.`}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold px-6 py-3 rounded-xl transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white flex-shrink-0">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  שלח לי את הניתוח
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Trust bar */}
        <p className="text-center text-xs text-slate/50 mb-6 uppercase tracking-widest">TRUSTED BY INNOVATORS</p>
      </main>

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
