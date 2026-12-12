// صفحة الهبوط: أول شاشة توري المنتج نفسه مش إعلان.
// الترتيب مقصود: وعد واحد → زرار واحد → اختيار الصف والدرس → مثال حقيقي من المنهج
// → نماذج الامتحانات → أرقام → إزاي تذاكر. مفيش أي بلوك «من نحن» في الرئيسية.

import { useEffect, useState } from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { VisitStat } from '../components/VisitCounter';
import { scrollToId } from '../lib/quiz';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import { banks, loadBank } from '../data/banks';
import { PAPER_META } from '../data/papers';
import type { Question } from '../data/types';
import { paperPath } from '../lib/routes';

type Sample = { question: Question; lesson: string };

export function HomeScreen({ onYearSubject, onBooks, onJoin }: {
    // اختيار الصف والمادة من غير ما الطالب يعدّي على صفحة الصف.
    onYearSubject: (yearId: string, subjectId: string) => void;
    onBooks: () => void;
    // الطالب اللي عنده كود امتحان بيدخل بيه على طول من غير ما يدور على صفه.
    onJoin: () => void;
}) {
    const subjects = STAGES.reduce((sum, stage) => sum + stage.years.reduce((n, year) => n + year.subjects.filter((s) => s.bankId).length, 0), 0);
    // بنوك التوقعات مش منهج رسمي، فمش داخلة في عدّاد أسئلة المنهج.
    const questions = banks.filter((bank) => bank.kind !== 'predictions').reduce((sum, bank) => sum + bank.total, 0);

    const [stageId, setStageId] = useState(STAGES[0].id);
    const [yearId, setYearId] = useState(STAGES[0].years[0].id);
    const stage = STAGES.filter((item) => item.id === stageId)[0];
    const year = stage.years.filter((item) => item.id === yearId)[0] || stage.years[0];

    // مثال حقيقي: بنحمّل بنك واحد بعد أول رسم وبنعرض أول سؤال اختيار من متعدد منه.
    const [sample, setSample] = useState<Sample | null>(null);
    useEffect(() => {
        let alive = true;
        const firstBank = banks.filter((bank) => bank.kind !== 'predictions')[0];
        if (!firstBank) return;
        void loadBank(firstBank.id).then((bank) => {
            if (!alive || !bank) return;
            const pick = bank.questions.filter((q) => Array.isArray(q.options) && q.options.length >= 2 && typeof q.answer === 'number')[0];
            if (pick) setSample({ question: pick, lesson: `${bank.grade} · ${bank.subject} — ${pick.lesson}` });
        });
        return () => { alive = false; };
    }, []);

    // تلات نماذج من مواد مختلفة (ثانوية أولاً) عشان الكروت توري تنوع المنصة مش مادة واحدة.
    const seniorPapers = PAPER_META.filter((paper) => paper.year === 'sec-3');
    const pool = seniorPapers.length >= 3 ? seniorPapers : PAPER_META;
    const papers = pool.filter((paper, index) => pool.findIndex((other) => other.subject === paper.subject) === index).slice(0, 3);

    return <SiteLayout
        head={<SiteHead variant="home" onBooks={onBooks} />}
        foot={<SiteFoot onBooks={onBooks} />}
    >
        <div className="lp">
            {/* ---------- أول شاشة: الوعد + زرار واحد ---------- */}
            <section className="lp-hero">
                <p className="lp-kicker">بنك أسئلة على منهج الوزارة</p>
                <h1 className="lp-display">اتدرّب دلوقتي من غير حساب</h1>
                <p className="lp-lede">
                    اختار صفك ومادتك، حل أسئلة الدرس، وشوف التصحيح والشرح على طول.
                    مفيش تسجيل، مفيش إيميل، مفيش استنى موافقة.
                </p>
                <a
                    className="lp-btn"
                    href="#pick"
                    onClick={(e) => { e.preventDefault(); scrollToId('pick'); }}
                >ابدأ التدريب</a>
                <p className="lp-note">لو حبيت تحتفظ بدرجاتك، الحساب خطوة بعدين — مش شرط تبدأ.</p>
            </section>

            {/* ---------- اختيار الصف والدرس في خطوتين ---------- */}
            <section id="pick" className="lp-sec">
                <h2 className="lp-h2">اختار درسك في خطوتين</h2>
                <p className="lp-sub">المرحلة، بعدين الصف والمادة. وبعدها الأسئلة على طول.</p>

                <div className="lp-chips" role="group" aria-label="المرحلة">
                    {STAGES.map((item) => <button
                        key={item.id}
                        type="button"
                        className={`lp-chip${item.id === stageId ? ' is-on' : ''}`}
                        aria-pressed={item.id === stageId}
                        onClick={() => { setStageId(item.id); setYearId(item.years[0].id); }}
                    >{item.name.replace('المرحلة ', '')}</button>)}
                </div>

                <div className="lp-chips" role="group" aria-label="الصف">
                    {stage.years.map((item) => <button
                        key={item.id}
                        type="button"
                        className={`lp-chip${item.id === year.id ? ' is-on' : ''}`}
                        aria-pressed={item.id === year.id}
                        onClick={() => setYearId(item.id)}
                    >{item.short}</button>)}
                </div>

                <div className="lp-subjects">
                    {year.subjects.filter((item) => item.bankId).map((item) => <button
                        key={item.id}
                        type="button"
                        className="lp-subject"
                        onClick={() => onYearSubject(year.id, item.id)}
                    >
                        <span className="lp-subject-name">{item.name}</span>
                        <span className="lp-subject-meta">أسئلة الدرس والتصحيح</span>
                    </button>)}
                </div>
            </section>

            {/* ---------- كارت «ابدأ هنا» — واحد في الصفحة بس ---------- */}
            <section className="lp-sec">
                <div className="lp-start">
                    <h3 className="lp-start-t">التمرين من غير حساب</h3>
                    <p className="lp-start-b">
                        افتح أي درس، حل الأسئلة، واقفل الصفحة. إجاباتك بتتحفظ على جهازك،
                        ولو حبيت تحتفظ بدرجاتك تعمل حساب بعدين.
                    </p>
                    <a
                        className="lp-btn is-on-dark"
                        href="#pick"
                        onClick={(e) => { e.preventDefault(); scrollToId('pick'); }}
                    >اختار درس وابدأ</a>
                </div>
            </section>

            {/* ---------- مثال حقيقي من المنهج ---------- */}
            <section className="lp-sec">
                <h2 className="lp-h2">ده سؤال حقيقي من المنهج</h2>
                <p className="lp-sub">{sample ? sample.lesson : 'من بنك الأسئلة اللي على المنصة.'}</p>
                {sample ? <div className="lp-q">
                    <p className="lp-q-text">{sample.question.text}</p>
                    <ul className="lp-opts">
                        {sample.question.options.map((option, index) => <li
                            key={option}
                            className={`lp-opt${index === sample.question.answer ? ' is-right' : ''}`}
                        >
                            <span className="lp-opt-n">{ar(index + 1)}</span>
                            <span>{option}</span>
                        </li>)}
                    </ul>
                    <p className="lp-explain">
                        <span className="lp-explain-t">ليه؟</span> {sample.question.explain}
                    </p>
                </div> : <div className="lp-q is-loading">بنجهز مثال من المنهج…</div>}
            </section>

            {/* ---------- نماذج الامتحانات: ٣ كروت و«شوف الكل» ---------- */}
            <section className="lp-sec">
                <h2 className="lp-h2">نماذج على مواصفات الوزارة</h2>
                <p className="lp-sub">أوراق كاملة بعدد الأسئلة والدرجات والزمن الرسمي.</p>
                <div className="lp-cards">
                    {papers.map((paper) => <a key={paper.id} className="lp-card" href={paperPath(paper.id)}>
                        <span className="lp-card-t">{paper.title}</span>
                        <span className="lp-card-b">
                            {ar(paper.questionCount)} سؤال{paper.minutes ? ` · ${ar(paper.minutes)} دقيقة` : ''}
                        </span>
                        <span className="lp-card-go">افتح الورقة</span>
                    </a>)}
                </div>
                <button type="button" className="lp-btn-ghost" onClick={onBooks}>شوف كل النماذج والكتب</button>
            </section>

            {/* ---------- أرقام: كروت بيانات ---------- */}
            <section className="lp-sec">
                <div className="lp-data">
                    <div className="lp-datum">
                        <span className="lp-datum-n">{ar(questions)}</span>
                        <span className="lp-datum-l">سؤال على المنهج</span>
                    </div>
                    <div className="lp-datum">
                        <span className="lp-datum-n">{ar(PAPER_META.length)}</span>
                        <span className="lp-datum-l">نموذج امتحان</span>
                    </div>
                    <div className="lp-datum">
                        <span className="lp-datum-n">{ar(subjects)}</span>
                        <span className="lp-datum-l">مادة فيها بنك أسئلة</span>
                    </div>
                    <VisitStat />
                </div>
            </section>

            {/* ---------- إزاي تذاكر: كروت محتوى ---------- */}
            <section className="lp-sec">
                <h2 className="lp-h2">إزاي تذاكر هنا</h2>
                <div className="lp-cards">
                    <div className="lp-card is-static">
                        <span className="lp-card-t">أسئلة على الدرس</span>
                        <span className="lp-card-b">كل درس في المنهج له بنك أسئلة، والتصحيح والشرح بعد كل سؤال.</span>
                    </div>
                    <div className="lp-card is-static">
                        <span className="lp-card-t">جلسة بتتحفظ</span>
                        <span className="lp-card-b">اقفل الصفحة وارجع، إجاباتك والمؤقت زي ما سبتهم.</span>
                    </div>
                    <div className="lp-card is-static">
                        <span className="lp-card-t">امتحان بكود</span>
                        <span className="lp-card-b">المدرس بيديك كود، بتدخله وتقدّم الامتحان من غير حساب كامل.</span>
                        <button type="button" className="lp-card-go" onClick={onJoin}>عندي كود امتحان</button>
                    </div>
                </div>
            </section>
        </div>
    </SiteLayout>;
}
