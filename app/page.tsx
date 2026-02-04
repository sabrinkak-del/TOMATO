"use client"

import { useEffect, useRef } from "react"

export default function Home() {
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cardsRef.current) return

    const cards = cardsRef.current.querySelectorAll(".card")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).style.opacity = "1"
          }
        })
      },
      { threshold: 0.2 }
    )

    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={cardsRef}>
      <div className="bg-gradient" />
      <div className="bg-seeds" />

      <header className="hero">
        <div className="nav">
          <div className="logo">Agvania</div>
          <div className="chip">מדריך עגבניות</div>
        </div>

        <div className="hero-content">
          <p className="eyebrow">ידע, טעם וחקלאות</p>
          <h1>כל מה שצריך לדעת על עגבניות</h1>
          <p className="lead">
            מדריך בעברית לעגבניה: היסטוריה, זנים, ערכים תזונתיים, אחסון נכון ורעיונות להגשה.
          </p>
          <div className="cta-row">
            <button className="btn primary">גלו את המדריך</button>
            <button className="btn ghost">קפיצה לזנים</button>
          </div>
        </div>
      </header>

      <main>
        <section className="section grid">
          <article className="card">
            <h3>ערכים תזונתיים</h3>
            <p>
              עגבניה עשירה בנוגדי חמצון, ויטמין C וליקופן — רכיב טבעי שמעניק לה את הגוון האדום
              העמוק.
            </p>
          </article>
          <article className="card">
            <h3>עונתיות חכמה</h3>
            <p>
              בקיץ העגבניות בשיאן: מתוקות ועסיסיות. בחורף עדיף לבחור בזנים עמידים או בבישול
              איטי.
            </p>
          </article>
          <article className="card">
            <h3>אחסון נכון</h3>
            <p>כדי לשמור על טעם ומרקם, אחסנו בטמפרטורת חדר והרחיקו מהשמש ישירה.</p>
          </article>
        </section>

        <section className="section showcase">
          <div className="showcase-text">
            <h2>זנים מרכזיים</h2>
            <p>לכל זן אישיות משלו — קטנה ומתוקה או גדולה ובשרנית. הנה ההבדלים המרכזיים:</p>
            <ul className="list">
              <li>שרי: פירות קטנים, מתיקות גבוהה ואכילה כמו חטיף טבעי.</li>
              <li>תמר: צורה מאורכת, טעם מאוזן ומתאימה במיוחד לסלטים.</li>
              <li>ביף: גדולה ובשרנית, מעולה לכריכים ולבישול ארוך.</li>
            </ul>
          </div>
          <div className="showcase-art">
            <div className="tomato t1" />
            <div className="tomato t2" />
            <div className="tomato t3" />
          </div>
        </section>

        <section className="section strip">
          <div>
            <h2>טיפים לשימוש יומיומי</h2>
            <p>
              חתכו, צלו או בשלו — עגבניה מתאימה כמעט לכל מנה. הוסיפו מעט שמן זית ומלח להדגשת
              הטעמים.
            </p>
          </div>
          <form className="form">
            <input type="text" placeholder="מה תרצו לבשל היום?" />
            <button className="btn primary" type="button">
              קבלו רעיונות
            </button>
          </form>
        </section>

        <section className="section grid">
          <article className="card">
            <h3>מקור והיסטוריה</h3>
            <p>
              העגבניה הגיעה מאמריקה הדרומית, ובמהלך מאות שנים הפכה לאחד המרכיבים המרכזיים
              במטבחים ברחבי העולם.
            </p>
          </article>
          <article className="card">
            <h3>שימושים במטבח</h3>
            <p>
              סלטים טריים, רטבים איטלקיים, שקשוקה מקומית או צלייה בתנור — הכול מתחיל בעגבניה
              טובה.
            </p>
          </article>
          <article className="card">
            <h3>בחירה חכמה</h3>
            <p>
              חפשו קליפה מתוחה, משקל מורגש וריח עדין ליד העוקץ. עגבניה איכותית מרגישה מוצקה אך
              לא קשה מדי.
            </p>
          </article>
        </section>
      </main>

      <footer className="footer">
        <div>נוצר באהבה לעגבניות</div>
        <div className="small">© 2026 Agvania</div>
      </footer>
    </div>
  )
}
