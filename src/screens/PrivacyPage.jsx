import Header from '../components/Header'
import Footer from '../components/Footer'

function Section({ title, children }) {
  return (
    <div className="bg-white rounded-2xl shadow-card border border-borderClr p-6 mb-4">
      <h2 className="text-lg font-bold text-navy mb-3">{title}</h2>
      <div className="text-slate text-sm leading-relaxed space-y-2">{children}</div>
    </div>
  )
}

export default function PrivacyPage() {
  return (
    <>
      <Header backLink />
      <main className="max-w-2xl mx-auto px-4 py-8 animate-fadeInUp">
        <div className="mb-8 text-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-navy mb-2">מדיניות פרטיות</h1>
          <p className="text-slate text-sm">עדכון אחרון: ינואר 2025</p>
        </div>

        <Section title="1. מבוא">
          <p>
            ברוכים הבאים לכלי "בדיקת עסק חינמית" המופעל על ידי חברת אוטומציה עסקית ישראלית (להלן: "החברה", "אנחנו", "אנו").
          </p>
          <p>
            אנו מחויבים לשמירה על פרטיותך ועל אבטחת המידע שאתה מוסר לנו. מדיניות פרטיות זו מסבירה כיצד אנו אוספים, משתמשים, שומרים ומגנים על המידע האישי שלך בעת השימוש בשירות האבחון העסקי שלנו.
          </p>
          <p>
            השימוש בשירות מהווה הסכמה למדיניות פרטיות זו. אם אינך מסכים לתנאים אלו, אנא הפסק את השימוש בשירות.
          </p>
        </Section>

        <Section title="2. אילו מידע אנו אוספים">
          <p>אנו אוספים את סוגי המידע הבאים:</p>
          <ul className="list-disc pr-5 space-y-1.5">
            <li><strong className="text-navy">פרטים מזהים:</strong> שם מלא, מספר טלפון, כתובת דוא"ל.</li>
            <li><strong className="text-navy">מידע על העסק:</strong> שם העסק, תחום פעילות, מספר עובדים, טווח מחזור חודשי.</li>
            <li><strong className="text-navy">נתוני אבחון עסקי:</strong> תשובות לשאלות הסקר בנושאי ניהול לידים, תהליכי מכירה, תפעול שוטף, שימור לקוחות ופעילות שיווקית.</li>
            <li><strong className="text-navy">העדפות:</strong> הסכמה או אי-הסכמה לקבלת חומרים שיווקיים.</li>
          </ul>
          <p>
            אנו אוספים אך ורק מידע הנחוץ לצורך ביצוע האבחון העסקי. אנו לא אוספים מידע רגיש כגון מספרי חשבון בנק, פרטי כרטיס אשראי, מידע רפואי, נתונים ביומטריים או כל מידע אישי רגיש אחר כהגדרתו בחוק הגנת הפרטיות.
          </p>
        </Section>

        <Section title="3. כיצד אנו משתמשים במידע">
          <p>אנו משתמשים במידע שנאסף למטרות הבאות בלבד:</p>
          <ul className="list-disc pr-5 space-y-1.5">
            <li><strong className="text-navy">ניתוח עסקי:</strong> עיבוד תשובות הסקר ויצירת דוח מותאם אישית המציג את הפוטנציאל העסקי שלך.</li>
            <li><strong className="text-navy">יצירת קשר:</strong> פנייה אליך פעם אחת לצורך הצגת תוצאות הניתוח והמלצות לשיפור.</li>
            <li><strong className="text-navy">שיפור השירות:</strong> ניתוח מגמות אנונימיות ומצטברות לשיפור כלי האבחון.</li>
            <li><strong className="text-navy">שיווק (בהסכמה בלבד):</strong> שליחת ניוזלטרים, מדריכים וטיפים בנושא אוטומציה עסקית, רק אם נתת הסכמה מפורשת לכך.</li>
          </ul>
          <p className="font-semibold text-navy">
            אנו לא מוכרים, מעבירים או משכירים את המידע האישי שלך לצדדים שלישיים לשום מטרה שיווקית.
          </p>
        </Section>

        <Section title="4. אחסון המידע">
          <p>
            המידע שאתה מזין נשמר בדפדפן שלך באמצעות localStorage בלבד ואינו מועבר לשרתים חיצוניים ללא הסכמתך המפורשת.
          </p>
          <p>
            אנו לא משתמשים בעוגיות מעקב (tracking cookies), פיקסלים שיווקיים או כלי ניתוח צד שלישי למעקב אחר התנהגותך. אנו משתמשים אך ורק בעוגיות פונקציונליות הנחוצות לתפקוד תקין של האתר.
          </p>
          <p>
            במידה ותבחר לשלוח את המידע אלינו, הוא יישמר על שרתים מאובטחים בישראל ולא יועבר מחוץ לגבולות המדינה ללא אישורך.
          </p>
        </Section>

        <Section title="5. זכויות המשתמש">
          <p>בהתאם לחוק הגנת הפרטיות, התשמ"א-1981, ולתקנות הרלוונטיות, עומדות לך הזכויות הבאות:</p>
          <ul className="list-disc pr-5 space-y-1.5">
            <li><strong className="text-navy">זכות עיון:</strong> לבקש לראות את המידע האישי שנאסף עליך.</li>
            <li><strong className="text-navy">זכות תיקון:</strong> לבקש תיקון של מידע שגוי או לא מדויק.</li>
            <li><strong className="text-navy">זכות מחיקה:</strong> לבקש מחיקת המידע האישי שלך ממאגרי המידע שלנו.</li>
            <li><strong className="text-navy">זכות ביטול הסכמה:</strong> לבטל בכל עת את הסכמתך לקבלת חומרים שיווקיים.</li>
          </ul>
          <p>
            לכל בקשה הנוגעת לפרטיותך, אנא פנה אלינו בכתובת: <a href="mailto:privacy@example.com" className="text-primary underline">privacy@example.com</a>. אנו נטפל בבקשתך תוך 30 ימי עסקים.
          </p>
        </Section>

        <Section title="6. אבטחת מידע">
          <p>
            אנו נוקטים באמצעים טכנולוגיים וארגוניים מתאימים להגנה על המידע האישי שלך, כולל:
          </p>
          <ul className="list-disc pr-5 space-y-1.5">
            <li>העברת מידע מאובטחת באמצעות פרוטוקול HTTPS בלבד.</li>
            <li>מדיניות מינימיזציית מידע — אנו אוספים רק את מה שנחוץ.</li>
            <li>הגישה למידע מוגבלת לעובדים המורשים בלבד.</li>
            <li>אנו לא אוספים מספרי חשבון בנק, פרטי כרטיסי אשראי או כל מידע פיננסי רגיש.</li>
          </ul>
          <p>
            עם זאת, אין אפשרות להבטיח אבטחה מוחלטת בסביבה דיגיטלית. אנו ממליצים לא לשתף סיסמאות או מידע פיננסי דרך כלי זה.
          </p>
        </Section>

        <Section title="7. שינויים במדיניות">
          <p>
            אנו עשויים לעדכן מדיניות פרטיות זו מעת לעת לצורך שיפור השירות, עמידה בדרישות חוקיות או שינויים עסקיים.
          </p>
          <p>
            במקרה של שינויים מהותיים, נודיע לך על כך בדוא"ל (אם מסרת כתובת) או באמצעות הודעה בולטת באתר, לפחות 14 יום לפני כניסת השינויים לתוקף.
          </p>
          <p>
            המשך השימוש בשירות לאחר פרסום השינויים מהווה הסכמה למדיניות המעודכנת.
          </p>
        </Section>

        <Section title="8. יצירת קשר">
          <p>לשאלות, בקשות או תלונות הנוגעות למדיניות פרטיות זו, ניתן לפנות אלינו:</p>
          <ul className="space-y-1.5">
            <li>
              <strong className="text-navy">דוא"ל:</strong>{' '}
              <a href="mailto:privacy@example.com" className="text-primary underline">privacy@example.com</a>
            </li>
            <li>
              <strong className="text-navy">שעות מענה:</strong> ימים א'-ה', 9:00-18:00
            </li>
          </ul>
          <p className="mt-2">
            נשתדל להשיב לפנייתך תוך 5 ימי עסקים.
          </p>
        </Section>
      </main>
      <Footer />
    </>
  )
}
