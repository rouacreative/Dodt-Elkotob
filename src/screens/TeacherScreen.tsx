// لوحة المدرس: دخول، إنشاء امتحان، إضافة أسئلة، نشر.
// المصادقة والـAPI معزولين في src/exams، فالشاشة دي مابتشوفش أي مفتاح ولا تفاصيل مزوّد المصادقة.

import { useEffect, useState } from 'react';
import { auth, type ExamUser } from '../exams/auth';
import { examsApi, inviteApi, type NewQuestion, type TeacherExam } from '../exams/api';
import { SiteHead } from '../components/SiteHead';
import { absoluteUrl, copyText } from '../lib/routes';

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
    const [inviteEmail, setInviteEmail] = useState('');
    const [inviteLink, setInviteLink] = useState('');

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

    const createInvite = async () => {
        setBusy(true);
        setError('');
        try {
            const data = await inviteApi.create(inviteEmail.trim().toLowerCase());
            setInviteEmail('');
            setInviteLink(absoluteUrl(data.link));
            setNotice('لينك الدعوة جاهز. ابعته للمدرس.');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر عمل الدعوة');
        } finally {
            setBusy(false);
        }
    };

    const copyInvite = async () => {
        const ok = await copyText(inviteLink);
        setNotice(ok ? 'اللينك اتنسخ.' : 'انسخ اللينك من النص اللي تحت.');
    };

    if (checking) {
        return <main className="tch-page"><p>بنحمّل…</p></main>;
    }

    if (!user) {
        return (
            <main className="tch-page">
                <SiteHead />
                <h1>لوحة المدرس</h1>
                <p className="tch-sub">الدخول بحساب المدرس. الحسابات بتتعمل بدعوة من الإدارة، مفيش تسجيل مفتوح.</p>
                <label>الإيميل<input value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" autoComplete="email" /></label>
                <label>الباسورد<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} dir="ltr" autoComplete="current-password" /></label>
                {error ? <p className="tch-err">{error}</p> : null}
                <button type="button" className="tch-primary" onClick={signIn} disabled={busy || !email || !password}>
                    {busy ? 'بندخل…' : 'دخول'}
                </button>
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

            <section className="tch-card">
                <h2>دعوة مدرس</h2>
                <p className="tch-sub">الحسابات بتتعمل بلينك دعوة بس، مفيش تسجيل مفتوح. اكتب إيميل المدرس وابعتله اللينك، وهو بيكتب اسمه وباسوره.</p>
                <label>إيميل المدرس<input value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} dir="ltr" autoComplete="email" /></label>
                <button type="button" className="tch-primary" onClick={createInvite} disabled={busy || !inviteEmail}>اعمل لينك دعوة</button>
                {inviteLink ? (
                    <div className="tch-invite">
                        <code dir="ltr">{inviteLink}</code>
                        <button type="button" className="tch-link" onClick={copyInvite}>انسخ اللينك</button>
                    </div>
                ) : null}
            </section>
        </main>
    );
}
