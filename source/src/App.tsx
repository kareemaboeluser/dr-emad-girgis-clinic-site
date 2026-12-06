import React from 'react';
import statue from './assets/statue.jpg';

const TEL = 'tel:+20862376383';

const record: { y: string; t: string; s: string }[] = [
  { y: '1989', t: 'بكالوريوس الطب والجراحة', s: '' },
  { y: '1994', t: 'ماجستير الصحة العامة', s: 'جامعة المنيا' },
  { y: '1999', t: 'دبلوم العلاج بالإبر الصينية', s: 'جامعة بكين، الصين' },
  { y: '2001', t: 'دكتوراة في علاج السمنة', s: 'جامعة أبردين، بريطانيا' },
];

const days = [
  ['الاثنين', '١٠ ص – ٦ م'],
  ['الثلاثاء', '١٠ ص – ٦ م'],
  ['الأربعاء', '١٠ ص – ٦ م'],
  ['الخميس', '١٠ ص – ٦ م'],
  ['الجمعة', '١٠ ص – ٦ م'],
  ['السبت', '١٠ ص – ٦ م'],
  ['الأحد', 'مغلق'],
];

export function App() {
  return (
    <div className="page">
      <header className="bar">
        <div className="wrap bar-in">
          <p className="bar-name">مركز علاج السمنة والنحافة</p>
          <a className="bar-tel" href={TEL} dir="ltr">
            086 237 6383
          </a>
        </div>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">ميدان الساعة — المنيا</p>
          <h1 className="name">أ.د. عماد جرجس كامل</h1>
          <p className="role">
            أستاذ (م) الصحة العامة بكلية الطب — جامعة المنيا، ومتخصص في علاج السمنة والنحافة.
          </p>
          <p className="addr">١٢ شارع الجيش، ميدان الساعة، المنيا، جمهورية مصر العربية.</p>
          <div className="cta">
            <a className="btn" href={TEL}>
              تليفون العيادة
            </a>
            <a className="link" href="mailto:emad.kamel@mu.edu.eg" dir="ltr">
              emad.kamel@mu.edu.eg
            </a>
          </div>
        </div>
        <figure className="plate">
          <img src={statue} alt="تمثال برونزي صيني من أسرة مينج عليه خطوط العلاج بالإبر ونقاطها." />
          <figcaption>
            تمثال برونزي صيني من أسرة مينج تُعلَّم عليه خطوط الإبر ونقاطها — صورة من ويكيميديا كومنز،
            رخصة CC0، وليست من العيادة.
          </figcaption>
        </figure>
      </section>

      <section className="rec wrap">
        <div className="sec-head">
          <h2>السجل</h2>
          <p className="sec-note">كما ورد في موقع المركز</p>
        </div>
        <ul className="years">
          {record.map((r) => (
            <li key={r.y}>
              <span className="yr" dir="ltr">
                {r.y}
              </span>
              <span className="yr-t">{r.t}</span>
              <span className="yr-s">{r.s}</span>
            </li>
          ))}
          <li className="now">
            <span className="yr" aria-hidden="true">
              —
            </span>
            <span className="yr-t">أستاذ (م) الصحة العامة بكلية الطب</span>
            <span className="yr-s">جامعة المنيا</span>
          </li>
        </ul>
      </section>

      <section className="treat wrap">
        <div className="sec-head">
          <h2>العلاج بالإبر الصينية</h2>
        </div>
        <div className="treat-in">
          <p className="lead">
            تعتبر الإبر الصينية عاملًا مساعدًا قويًا للتخسيس في حالة الالتزام بالرجيم.
          </p>
          <p className="body">
            جلسة الإبر تتكون من إبر تدخل في البطن والساقين، بدون أي ألم، ولمدة ٢٠ دقيقة فقط، وتتكرر
            الجلسة كل أسبوعين لمدة ٤ جلسات خلال شهرين.
          </p>
        </div>
      </section>

      <section className="when wrap">
        <div className="sec-head">
          <h2>المواعيد</h2>
          <p className="sec-note">من ١٠ صباحًا إلى ٦ مساءً</p>
        </div>
        <ul className="days">
          {days.map(([d, t]) => (
            <li key={d} className={t === 'مغلق' ? 'closed' : ''}>
              <span className="d-name">{d}</span>
              <span className="d-time">{t}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="links wrap">
        <h2>على الشبكة</h2>
        <ul>
          <li>
            <span>الأبحاث المنشورة</span>
            <a href="https://scholar.google.com.eg/citations?user=_SEWPl0AAAAJ">
              صفحته على Google Scholar
            </a>
          </li>
          <li>
            <span>الموقع الرسمي كعضو هيئة تدريس</span>
            <a href="http://med.minia.edu.eg/Staff/emad.kamel/Pages/Emad%20Girgis%20Kamel.aspx">
              كلية الطب — جامعة المنيا
            </a>
          </li>
          <li>
            <span>البريد</span>
            <a href="mailto:emad.kamel@mu.edu.eg" dir="ltr">
              emad.kamel@mu.edu.eg
            </a>
          </li>
        </ul>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <p className="f-name">أ.د. عماد جرجس كامل — مركز علاج السمنة والنحافة، المنيا</p>
          <p className="f-note">
            صفحة عرض غير رسمية لتصميم مقترح، وليست الموقع الرسمي للمركز. البيانات منقولة من موقعه
            القديم (© ٢٠١٥).
          </p>
        </div>
      </footer>
    </div>
  );
}
