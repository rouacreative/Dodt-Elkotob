// نسخة المعلم من ورقة الوزارة: ترويسة الورقة، نص الاستماع (لو موجود)، ملاحظات النموذج،
// وكل الأسئلة بإجاباتها وشرحها. الصفحة دي للمدرس بس — مالهاش أي لينك من شاشات الطالب،
// وبتتحمي بنفس حساب المدرس بتاع /teacher.
import { useEffect, useState } from 'react';
import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { ar } from '../lib/text';
import { paperMarks, paperTime } from '../lib/quiz';
import { MODEL_IMAGES } from '../data/papers';
import { auth, type ExamUser } from '../exams/auth';
import type { ModelPaper } from '../data/types';

export function PaperTeacherScreen({ paper, onHome }: { paper?: ModelPaper; onHome: () => void }) {
    const [user, setUser] = useState<ExamUser | null>(auth.stored()?.user || null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        let alive = true;
        auth.verify().then((verified) => {
            if (!alive) return;
            setUser(verified);
            setChecking(false);
        });
        return () => { alive = false; };
    }, []);

    const shell = (body: React.ReactNode) => (
        <PageShell>
            <div className="bwq-shell bwq-exam">
                <SiteHead onHome={onHome} />
                <div className="ex-wrap">{body}</div>
            </div>
        </PageShell>
    );

    if (!paper) {
        return shell(<>
            <div className="ex-top">
                <button type="button" className="bwq-back-sm" onClick={onHome}>رجوع</button>
                <span className="ex-top-t">نسخة المعلم</span>
            </div>
            <p className="ex-note-line">الورقة مش موجودة.</p>
        </>);
    }

    const approved = !!user && user.role === 'teacher' && user.status === 'approved';

    if (checking) {
        return shell(<p className="ex-note-line">بنتأكد من حساب المدرس…</p>);
    }

    if (!approved) {
        return shell(<>
            <div className="ex-top">
                <button type="button" className="bwq-back-sm" onClick={onHome}>رجوع</button>
                <span className="ex-top-t">نسخة المعلم</span>
            </div>
            <section className="ex-note">
                <p>الصفحة دي للمدرسين بس. ادخل بحساب مدرس معتمد الأول.</p>
                <p><a className="staff-btn is-primary" href="/teacher">دخول المدرس</a></p>
            </section>
        </>);
    }

    const minutes = paperTime(paper).minutes;
    const marks = paperMarks(paper);

    return shell(<>
        <div className="ex-top">
            <button type="button" className="bwq-back-sm" onClick={onHome}>رجوع</button>
            <span className="ex-top-t">نسخة المعلم — {paper.title}</span>
        </div>

        <div className="ex-facts">
            <p><span>المادة</span><b>{paper.subject}</b></p>
            <p><span>الصف</span><b>{paper.year}</b></p>
            <p><span>عدد الأسئلة</span><b>{ar((paper.questions || []).length)} سؤال</b></p>
            {minutes ? <p><span>الزمن</span><b>{ar(minutes)} دقيقة</b></p> : null}
            {marks ? <p><span>درجة الورقة</span><b>{ar(marks)}</b></p> : null}
        </div>

        {paper.teacherScript
            ? <section className="ex-teacher-script">
                <h2>نص الاستماع — للمعلم</h2>
                <p className="ex-teacher-flag">الورقة دي فيها نص استماع، بيتقرأ للطلاب قبل الأسئلة. النص مش ظاهر في أي شاشة للطالب.</p>
                <div className="ex-teacher-body">{paper.teacherScript}</div>
            </section>
            : null}

        {paper.document
            ? <section className="ex-teacher-script">
                <h2>النص القرائي — للمعلم</h2>
                <div className="ex-teacher-body">{paper.document}</div>
            </section>
            : null}

        {paper.note
            ? <details className="ex-note" open>
                <summary>ملاحظات النموذج</summary>
                <p>{paper.note}</p>
            </details>
            : null}

        <section className="ex-teacher-qs">
            <h2>الأسئلة والإجابات</h2>
            {(paper.questions || []).map((q) => {
                const img = q.image ? MODEL_IMAGES[q.image] : undefined;
                return <article className="ex-teacher-q" key={q.n}>
                    <p className="ex-teacher-n">
                        <b>سؤال {ar(q.n)}</b>
                        {q.type ? <em>{q.type === 'open' ? 'مقالي' : q.type === 'mrq' ? 'اختيار متعدد (إجابتين)' : 'اختيار من متعدد'}</em> : null}
                        {typeof q.marks === 'number' ? <em>{ar(q.marks)} درجة</em> : null}
                    </p>
                    <p className="ex-teacher-text">{q.text}</p>
                    {img ? <img className="ex-teacher-img" src={img} alt="" /> : null}
                    {q.passage ? <p className="ex-teacher-passage">{q.passage}</p> : null}
                    {(q.options || []).length
                        ? <ol className="ex-teacher-opts">
                            {(q.options || []).map((opt, i) => {
                                const right = (Array.isArray(q.answers) && q.answers.includes(i)) || q.answer === i;
                                return <li key={i} className={right ? 'is-right' : undefined}>{opt}{right ? ' ✓' : ''}</li>;
                            })}
                        </ol>
                        : null}
                    {q.modelAnswer ? <p className="ex-teacher-model"><b>الإجابة النموذجية:</b> {q.modelAnswer}</p> : null}
                    {q.why ? <p className="ex-teacher-why"><b>الشرح:</b> {q.why}</p> : null}
                </article>;
            })}
        </section>
    </>);
}
