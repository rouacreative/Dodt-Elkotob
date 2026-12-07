// جدول نتائج الامتحان عند المدرس: بحث بالاسم، ترتيب، تصدير CSV، وفتح ورقة الطالب.
// كل الأرقام جاية من السيرفر، والوقت المستغرق محسوب من بداية المحاولة لتسليمها.

import { useMemo, useState } from 'react';
import { ar } from '../lib/text';
import type { AttemptRow } from '../exams/api';

type SortKey = 'name' | 'score' | 'time' | 'submitted';

const secondsOf = (row: AttemptRow): number | null => {
    if (!row.started_at || !row.submitted_at) return null;
    const diff = (new Date(row.submitted_at).getTime() - new Date(row.started_at).getTime()) / 1000;
    return diff > 0 ? diff : null;
};

const timeText = (seconds: number | null) => {
    if (seconds === null) return '—';
    if (seconds < 60) return `${ar(Math.round(seconds))} ث`;
    const minutes = Math.floor(seconds / 60);
    const rest = Math.round(seconds % 60);
    return rest === 0 ? `${ar(minutes)} د` : `${ar(minutes)} د ${ar(rest)} ث`;
};

const submittedText = (row: AttemptRow) => {
    if (!row.submitted_at) return '—';
    const date = new Date(row.submitted_at);
    return `${date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'numeric' })} · ${date.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}`;
};

const percentOf = (row: AttemptRow): number | null => {
    const score = Number(row.score ?? 0);
    const max = Number(row.max_score ?? 0);
    return max > 0 ? Math.round((score / max) * 100) : null;
};

export function ResultsTable({ rows, examTitle, onOpen, onAnalyze }: {
    rows: AttemptRow[];
    examTitle: string;
    onOpen: (row: AttemptRow) => void;
    // تحليل مستوى الطالب من إجاباته في المحاولة دي.
    onAnalyze?: (row: AttemptRow) => void;
}) {
    const [query, setQuery] = useState('');
    const [sort, setSort] = useState<SortKey>('submitted');
    const [dir, setDir] = useState<'asc' | 'desc'>('desc');

    const list = useMemo(() => {
        const needle = query.trim();
        const filtered = needle ? rows.filter((row) => row.student_name.includes(needle)) : rows.slice();
        const value = (row: AttemptRow): number | string => {
            if (sort === 'name') return row.student_name;
            if (sort === 'score') return percentOf(row) ?? -1;
            if (sort === 'time') return secondsOf(row) ?? -1;
            return row.submitted_at ? new Date(row.submitted_at).getTime() : 0;
        };
        filtered.sort((a, b) => {
            const left = value(a);
            const right = value(b);
            const order = typeof left === 'string' || typeof right === 'string'
                ? String(left).localeCompare(String(right), 'ar')
                : Number(left) - Number(right);
            return dir === 'asc' ? order : -order;
        });
        return filtered;
    }, [rows, query, sort, dir]);

    const flip = (key: SortKey) => {
        if (key === sort) setDir(dir === 'asc' ? 'desc' : 'asc');
        else {
            setSort(key);
            setDir(key === 'name' ? 'asc' : 'desc');
        }
    };

    const exportCsv = () => {
        const header = ['الاسم', 'الدرجة', 'من', 'النسبة', 'الوقت المستغرق', 'وقت التسليم', 'ملاحظة'];
        const lines = list.map((row) => [
            row.student_name,
            row.score === null ? '' : String(Number(row.score)),
            row.max_score === null ? '' : String(Number(row.max_score)),
            percentOf(row) === null ? '' : `${percentOf(row)}%`,
            timeText(secondsOf(row)),
            submittedText(row),
            row.late ? 'سلّم بعد الوقت' : '',
        ]);
        const csv = '\uFEFF' + [header, ...lines]
            .map((cols) => cols.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
            .join('\r\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `نتائج-${(examTitle || 'امتحان').replace(/[\\/:*?"<>|]+/g, ' ')}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const arrow = (key: SortKey) => (sort === key ? (dir === 'asc' ? ' ▲' : ' ▼') : '');

    return (
        <div className="staff-results">
            <div className="staff-results-bar">
                <input
                    className="staff-input"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="دوّر باسم الطالب"
                    aria-label="بحث باسم الطالب"
                />
                <button type="button" className="staff-chipbtn" onClick={exportCsv} disabled={list.length === 0}>تصدير CSV</button>
            </div>
            <p className="staff-foot-hint">{ar(list.length)} من {ar(rows.length)} طالب</p>
            <div className="staff-results-scroll">
                <table className="staff-results-table">
                    <thead>
                        <tr>
                            <th scope="col"><button type="button" onClick={() => flip('name')}>الطالب{arrow('name')}</button></th>
                            <th scope="col"><button type="button" onClick={() => flip('score')}>الدرجة{arrow('score')}</button></th>
                            <th scope="col"><button type="button" onClick={() => flip('time')}>الوقت المستغرق{arrow('time')}</button></th>
                            <th scope="col"><button type="button" onClick={() => flip('submitted')}>وقت التسليم{arrow('submitted')}</button></th>
                            <th scope="col"><span className="staff-results-th">ورقة الإجابة</span></th>
                            <th scope="col"><span className="staff-results-th">التحليل</span></th>
                        </tr>
                    </thead>
                    <tbody>
                        {list.map((row) => {
                            const percent = percentOf(row);
                            return <tr key={row.id}>
                                <td>
                                    <span className="staff-results-name">{row.student_name}</span>
                                    <span className="staff-results-when">{submittedText(row)}</span>
                                    {row.late ? <span className="staff-chip is-warn">بعد الوقت</span> : null}
                                    {row.pending > 0 ? <span className="staff-chip is-draft">{ar(row.pending)} مقالي للتصحيح</span> : null}
                                </td>
                                <td>
                                    <b>{row.score === null ? '—' : ar(Number(row.score))}</b>
                                    <span className="staff-results-sub"> من {row.max_score === null ? '—' : ar(Number(row.max_score))}</span>
                                    {percent !== null ? <span className="staff-chip is-pct" dir="ltr">{ar(percent)}٪</span> : null}
                                </td>
                                <td>{timeText(secondsOf(row))}</td>
                                <td>{submittedText(row)}</td>
                                <td>
                                    <button type="button" className="staff-chipbtn" onClick={() => onOpen(row)}>افتح الورقة</button>
                                </td>
                                <td>
                                    {onAnalyze
                                        ? <button type="button" className="staff-chipbtn" onClick={() => onAnalyze(row)}>تحليل الطالب</button>
                                        : null}
                                </td>
                            </tr>;
                        })}
                        {list.length === 0
                            ? <tr><td colSpan={6} className="staff-results-empty">مفيش طالب بالاسم ده.</td></tr>
                            : null}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
