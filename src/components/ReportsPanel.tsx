// قسم «التقارير والتحليلات»: أداء كل طالب، الدروس الأكثر أخطاءً، وتقرير أسبوعي لولي الأمر.
// كل الأرقام من /api/reports (قاعدة البيانات) — مفيش رقم ثابت، ولو مفيش بيانات بنقولها بصراحة.
import React from 'react';
import { ar } from '../lib/text';
import { reportsApi, type Reports } from '../exams/api';

const dayName = (day: string) => {
    const date = new Date(`${day}T00:00:00`);
    return date.toLocaleDateString('ar-EG', { weekday: 'short' });
};

export function ReportsPanel() {
    const [data, setData] = React.useState<Reports | null>(null);
    const [error, setError] = React.useState('');

    React.useEffect(() => {
        reportsApi
            .summary()
            .then(setData)
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب التقارير'));
    }, []);

    const week = data?.week;
    const before = data?.before;
    const diff = week && before ? week.attempts - before.attempts : 0;
    const topTopic = data?.topics?.[0];

    return (
        <>
            <section className="tsh-block">
                <h2 className="tsh-block-title">آخر ٧ أيام</h2>
                {error ? <p className="tsh-note is-err">{error}</p> : null}
                {data === null && !error ? <p className="tsh-soon-text">بنحمّل…</p> : null}
                {week ? (
                    <>
                        <div className="tsh-kpis">
                            <div className="tsh-kpi">
                                <span className="tsh-kpi-label">محاولات</span>
                                <span className="tsh-kpi-value">{ar(week.attempts)}</span>
                                <span className="tsh-kpi-hint">
                                    {before && before.attempts > 0
                                        ? `${diff >= 0 ? '▲' : '▼'} ${ar(Math.abs(diff))} عن الأسبوع اللي فات`
                                        : 'أول أسبوع فيه محاولات'}
                                </span>
                            </div>
                            <div className="tsh-kpi">
                                <span className="tsh-kpi-label">طلبة نشطين</span>
                                <span className="tsh-kpi-value">{ar(week.students)}</span>
                                <span className="tsh-kpi-hint">من إجمالي {ar(data?.students.length || 0)} طالب</span>
                            </div>
                            <div className="tsh-kpi">
                                <span className="tsh-kpi-label">متوسط الدرجات</span>
                                <span className="tsh-kpi-value">{week.avg ? `${ar(Number(week.avg))}٪` : '—'}</span>
                                <span className="tsh-kpi-hint">
                                    {before?.avg ? `الأسبوع اللي فات ${ar(Number(before.avg))}٪` : 'مفيش مقارنة لسه'}
                                </span>
                            </div>
                        </div>
                        <ul className="tsh-list">
                            {data?.days.map((day) => (
                                <li key={day.day} className="tsh-pick-row">
                                    <span className="tsh-pick-name">{dayName(day.day)}</span>
                                    <span className="tsh-pick-meta">
                                        {day.attempts ? `${ar(day.attempts)} محاولة · ${day.avg ? `${ar(Number(day.avg))}٪` : '—'}` : 'مفيش محاولات'}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </>
                ) : null}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">أداء كل طالب</h2>
                {data && data.students.length === 0 ? (
                    <p className="tsh-soon-text">لسه مفيش طلبة مربوطة بكودك. ابعت كود المدرس للتلاميذ يربطوا حساباتهم.</p>
                ) : null}
                {data && data.students.length ? (
                    <ul className="tsh-students">
                        {data.students.map((student) => (
                            <li key={student.id} className="tsh-student">
                                <span className="tsh-student-name">{student.name || 'طالب'}</span>
                                <span className="tsh-student-meta">
                                    {student.submitted ? `${ar(student.submitted)} محاولة مسلّمة` : 'مفيش محاولات مسلّمة'}
                                    {student.avg ? ` · متوسط ${ar(Number(student.avg))}٪` : ''}
                                </span>
                                <span className="tsh-student-phone">
                                    {student.last_at
                                        ? `آخر نشاط ${new Date(student.last_at).toLocaleDateString('ar-EG')}`
                                        : 'لسه ما بدأش'}
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">الدروس الأكثر أخطاءً</h2>
                {data && data.topics.length === 0 ? (
                    <p className="tsh-soon-text">محتاج ٣ إجابات على الأقل على أسئلة درس واحد عشان نحسب نسبة الأخطاء.</p>
                ) : null}
                {data && data.topics.length ? (
                    <ul className="tsh-list">
                        {data.topics.map((topic) => (
                            <li key={topic.topic} className="tsh-pick-row">
                                <span className="tsh-pick-name">{topic.topic}</span>
                                <span className="tsh-pick-meta">
                                    {ar(topic.wrong)} غلط من {ar(topic.asked)} · {ar(Number(topic.wrongPct))}٪
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">تقرير أسبوعي لولي الأمر</h2>
                <p className="tsh-soon-text">
                    ورقة جاهزة للطباعة أو الحفظ PDF: أرقام الأسبوع لكل طالب، وأضعف درس، والمطلوب في الأسبوع الجاي.
                </p>
                {data ? (
                    <div className="tsh-report-sheet">
                        <h3 className="tsh-report-title">تقرير الأسبوع</h3>
                        <p className="tsh-report-line">
                            من {new Date(Date.now() - 6 * 86400000).toLocaleDateString('ar-EG')} إلى{' '}
                            {new Date().toLocaleDateString('ar-EG')}
                        </p>
                        <p className="tsh-report-line">
                            إجمالي المحاولات: {ar(week?.attempts || 0)} · طلبة نشطين: {ar(week?.students || 0)} · متوسط الدرجات:{' '}
                            {week?.avg ? `${ar(Number(week.avg))}٪` : '—'}
                        </p>
                        {topTopic ? (
                            <p className="tsh-report-line">
                                أضعف درس الأسبوع: {topTopic.topic} ({ar(Number(topTopic.wrongPct))}٪ أخطاء) — محتاج مراجعة.
                            </p>
                        ) : null}
                        {data.studentWeek.length ? (
                            <ul className="tsh-list">
                                {data.studentWeek.map((student) => (
                                    <li key={student.name} className="tsh-pick-row">
                                        <span className="tsh-pick-name">{student.name}</span>
                                        <span className="tsh-pick-meta">
                                            {ar(student.attempts)} محاولة · {student.avg ? `${ar(Number(student.avg))}٪` : '—'}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="tsh-report-line">مفيش محاولات الأسبوع ده.</p>
                        )}
                    </div>
                ) : null}
                <button type="button" className="tsh-btn is-primary" onClick={() => window.print()}>
                    اطبع التقرير / احفظ PDF
                </button>
            </section>
        </>
    );
}
