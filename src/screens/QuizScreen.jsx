import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import RadioGroup from '../components/RadioGroup'
import CheckboxGroup from '../components/CheckboxGroup'
import RangeSlider from '../components/RangeSlider'
import { useApp } from '../store'
import { sanitize } from '../utils/sanitize'

function Field({ label, sub, children, error }) {
  return (
    <div className="mb-5">
      <p className="font-bold text-navy text-base mb-0.5">{label}</p>
      {sub && <p className="text-primary text-sm mb-3">{sub}</p>}
      {!sub && <div className="mb-3" />}
      {children}
      {error && <p className="text-danger text-xs mt-1.5">{error}</p>}
    </div>
  )
}

const MANUAL_TASKS_OPTIONS = [
  'שליחת הצעות מחיר ידנית',
  'מעקב אחר לידים בגיליון אקסל',
  'תזכורות ופולואפ ידניים',
  'הכנת דוחות וסיכומים',
  'תיאום פגישות בידני',
  'הנפקת חשבוניות ידנית',
  'שירות לקוחות ידני',
  'הפקת חוזים ללקוחות',
  'ניהול נתונים בארגון',
]

const TOTAL_STEPS = 5

export default function QuizScreen() {
  const navigate = useNavigate()
  const { updateLead } = useApp()

  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [step])

  // Step 1
  const [bizName, setBizName] = useState('')
  const [bizType, setBizType] = useState('')
  const [employees, setEmployees] = useState('')
  const [revenue, setRevenue] = useState('')

  // Step 2
  const [leads, setLeads] = useState('')
  const [closingRate, setClosingRate] = useState(30)
  const [responseTime, setResponseTime] = useState('')
  const [crm, setCrm] = useState('')

  // Step 3
  const [adminHours, setAdminHours] = useState(10)
  const [manualTasks, setManualTasks] = useState([])
  const [approvals, setApprovals] = useState('')

  // Step 4
  const [satisfaction, setSatisfaction] = useState('')
  const [returnRate, setReturnRate] = useState(40)
  const [reviewSystem, setReviewSystem] = useState('')
  const [newsletter, setNewsletter] = useState('')

  // Step 5
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [consent, setConsent] = useState(false)
  const [marketing, setMarketing] = useState(false)

  const validateStep = () => {
    const errs = {}
    if (step === 1) {
      if (!sanitize(bizName)) errs.bizName = 'שדה חובה'
      if (!bizType) errs.bizType = 'שדה חובה'
      if (!employees) errs.employees = 'יש לבחור אפשרות'
      if (!revenue) errs.revenue = 'יש לבחור אפשרות'
    }
    if (step === 2) {
      if (!leads) errs.leads = 'יש לבחור אפשרות'
      if (!responseTime) errs.responseTime = 'יש לבחור אפשרות'
      if (!crm) errs.crm = 'יש לבחור אפשרות'
    }
    if (step === 3) {
      if (!approvals) errs.approvals = 'יש לבחור אפשרות'
    }
    if (step === 4) {
      if (!satisfaction) errs.satisfaction = 'יש לבחור אפשרות'
      if (!reviewSystem) errs.reviewSystem = 'יש לבחור אפשרות'
      if (!newsletter) errs.newsletter = 'יש לבחור אפשרות'
    }
    if (step === 5) {
      if (!sanitize(fullName)) errs.fullName = 'שדה חובה'
      if (!sanitize(phone)) errs.phone = 'שדה חובה'
      if (!sanitize(email) || !email.includes('@')) errs.email = 'נא להזין כתובת מייל תקינה'
      if (!consent) errs.consent = 'יש לאשר את תנאי השימוש'
    }
    return errs
  }

  const handleNext = () => {
    const errs = validateStep()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setErrors({})

    if (step === 1) updateLead({ bizName: sanitize(bizName), bizType: sanitize(bizType), employees, revenue })
    else if (step === 2) updateLead({ leads, closingRate, responseTime, crm })
    else if (step === 3) updateLead({ adminHours, manualTasks, manualTasksCount: manualTasks.length, approvals })
    else if (step === 4) updateLead({ satisfaction, returnRate, reviewSystem, newsletter })

    if (step < TOTAL_STEPS) setStep(s => s + 1)
  }

  const handleSubmit = () => {
    const errs = validateStep()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    const finalData = {
      bizName: sanitize(bizName), bizType: sanitize(bizType), employees, revenue,
      leads, closingRate, responseTime, crm,
      adminHours, manualTasks, manualTasksCount: manualTasks.length, approvals,
      satisfaction, returnRate, reviewSystem, newsletter,
      fullName: sanitize(fullName), phone: sanitize(phone), email: sanitize(email),
      marketing, submittedAt: new Date().toISOString(),
    }
    updateLead(finalData)
    localStorage.setItem('bx_leadData', JSON.stringify(finalData))
    console.log('[BX]', finalData)
    navigate('/results')
  }

  const handleBack = () => {
    if (step > 1) { setStep(s => s - 1); setErrors({}) }
  }

  const progressPct = Math.round((step / TOTAL_STEPS) * 100)

  const inputCls = (err) =>
    `w-full border-2 rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${err ? 'border-danger' : 'border-borderClr'}`

  return (
    <>
      {/* page bg */}
      <div className="min-h-screen bg-pageBg py-6 px-4">
        {/* dot grid decorations */}
        <div className="fixed top-4 left-4 grid grid-cols-5 gap-1.5 opacity-10 pointer-events-none">
          {Array.from({ length: 25 }).map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-navy" />)}
        </div>
        <div className="fixed bottom-4 right-4 grid grid-cols-5 gap-1.5 opacity-10 pointer-events-none">
          {Array.from({ length: 25 }).map((_, i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-navy" />)}
        </div>

        <div className="max-w-xl mx-auto animate-fadeInUp">
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-cardHover overflow-hidden">
            {/* Blue header bar */}
            <div className="bg-primary px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="font-bold text-white text-base whitespace-nowrap">שלב {step} מתוך {TOTAL_STEPS}</span>
              <div className="flex-1 h-1.5 bg-white/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="font-bold text-white text-base whitespace-nowrap">Synergix</span>
            </div>

            {/* Form body */}
            <div className="p-6">
              {step === 1 && (
                <div>
                  <Field label="מה שם העסק שלך?" sub="ספר לנו קצת על העסק" error={errors.bizName}>
                    <input type="text" value={bizName} onChange={e => setBizName(e.target.value)}
                      placeholder="לדוגמה: מאפייה רוזנברג" className={inputCls(errors.bizName)} />
                  </Field>

                  <Field label="תחום פעילות" error={errors.bizType}>
                    <select value={bizType} onChange={e => setBizType(e.target.value)}
                      className={inputCls(errors.bizType) + ' bg-white'}>
                      <option value="">בחר תחום...</option>
                      <option value="שירותים מקצועיים">שירותים מקצועיים (עו"ד, רו"ח, יועצים)</option>
                      <option value="בריאות ורפואה">בריאות ורפואה</option>
                      <option value="נדל״ן">נדל"ן</option>
                      <option value="קמעונאות">קמעונאות ומסחר</option>
                      <option value="מסעדנות ואירוח">מסעדנות ואירוח</option>
                      <option value="טכנולוגיה">טכנולוגיה ותוכנה</option>
                      <option value="שיווק ופרסום">שיווק ופרסום</option>
                      <option value="חינוך והדרכה">חינוך והדרכה</option>
                      <option value="בניה ושיפוצים">בנייה ושיפוצים</option>
                      <option value="אחר">אחר</option>
                    </select>
                  </Field>

                  <Field label="מספר עובדים" error={errors.employees}>
                    <RadioGroup name="employees" options={['רק אני', '2-5', '6-20', '20+']}
                      value={employees} onChange={setEmployees} error={errors.employees} />
                  </Field>

                  <Field label="מהו מחזור המכירות החודשי הממוצע שלך?" sub="בחר את הטווח המתאים ביותר לעסק שלך" error={errors.revenue}>
                    <RadioGroup name="revenue" options={['עד 30K ₪', '30K-100K ₪', '100K-300K ₪', '300K+ ₪']}
                      value={revenue} onChange={setRevenue} error={errors.revenue} />
                  </Field>
                </div>
              )}

              {step === 2 && (
                <div>
                  <Field label="כמה לידים חדשים מגיעים אליך בחודש?" sub="בחר את האפשרות הקרובה ביותר" error={errors.leads}>
                    <RadioGroup name="leads" options={['פחות מ-10', '10-30', '30-100', '100+']}
                      value={leads} onChange={setLeads} error={errors.leads} />
                  </Field>

                  <Field label="אחוז סגירת עסקאות (מלידים לעסקה)">
                    <RangeSlider value={closingRate} onChange={setClosingRate} min={0} max={100} suffix="%" />
                  </Field>

                  <Field label="זמן מענה ממוצע ללידים חדשים" sub="מהרגע שמשאירים פרטים" error={errors.responseTime}>
                    <RadioGroup name="responseTime" options={['עד שעה', '2-8 שעות', 'יום-יומיים', 'יותר מיומיים']}
                      value={responseTime} onChange={setResponseTime} error={errors.responseTime} />
                  </Field>

                  <Field label="האם יש לך מערכת CRM לניהול לקוחות?" error={errors.crm}>
                    <RadioGroup name="crm" options={['כן, ומשתמשים בה', 'יש אבל לא משתמשים', 'לא']}
                      value={crm} onChange={setCrm} error={errors.crm} />
                  </Field>
                </div>
              )}

              {step === 3 && (
                <div>
                  <Field label="כמה שעות בשבוע מוקדשות לעבודה אדמיניסטרטיבית?">
                    <RangeSlider value={adminHours} onChange={setAdminHours} min={0} max={40} suffix=" שע׳" />
                  </Field>

                  <Field label="אילו משימות אתה עושה ידנית?" sub="בחר את כל הרלוונטי">
                    <CheckboxGroup options={MANUAL_TASKS_OPTIONS} values={manualTasks} onChange={setManualTasks} />
                  </Field>

                  <Field label="כמה זמן לוקח לקבל אישורים פנימיים לפעולות שגרתיות?" error={errors.approvals}>
                    <RadioGroup name="approvals" options={['מיידי', 'עד יום', 'יומיים-שלושה', 'שבוע ויותר']}
                      value={approvals} onChange={setApprovals} error={errors.approvals} />
                  </Field>
                </div>
              )}

              {step === 4 && (
                <div>
                  <Field label="מה רמת שביעות הרצון הכללית של הלקוחות שלך?" error={errors.satisfaction}>
                    <RadioGroup name="satisfaction" options={['נמוכה', 'בינונית', 'גבוהה', 'גבוהה מאוד']}
                      value={satisfaction} onChange={setSatisfaction} error={errors.satisfaction} />
                  </Field>

                  <Field label="אחוז לקוחות חוזרים (מתוך כלל הלקוחות)">
                    <RangeSlider value={returnRate} onChange={setReturnRate} min={0} max={100} suffix="%" />
                  </Field>

                  <Field label="האם יש לך מנגנון פעיל לאיסוף ביקורות?" error={errors.reviewSystem}>
                    <RadioGroup name="reviewSystem" options={['כן, אוטומטי', 'כן, ידני', 'לא']}
                      value={reviewSystem} onChange={setReviewSystem} error={errors.reviewSystem} />
                  </Field>

                  <Field label="האם אתה שולח ניוזלטר / תוכן שיווקי ללקוחות?" error={errors.newsletter}>
                    <RadioGroup name="newsletter" options={['כן, באופן קבוע', 'לפעמים', 'לא']}
                      value={newsletter} onChange={setNewsletter} error={errors.newsletter} />
                  </Field>
                </div>
              )}

              {step === 5 && (
                <div>
                  <p className="font-bold text-navy text-base mb-0.5">לאן לשלוח את הניתוח?</p>
                  <p className="text-primary text-sm mb-5">נשלח לך את התוצאות המלאות עם המלצות אישיות</p>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-navy mb-1.5">שם מלא</label>
                    <input type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                      placeholder="ישראל ישראלי" className={inputCls(errors.fullName)} />
                    {errors.fullName && <p className="text-danger text-xs mt-1">{errors.fullName}</p>}
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-navy mb-1.5">טלפון</label>
                    <input type="tel" dir="ltr" value={phone} onChange={e => setPhone(e.target.value)}
                      placeholder="050-000-0000" className={inputCls(errors.phone)} />
                    {errors.phone && <p className="text-danger text-xs mt-1">{errors.phone}</p>}
                  </div>

                  <div className="mb-5">
                    <label className="block text-sm font-semibold text-navy mb-1.5">כתובת דוא"ל</label>
                    <input type="email" dir="ltr" value={email} onChange={e => setEmail(e.target.value)}
                      placeholder="israel@example.com" className={inputCls(errors.email)} />
                    {errors.email && <p className="text-danger text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div className="space-y-3">
                    <label className={`flex items-start gap-3 cursor-pointer rounded-xl border-2 p-3 transition-colors ${consent ? 'border-primary bg-primary/5' : 'border-borderClr'}`}>
                      <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="hidden" />
                      <span className={`w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${consent ? 'border-primary bg-primary' : 'border-borderClr'}`}>
                        {consent && <svg viewBox="0 0 12 10" className="w-3 h-3"><path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </span>
                      <span className="text-sm text-slate leading-snug">
                        קראתי ואני מסכים/ה ל<a href="/terms" target="_blank" className="text-primary underline">תנאי השימוש</a> ול<a href="/privacy" target="_blank" className="text-primary underline">מדיניות הפרטיות</a>. אני מסכים/ה לקבלת פנייה חד-פעמית בנושא הניתוח.
                      </span>
                    </label>
                    {errors.consent && <p className="text-danger text-xs">{errors.consent}</p>}

                    <label className={`flex items-start gap-3 cursor-pointer rounded-xl border-2 p-3 transition-colors ${marketing ? 'border-primary bg-primary/5' : 'border-borderClr'}`}>
                      <input type="checkbox" checked={marketing} onChange={e => setMarketing(e.target.checked)} className="hidden" />
                      <span className={`w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${marketing ? 'border-primary bg-primary' : 'border-borderClr'}`}>
                        {marketing && <svg viewBox="0 0 12 10" className="w-3 h-3"><path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </span>
                      <span className="text-sm text-slate leading-snug">
                        אני מעוניין/ת לקבל טיפים, מדריכים ומבצעים בנושא אוטומציה עסקית (ניתן לבטל בכל עת).
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="flex items-center justify-between mt-8">
                {step > 1 ? (
                  <button onClick={handleBack}
                    className="flex items-center gap-1.5 text-slate font-semibold text-sm hover:text-navy transition-colors">
                    חזור <span>→</span>
                  </button>
                ) : <div />}

                {step < TOTAL_STEPS ? (
                  <button onClick={handleNext}
                    className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-base px-8 py-3 rounded-xl transition-all hover:-translate-y-0.5 shadow-md">
                    הבא <span>←</span>
                  </button>
                ) : (
                  <button onClick={handleSubmit} disabled={!consent}
                    className={`flex items-center gap-2 text-white font-bold text-base px-8 py-3 rounded-xl transition-all shadow-md
                      ${consent ? 'bg-primary hover:bg-primary-hover hover:-translate-y-0.5 cursor-pointer' : 'bg-primary opacity-50 cursor-not-allowed pointer-events-none'}`}>
                    קבל את הניתוח שלי <span>←</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Footer text */}
          <p className="text-center text-xs text-slate/60 mt-6 uppercase tracking-widest">
            SYNERGIX TECH SOLUTIONS | AI AUTOMATION SYSTEMS
          </p>
        </div>
      </div>
      <Footer />
    </>
  )
}
