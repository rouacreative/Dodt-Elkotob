// صفحة التلميذ: ٤ أقسام — امتحاناتي، نتايجي، تحليلي (مدفوع)، دروسي.
// مفيش حساب تلميذ على المنصة لسه، فالمحاولات بتتقرأ من اللي محفوظ على جهاز التلميذ نفسه
// (نفس التوكنات اللي صفحة النتيجة بتخزّنها)، والأرقام كلها من السيرفر مش ثابتة في الواجهة.
import { useEffect, useState } from 'react';
import { ar } from '../lib/text';
import { Card, Empty, ExamPage, PageHead } from '../components/exam-ui';
import { attemptApi, type AttemptResult } from '../exams/api';
import { STAGES } from '../data/curriculum';
import { joinPath, resultPath, yearPath } from '../lib/routes';
import '../styles/staff-chat.css';

const STORE = 'dodt:attempts';
// القسم اللي الصفحة بتفتح عليه: /student?tab=results مثلاً، بيتقرأ قبل ما الراوتر يشيل الكويري.
const BOOT = new URLSearchParams(window.location.search);
// رقم إنستاباي اللي التلميذ بيحوّل عليه، وواتساب على نفس الرقم لصورة التحويل.
const INSTAPAY = '01111011288';
const WA_LINK = 'https://wa.me/201111011288';

type Row = { token: string; data: AttemptResult };

const storedTokens = (): string[] => {
    try {
        const raw = window.localStorage.getItem(STORE);
        const list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string') : [];
    } catch {
        return [];
    }
};

const TABS = [
    { id: 'exams', label: 'امتحاناتي' },
    { id: 'results', label: 'نتايجي' },
    { id: 'analysis', label: 'تحليلي' },
    { id: 'lessons', label: 'دروسي' },
] as const;

type TabId = (typeof TABS)[number]['id'];

const day = (value: string | null) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
};

