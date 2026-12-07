// لوحة المدرس: دخول، إنشاء امتحان، إضافة أسئلة، نشر، وتصحيح المقالي.
// المصادقة والـAPI معزولين في src/exams، فالشاشة دي مابتشوفش أي مفتاح ولا تفاصيل مزوّد المصادقة.
// التصميم هنا عرض بس: نفس الحالة والمنطق زي ما هما، والستايل في قسم «منصة الامتحانات» في global.css.

import { useEffect, useState } from 'react';
import { auth, type ExamUser } from '../exams/auth';
import { examsApi, gradeApi, statementApi, type AttemptRow, type DraftQuestion, type NewQuestion, type PaperItem, type TeacherExam } from '../exams/api';
import { ResultsTable } from './ResultsTable';
import { StudentAnalysis } from './StudentAnalysis';
import { banks, loadBank } from '../data/banks';

// مطابقة نص السؤال مع بنك الأسئلة عشان نحط المحور/الدرس تلقائيًا.
const norm = (value: string) => value
    .normalize('NFKC')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .toLowerCase();

// فهرس المحاور بيتعمل لبنك المادة اللي المدرس شغال عليها بس، ويتحمّل أول مرة،
// بدل ما كل أسئلة الموقع تتحمّل مع صفحة المدرس.
const topicIndexes = new Map<string, Map<string, string>>();
const topicIndexFor = async (bankId: string): Promise<Map<string, string>> => {
    const hit = topicIndexes.get(bankId);
    if (hit) return hit;
    const index = new Map<string, string>();
    const bank = await loadBank(bankId);
    for (const item of bank ? bank.questions : []) {
        const key = norm(item.text);
        if (key && item.lesson && !index.has(key)) index.set(key, item.lesson);
    }
    topicIndexes.set(bankId, index);
    return index;
};
// المطابقة التلقائية بتشتغل جوه مادة الامتحان وصفه؛ لو مالهمش بنك مسجّل بترجع فاضي.
const topicForText = async (text: string, subject: string, grade: string): Promise<string> => {
    if (!text.trim()) return '';
    const meta = banks.filter((b) => b.subject === subject && b.grade === grade)[0];
    if (!meta) return '';
    const index = await topicIndexFor(meta.id);
    return index.get(norm(text)) || '';
};
import { CONTACT_LINE, CONTACT_URL } from '../exams/contact';
import '../styles/staff-chat.css';
import { Alert, Card, CheckIcon, ClockIcon, Empty, ExamPage, Field, NoticeText, PageHead, PageLoading, Spinner, StateMark } from '../components/exam-ui';

