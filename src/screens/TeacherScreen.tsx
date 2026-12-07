// لوحة المدرس: دخول، إنشاء امتحان، إضافة أسئلة، نشر، وتصحيح المقالي.
// المصادقة والـAPI معزولين في src/exams، فالشاشة دي مابتشوفش أي مفتاح ولا تفاصيل مزوّد المصادقة.
// التصميم هنا عرض بس: نفس الحالة والمنطق زي ما هما، والستايل في قسم «منصة الامتحانات» في global.css.

import { useEffect, useState } from 'react';
import { auth, type ExamUser } from '../exams/auth';
import { examsApi, gradeApi, type AttemptRow, type NewQuestion, type PaperItem, type TeacherExam } from '../exams/api';
import { CONTACT_LINE, CONTACT_URL } from '../exams/contact';
import { Alert, Card, CheckIcon, ClockIcon, Empty, ExamPage, Field, NoticeText, PageHead, PageLoading, Spinner, StateMark } from '../components/exam-ui';

const emptyQuestion = (): NewQuestion => ({ type: 'mcq', text: '', options: ['', '', '', ''], answer: 0, marks: 1, modelAnswer: '' });

const statusLabel = (status: TeacherExam['status']) => (
    status === 'draft' ? 'مسودة' : status === 'published' ? 'منشور' : 'مقفول'
);