export function StudentScreen({ onHome }: { onHome: () => void }) {
    const [tab, setTab] = useState<TabId>(() => {
        const wanted = BOOT.get('tab');
        return wanted === 'results' || wanted === 'analysis' || wanted === 'lessons' ? wanted : 'exams';
    });
    const [rows, setRows] = useState<Row[] | null>(null);
    const [note, setNote] = useState('');
    const [copied, setCopied] = useState(false);

    const copyNumber = () => {
        const done = () => { setCopied(true); window.setTimeout(() => setCopied(false), 2000); };
        try {
            void navigator.clipboard.writeText(INSTAPAY).then(done, () => setNote('مقدرتش أنسخ تلقائيًا — اكتب الرقم بإيدك: ' + INSTAPAY));
        } catch {
            setNote('مقدرتش أنسخ تلقائيًا — اكتب الرقم بإيدك: ' + INSTAPAY);
        }
    };

    useEffect(() => {
        let alive = true;
        const tokens = storedTokens().slice(-12).reverse();
        if (!tokens.length) {
            setRows([]);
            return;
        }
        void Promise.all(tokens.map(async (token) => {
            try {
                const data = await attemptApi.result(token);
                return { token, data } as Row;
            } catch {
                return null;
            }
        })).then((list) => {
            if (alive) setRows(list.filter((row): row is Row => row !== null));
        });
        return () => { alive = false; };
    }, []);

    const list = rows || [];
    const score = (row: Row) => {
        if (row.data.hideScore) return 'الدرجة مخفية';
        const got = row.data.score;
        const max = row.data.maxScore;
        if (got === null || got === undefined) return 'مستني تصحيح';
        return max === null || max === undefined ? `${ar(Number(got))}` : `${ar(Number(got))} / ${ar(Number(max))}`;
    };

    return (
        <ExamPage onHome={onHome}>
            <PageHead
                eyebrow="منصة الامتحانات"
                title="صفحتي"
                lede="امتحاناتك ونتايجك وتحليلك ودروسك في مكان واحد."
            />

            <nav className="stu-tabs" aria-label="أقسام صفحة التلميذ">
                {TABS.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        className={`stu-tab${tab === item.id ? ' is-on' : ''}`}
                        aria-pressed={tab === item.id}
                        onClick={() => { setTab(item.id); setNote(''); }}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>

            {note ? <p className="stu-note">{note}</p> : null}

            {tab === 'exams' ? (
                <Card title="امتحاناتي" note={rows === null ? 'بنحمّل…' : `${ar(list.length)} محاولة على الجهاز ده`}>
                    {rows === null ? <Empty>بنحمّل امتحاناتك…</Empty> : list.length === 0 ? (
                        <Empty>لسه مفيش امتحانات. لما المدرس يبعتلك كود أو لينك امتحان، ادخل بيه وهتلاقيه هنا.</Empty>
                    ) : (
                        <ul className="staff-list">
                            {list.map((row) => (
                                <li key={row.token} className="staff-row">
                                    <span className="staff-row-main">
                                        <span className="staff-row-title">{row.data.exam?.title || 'امتحان'}</span>
                                        <span className="staff-row-meta">
                                            {row.data.attempt?.status === 'submitted' ? 'اتسلّم' : 'مفتوح'}
                                            {day(row.data.attempt?.submittedAt || null) ? ` · ${day(row.data.attempt?.submittedAt || null)}` : ''}
                                            {row.data.attempt?.late ? ' · سلّمت بعد الوقت' : ''}
                                        </span>
                                    </span>
                                    <span className="staff-row-foot">
                                        <a className="staff-btn is-quiet" href={resultPath(row.token)}>النتيجة</a>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="staff-actions">
                        <a className="staff-btn is-primary" href={joinPath()}>عندك كود امتحان؟ ادخل بيه</a>
                    </div>
                </Card>
            ) : null}

            {tab === 'results' ? (
                <Card title="نتايجي" note="درجاتك زي ما المدرس سجّلها">
                    {rows === null ? <Empty>بنحمّل نتايجك…</Empty> : list.length === 0 ? (
                        <Empty>مفيش نتايج لسه. أول امتحان تسلّمه هتلاقي درجته هنا.</Empty>
                    ) : (
                        <ul className="staff-list">
                            {list.map((row) => (
                                <li key={row.token} className="staff-row">
                                    <span className="staff-row-main">
                                        <span className="staff-row-title">{row.data.exam?.title || 'امتحان'}</span>
                                        <span className="staff-row-meta">
                                            {day(row.data.attempt?.submittedAt || null) || 'لسه'}
                                            {row.data.attempt?.late ? ' · سلّمت بعد الوقت' : ''}
                                        </span>
                                    </span>
                                    <span className="staff-row-foot">
                                        <span className="staff-chip is-live">{score(row)}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </Card>
            ) : null}

            {tab === 'analysis' ? (
                <Card title="تحليلي" note="مدفوع — ٤٩ ج/شهر">
                    <div className="stu-locked">
                        <span className="stu-lock-badge">مقفول — بيتفتح بعد المراجعة</span>
                        <p className="stu-locked-text">
                            التحليل بيوريك نقاط ضعفك درس درس، و«ركّز على» بالخطوة اللي بعدها، وبيتابع تقدمك بين الامتحانات.
                            عندك <strong>{ar(list.length)}</strong> محاولة محفوظة جاهزة للتحليل أول ما الاشتراك يتفتح.
                        </p>
                        <ul className="stu-features">
                            <li>دقة كل درس وأضعف ٣ دروس</li>
                            <li>«ركّز على» بخطوة عملية لكل درس ضعيف</li>
                            <li>تتبع تقدمك بين المحاولات</li>
                            <li>تقرير أسبوعي لولي الأمر</li>
                        </ul>
                        <div className="stu-pay">
                            <span className="stu-pay-label">حوّل ٤٩ ج على إنستاباي على الرقم ده</span>
                            <div className="stu-pay-row">
                                <span className="stu-pay-num" dir="ltr">{INSTAPAY}</span>
                                <button type="button" className="staff-btn is-quiet" onClick={copyNumber}>
                                    {copied ? 'اتنسخ ✓' : 'انسخ الرقم'}
                                </button>
                            </div>
                            <ol className="stu-steps">
                                <li>حوّل ٤٩ ج على إنستاباي على الرقم <span dir="ltr">{INSTAPAY}</span>.</li>
                                <li>ابعت صورة التحويل على واتساب أو تليجرام على نفس الرقم، ومعاها اسمك وصفك.</li>
                                <li>بنراجع التحويل وبنفتح التحليل يدوي — مش تلقائي.</li>
                            </ol>
                            <div className="staff-actions">
                                <a className="staff-btn is-primary" href={WA_LINK}>اشترك في التحليل</a>
                                <span className="stu-hint">الامتحانات والنتايج مجانًا. التحليل هو المدفوع.</span>
                            </div>
                        </div>
                    </div>
                </Card>
            ) : null}

            {tab === 'lessons' ? (
                <Card title="دروسي" note="المنهج كامل — اختار صفك">
                    <div className="stu-years">
                        {STAGES.map((stage) => stage.years.map((year) => (
                            <a key={year.id} className="stu-year" href={yearPath(year.id)}>
                                <span className="stu-year-stage">{stage.name}</span>
                                <span className="stu-year-name">{year.name}</span>
                            </a>
                        )))}
                    </div>
                </Card>
            ) : null}
        </ExamPage>
    );
}
