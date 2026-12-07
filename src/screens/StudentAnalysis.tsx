// تحليل مستوى الطالب من إجاباته: دقة كل درس، أضعف الدروس، و«ركّز على».
// بيشتغل للطالب بتوكن محاولته، وللمدرس بمحاولة في امتحانه، وبيتجمّع على كل محاولات الطالب على الجهاز.

import { useEffect, useState } from 'react';
import { ar } from '../lib/text';
import { analysisApi, type Analysis } from '../exams/api';

// محاولات الطالب بتتحفظ في متصفحه بكود الجلسة بس، من غير حساب ولا اسم مستخدم.
const STORE = 'dodt:attempts';

const storedTokens = (): string[] => {
    try {
        const raw = window.localStorage.getItem(STORE);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string') : [];
    } catch {
        return [];
    }
};

export const rememberToken = (token: string) => {
    try {
        const list = storedTokens();
        if (!list.includes(token)) window.localStorage.setItem(STORE, JSON.stringify([...list, token].slice(-50)));
    } catch {
        /* المتصفح قافل التخزين: بنكمل من غير حفظ */
    }
};

export function StudentAnalysis({ token, attemptId, compact }: { token?: string; attemptId?: string; compact?: boolean }) {
    const [single, setSingle] = useState<Analysis | null>(null);
    const [all, setAll] = useState<Analysis | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        let alive = true;
        setSingle(null);
        setAll(null);
        setError('');
        analysisApi.attempt(token ? { token } : { attemptId })
            .then((data) => { if (alive) setSingle(data); })
            .catch((err) => { if (alive) setError(err instanceof Error ? err.message : 'تعذّر تحليل الإجابات'); });

        const tokens = storedTokens();
        if (token && tokens.length > 1) {
            analysisApi.multi(tokens)
                .then((data) => { if (alive) setAll(data); })
                .catch(() => undefined);
        }
        return () => { alive = false; };
    }, [token, attemptId]);

    if (error) return <p className="staff-foot-hint">{error}</p>;
    if (!single) return <p className="staff-foot-hint">بنحلّل الإجابات…</p>;

    const block = (data: Analysis, heading: string, note?: string) => <section className="analyze">
        <div className="analyze-head">
            <h3 className="analyze-title">{heading}</h3>
            <span className="analyze-score">
                <b dir="ltr">{ar(data.overall.percent)}٪</b>
                <span>{ar(data.overall.earned)} من {ar(data.overall.total)}</span>
            </span>
        </div>
        {note ? <p className="staff-foot-hint">{note}</p> : null}
        <ul className="analyze-list">
            {data.topics.map((topic) => <li key={topic.topic} className={`analyze-row${topic.percent < 70 ? ' is-weak' : ''}`}>
                <span className="analyze-topic">{topic.topic}</span>
                <span className="analyze-bar"><span style={{ width: `${Math.max(2, Math.min(100, topic.percent))}%` }} /></span>
                <span className="analyze-pct" dir="ltr">{ar(topic.percent)}٪</span>
                <span className="analyze-count">{ar(topic.questions)} سؤال</span>
            </li>)}
        </ul>
        {data.focus.length
            ? <div className="analyze-focus">
                <p className="analyze-focus-t">ركّز على</p>
                <ol>
                    {data.focus.map((item) => <li key={item.topic}>{item.advice}</li>)}
                </ol>
            </div>
            : <p className="analyze-good">مفيش درس تحت ٧٠٪ — المستوى ثابت في كل المحاور.</p>}
    </section>;

    return <div className={`analyze-wrap${compact ? ' is-compact' : ''}`}>
        {block(
            single,
            token ? 'تحليل مستواك في الامتحان ده' : `تحليل مستوى ${single.studentName}`,
            single.topics.some((item) => item.topic === 'أسئلة عامة') ? 'الأسئلة اللي من غير محور بتتجمّع في «أسئلة عامة».' : undefined,
        )}
        {all ? block(all, 'تحليلك التراكمي', `على ${ar(all.attempts)} محاولة محفوظة على الجهاز ده.`) : null}
    </div>;
}
