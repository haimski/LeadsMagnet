import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import RadioGroup from '../components/RadioGroup'
import CheckboxGroup from '../components/CheckboxGroup'
import RangeSlider from '../components/RangeSlider'
import { useApp } from '../store'
import { sanitize } from '../utils/sanitize'

function Field({ label, children, error }) {
  return (
    <div className="mb-5">
      <label className="block font-semibold text-navy text-sm mb-2">{label}</label>
      {children}
      {error && <p className="text-danger text-xs mt-1">{error}</p>}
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
  'שירות לקוחות ידני — מענה לשאלות חוזרות ופניות שגרתיות',
  'הפקת חוזים ללקוחות — עריכה, שליחה וחתימה בתהליך ידני',
  'ניהול נתונים בארגון — עדכון רשומות, טבלאות ומאגרי מידע ידנית',
]

const TOTAL_STEPS = 5

export default function QuizScreen() {
  const navigate = useNavigate()
  const { updateLead } = useApp()

  const [step, setStep] = useState(1)
  const [errors, setErrors] = useState({})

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

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const handleNext = () => {
    const errs = validateStep()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setErrors({})

    if (step === 1) {
      updateLead({
        bizName: sanitize(bizName),
        bizType: sanitize(bizType),
        employees,
        revenue,
      })
    } else if (step === 2) {
      updateLead({
        leads,
        closingRate,
        responseTime,
        crm,
      })
    } else if (step === 3) {
      updateLead({
        adminHours,
        manualTasks,
        manualTasksCount: manualTasks.length,
        approvals,
      })
    } else if (step === 4) {
      updateLead({
        satisfaction,
        returnRate,
        reviewSystem,
        newsletter,
      })
    }

    if (step < TOTAL_STEPS) {
      setStep(s => s + 1)
      scrollTop()
    }
  }

  const handleSubmit = () => {
    const errs = validateStep()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    const finalData = {
      bizName: sanitize(bizName),
      bizType: sanitize(bizType),
      employees,
      revenue,
      leads,
      closingRate,
      responseTime,
      crm,
      adminHours,
      manualTasks,
      manualTasksCount: manualTasks.length,
      approvals,
      satisfaction,
      returnRate,
      reviewSystem,
      newsletter,
      fullName: sanitize(fullName),
      phone: sanitize(phone),
      email: sanitize(email),
      marketing,
      submittedAt: new Date().toISOString(),
    }
    updateLead(finalData)
    localStorage.setItem('bx_leadData', JSON.stringify(finalData))
    console.log('[BX]', finalData)
    navigate('/results')
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(s => s - 1)
      setErrors({})
      scrollTop()
    }
  }

  const progressPct = Math.round((step / TOTAL_STEPS) * 100)

  return (
    <>
      <Header />
      <main className="max-w-xl mx-auto px-4 py-8 animate-fadeInUp">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-slate font-medium">שלב {step} מתוך {TOTAL_STEPS}</span>
            <span className="text-xs text-primary font-bold">{progressPct}%</span>
          </div>
          <div className="w-full h-2 bg-borderClr rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-card border border-borderClr p-6">
          {step === 1 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-1">פרטי העסק</h2>
              <p className="text-slate text-sm mb-6">ספר לנו קצת על העסק שלך</p>

              <Field label="שם העסק" error={errors.bizName}>
                <input
                  type="text"
                  value={bizName}
                  onChange={e => setBizName(e.target.value)}
                  placeholder="לדוגמה: מאפייה רוזנברג"
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${errors.bizName ? 'border-danger' : 'border-borderClr'}`}
                />
              </Field>

              <Field label="סוג העסק / תחום פעילות" error={errors.bizType}>
                <select
                  value={bizType}
                  onChange={e => setBizType(e.target.value)}
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-primary bg-white ${errors.bizType ? 'border-danger' : 'border-borderClr'}`}
                >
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
                <RadioGroup
                  name="employees"
                  options={['רק אני', '2-5', '6-20', '20+']}
                  value={employees}
                  onChange={setEmployees}
                  error={errors.employees}
                />
              </Field>

              <Field label="מחזור חודשי ממוצע" error={errors.revenue}>
                <RadioGroup
                  name="revenue"
                  options={['עד 30K ₪', '30K-100K ₪', '100K-300K ₪', '300K+ ₪']}
                  value={revenue}
                  onChange={setRevenue}
                  error={errors.revenue}
                />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-1">ניהול לידים ומכירות</h2>
              <p className="text-slate text-sm mb-6">איך מתנהלים תהליכי הגיוס והמכירה שלך?</p>

              <Field label="כמה לידים חדשים מגיעים אליך בחודש?" error={errors.leads}>
                <RadioGroup
                  name="leads"
                  options={['פחות מ-10', '10-30', '30-100', '100+']}
                  value={leads}
                  onChange={setLeads}
                  error={errors.leads}
                />
              </Field>

              <Field label="אחוז סגירת עסקאות (מלידים לעסקה)">
                <RangeSlider value={closingRate} onChange={setClosingRate} min={0} max={100} suffix="%" />
              </Field>

              <Field label="זמן מענה ממוצע ללידים חדשים" error={errors.responseTime}>
                <RadioGroup
                  name="responseTime"
                  options={['עד שעה', '2-8 שעות', 'יום-יומיים', 'יותר מיומיים']}
                  value={responseTime}
                  onChange={setResponseTime}
                  error={errors.responseTime}
                />
              </Field>

              <Field label="האם יש לך מערכת CRM לניהול לקוחות?" error={errors.crm}>
                <RadioGroup
                  name="crm"
                  options={['כן, ומשתמשים בה', 'יש אבל לא משתמשים', 'לא']}
                  value={crm}
                  onChange={setCrm}
                  error={errors.crm}
                />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-1">תפעול ואדמיניסטרציה</h2>
              <p className="text-slate text-sm mb-6">בואו נבדוק כמה זמן הולך לעבודה שחוזרת על עצמה</p>

              <Field label="כמה שעות בשבוע מוקדשות לעבודה אדמיניסטרטיבית?">
                <RangeSlider value={adminHours} onChange={setAdminHours} min={0} max={40} suffix=" שע׳" />
              </Field>

              <Field label="אילו משימות אתה עושה ידנית? (בחר את כל הרלוונטי)">
                <CheckboxGroup
                  options={MANUAL_TASKS_OPTIONS}
                  values={manualTasks}
                  onChange={setManualTasks}
                />
              </Field>

              <Field label="כמה זמן לוקח לקבל אישורים פנימיים לפעולות שגרתיות?" error={errors.approvals}>
                <RadioGroup
                  name="approvals"
                  options={['מיידי', 'עד יום', 'יומיים-שלושה', 'שבוע ויותר']}
                  value={approvals}
                  onChange={setApprovals}
                  error={errors.approvals}
                />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-1">שימור לקוחות ושיווק</h2>
              <p className="text-slate text-sm mb-6">עד כמה הלקוחות חוזרים ואיך אתה שומר על קשר?</p>

              <Field label="מה רמת שביעות הרצון הכללית של הלקוחות שלך?" error={errors.satisfaction}>
                <RadioGroup
                  name="satisfaction"
                  options={['נמוכה', 'בינונית', 'גבוהה', 'גבוהה מאוד']}
                  value={satisfaction}
                  onChange={setSatisfaction}
                  error={errors.satisfaction}
                />
              </Field>

              <Field label="אחוז לקוחות חוזרים (מתוך כלל הלקוחות)">
                <RangeSlider value={returnRate} onChange={setReturnRate} min={0} max={100} suffix="%" />
              </Field>

              <Field label="האם יש לך מנגנון פעיל לאיסוף ביקורות?" error={errors.reviewSystem}>
                <RadioGroup
                  name="reviewSystem"
                  options={['כן, אוטומטי', 'כן, ידני', 'לא']}
                  value={reviewSystem}
                  onChange={setReviewSystem}
                  error={errors.reviewSystem}
                />
              </Field>

              <Field label="האם אתה שולח ניוזלטר / תוכן שיווקי ללקוחות?" error={errors.newsletter}>
                <RadioGroup
                  name="newsletter"
                  options={['כן, באופן קבוע', 'לפעמים', 'לא']}
                  value={newsletter}
                  onChange={setNewsletter}
                  error={errors.newsletter}
                />
              </Field>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 className="text-xl font-bold text-navy mb-1">לאן לשלוח את הניתוח?</h2>
              <p className="text-slate text-sm mb-6">נשלח לך את התוצאות המלאות עם המלצות אישיות</p>

              <Field label="שם מלא" error={errors.fullName}>
                <input
                  type="text"
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  placeholder="ישראל ישראלי"
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${errors.fullName ? 'border-danger' : 'border-borderClr'}`}
                />
              </Field>

              <Field label="טלפון" error={errors.phone}>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="050-000-0000"
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${errors.phone ? 'border-danger' : 'border-borderClr'}`}
                />
              </Field>

              <Field label='כתובת דוא"ל' error={errors.email}>
                <input
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="israel@example.com"
                  className={`w-full border rounded-xl px-4 py-3 text-sm outline-none transition-colors focus:border-primary ${errors.email ? 'border-danger' : 'border-borderClr'}`}
                />
              </Field>

              <div className="mt-4 space-y-3">
                <label className={`flex items-start gap-3 cursor-pointer rounded-xl border p-3 transition-colors ${consent ? 'border-primary bg-primary-light' : 'border-borderClr bg-white'}`}>
                  <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="hidden" />
                  <span className={`w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${consent ? 'border-primary bg-primary' : 'border-borderClr'}`}>
                    {consent && <span className="text-white text-xs font-bold leading-none">✓</span>}
                  </span>
                  <span className="text-sm text-slate leading-snug">
                    קראתי ואני מסכים/ה ל<a href="/terms" target="_blank" className="text-primary underline">תנאי השימוש</a> ול<a href="/privacy" target="_blank" className="text-primary underline">מדיניות הפרטיות</a>. אני מסכים/ה לקבלת פנייה חד-פעמית בנושא הניתוח.
                  </span>
                </label>
                {errors.consent && <p className="text-danger text-xs">{errors.consent}</p>}

                <label className={`flex items-start gap-3 cursor-pointer rounded-xl border p-3 transition-colors ${marketing ? 'border-primary bg-primary-light' : 'border-borderClr bg-white'}`}>
                  <input type="checkbox" checked={marketing} onChange={e => setMarketing(e.target.checked)} className="hidden" />
                  <span className={`w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${marketing ? 'border-primary bg-primary' : 'border-borderClr'}`}>
                    {marketing && <span className="text-white text-xs font-bold leading-none">✓</span>}
                  </span>
                  <span className="text-sm text-slate leading-snug">
                    אני מעוניין/ת לקבל טיפים, מדריכים ומבצעים בנושא אוטומציה עסקית (ניתן לבטל בכל עת).
                  </span>
                </label>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex items-center gap-1 px-5 py-3 rounded-full border border-borderClr text-slate font-semibold text-sm hover:border-primary hover:text-primary transition-colors">
                <span>→</span> חזור
              </button>
            )}
            {step < TOTAL_STEPS ? (
              <button
                onClick={handleNext}
                className="flex-1 flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white font-bold text-base px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 shadow-md">
                הבא <span>◄</span>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!consent}
                className={`flex-1 flex items-center justify-center gap-2 text-white font-bold text-base px-6 py-3 rounded-full transition-all shadow-md
                  ${consent
                    ? 'bg-primary hover:bg-primary-hover hover:-translate-y-0.5 cursor-pointer'
                    : 'bg-primary opacity-50 cursor-not-allowed pointer-events-none'}`}>
                קבל את הניתוח שלי <span>◄</span>
              </button>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
