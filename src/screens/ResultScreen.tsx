// صفحة نتيجة الطالب: بتتفتح بلينك فيه كود الجلسة، والسيرفر هو اللي بيقول
// لو الدرجة تتعرّض ولا المدرس مخفيها.

import { useEffect, useState } from 'react';
import { Alert, Card, CheckIcon, ExamPage, PageHead, Spinner, StateMark } from '../components/exam-ui';
import { attemptApi, type AttemptResult } from '../exams/api';
import { StudentAnalysis, rememberToken } from './StudentAnalysis';

const ar = (value: number) => value.toLocaleString('ar-EG');

export function ResultScreen({ token, onHome }: { token: string; onHome: () => void }) {
    const [data, setData] = useState<AttemptResult | null>(null);
    const [error, setError] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        let alive = true;
        // بنحفظ كود الجلسة في المتصفح عشان التحليل التراكمي يجمّع محاولات الطالب.
        rememberToken(token);
        attemptApi.result(token)
            .then((result) => { if (alive) setData(result); })
            .catch((err) => { if (alive) setError(err instanceof Error ? err.message : 'تعذّر فتح النتيجة'); });
        return () => { alive = false; };
    }, [token]);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    if (error) {
        return (
            <ExamPage onHome={onHome}>
                <PageHead eyebrow="امتحان أونلاين" title="النتيجة" />
                <Card className="is-auth"><Alert>{error}</Alert></Card>
            </ExamPage>
        );
    }

    if (!data) {
        return (
            <ExamPage onHome={onHome}>
                <PageHead eyebrow="امتحان أونلاين" title="النتيجة" />
                <Card className="is-auth is-state"><Spinner /><p className="staff-foot-hint">بنجيب نتيجتك…</p></Card>
            </ExamPage>
        );
    }

    const score = data.score === null || data.score === undefined ? null : Number(data.score);
    const maxScore = data.maxScore === null || data.maxScore === undefined ? null : Number(data.maxScore);
    const percent = score !== null && maxScore ? Math.round((score / maxScore) * 100) : null;

    return (
        <ExamPage onHome={onHome}>
            <PageHead eyebrow="امتحان أونلاين" title={data.hideScore ? 'تم التسليم' : 'نتيجتك'} lede={data.exam.title} />
            <Card className="is-auth is-state">
                <StateMark tone="ok"><CheckIcon /></StateMark>
                <p className="staff-result-name">{data.attempt.studentName}</p>
                {data.attempt.late ? <Alert tone="info">وصل تسليمك بعد ما وقت الامتحان خلص، والمدرس شايف ده.</Alert> : null}
                {data.hideScore || score === null
                    ? <Alert tone="info">المدرس مش بيظهر الدرجة على الشاشة. إجاباتك اتسلمت ومحفوظة عنده، ودرجتك هتوصلك منه.</Alert>
                    : <>
                        <p className="staff-score">
                            <b>{ar(score)}</b>
                            <span>من {ar(maxScore || 0)}</span>
                        </p>
                        {percent !== null ? <p className="staff-foot-hint">يعني {ar(percent)}٪ من درجات الامتحان.</p> : null}
                    </>}
                <div className="staff-actions">
                    <button type="button" className="staff-btn is-ghost" onClick={copyLink}>{copied ? 'اتنسخ اللينك' : 'انسخ لينك النتيجة'}</button>
                    <button type="button" className="staff-btn is-primary" onClick={onHome}>الرئيسية</button>
                </div>
                <p className="staff-foot-hint">احفظ اللينك ده: بيفتح نتيجتك في أي وقت من غير ما تحتاج حساب.</p>
            </Card>
            <Card title="تحليل مستواك">
                <StudentAnalysis token={token} />
            </Card>
        </ExamPage>
    );
}