// أرقام عربية في العرض، وقراءة الأرقام العربية اللي المدرس بيكتبها في الشات.
const ar = (value: number | string) => String(value).replace(/[0-9]/g, (digit) => '٠١٢٣٤٥٦٧٨٩'[Number(digit)]);
const latinDigits = (value: string) => value.replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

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
    // نظرة عامة على شغل المدرس: كل الأرقام دي محسوبة من الـAPI بتاعه هو (امتحاناته ومحاولات طلابه)، مفيش رقم ثابت في الواجهة.
    const [overview, setOverview] = useState<{
        exams: number; published: number; attempts: number; graded: number;
        avg: number | null; recent: { id: string; student: string; exam: string; score: number | null; max: number | null; at: string | null; late: boolean }[];
    } | null>(null);
    const [overviewBusy, setOverviewBusy] = useState(false);
    // اسم الامتحان اللي النتائج بتاعته معروضة دلوقتي، وكود اتنسخ من شوية.
    const [attemptsTitle, setAttemptsTitle] = useState('');
    const [copiedCode, setCopiedCode] = useState('');
    // إعدادات بيان الأوائل ولينكه بعد الإنشاء.
    const [stmt, setStmt] = useState({ examId: '', scope: 'single' as 'single' | 'term', topN: '5', showScore: true, showPercent: true, showClass: true, school: '', signature: '', logo: '' });
    const [stmtLink, setStmtLink] = useState('');
    // الطالب اللي بنعرض تحليل مستواه دلوقتي (بمحاولته).
    const [analyzeFor, setAnalyzeFor] = useState<{ id: string; name: string } | null>(null);
    const [paperOf, setPaperOf] = useState<{ id: string; name: string } | null>(null);
    const [items, setItems] = useState<PaperItem[]>([]);
    const [draftMarks, setDraftMarks] = useState<Record<string, string>>({});
    // معاينة الورقة قبل النشر، والوضع اليدوي/المساعد في إضافة الأسئلة.
    const [paperQs, setPaperQs] = useState<DraftQuestion[]>([]);
    const [qMode, setQMode] = useState<'manual' | 'assistant'>('manual');
    const [chatLog, setChatLog] = useState<{ who: 'bot' | 'teacher'; text: string }[]>([]);
    const [chatStep, setChatStep] = useState<'type' | 'text' | 'options' | 'answer' | 'model' | 'marks'>('type');
    const [chatInput, setChatInput] = useState('');
    const [chatDraft, setChatDraft] = useState<{ type: 'mcq' | 'open'; text: string; options: string[]; answer: number; modelAnswer: string }>({
        type: 'mcq', text: '', options: [], answer: 0, modelAnswer: '',
    });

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
            void loadOverview(data.exams);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل الامتحانات');
        }
    };

    // بنجمع محاولات كل امتحان من السيرفر ونحسب المتوسط الحقيقي. لو في امتحان كتير بنقف عند أول ٢٠ امتحان
    // عشان الصفحة تفضل سريعة، والعدد الظاهر بيقول الحقيقة زي ما هي.
    const loadOverview = async (list: TeacherExam[]) => {
        const targets = list.filter((exam) => exam.status !== 'draft').slice(0, 20);
        setOverviewBusy(true);
        try {
            const pages = await Promise.all(targets.map(async (exam) => {
                try {
                    const data = await gradeApi.attempts(exam.id);
                    return { exam, rows: data.attempts || [] };
                } catch {
                    return { exam, rows: [] as AttemptRow[] };
                }
            }));
            let attempts = 0;
            let graded = 0;
            const percents: number[] = [];
            const recent: { id: string; student: string; exam: string; score: number | null; max: number | null; at: string | null; late: boolean }[] = [];
            for (const page of pages) {
                attempts += page.rows.length;
                for (const row of page.rows) {
                    const score = row.score === null || row.score === '' ? null : Number(row.score);
                    const max = row.max_score === null || row.max_score === '' ? null : Number(row.max_score);
                    if (score !== null && max) { graded += 1; percents.push((score / max) * 100); }
                    recent.push({
                        id: row.id,
                        student: row.student_name || 'طالب',
                        exam: page.exam.title,
                        score, max,
                        at: row.submitted_at || row.started_at || null,
                        late: !!row.late,
                    });
                }
            }
            recent.sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
            setOverview({
                exams: list.length,
                published: list.filter((exam) => exam.status === 'published').length,
                attempts,
                graded,
                avg: percents.length ? percents.reduce((sum, value) => sum + value, 0) / percents.length : null,
                recent: recent.slice(0, 6),
            });
        } finally {
            setOverviewBusy(false);
        }
    };

    const loadPaper = async (examId: string) => {
        if (!examId) { setPaperQs([]); return; }
        try {
            const data = await examsApi.questions(examId);
            setPaperQs(data.questions || []);
        } catch {
            setPaperQs([]);
        }
    };

    useEffect(() => {
        if (selected) void loadPaper(selected);
    }, [selected]);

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
            await loadPaper(selected);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إضافة السؤال');
        } finally {
            setBusy(false);
        }
    };

    const botSay = (text: string) => setChatLog((log) => [...log, { who: 'bot', text }]);

    const resetChat = () => {
        setChatStep('type');
        setChatDraft({ type: 'mcq', text: '', options: [], answer: 0, modelAnswer: '' });
        setChatInput('');
        setChatLog([{ who: 'bot', text: 'نبدأ سؤال جديد. نوع السؤال إيه؟ اكتب «اختيار» لسؤال اختيار من متعدد أو «مقالي».' }]);
    };

    const chatSend = async () => {
        const value = chatInput.trim();
        if (!value) return;
        setChatLog((log) => [...log, { who: 'teacher', text: value }]);
        setChatInput('');

        if (chatStep === 'type') {
            const type: 'mcq' | 'open' = /مقال|open|2/.test(value) ? 'open' : 'mcq';
            setChatDraft({ ...chatDraft, type });
            setChatStep('text');
            botSay('اكتب نص السؤال.');
            return;
        }
        if (chatStep === 'text') {
            setChatDraft({ ...chatDraft, text: value });
            if (chatDraft.type === 'open') {
                setChatStep('model');
                botSay('اكتب الإجابة النموذجية اللي بتتصحح عليها.');
            } else {
                setChatStep('options');
                botSay('اكتب الاختيارات مفصولة بفاصلة، اختيارين على الأقل.');
            }
            return;
        }
        if (chatStep === 'options') {
            const options = value.split(/[,،]/).map((option) => option.trim()).filter(Boolean);
            if (options.length < 2) {
                botSay('محتاج اختيارين على الأقل، افصل بينهم بفاصلة.');
                return;
            }
            setChatDraft({ ...chatDraft, options });
            setChatStep('answer');
            botSay(`اكتب رقم الإجابة الصح من ١ إلى ${ar(options.length)}.`);
            return;
        }
        if (chatStep === 'answer') {
            const chosen = Number(latinDigits(value));
            if (!Number.isInteger(chosen) || chosen < 1 || chosen > chatDraft.options.length) {
                botSay('الرقم ده مش من ضمن الاختيارات، اكتبه تاني.');
                return;
            }
            setChatDraft({ ...chatDraft, answer: chosen - 1 });
            setChatStep('marks');
            botSay('اكتب درجة السؤال.');
            return;
        }
        if (chatStep === 'model') {
            setChatDraft({ ...chatDraft, modelAnswer: value });
            setChatStep('marks');
            botSay('اكتب درجة السؤال.');
            return;
        }
        if (chatStep === 'marks') {
            const marks = Number(latinDigits(value));
            if (!(marks > 0)) {
                botSay('الدرجة لازم تكون رقم أكبر من صفر.');
                return;
            }
            if (!selected) {
                botSay('اختار امتحان الأول من «امتحاناتي»، وبعدها نكمل.');
                return;
            }
            setBusy(true);
            try {
                await examsApi.addQuestion(selected, {
                    type: chatDraft.type,
                    text: chatDraft.text,
                    options: chatDraft.type === 'open' ? [] : chatDraft.options,
                    answer: chatDraft.answer,
                    marks,
                    modelAnswer: chatDraft.modelAnswer,
                });
                const total = paperQs.length + 1;
                botSay(`اتضاف كسؤال رقم ${ar(total)}. الأسئلة في الورقة بقت ${ar(total)}. اكتب نوع السؤال اللي بعده (اختيار / مقالي)، أو راجع «معاينة الورقة» وانشر.`);
                setChatStep('type');
                setChatDraft({ type: 'mcq', text: '', options: [], answer: 0, modelAnswer: '' });
                await loadExams();
                await loadPaper(selected);
            } catch (err) {
                botSay(err instanceof Error ? err.message : 'تعذّر إضافة السؤال');
            } finally {
                setBusy(false);
            }
        }
    };

    // كود الطلبة بيتنسخ بضغطة، والدرجة تتخفي/تظهر من نفس المكان.
    const copyCode = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code);
            setCopiedCode(code);
            window.setTimeout(() => setCopiedCode(''), 2000);
        } catch {
            setCopiedCode('');
        }
    };

    // بيان الأوائل: امتحان واحد أو تراكمي على كل امتحانات نفس المادة.
    const createStatement = async () => {
        setBusy(true);
        setError('');
        setStmtLink('');
        try {
            const exam = exams.filter((row) => row.id === stmt.examId)[0];
            if (!exam) throw new Error('اختار امتحان الأول');
            const examIds = stmt.scope === 'term'
                ? exams.filter((row) => row.status !== 'draft' && row.subject === exam.subject).map((row) => row.id)
                : [exam.id];
            if (!examIds.length) throw new Error('مفيش امتحانات منشورة في المادة دي');
            const topN = stmt.topN === 'all' ? null : Number(stmt.topN);
            const data = await statementApi.create({
                examIds,
                scope: stmt.scope,
                topN: Number.isFinite(topN as number) ? (topN as number) : null,
                showScore: stmt.showScore,
                showPercent: stmt.showPercent,
                showClass: stmt.showClass,
                school: stmt.school,
                logo: stmt.logo || null,
                signature: stmt.signature,
            });
            setStmtLink(data.link);
            setNotice('البيان اتعمل. اللينك تحت جاهز للطباعة أو للمشاركة.');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر عمل البيان');
        } finally {
            setBusy(false);
        }
    };

    const toggleHideScore = async (exam: TeacherExam) => {
        setBusy(true);
        setError('');
        try {
            const data = await examsApi.options(exam.id, !exam.hide_score);
            setExams((prev) => prev.map((row) => (row.id === exam.id ? { ...row, hide_score: data.hideScore } : row)));
            setNotice(data.hideScore
                ? 'الدرجة بقت مخفية: الطالب بيشوف إنه سلّم بس مش بيشوف درجته.'
                : 'الدرجة بقت ظاهرة للطالب بعد التسليم.');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تغيير الإعداد');
        } finally {
            setBusy(false);
        }
    };

    const publish = async (examId: string) => {
        setBusy(true);
        setError('');
        try {
            const data = await examsApi.publish(examId);
            setNotice(`الامتحان اتنشر. كود الطلبة: ${data.code} — واللينك: ${data.link}`);
            setExams((prev) => prev.map((row) => (row.id === examId ? { ...row, status: 'published', code: data.code } : row)));
            await loadExams();
            await loadPaper(examId);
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
            setAttemptsTitle(data.exam.title);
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

            <Card title="نظرة عامة" note={overviewBusy ? 'بيتحسب…' : 'أرقام حقيقية من امتحاناتك ومحاولات طلابك'}>
                {overview === null ? <Empty>مفيش بيانات لسه — أول امتحان تنشره هتلاقي أرقامه هنا.</Empty> : (
                    <>
                        <div className="staff-kpis">
                            <div className="staff-kpi">
                                <span className="staff-kpi-label">امتحاناتي</span>
                                <span className="staff-kpi-value">{ar(overview.exams)}</span>
                                <span className="staff-kpi-hint">{ar(overview.published)} منشور</span>
                            </div>
                            <div className="staff-kpi">
                                <span className="staff-kpi-label">محاولات الطلاب</span>
                                <span className="staff-kpi-value">{ar(overview.attempts)}</span>
                                <span className="staff-kpi-hint">{ar(overview.graded)} منها اتصحح</span>
                            </div>
                            <div className="staff-kpi">
                                <span className="staff-kpi-label">متوسط الدرجات</span>
                                <span className="staff-kpi-value">{overview.avg === null ? '—' : `${ar(Math.round(overview.avg))}٪`}</span>
                                <span className="staff-kpi-hint">من المحاولات المصححة</span>
                            </div>
                            <div className="staff-kpi">
                                <span className="staff-kpi-label">محتاج تصحيح</span>
                                <span className="staff-kpi-value">{ar(Math.max(overview.attempts - overview.graded, 0))}</span>
                                <span className="staff-kpi-hint">محاولة مستنية</span>
                            </div>
                        </div>
                        {overview.recent.length ? (
                            <ul className="staff-list staff-recent">
                                {overview.recent.map((row) => (
                                    <li key={row.id} className="staff-row">
                                        <span className="staff-row-main">
                                            <span className="staff-row-title">{row.student}</span>
                                            <span className="staff-row-meta">
                                                {row.exam}
                                                {row.at ? ` · ${new Date(row.at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' })}` : ''}
                                                {row.late ? ' · سلّم بعد الوقت' : ''}
                                            </span>
                                        </span>
                                        <span className="staff-row-foot">
                                            <span className="staff-chip is-live">
                                                {row.score === null || row.max === null ? 'مستني تصحيح' : `${ar(row.score)} / ${ar(row.max)}`}
                                            </span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : null}
                    </>
                )}
            </Card>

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
                                    {exam.code
                                        ? <button type="button" className="staff-chip is-code" onClick={() => copyCode(exam.code || '')} title="انسخ كود الطلبة">
                                            {copiedCode === exam.code ? 'اتنسخ' : `كود: ${exam.code}`}
                                        </button>
                                        : null}
                                    {exam.status !== 'draft'
                                        ? <button type="button" className="staff-chipbtn" onClick={() => toggleHideScore(exam)} disabled={busy}>
                                            {exam.hide_score ? 'الدرجة مخفية' : 'الدرجة ظاهرة'}
                                        </button>
                                        : null}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </Card>

            <Card id="statement" title="بيان أوائل" note="بيتفتح بلينك عام وبيتطبع أو يتحفظ PDF">
                <p className="staff-foot-hint">الترتيب بالنسبة الأعلى، ولو النسبة زي بعض الأسرع في الحل بيسبق.</p>
                <Field id="stmt-exam" label="الامتحان">
                    <select
                        id="stmt-exam"
                        className="staff-input"
                        value={stmt.examId}
                        onChange={(event) => setStmt({ ...stmt, examId: event.target.value })}
                    >
                        <option value="">اختار امتحان</option>
                        {exams.filter((exam) => exam.status !== 'draft').map((exam) => (
                            <option key={exam.id} value={exam.id}>{exam.title}</option>
                        ))}
                    </select>
                </Field>
                <Field id="stmt-scope" label="المدى">
                    <select
                        id="stmt-scope"
                        className="staff-input"
                        value={stmt.scope}
                        onChange={(event) => setStmt({ ...stmt, scope: event.target.value === 'term' ? 'term' : 'single' })}
                    >
                        <option value="single">الامتحان ده لوحده</option>
                        <option value="term">تراكمي على كل امتحانات نفس المادة</option>
                    </select>
                </Field>
                <Field id="stmt-top" label="عدد الأوائل">
                    <select
                        id="stmt-top"
                        className="staff-input"
                        value={stmt.topN}
                        onChange={(event) => setStmt({ ...stmt, topN: event.target.value })}
                    >
                        <option value="3">أول ٣</option>
                        <option value="5">أول ٥</option>
                        <option value="10">أول ١٠</option>
                        <option value="all">كل الطلبة</option>
                    </select>
                </Field>
                <div className="staff-toggles">
                    <label><input type="checkbox" checked={stmt.showScore} onChange={(event) => setStmt({ ...stmt, showScore: event.target.checked })} /> إظهار الدرجة</label>
                    <label><input type="checkbox" checked={stmt.showPercent} onChange={(event) => setStmt({ ...stmt, showPercent: event.target.checked })} /> إظهار النسبة</label>
                    <label><input type="checkbox" checked={stmt.showClass} onChange={(event) => setStmt({ ...stmt, showClass: event.target.checked })} /> إظهار الفصل</label>
                </div>
                <Field id="stmt-logo" label="لوجو المدرسة (اختياري)" hint="صورة PNG أو JPG لحد ١ ميجا، بتتصغّر تلقائيًا وبتتحفظ مع البيان.">
                    <input
                        id="stmt-logo"
                        className="staff-input"
                        type="file"
                        accept="image/png,image/jpeg"
                        onChange={(event) => {
                            const file = event.target.files && event.target.files[0];
                            if (!file) return;
                            if (file.size > 1024 * 1024) {
                                setError('اللوجو أكبر من ١ ميجا — صغّره وجرب تاني.');
                                return;
                            }
                            const reader = new FileReader();
                            reader.onload = () => {
                                const raw = String(reader.result || '');
                                const image = new Image();
                                image.onload = () => {
                                    const max = 320;
                                    const scale = Math.min(1, max / Math.max(image.width, image.height));
                                    const canvas = document.createElement('canvas');
                                    canvas.width = Math.round(image.width * scale);
                                    canvas.height = Math.round(image.height * scale);
                                    const context = canvas.getContext('2d');
                                    if (!context) {
                                        setStmt((current) => ({ ...current, logo: raw }));
                                        return;
                                    }
                                    context.drawImage(image, 0, 0, canvas.width, canvas.height);
                                    setStmt((current) => ({ ...current, logo: canvas.toDataURL('image/png') }));
                                };
                                image.onerror = () => setError('مش قادرين نقرا الصورة دي.');
                                image.src = raw;
                            };
                            reader.readAsDataURL(file);
                        }}
                    />
                </Field>
                {stmt.logo ? <p className="staff-foot-hint">اللوجو اتحمّل وبيظهر في البيان. <button type="button" className="staff-link" onClick={() => setStmt({ ...stmt, logo: '' })}>شيله</button></p> : null}
                <Field id="stmt-school" label="اسم المدرسة (اختياري)">
                    <input
                        id="stmt-school"
                        className="staff-input"
                        value={stmt.school}
                        onChange={(event) => setStmt({ ...stmt, school: event.target.value })}
                    />
                </Field>
                <Field id="stmt-sign" label="توقيع المدرس (اختياري)">
                    <input
                        id="stmt-sign"
                        className="staff-input"
                        value={stmt.signature}
                        onChange={(event) => setStmt({ ...stmt, signature: event.target.value })}
                    />
                </Field>
                <button type="button" className="staff-btn is-primary" onClick={createStatement} disabled={busy || !stmt.examId}>
                    {busy ? <><Spinner />بنعمل البيان…</> : 'اعمل البيان'}
                </button>
                {stmtLink
                    ? <p className="staff-foot-hint">
                        لينك البيان: <a className="staff-link" href={stmtLink} target="_blank" rel="noreferrer">{stmtLink}</a>
                    </p>
                    : null}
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
                    <ResultsTable
                        rows={attempts}
                        examTitle={attemptsTitle}
                        onOpen={(row) => { void openAttempt(row); }}
                        onAnalyze={(row) => setAnalyzeFor({ id: row.id, name: row.student_name })}
                    />
                ) : null}
                {analyzeFor ? (
                    <div className="staff-grading">
                        <p className="staff-grading-title">تحليل مستوى {analyzeFor.name}</p>
                        <StudentAnalysis attemptId={analyzeFor.id} compact />
                        <button type="button" className="staff-chipbtn" onClick={() => setAnalyzeFor(null)}>اقفل التحليل</button>
                    </div>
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

            <Card id="preview" title="معاينة الورقة" note={paperQs.length ? `${paperQs.length} سؤال` : undefined}>
                {paperQs.length === 0 ? <Empty>لسه مفيش أسئلة في الامتحان المختار.</Empty> : (
                    <>
                        <p className="staff-row-meta">
                            عدد الأسئلة {ar(paperQs.length)} · مجموع الدرجات {ar(paperQs.reduce((sum, item) => sum + Number(item.marks || 0), 0))}
                        </p>
                        <ul className="staff-list">
                            {paperQs.map((item) => (
                                <li key={item.id} className="staff-row">
                                    <div className="staff-row-main">
                                        <span className="staff-row-title">{ar(item.n)}. {item.text}</span>
                                        <span className="staff-row-meta">
                                            {item.type === 'open' ? 'مقالي' : 'اختيار من متعدد'} · {ar(item.marks)} درجة
                                        </span>
                                        {item.type === 'mcq'
                                            ? <span className="staff-row-meta">{item.options.map((option, index) => `${ar(index + 1)}) ${option}`).join(' · ')}</span>
                                            : null}
                                        {item.type === 'mcq' && item.answers && item.answers.length
                                            ? <span className="staff-chip is-live">الإجابة الصح: {item.answers.map((index) => ar(index + 1)).join('، ')}</span>
                                            : null}
                                        {item.type === 'open' && item.model_answer
                                            ? <span className="staff-row-meta">الإجابة النموذجية: {item.model_answer}</span>
                                            : null}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </>
                )}
            </Card>

            <Card id="new-question" title="سؤال جديد" note={exams.filter((exam) => exam.id === selected)[0]?.title || 'مفيش امتحان مختار'}>
                <div className="staff-fields-row" role="group" aria-label="طريقة إضافة السؤال">
                    <button
                        type="button"
                        className={`staff-btn is-sm ${qMode === 'manual' ? 'is-primary' : 'is-ghost'}`}
                        aria-pressed={qMode === 'manual'}
                        onClick={() => setQMode('manual')}
                    >
                        كتابة يدوية
                    </button>
                    <button
                        type="button"
                        className={`staff-btn is-sm ${qMode === 'assistant' ? 'is-primary' : 'is-ghost'}`}
                        aria-pressed={qMode === 'assistant'}
                        onClick={() => { setQMode('assistant'); if (!chatLog.length) resetChat(); }}
                    >
                        مساعد خطوة خطوة
                    </button>
                </div>
                {qMode === 'manual' ? (<>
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
                <Field id="q-topic" label="المحور / الدرس (اختياري)" hint="بيتحسب عليه تحليل مستوى الطالب: دقة كل درس وأضعف الدروس.">
                    <input
                        id="q-topic"
                        className="staff-input"
                        value={question.topic || ''}
                        onChange={(e) => setQuestion({ ...question, topic: e.target.value })}
                        placeholder="مثال: قانون نيوتن الثاني"
                    />
                </Field>
                <Field id="q-text" label="نص السؤال">
                    <textarea
                        id="q-text"
                        className="staff-textarea"
                        value={question.text}
                        onChange={(e) => setQuestion({ ...question, text: e.target.value })}
                        onBlur={async () => {
                            // المحور اللي المدرس كتبه بيدوس على المطابقة التلقائية.
                            if (question.topic && question.topic.trim()) return;
                            const found = await topicForText(question.text, draft.subject, draft.grade);
                            if (found) setQuestion((current) => ({ ...current, topic: found }));
                        }}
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
                </>) : (
                <div className="staff-chat">
                    <ul className="staff-chat-log" aria-live="polite">
                        {chatLog.map((line, index) => (
                            <li key={index} className={`staff-chat-line is-${line.who}`}>{line.text}</li>
                        ))}
                    </ul>
                    <div className="staff-chat-input">
                        <input
                            className="staff-input"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') void chatSend(); }}
                            placeholder="اكتب هنا"
                            aria-label="ردك على المساعد"
                        />
                        <button type="button" className="staff-btn is-primary is-sm" onClick={() => void chatSend()} disabled={busy || !chatInput.trim()}>
                            ابعت
                        </button>
                    </div>
                    <button type="button" className="staff-btn is-ghost is-sm" onClick={resetChat}>ابدأ سؤال جديد</button>
                </div>
                )}
            </Card>
        </ExamPage>
    );
}
