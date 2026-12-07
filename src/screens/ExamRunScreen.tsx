// شاشة الطالب: بيفتح لينك الامتحان، يكتب اسمه، يحل في الوقت اللي حدده المدرس، ويشوف درجته.
// كل حاجة بتمر على السيرفر، ومفاتيح الإجابة عمرها ما بتوصل للجهاز.

import { useEffect, useMemo, useRef, useState } from 'react';
import { SiteHead } from '../components/SiteHead';

type Question = { id: string; n: number; type: string; text: string; options: string[]; marks: number };
type Started = { attempt: { id: string; token: string }; exam: { title: string; minutes: number | null; maxScore: number }; questions: Question[] };
type Result = { score: number; maxScore: number; hasOpen: boolean };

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

export function ExamRunScreen({ examId, onHome }: { examId: string; onHome: () => void }) {
    const [name, setName] = useState('');
    const [started, setStarted] = useState<Started | null>(null);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [pos, setPos] = useState(0);
    const [result, setResult] = useState<Result | null>(null);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [left, setLeft] = useState<number | null>(null);
    const submitted = useRef(false);

    const total = started?.questions.length || 0;
    const current = started ? started.questions[pos] : undefined;

    useEffect(() => {
        if (!started?.exam.minutes) return;
        const deadline = Date.now() + started.exam.minutes * 60_000;
        const tick = window.setInterval(() => {
            const remaining = Math.max(0, deadline - Date.now());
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
            const data = await post<Result>({
                action: 'submit',
                token: started.attempt.token,
                answers: Object.entries(answers).map(([questionId, chosen]) => ({ questionId, chosen })),
            });
            setResult(data);
        } catch (err) {
            submitted.current = false;
            setError(err instanceof Error ? err.message : 'تعذّر التسليم');
        } finally {
            setBusy(false);
        }
    };

    // خلص الوقت: بنسلّم اللي اتجاوب لوحده، من غير ما نستنى الطالب.
    useEffect(() => {
        if (left === 0 && started && !result) void submit();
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
            const data = await post<Started>({ action: 'start', examId, name: name.trim() });
            setStarted(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر فتح الامتحان');
        } finally {
            setBusy(false);
        }
    };

    if (result) {
        return (
            <main className="exr-page">
                <SiteHead />
                <h1>تم التسليم</h1>
                <p className="exr-score">{ar(result.score)} من {ar(result.maxScore)}</p>
                {result.hasOpen ? <p className="exr-sub">فيه أسئلة مقالية بتتصحح يدويًا، ودرجتها هتتضاف بعد المراجعة.</p> : null}
                <button type="button" className="exr-primary" onClick={onHome}>الرئيسية</button>
            </main>
        );
    }

    if (!started) {
        return (
            <main className="exr-page">
                <SiteHead />
                <h1>امتحان أونلاين</h1>
                <p className="exr-sub">اكتب اسمك عشان المدرس يعرف مين سلّم، وبعدها الامتحان يبدأ.</p>
                <label>الاسم<input value={name} onChange={(event) => setName(event.target.value)} /></label>
                {error ? <p className="exr-err">{error}</p> : null}
                <button type="button" className="exr-primary" onClick={begin} disabled={busy || name.trim().length < 2}>
                    {busy ? 'بنجهّز…' : 'ابدأ الامتحان'}
                </button>
            </main>
        );
    }

    return (
        <main className="exr-page">
            <header className="exr-top">
                <span>{started.exam.title}</span>
                {clock ? <b className="exr-clock">{clock}</b> : null}
            </header>
            <p className="exr-prog">سؤال {ar(pos + 1)} من {ar(total)}</p>
            {current ? (
                <section className="exr-card">
                    <p className="exr-q">{current.text}</p>
                    <div className="exr-opts">
                        {current.options.map((option, index) => (
                            <button
                                key={index}
                                type="button"
                                className={answers[current.id] === index ? 'is-on' : ''}
                                onClick={() => setAnswers({ ...answers, [current.id]: index })}
                            >
                                <span className="exr-num">{ar(index + 1)}</span>
                                <span>{option}</span>
                            </button>
                        ))}
                    </div>
                </section>
            ) : null}
            {error ? <p className="exr-err">{error}</p> : null}
            <footer className="exr-foot">
                {pos > 0 ? <button type="button" onClick={() => setPos(pos - 1)}>السابق</button> : null}
                {pos + 1 < total
                    ? <button type="button" className="exr-primary" onClick={() => setPos(pos + 1)}>التالي</button>
                    : <button type="button" className="exr-primary" onClick={submit} disabled={busy}>{busy ? 'بنسلّم…' : 'سلّم'}</button>}
            </footer>
        </main>
    );
}
