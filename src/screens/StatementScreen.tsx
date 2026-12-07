// بيان أوائل: صفحة عامة بتتفتح بلينك، ومناسبة للطباعة أو الحفظ PDF من المتصفح.
// الأرقام جاية من السيرفر، والترتيب بالنِسبة وبعده الأسرع.

import { useEffect, useState } from 'react';
import { ar } from '../lib/text';

type Row = { rank: number; name: string; score: number; maxScore: number; percent: number | null; seconds: number; grade: string };
type Statement = {
    slug: string; scope: string; topN: number | null; showScore: boolean; showPercent: boolean; showClass: boolean;
    school: string; logo: string | null; signature: string; issuedOn: string; teacherName: string;
    subject: string; grade: string; examTitle: string; exams: number;
};

const timeText = (seconds: number) => {
    if (!seconds) return '—';
    const minutes = Math.floor(seconds / 60);
    const rest = Math.round(seconds % 60);
    if (!minutes) return `${ar(rest)} ث`;
    return rest ? `${ar(minutes)} د ${ar(rest)} ث` : `${ar(minutes)} د`;
};

const dateText = (value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
};

export function StatementScreen({ slug, onHome }: { slug: string; onHome: () => void }) {
    const [data, setData] = useState<{ statement: Statement; rows: Row[]; total: number } | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        let alive = true;
        fetch('/api/statement', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ action: 'get', slug }),
        })
            .then(async (res) => {
                const payload = await res.json().catch(() => ({}));
                if (!res.ok) throw new Error(typeof payload?.error === 'string' ? payload.error : 'تعذّر فتح البيان');
                return payload;
            })
            .then((payload) => { if (alive) setData(payload); })
            .catch((err) => { if (alive) setError(err instanceof Error ? err.message : 'تعذّر فتح البيان'); });
        return () => { alive = false; };
    }, [slug]);

    if (error) {
        return <div className="honor-page" lang="ar" dir="rtl">
            <div className="honor-sheet"><p className="honor-error">{error}</p>
                <button type="button" className="honor-btn" onClick={onHome}>الرئيسية</button>
            </div>
        </div>;
    }

    if (!data) {
        return <div className="honor-page" lang="ar" dir="rtl"><div className="honor-sheet"><p className="honor-error">بنجهّز البيان…</p></div></div>;
    }

    const { statement, rows, total } = data;
    const shown = statement.topN ? `أوائل ${ar(statement.topN)}` : 'كل الطلبة';

    return <div className="honor-page" lang="ar" dir="rtl">
        <div className="honor-actions">
            <button type="button" className="honor-btn is-primary" onClick={() => window.print()}>طباعة / حفظ PDF</button>
            <button type="button" className="honor-btn" onClick={onHome}>الرئيسية</button>
        </div>

        <article className="honor-sheet">
            <header className="honor-head">
                {statement.logo ? <img className="honor-logo" src={statement.logo} alt="" /> : null}
                <div className="honor-head-copy">
                    {statement.school ? <p className="honor-school">{statement.school}</p> : null}
                    <h1 className="honor-title">بيان أوائل الطلبة</h1>
                    <p className="honor-meta">
                        {statement.subject ? `${statement.subject}` : ''}
                        {statement.grade ? ` · ${statement.grade}` : ''}
                        {statement.scope === 'term' ? ` · تراكمي على ${ar(statement.exams)} امتحان` : statement.examTitle ? ` · ${statement.examTitle}` : ''}
                    </p>
                </div>
                <p className="honor-date">{dateText(statement.issuedOn)}</p>
            </header>

            <table className="honor-table">
                <thead>
                    <tr>
                        <th scope="col">م</th>
                        <th scope="col">اسم الطالب</th>
                        {statement.showClass ? <th scope="col">الفصل</th> : null}
                        {statement.showScore ? <th scope="col">الدرجة</th> : null}
                        {statement.showPercent ? <th scope="col">النسبة</th> : null}
                        <th scope="col">الوقت</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => <tr key={`${row.rank}-${row.name}`}>
                        <td className="honor-rank">{ar(row.rank)}</td>
                        <td className="honor-name">{row.name}</td>
                        {statement.showClass ? <td>{row.grade || '—'}</td> : null}
                        {statement.showScore ? <td>{ar(row.score)} من {ar(row.maxScore)}</td> : null}
                        {statement.showPercent ? <td dir="ltr">{row.percent === null ? '—' : `${ar(row.percent)}٪`}</td> : null}
                        <td>{timeText(row.seconds)}</td>
                    </tr>)}
                    {rows.length === 0 ? <tr><td colSpan={6} className="honor-empty">مفيش نتائج مسلّمة لحد دلوقتي.</td></tr> : null}
                </tbody>
            </table>

            <footer className="honor-foot">
                <p className="honor-count">{shown} · من إجمالي {ar(total)} طالب سلّموا</p>
                <div className="honor-sign">
                    <span>توقيع المدرس</span>
                    <b>{statement.signature || statement.teacherName}</b>
                </div>
            </footer>
        </article>
    </div>;
}
