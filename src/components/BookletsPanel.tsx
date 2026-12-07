// قسم «الملازم»: المدرس يعمل ملزمة من أسئلة درس في بنك المنصة، يشوف قايمة ملازمه،
// ويطبعها PDF من المتصفح. كل الأرقام من قاعدة البيانات، والملزمة نسخة كاملة من الأسئلة.
import React from 'react';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import { loadBank } from '../data/banks';
import { bookletsApi, type BookletRow } from '../exams/api';

type SubjectOption = { key: string; label: string; bankId: string; subject: string; grade: string };

// كل مواد المنصة اللي ليها بنك أسئلة، بشكل قايمة واحدة للاختيار.
const SUBJECTS: SubjectOption[] = STAGES.flatMap((stage) => stage.years.flatMap((year) => (
    year.subjects
        .filter((subject) => Boolean(subject.bankId))
        .map((subject) => ({
            key: `${year.id}::${subject.id}`,
            label: `${year.name} — ${subject.name}`,
            bankId: subject.bankId as string,
            subject: subject.name,
            grade: year.name,
        }))
)));

type LessonOption = { key: string; label: string };

export function BookletsPanel() {
    const [rows, setRows] = React.useState<BookletRow[] | null>(null);
    const [error, setError] = React.useState('');
    const [notice, setNotice] = React.useState('');
    const [busy, setBusy] = React.useState('');
    const [subjectKey, setSubjectKey] = React.useState('');
    const [lessons, setLessons] = React.useState<LessonOption[]>([]);
    const [lessonKey, setLessonKey] = React.useState('');
    const [title, setTitle] = React.useState('');

    const load = React.useCallback(() => {
        void bookletsApi.list()
            .then((data) => setRows(data.booklets))
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب ملازمك'));
    }, []);

    React.useEffect(() => { load(); }, [load]);

    const subject = SUBJECTS.filter((item) => item.key === subjectKey)[0];

    // لما المدرس يختار مادة: بنحمّل بنكها ونجهّز أسماء دروسها.
    React.useEffect(() => {
        if (!subject) { setLessons([]); return; }
        let alive = true;
        setLessons([]);
        setLessonKey('');
        void loadBank(subject.bankId).then((bank) => {
            if (!alive || !bank) return;
            const seen = new Map<string, string>();
            for (const question of bank.questions) {
                const key = `${question.unit || bank.unit}||${question.lesson}`;
                if (!seen.has(key)) seen.set(key, question.officialLesson || question.lesson);
            }
            setLessons(Array.from(seen, ([key, label]) => ({ key, label })));
        });
        return () => { alive = false; };
    }, [subjectKey]);

    const create = async () => {
        if (!subject || !lessonKey) return;
        setBusy('create');
        setError('');
        setNotice('');
        try {
            const bank = await loadBank(subject.bankId);
            if (!bank) throw new Error('مقدرناش نحمّل أسئلة المادة دي');
            const questions = bank.questions
                .filter((question) => `${question.unit || bank.unit}||${question.lesson}` === lessonKey)
                .map((question) => ({
                    text: question.text,
                    options: question.options,
                    answer: question.answer,
                    ...(question.explain ? { explain: question.explain } : {}),
                    ...(question.page ? { page: question.page } : {}),
                }));
            if (!questions.length) throw new Error('الدرس ده مفيش فيه أسئلة');
            const cleanTitle = title.trim() || `${subject.subject} — ${lessons.filter((l) => l.key === lessonKey)[0]?.label || ''}`;
            const data = await bookletsApi.create({
                title: cleanTitle,
                subject: subject.subject,
                grade: subject.grade,
                lessonKey,
                questions,
            });
            setNotice(`اتعملت ملزمة «${data.booklet.title}» فيها ${ar(questions.length)} سؤال.`);
            setTitle('');
            setLessonKey('');
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نعمل الملزمة');
        } finally {
            setBusy('');
        }
    };

    const run = async (key: string, task: () => Promise<unknown>, message?: string) => {
        setBusy(key);
        setError('');
        setNotice('');
        try {
            await task();
            if (message) setNotice(message);
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نكمّل العملية');
        } finally {
            setBusy('');
        }
    };

    const day = (value: string) => {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
    };

    return (
        <>
            <section className="tsh-block">
                <h2 className="tsh-block-title">ملزمة جديدة</h2>
                <p className="tsh-soon-text">اختار المادة والدرس، وهنجمع أسئلة الدرس في ملزمة جاهزة للطباعة أو للحفظ PDF.</p>

                <div className="tsh-form">
                    <label className="tsh-field">
                        <span className="tsh-label">المادة</span>
                        <select className="tsh-input" value={subjectKey} onChange={(event) => setSubjectKey(event.target.value)}>
                            <option value="">اختار المادة</option>
                            {SUBJECTS.map((item) => (
                                <option key={item.key} value={item.key}>{item.label}</option>
                            ))}
                        </select>
                    </label>

                    <label className="tsh-field">
                        <span className="tsh-label">الدرس</span>
                        <select
                            className="tsh-input"
                            value={lessonKey}
                            onChange={(event) => setLessonKey(event.target.value)}
                            disabled={!lessons.length}
                        >
                            <option value="">{lessons.length ? 'اختار الدرس' : 'اختار المادة الأول'}</option>
                            {lessons.map((lesson) => (
                                <option key={lesson.key} value={lesson.key}>{lesson.label}</option>
                            ))}
                        </select>
                    </label>

                    <label className="tsh-field">
                        <span className="tsh-label">اسم الملزمة (اختياري)</span>
                        <input
                            className="tsh-input"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="لو سيبته فاضي، بنسمّيها باسم المادة والدرس"
                        />
                    </label>

                    <button
                        type="button"
                        className="tsh-btn is-primary"
                        disabled={busy === 'create' || !lessonKey}
                        onClick={() => { void create(); }}
                    >
                        {busy === 'create' ? 'بنعمل الملزمة…' : 'اعمل الملزمة'}
                    </button>
                </div>

                {notice ? <p className="tsh-note is-ok">{notice}</p> : null}
                {error ? <p className="tsh-note is-err">{error}</p> : null}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">ملازمي</h2>
                <p className="tsh-soon-text">
                    {rows === null ? 'بنحمّل…' : rows.length ? `${ar(rows.length)} ملزمة` : 'لسه مفيش ملازم. اعمل أول واحدة من فوق.'}
                </p>
                {rows && rows.length ? (
                    <ul className="tsh-students">
                        {rows.map((row) => (
                            <li key={row.id} className="tsh-student tsh-booklet">
                                <span className="tsh-student-name">{row.title}</span>
                                <span className="tsh-student-meta">
                                    {row.subject || 'من غير مادة'} · {ar(row.count)} سؤال
                                    {row.created_at ? ` · ${day(row.created_at)}` : ''}
                                </span>
                                <span className="tsh-booklet-actions">
                                    <span className={`tsh-chip ${row.status === 'published' ? 'is-live' : 'is-draft'}`}>
                                        {row.status === 'published' ? 'منشورة' : 'مسودة'}
                                    </span>
                                    <a className="tsh-btn" href={`/booklets/${row.id}/print`} target="_blank" rel="noreferrer">طباعة / PDF</a>
                                    <button
                                        type="button"
                                        className="tsh-btn"
                                        disabled={busy === `st-${row.id}`}
                                        onClick={() => {
                                            void run(
                                                `st-${row.id}`,
                                                () => bookletsApi.setStatus(row.id, row.status !== 'published'),
                                                row.status === 'published' ? 'الملزمة رجعت مسودة.' : 'الملزمة بقت منشورة.',
                                            );
                                        }}
                                    >
                                        {row.status === 'published' ? 'رجّعها مسودة' : 'انشرها'}
                                    </button>
                                    <button
                                        type="button"
                                        className="tsh-btn is-danger"
                                        disabled={busy === `del-${row.id}`}
                                        onClick={() => { void run(`del-${row.id}`, () => bookletsApi.remove(row.id), 'اتحذفت الملزمة.'); }}
                                    >
                                        حذف
                                    </button>
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </section>
        </>
    );
}
