// شاشة الطالب: بيدخل بكود الامتحان أو بلينكه، يكتب اسمه، يحل في الوقت اللي حدده المدرس،
// وبعد التسليم بيروح لصفحة نتيجته بلينك منفصل.
// كل حاجة بتمر على السيرفر، ومفاتيح الإجابة عمرها ما بتوصل للجهاز.

import { useEffect, useMemo, useRef, useState } from 'react';
import { SiteHead } from '../components/SiteHead';
import { Alert, Card, ExamPage, Field, PageHead, Spinner } from '../components/exam-ui';

type Question = { id: string; n: number; type: string; text: string; options: string[]; marks: number };
type Started = {
    attempt: { id: string; token: string; startedAt: string };
    exam: { title: string; minutes: number | null; maxScore: number; hideScore: boolean };
    deadlineAt: string | null;
    questions: Question[];
};

async function post<T>(body: unknown): Promise<T> {
    const res = await fetch('/api/attempt', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof data?.error === 'string' ? data.error : 'تعذّر إكمال الطلب');
    return data as T;
}

const ar = (value: number) => value.toLocaleString('ar-EG');

export function ExamRunScreen({ examId, code, onHome, onResult }: {
    examId?: string;
    // وضع الكود: الطالب بيكتب كود الامتحان بنفسه بدل ما يفتح لينك.
    code?: string;
    onHome: () => void;
    onResult: (token: string) => void;
}) {
    const byCode = !examId;
    const [codeInput, setCodeInput] = useState(code || '');
    const [name, setName] = useState('');
    const [started, setStarted] = useState<Started | null>(null);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    // إجابات الأسئلة المقالية نص حر، بتتبعت للسيرفر زي ما هي وتتصحح عند المدرس.
    const [texts, setTexts] = useState<Record<string, string>>({});
    const [pos, setPos] = useState(0);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [left, setLeft] = useState<number | null>(null);
    const submitted = useRef(false);

    const total = started?.questions.length || 0;
    const current = started ? started.questions[pos] : undefined;

    // الوقت بيتحسب من دقيقة البدء اللي رجّعها السيرفر، مش من ساعة الجهاز.
    useEffect(() => {
        if (!started) return;
        const endsAt = started.deadlineAt
            ? new Date(started.deadlineAt).getTime()
            : started.exam.minutes
                ? new Date(started.attempt.startedAt).getTime() + started.exam.minutes * 60_000
                : null;
        if (!endsAt) return;
        const tick = window.setInterval(() => {
            const remaining = Math.max(0, endsAt - Date.now());
            setLeft(remaining);
            if (remaining === 0) window.clearInterval(tick);
        }, 1000);
        return () => window.clearInterval(tick);
    }, [started]);

    const submit = async () => {
        if (!started || submitted.current) return;
        submitted.current = true;
        setBusy(true);
        setError('');
        try {
            await post({
                action: 'submit',
                token: started.attempt.token,
                answers: (started.questions || []).reduce<{ questionId: string; chosen?: number; text?: string }[]>((list, question) => {
                    if (question.type === 'open') {
                        const text = (texts[question.id] || '').trim();
                        if (text) list.push({ questionId: question.id, text });
                    } else if (typeof answers[question.id] === 'number') {
                        list.push({ questionId: question.id, chosen: answers[question.id] });
                    }
                    return list;
                }, []),
            });
            onResult(started.attempt.token);
        } catch (err) {
            submitted.current = false;
            setError(err instanceof Error ? err.message : 'تعذّر التسليم');
        } finally {
            setBusy(false);
        }
    };

    // خلص الوقت: بنسلّم اللي اتجاوب لوحده، من غير ما نستنى الطالب.
    useEffect(() => {
        if (left === 0 && started) void submit();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [left]);

    const clock = useMemo(() => {
        if (left === null) return '';
        const minutes = Math.floor(left / 60_000);
        const seconds = Math.floor((left % 60_000) / 1000);
        return `${minutes}:${String(seconds).padStart(2, '0')}`;
    }, [left]);

    const begin = async () => {
        setBusy(true);
        setError('');
        try {
            const data = await post<Started>({
                action: 'start',
                ...(byCode ? { code: codeInput.trim().toUpperCase() } : { examId }),
                name: name.trim(),
            });
            setStarted(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر فتح الامتحان');
        } finally {
            setBusy(false);
        }
    };

    // ---------- شاشة البدء: كود الامتحان (لو داخل بالكود) واسم الطالب ----------
    if (!started) {
        const ready = name.trim().length >= 2 && (!byCode || codeInput.trim().length >= 4);
        return (
            <ExamPage onHome={onHome}>
                <PageHead
                    eyebrow="امتحان أونلاين"
                    title={byCode ? 'ادخل الامتحان بالكود' : 'ابدأ امتحانك'}
                    lede={byCode
                        ? 'اكتب الكود اللي خدته من المدرس واسمك، والامتحان يبدأ على طول.'
                        : 'اكتب اسمك عشان المدرس يعرف مين سلّم، وبعدها الامتحان يبدأ.'}
                />
                <Card className="is-auth">
                    {error ? <Alert>{error}</Alert> : null}
                    {byCode
                        ? <Field id="exam-code" label="كود الامتحان">
                            <input
                                id="exam-code"
                                className="staff-input is-code"
                                value={codeInput}
                                onChange={(event) => setCodeInput(event.target.value.toUpperCase())}
                                placeholder="ABC123"
                                autoComplete="off"
                                autoCapitalize="characters"
                                dir="ltr"
                                maxLength={12}
                            />
                        </Field>
                        : null}
                    <Field id="student-name" label="اسمك">
                        <input
                            id="student-name"
                            className="staff-input"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            autoComplete="name"
                            aria-invalid={error ? true : undefined}
                        />
                    </Field>
                    <button
                        type="button"
                        className="staff-btn is-primary"
                        onClick={begin}
                        disabled={busy || !ready}
                    >
                        {busy ? <><Spinner />بنجهّز…</> : 'ابدأ الامتحان'}
                    </button>
                    <p className="staff-foot-hint">الوقت بيبدأ أول ما تضغط، والامتحان بيتسلّم لوحده لما الوقت يخلص.</p>
                </Card>
            </ExamPage>
        );
    }

    // ---------- شاشة الحل ----------
    const answered = started.questions.filter((question) => (question.type === 'open'
        ? (texts[question.id] || '').trim().length > 0
        : typeof answers[question.id] === 'number')).length;
    const progress = total ? Math.round(((pos + 1) / total) * 100) : 0;

    return (
        <div className="staff-page" lang="ar" dir="rtl">
            <SiteHead onHome={onHome} />
            <main className="staff-main is-exam">
                <div className="staff-wrap">
                    <div className="staff-exam-bar">
                        <span className="staff-exam-title">{started.exam.title}</span>
                        {clock ? <b className={`staff-clock${left !== null && left <= 60_000 ? ' is-low' : ''}`}>{clock}</b> : null}
                    </div>

                    <div className="staff-progress" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                        <span className="staff-progress-bar" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="staff-progress-text">
                        سؤال {ar(pos + 1)} من {ar(total)}
                        <span className="staff-progress-dot" aria-hidden="true">·</span>
                        اتجاوب {ar(answered)}
                    </p>

                    {current ? (
                        <section className="staff-card is-question">
                            <p className="staff-q-text">{current.text}</p>
                            {current.type === 'open' ? (
                                <textarea
                                    className="staff-textarea"
                                    value={texts[current.id] || ''}
                                    onChange={(event) => setTexts({ ...texts, [current.id]: event.target.value })}
                                    placeholder="اكتب إجابتك هنا"
                                    rows={7}
                                    aria-label={`إجابة السؤال ${ar(current.n)}`}
                                />
                            ) : null}
                            <div className="staff-opt-list">
                                {current.options.map((option, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        className={`staff-opt-btn${answers[current.id] === index ? ' is-on' : ''}`}
                                        onClick={() => setAnswers({ ...answers, [current.id]: index })}
                                        aria-pressed={answers[current.id] === index}
                                    >
                                        <span className="staff-opt-num">{ar(index + 1)}</span>
                                        <span className="staff-opt-txt">{option}</span>
                                    </button>
                                ))}
                            </div>
                        </section>
                    ) : null}

                    {error ? <Alert>{error}</Alert> : null}

                    <footer className="staff-exam-foot">
                        {pos > 0
                            ? <button type="button" className="staff-btn is-ghost" onClick={() => setPos(pos - 1)}>السابق</button>
                            : null}
                        {pos + 1 < total
                            ? <button type="button" className="staff-btn is-primary" onClick={() => setPos(pos + 1)}>التالي</button>
                            : (
                                <button type="button" className="staff-btn is-primary" onClick={submit} disabled={busy}>
                                    {busy ? <><Spinner />بنسلّم…</> : 'سلّم'}
                                </button>
                            )}
                    </footer>
                </div>
            </main>
        </div>
    );
}