const statusClass = (status: TeacherExam['status']) => (
    status === 'draft' ? 'is-draft' : status === 'published' ? 'is-live' : 'is-closed'
);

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
        return <ExamPage onHome={onHome}><PageLoading /></ExamPage>;
    }

    // ---------- دخول المدرس ----------
    if (!user) {
        return (
            <ExamPage onHome={onHome}>
                <PageHead
                    eyebrow="منصة الامتحانات"
                    title="دخول المدرس"
                    lede="ادخل بحساب المدرس. الحساب الجديد بيتفعّل بعد موافقة الإدارة."
                />
                <Card className="is-auth">
                    {error ? <Alert>{error}</Alert> : null}
                    <Field id="tch-email" label="الإيميل">
                        <input
                            id="tch-email"
                            className="staff-input"
                            type="email"
                            inputMode="email"
                            dir="ltr"
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            aria-invalid={error ? true : undefined}
                        />
                    </Field>
                    <Field id="tch-password" label="الباسورد">
                        <input
                            id="tch-password"
                            className="staff-input"
                            type="password"
                            dir="ltr"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            aria-invalid={error ? true : undefined}
                        />
                    </Field>
                    <button
                        type="button"
                        className="staff-btn is-primary"
                        onClick={signIn}
                        disabled={busy || !email || !password}
                    >
                        {busy ? <><Spinner />بندخل…</> : 'دخول'}
                    </button>
                    <div className="staff-divider">أو</div>
                    <a className="staff-btn is-ghost" href="/teacher/register">اعمل حساب مدرس جديد</a>
                </Card>
                <button type="button" className="staff-link" onClick={onHome}>رجوع للرئيسية</button>
            </ExamPage>
        );
    }

    // ---------- حساب مستني الموافقة أو مرفوض ----------
    if (user.status !== 'approved') {
        return (
            <ExamPage onHome={onHome}>
                <PageHead
                    eyebrow="منصة الامتحانات"
                    title={user.status === 'rejected' ? 'طلب حسابك اترفض' : 'حسابك مستني الموافقة'}
                />
                <Card className="is-auth is-state">
                    <StateMark tone={user.status === 'rejected' ? 'wait' : 'wait'}><ClockIcon /></StateMark>
                    <p className="staff-state-text">
                        {user.status === 'rejected'
                            ? 'طلب حساب المدرس اترفض. لو في حاجة اتغيّرت، كلّمنا.'
                            : 'استلمنا طلبك، ولسه محتاج موافقة الإدارة. مش هتقدر تنشر امتحان قبل الموافقة.'}
                    </p>
                    <div className="staff-actions">
                        <a className="staff-btn is-ghost" href={CONTACT_URL}>{CONTACT_LINE}</a>
                        <button type="button" className="staff-btn is-quiet" onClick={() => { void auth.signOut(); setUser(null); }}>خروج</button>
                    </div>
                </Card>
                <button type="button" className="staff-link" onClick={onHome}>رجوع للرئيسية</button>
            </ExamPage>
        );
    }

    // ---------- حساب طالب ----------
    if (user.role !== 'teacher') {
        return (
            <ExamPage onHome={onHome}>
                <PageHead eyebrow="منصة الامتحانات" title="لوحة المدرس" lede="الصفحة دي للمدرسين بس. حسابك حساب طالب." />
                <Card className="is-auth is-state">
                    <StateMark tone="ok"><CheckIcon /></StateMark>
                    <div className="staff-actions">
                        <button type="button" className="staff-btn is-ghost" onClick={() => { void auth.signOut(); setUser(null); }}>خروج</button>
                        <button type="button" className="staff-btn is-quiet" onClick={onHome}>رجوع للرئيسية</button>
                    </div>
                </Card>
            </ExamPage>
        );
    }

    const initial = (user.name || user.email || 'م').trim().charAt(0);

    // ---------- لوحة المدرس ----------
    return (
        <ExamPage onHome={onHome} wide>
            <header className="staff-dash-head">
                <div className="staff-dash-title">
                    <span className="staff-eyebrow">منصة الامتحانات</span>
                    <h1 className="staff-title">لوحة المدرس</h1>
                </div>
                <div className="staff-top-actions">
                    {user.admin ? <a className="staff-top-btn" href="/admin">لوحة الإدارة</a> : null}
                    <button type="button" className="staff-top-btn" onClick={() => { void auth.signOut(); setUser(null); }}>خروج</button>
                </div>
            </header>

            <div className="staff-user">
                <span className="staff-avatar" aria-hidden="true">{initial}</span>
                <span className="staff-user-body">
                    <span className="staff-user-name">{user.name || 'مدرس'}</span>
                    <span className="staff-user-mail" dir="ltr">{user.email}</span>
                </span>
            </div>

            {notice ? <Alert tone="ok"><NoticeText text={notice} /></Alert> : null}
            {error ? <Alert>{error}</Alert> : null}

            <nav className="staff-jump" aria-label="أقسام اللوحة">
                <button type="button" onClick={() => document.getElementById('exams')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>امتحاناتي</button>
                <button type="button" onClick={() => document.getElementById('new-exam')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>امتحان جديد</button>
                <button type="button" onClick={() => document.getElementById('new-question')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>سؤال جديد</button>
                <button type="button" onClick={() => document.getElementById('grading')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>تصحيح المقالي</button>
            </nav>

            <Card id="exams" title="امتحاناتي" note={exams.length ? `${exams.length} امتحان` : undefined}>
                {exams.length === 0 ? <Empty>مفيش امتحانات لسه. ابدأ من «امتحان جديد».</Empty> : (
                    <ul className="staff-list">
                        {exams.map((exam) => (
                            <li key={exam.id} className={`staff-row${selected === exam.id ? ' is-on' : ''}`}>
                                <button type="button" className="staff-row-main" onClick={() => setSelected(exam.id)}>
                                    <span className="staff-row-title">{exam.title}</span>
                                    <span className="staff-row-meta">
                                        {exam.questions} سؤال{exam.minutes ? ` · ${exam.minutes} دقيقة` : ''}
                                    </span>
                                </button>
                                <div className="staff-row-foot">
                                    <span className={`staff-chip ${statusClass(exam.status)}`}>{statusLabel(exam.status)}</span>
                                    {exam.status === 'draft' && exam.questions > 0
                                        ? <button type="button" className="staff-btn is-primary is-sm" onClick={() => publish(exam.id)} disabled={busy}>انشر</button>
                                        : null}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </Card>

            <Card id="new-exam" title="امتحان جديد">
                <Field id="exam-title" label="العنوان">
                    <input
                        id="exam-title"
                        className="staff-input"
                        value={draft.title}
                        onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    />
                </Field>
                <div className="staff-fields-row">
                    <Field id="exam-subject" label="المادة">
                        <input
                            id="exam-subject"
                            className="staff-input"
                            value={draft.subject}
                            onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
                        />
                    </Field>
                    <Field id="exam-grade" label="الصف">
                        <input
                            id="exam-grade"
                            className="staff-input"
                            value={draft.grade}
                            onChange={(e) => setDraft({ ...draft, grade: e.target.value })}
                        />
                    </Field>
                    <Field id="exam-minutes" label="المدة (دقيقة)">
                        <input
                            id="exam-minutes"
                            className="staff-input"
                            value={draft.minutes}
                            onChange={(e) => setDraft({ ...draft, minutes: e.target.value })}
                            inputMode="numeric"
                        />
                    </Field>
                </div>
                <button type="button" className="staff-btn is-primary" onClick={createExam} disabled={busy || !draft.title}>
                    {busy ? <><Spinner />بنحفظ…</> : 'اعمل الامتحان'}
                </button>
            </Card>

            <Card id="grading" title="تصحيح المقالي" note="الدرجة النهائية بموافقتك">
                <p className="staff-hint">اختار امتحان، وبعدها المحاولة. الاقتراح تقدير من الكلمات المشتركة مع الإجابة النموذجية، مش موديل ذكاء اصطناعي، والدرجة النهائية بموافقتك أو بتعديلك.</p>
                <div className="staff-chips">
                    {exams.filter((exam) => exam.status !== 'draft').map((exam) => (
                        <button key={exam.id} type="button" className="staff-chipbtn" onClick={() => loadAttempts(exam.id)} disabled={busy}>
                            {exam.title}
                        </button>
                    ))}
                </div>
                {attempts.length ? (
                    <ul className="staff-list">
                        {attempts.map((attempt) => (
                            <li key={attempt.id} className={`staff-row${paperOf && paperOf.id === attempt.id ? ' is-on' : ''}`}>
                                <button type="button" className="staff-row-main" onClick={() => openAttempt(attempt)} disabled={busy}>
                                    <span className="staff-row-title">{attempt.student_name}</span>
                                    <span className="staff-row-meta">
                                        {attempt.score === null ? 'من غير درجة' : `${Number(attempt.score)} من ${Number(attempt.max_score)}`}
                                    </span>
                                </button>
                                <div className="staff-row-foot">
                                    <span className={`staff-chip ${attempt.pending ? 'is-pending' : 'is-live'}`}>
                                        {attempt.pending ? `فاضل ${attempt.pending} مقالي` : 'مكتمل'}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : null}
                {paperOf ? (
                    <div className="staff-grading">
                        <p className="staff-grading-title">محاولة {paperOf.name}</p>
                        {items.filter((item) => item.type === 'open').length === 0 ? <Empty>الامتحان ده ملهوش أسئلة مقالية.</Empty> : null}
                        {items.filter((item) => item.type === 'open').map((item) => (
                            <div key={item.question_id} className="staff-answer">
                                <p className="staff-q"><b>س{item.n}.</b> {item.text}</p>
                                <p className="staff-answer-label">إجابة الطالب</p>
                                <p className="staff-answer-text">{item.answer_text || 'مفيش إجابة'}</p>
                                {item.model_answer ? (
                                    <>
                                        <p className="staff-answer-label">الإجابة النموذجية</p>
                                        <p className="staff-answer-text">{item.model_answer}</p>
                                    </>
                                ) : null}
                                {item.ai_reason ? <p className="staff-hint">{item.ai_reason}</p> : null}
                                <Field id={`mark-${item.question_id}`} label={`الدرجة من ${Number(item.marks)}`}>
                                    <input
                                        id={`mark-${item.question_id}`}
                                        className="staff-input"
                                        value={draftMarks[item.question_id] ?? ''}
                                        onChange={(e) => setDraftMarks({ ...draftMarks, [item.question_id]: e.target.value })}
                                        inputMode="decimal"
                                    />
                                </Field>
                                <button type="button" className="staff-btn is-primary" onClick={() => saveMark(item.question_id, Number(item.marks))} disabled={busy}>
                                    {busy ? <><Spinner />بنحفظ…</> : item.awarded_marks === null ? 'اعتمد الدرجة' : 'عدّل الدرجة'}
                                </button>
                            </div>
                        ))}
                    </div>
                ) : null}
            </Card>

            <Card id="new-question" title="سؤال جديد" note={exams.filter((exam) => exam.id === selected)[0]?.title || 'مفيش امتحان مختار'}>
                <div className="staff-fields-row" role="group" aria-label="نوع السؤال">
                    <button
                        type="button"
                        className={`staff-btn is-sm ${question.type === 'open' ? 'is-ghost' : 'is-primary'}`}
                        aria-pressed={question.type !== 'open'}
                        onClick={() => setQuestion({ ...question, type: 'mcq' })}
                    >
                        اختيار من متعدد
                    </button>
                    <button
                        type="button"
                        className={`staff-btn is-sm ${question.type === 'open' ? 'is-primary' : 'is-ghost'}`}
                        aria-pressed={question.type === 'open'}
                        onClick={() => setQuestion({ ...question, type: 'open' })}
                    >
                        مقالي
                    </button>
                </div>
                <Field id="q-text" label="نص السؤال">
                    <textarea
                        id="q-text"
                        className="staff-textarea"
                        value={question.text}
                        onChange={(e) => setQuestion({ ...question, text: e.target.value })}
                        rows={3}
                    />
                </Field>
                {question.type === 'open' ? (
                    <Field id="q-model" label="الإجابة النموذجية" hint="بتتعرض للمدرس وقت التصحيح، والدرجة بتتحدد يدويًا.">
                        <textarea
                            id="q-model"
                            className="staff-textarea"
                            value={question.modelAnswer || ''}
                            onChange={(e) => setQuestion({ ...question, modelAnswer: e.target.value })}
                            rows={4}
                            placeholder="اكتب الإجابة اللي المفروض الطالب يقرب منها"
                        />
                    </Field>
                ) : (
                <div className="staff-options">
                    {question.options.map((option, index) => (
                        <label key={index} className="staff-opt">
                            <input
                                className="staff-radio"
                                type="radio"
                                name="answer"
                                checked={question.answer === index}
                                onChange={() => setQuestion({ ...question, answer: index })}
                            />
                            <input
                                className="staff-input"
                                value={option}
                                placeholder={`الاختيار ${index + 1}`}
                                aria-label={`الاختيار ${index + 1}`}
                                onChange={(e) => {
                                    const options = question.options.slice();
                                    options[index] = e.target.value;
                                    setQuestion({ ...question, options });
                                }}
                            />
                        </label>
                    ))}
                </div>
                )}
                <Field id="q-marks" label="الدرجة">
                    <input
                        id="q-marks"
                        className="staff-input"
                        value={question.marks}
                        onChange={(e) => setQuestion({ ...question, marks: Number(e.target.value) || 1 })}
                        inputMode="numeric"
                    />
                </Field>
                <button
                    type="button"
                    className="staff-btn is-primary"
                    onClick={addQuestion}
                    disabled={busy || !question.text || (question.type === 'open' && !(question.modelAnswer || '').trim())}
                >
                    {busy ? <><Spinner />بنحفظ…</> : 'ضيف السؤال'}
                </button>
            </Card>
        </ExamPage>
    );
}
