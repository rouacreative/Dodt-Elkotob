// لوحة المدرس: دخول، إنشاء امتحان، إضافة أسئلة، نشر.
// المصادقة والـAPI معزولين في src/exams، فالشاشة دي مابتشوفش أي مفتاح ولا تفاصيل مزوّد المصادقة.

import { useEffect, useState } from 'react';
import { auth, type ExamUser } from '../exams/auth';
import { examsApi, gradeApi, type AttemptRow, type NewQuestion, type PaperItem, type TeacherExam } from '../exams/api';
import { SiteHead } from '../components/SiteHead';
import { CONTACT_LINE, CONTACT_URL } from '../exams/contact';

const emptyQuestion = (): NewQuestion => ({ text: '', options: ['', '', '', ''], answer: 0, marks: 1 });

export function TeacherScreen({ onHome }: { onHome: () => void }) {
    const [user, setUser] = useState<ExamUser | null>(auth.stored()?.user || null);
    const [checking, setChecking] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [exams, setExams] = useState<TeacherExam[]>([]);
    const [selected, setSelected] = useState('');
    const [draft, setDraft] = useState({ title: '', subject: '', grade: '', minutes: '' });
    const [question, setQuestion] = useState<NewQuestion>(emptyQuestion());
    const [notice, setNotice] = useState('');
    const [attempts, setAttempts] = useState<AttemptRow[]>([]);
    const [paperOf, setPaperOf] = useState<{ id: string; name: string } | null>(null);
    const [items, setItems] = useState<PaperItem[]>([]);
    const [draftMarks, setDraftMarks] = useState<Record<string, string>>({});

    useEffect(() => {
        let alive = true;
        auth.verify().then((verified) => {
            if (!alive) return;
            setUser(verified);
            setChecking(false);
        });
        return () => { alive = false; };
    }, []);

    const loadExams = async () => {
        try {
            const data = await examsApi.list();
            setExams(data.exams);
            if (!selected && data.exams[0]) setSelected(data.exams[0].id);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل الامتحانات');
        }
    };

    useEffect(() => {
        if (user?.role === 'teacher') void loadExams();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.id]);

    const signIn = async () => {
        setBusy(true);
        setError('');
        try {
            const session = await auth.signIn(email.trim(), password);
            setUser(session.user);
            setPassword('');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تسجيل الدخول');
        } finally {
            setBusy(false);
        }
    };

    const createExam = async () => {
        setBusy(true);
        setError('');
        try {
            const data = await examsApi.create({
                title: draft.title,
                subject: draft.subject,
                grade: draft.grade,
                minutes: draft.minutes ? Number(draft.minutes) : null,
            });
            setDraft({ title: '', subject: '', grade: '', minutes: '' });
            setSelected(data.exam.id);
            setNotice('الامتحان اتعمل. ضيف أسئلته وبعدها انشره.');
            await loadExams();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إنشاء الامتحان');
        } finally {
            setBusy(false);
        }
    };

    const addQuestion = async () => {
        if (!selected) {
            setError('اختار امتحان الأول');
            return;
        }
        setBusy(true);
        setError('');
        try {
            await examsApi.addQuestion(selected, question);
            setQuestion(emptyQuestion());
            setNotice('السؤال اتضاف.');
            await loadExams();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إضافة السؤال');
        } finally {
            setBusy(false);
        }
    };

    const publish = async (examId: string) => {
        setBusy(true);
        setError('');
        try {
            const data = await examsApi.publish(examId);
            setNotice(`الامتحان اتنشر. لينك الطلبة: ${data.link}`);
            await loadExams();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر النشر');
        } finally {
            setBusy(false);
        }
    };

    const loadAttempts = async (examId: string) => {
        setBusy(true);
        setError('');
        try {
            const data = await gradeApi.attempts(examId);
            setAttempts(data.attempts);
            setPaperOf(null);
            setItems([]);
            if (!data.attempts.length) setNotice('مفيش محاولات مسلّمة على الامتحان ده لسه.');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل المحاولات');
        } finally {
            setBusy(false);
        }
    };

    const openAttempt = async (attempt: AttemptRow) => {
        setBusy(true);
        setError('');
        try {
            await gradeApi.suggest(attempt.id);
            const data = await gradeApi.paper(attempt.id);
            setItems(data.items);
            setPaperOf({ id: attempt.id, name: attempt.student_name });
            const drafts: Record<string, string> = {};
            data.items.forEach((item) => {
                if (item.type === 'open') {
                    const value = item.awarded_marks ?? item.ai_suggested;
                    drafts[item.question_id] = value === null || value === undefined ? '' : String(Number(value));
                }
            });
            setDraftMarks(drafts);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل المحاولة');
        } finally {
            setBusy(false);
        }
    };

    const saveMark = async (questionId: string, max: number) => {
        if (!paperOf) return;
        const value = Number(draftMarks[questionId]);
        if (!Number.isFinite(value) || value < 0 || value > max) {
            setError('الدرجة لازم تكون بين صفر ودرجة السؤال');
            return;
        }
        setBusy(true);
        setError('');
        try {
            const out = await gradeApi.grade(paperOf.id, questionId, value);
            setNotice(`الدرجة اتحفظت. مجموع المحاولة ${out.score} من ${out.maxScore}${out.pending ? ` · فاضل ${out.pending} سؤال` : ' · التصحيح خلص'}`);
            const data = await gradeApi.paper(paperOf.id);
            setItems(data.items);
            setAttempts((prev) => prev.map((row) => (row.id === paperOf.id
                ? { ...row, score: String(out.score), max_score: String(out.maxScore), status: out.status, pending: out.pending }
                : row)));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر حفظ الدرجة');
        } finally {
            setBusy(false);
        }
    };

    if (checking) {
        return <main className="tch-page"><p>بنحمّل…</p></main>;
    }

    if (!user) {
        return (
            <main className="tch-page">
                <SiteHead />
                <h1>لوحة المدرس</h1>
                <p className="tch-sub">الدخول بحساب المدرس. الحساب الجديد بيتفعّل بعد موافقة الإدارة.</p>
                <label>الإيميل<input value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" autoComplete="email" /></label>
                <label>الباسورد<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} dir="ltr" autoComplete="current-password" /></label>
                {error ? <p className="tch-err">{error}</p> : null}
                <button type="button" className="tch-primary" onClick={signIn} disabled={busy || !email || !password}>
                    {busy ? 'بندخل…' : 'دخول'}
                </button>
                <a className="tch-link" href="/teacher/register">اعمل حساب مدرس جديد</a>
                <button type="button" className="tch-link" onClick={onHome}>رجوع للرئيسية</button>
            </main>
        );
    }

    if (user.status !== 'approved') {
        return (
            <main className="tch-page">
                <SiteHead />
                <h1>حسابك مستني الموافقة</h1>
                <p className="tch-sub">
                    {user.status === 'rejected'
                        ? 'طلب حساب المدرس اترفض. لو في حاجة اتغيّرت، كلّمنا.'
                        : 'استلمنا طلبك، ولسه محتاج موافقة الإدارة. مش هتقدر تنشر امتحان قبل الموافقة.'}
                </p>
                <p className="tch-sub">
                    لو محتاج حاجة، <a href={CONTACT_URL}>{CONTACT_LINE}</a>
                </p>
                <button type="button" className="tch-link" onClick={() => { void auth.signOut(); setUser(null); }}>خروج</button>
                <button type="button" className="tch-link" onClick={onHome}>رجوع للرئيسية</button>
            </main>
        );
    }

    if (user.role !== 'teacher') {
        return (
            <main className="tch-page">
                <h1>لوحة المدرس</h1>
                <p className="tch-sub">الصفحة دي للمدرسين بس. حسابك حساب طالب.</p>
                <button type="button" className="tch-link" onClick={() => { void auth.signOut(); setUser(null); }}>خروج</button>
            </main>
        );
    }

    return (
        <main className="tch-page">
            <SiteHead />
            <header className="tch-top">
                <h1>لوحة المدرس</h1>
                {user.admin ? <a className="tch-link" href="/admin">لوحة الإدارة</a> : null}
                <button type="button" className="tch-link" onClick={() => { void auth.signOut(); setUser(null); }}>خروج</button>
            </header>
            <p className="tch-sub">{user.name || user.email}</p>
            {notice ? <p className="tch-ok">{notice}</p> : null}
            {error ? <p className="tch-err">{error}</p> : null}

            <section className="tch-card">
                <h2>امتحاناتي</h2>
                {exams.length === 0 ? <p className="tch-sub">مفيش امتحانات لسه.</p> : (
                    <ul className="tch-list">
                        {exams.map((exam) => (
                            <li key={exam.id} className={selected === exam.id ? 'is-on' : ''}>
                                <button type="button" className="tch-item" onClick={() => setSelected(exam.id)}>
                                    <b>{exam.title}</b>
                                    <span>{exam.questions} سؤال · {exam.status === 'draft' ? 'مسودة' : exam.status === 'published' ? 'منشور' : 'مقفول'}{exam.minutes ? ` · ${exam.minutes} دقيقة` : ''}</span>
                                </button>
                                {exam.status === 'draft' && exam.questions > 0
                                    ? <button type="button" className="tch-primary" onClick={() => publish(exam.id)} disabled={busy}>انشر</button>
                                    : null}
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section className="tch-card">
                <h2>امتحان جديد</h2>
                <label>العنوان<input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></label>
                <div className="tch-row">
                    <label>المادة<input value={draft.subject} onChange={(e) => setDraft({ ...draft, subject: e.target.value })} /></label>
                    <label>الصف<input value={draft.grade} onChange={(e) => setDraft({ ...draft, grade: e.target.value })} /></label>
                    <label>المدة (دقيقة)<input value={draft.minutes} onChange={(e) => setDraft({ ...draft, minutes: e.target.value })} inputMode="numeric" /></label>
                </div>
                <button type="button" className="tch-primary" onClick={createExam} disabled={busy || !draft.title}>اعمل الامتحان</button>
            </section>

            <section className="tch-card">
                <h2>تصحيح المقالي</h2>
                <p className="tch-sub">اختار امتحان، وبعدها المحاولة. الاقتراح تقدير من الكلمات المشتركة مع الإجابة النموذجية، مش موديل ذكاء اصطناعي، والدرجة النهائية بموافقتك أو بتعديلك.</p>
                <div className="tch-row">
                    {exams.filter((exam) => exam.status !== 'draft').map((exam) => (
                        <button key={exam.id} type="button" className="tch-link" onClick={() => loadAttempts(exam.id)} disabled={busy}>
                            {exam.title}
                        </button>
                    ))}
                </div>
                {attempts.length ? (
                    <ul className="tch-list">
                        {attempts.map((attempt) => (
                            <li key={attempt.id} className={paperOf && paperOf.id === attempt.id ? 'is-on' : ''}>
                                <button type="button" className="tch-item" onClick={() => openAttempt(attempt)} disabled={busy}>
                                    <b>{attempt.student_name}</b>
                                    <span>
                                        {attempt.score === null ? 'من غير درجة' : `${Number(attempt.score)} من ${Number(attempt.max_score)}`}
                                        {attempt.pending ? ` · فاضل ${attempt.pending} مقالي` : ' · مكتمل'}
                                    </span>
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : null}
                {paperOf ? (
                    <div className="tch-grading">
                        <p className="tch-sub">محاولة {paperOf.name}</p>
                        {items.filter((item) => item.type === 'open').length === 0 ? <p className="tch-sub">الامتحان ده ملهوش أسئلة مقالية.</p> : null}
                        {items.filter((item) => item.type === 'open').map((item) => (
                            <div key={item.question_id} className="tch-answer">
                                <p className="tch-q"><b>س{item.n}.</b> {item.text}</p>
                                <p className="tch-sub">إجابة الطالب: {item.answer_text || 'مفيش إجابة'}</p>
                                {item.model_answer ? <p className="tch-sub">الإجابة النموذجية: {item.model_answer}</p> : null}
                                {item.ai_reason ? <p className="tch-hint">{item.ai_reason}</p> : null}
                                <div className="tch-row">
                                    <label>الدرجة من {Number(item.marks)}
                                        <input
                                            value={draftMarks[item.question_id] ?? ''}
                                            onChange={(e) => setDraftMarks({ ...draftMarks, [item.question_id]: e.target.value })}
                                            inputMode="decimal"
                                        />
                                    </label>
                                    <button type="button" className="tch-primary" onClick={() => saveMark(item.question_id, Number(item.marks))} disabled={busy}>
                                        {item.awarded_marks === null ? 'اعتمد الدرجة' : 'عدّل الدرجة'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : null}
            </section>

            <section className="tch-card">
                <h2>سؤال جديد</h2>
                <p className="tch-sub">الامتحان المختار: {exams.filter((exam) => exam.id === selected)[0]?.title || 'مفيش'}</p>
                <label>نص السؤال<textarea value={question.text} onChange={(e) => setQuestion({ ...question, text: e.target.value })} rows={3} /></label>
                {question.options.map((option, index) => (
                    <label key={index} className="tch-opt">
                        <input
                            type="radio"
                            name="answer"
                            checked={question.answer === index}
                            onChange={() => setQuestion({ ...question, answer: index })}
                        />
                        <input
                            value={option}
                            placeholder={`الاختيار ${index + 1}`}
                            onChange={(e) => {
                                const options = question.options.slice();
                                options[index] = e.target.value;
                                setQuestion({ ...question, options });
                            }}
                        />
                    </label>
                ))}
                <label>الدرجة<input value={question.marks} onChange={(e) => setQuestion({ ...question, marks: Number(e.target.value) || 1 })} inputMode="numeric" /></label>
                <button type="button" className="tch-primary" onClick={addQuestion} disabled={busy || !question.text}>ضيف السؤال</button>
            </section>

        </main>
    );
}
