// قسم «الملازم»: المدرس يعمل ملزمة من أسئلة درس في بنك المنصة، يشوف قايمة ملازمه،
// ويطبعها PDF من المتصفح. كل الأرقام من قاعدة البيانات، والملزمة نسخة كاملة من الأسئلة.
import React from 'react';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import { loadBank } from '../data/banks';
import { trainingFor } from '../data/training';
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

// مفتاح خاص لمراجعة المادة كلها بدل درس واحد.
const WHOLE_SUBJECT = '__all__';
// أقصى عدد أسئلة في المراجعة الشاملة (نفس حد السيرفر).
const REVIEW_CAP = 600;

// مراجعة المادة كلها: بناخد الأسئلة من كل درس بنصيب متساوي،
// ولو المادة أكبر من الحد بناخد الحد بس ونوزّعه على الدروس.
type TrainingPayload =
    | { type: 'tf'; answer: boolean; fix?: string }
    | { type: 'fill'; answer: string; bank?: string[] }
    | { type: 'match'; pairs: [string, string][] }
    | { type: 'order'; items: string[]; answer: number[] }
    | { type: 'essay'; modelAnswer: string };
type BankQuestion = {
    text: string; options: string[]; answer: number; explain?: string; page?: string;
    unit?: string; lesson?: string; officialLesson?: string; training?: TrainingPayload;
};
const wholeSubjectQuestions = (bank: { unit?: string; questions: BankQuestion[] }): BankQuestion[] => {
    const groups = new Map<string, BankQuestion[]>();
    for (const question of bank.questions) {
        const key = `${question.unit || bank.unit || ''}||${question.lesson || ''}`;
        const list = groups.get(key) || [];
        list.push(question);
        groups.set(key, list);
    }
    const buckets = Array.from(groups.values());
    if (!buckets.length) return [];
    const total = bank.questions.length;
    if (total <= REVIEW_CAP) return bank.questions;
    // نصيب كل درس = الحد ÷ عدد الدروس، والباقي بيتوزّع على الدروس اللي فيها أسئلة أكتر.
    const perLesson = Math.max(1, Math.floor(REVIEW_CAP / buckets.length));
    const picked: BankQuestion[] = [];
    for (const list of buckets) picked.push(...list.slice(0, perLesson));
    for (const list of buckets) {
        if (picked.length >= REVIEW_CAP) break;
        picked.push(...list.slice(perLesson, perLesson + (REVIEW_CAP - picked.length)));
    }
    return picked.slice(0, REVIEW_CAP);
};

export function BookletsPanel() {
    const [rows, setRows] = React.useState<BookletRow[] | null>(null);
    const [error, setError] = React.useState('');
    const [notice, setNotice] = React.useState('');
    const [busy, setBusy] = React.useState('');
    const [subjectKey, setSubjectKey] = React.useState('');
    const [lessons, setLessons] = React.useState<LessonOption[]>([]);
    const [lessonKey, setLessonKey] = React.useState('');
    const [title, setTitle] = React.useState('');
    const [mode, setMode] = React.useState<'booklet' | 'review'>('booklet');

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
        void loadBank(subject.bankId).then(async (bank) => {
            if (!alive || !bank) return;
            const seen = new Map<string, string>();
            for (const question of bank.questions) {
                const key = `${question.unit || bank.unit}||${question.lesson}`;
                if (!seen.has(key)) seen.set(key, question.officialLesson || question.lesson);
            }
            // دروس ليها أسئلة مقالية بس لازم تظهر في القايمة كمان.
            for (const question of (await trainingFor(subject.bankId)).flatMap((set) => set.questions) as BankQuestion[]) {
                if (question.training && question.training.type !== 'essay') continue;
                const key = `${question.unit || ''}||${question.lesson}`;
                if (!seen.has(key)) seen.set(key, question.officialLesson || question.lesson || '');
            }
            // آخر اختيار في القايمة: المادة كلها — مراجعة شاملة لكل دروسها.
            setLessons([
                { key: WHOLE_SUBJECT, label: `المادة كلها — ${ar(bank.questions.length)} سؤال` },
                ...Array.from(seen, ([key, label]) => ({ key, label })),
            ]);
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
            // كل الأنواع: اختياري من بنك المنهج + صح/خطأ وأكمل ومطابقة وترتيب من بنك التدريب.
            // فورمات الامتحان: اختياري + مقالي بس. الأنواع التانية (صح/خطأ، أكمل، وصّل، رتّب)
            // مش من فورمات أي صف، فمش بتدخل المراجعة ولا الملزمة.
            const trainingAll = ((await trainingFor(subject.bankId)).flatMap((set) => set.questions) as BankQuestion[])
                .filter((question) => question.training && question.training.type === 'essay');
            const trainingPicked = lessonKey === WHOLE_SUBJECT
                ? trainingAll
                : trainingAll.filter((question) => `${question.unit || ''}||${question.lesson}` === lessonKey);
            const picked = (lessonKey === WHOLE_SUBJECT
                ? wholeSubjectQuestions(bank)
                : bank.questions.filter((question) => `${question.unit || bank.unit}||${question.lesson}` === lessonKey)) as BankQuestion[];
            // المقالي في آخر المراجعة زي ورقة الامتحان.
            const ordered = [...picked, ...trainingPicked].sort((a, b) => (
                (a.training ? 1 : 0) - (b.training ? 1 : 0)
            ));
            const questions = ordered.map((question) => ({
                text: question.text,
                kind: (question.training ? question.training.type : 'mcq') as 'mcq' | 'tf' | 'fill' | 'match' | 'order',
                options: question.training ? [] : question.options,
                answer: question.training ? 0 : question.answer,
                ...(question.training ? { payload: question.training } : {}),
                ...(question.explain ? { explain: question.explain } : {}),
                ...(question.page ? { page: String(question.page) } : {}),
            }));
            if (!questions.length) throw new Error('مفيش أسئلة في الاختيار ده');
            const cleanTitle = title.trim() || (
                lessonKey === WHOLE_SUBJECT
                    ? `${subject.subject} — مراجعة المادة كاملة`
                    : `${subject.subject} — ${lessons.filter((l) => l.key === lessonKey)[0]?.label || ''}`
            );
            const data = await bookletsApi.create({
                title: cleanTitle,
                subject: subject.subject,
                grade: subject.grade,
                lessonKey,
                mode,
                questions,
            });
            setNotice(mode === 'review'
                ? `اتعملت مراجعة محلولة «${data.booklet.title}» فيها ${ar(questions.length)} سؤال بإجاباتها.`
                : `اتعملت ملزمة «${data.booklet.title}» فيها ${ar(questions.length)} سؤال.`);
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
                <h2 className="tsh-block-title">ملزمة أو مراجعة جديدة</h2>
                <p className="tsh-soon-text">اختار المادة، وبعدين درس واحد أو المادة كلها. المطبوع على فورمات الامتحان: أسئلة اختيار من متعدد وبعدها أسئلة مقالية بنماذج إجابتها. تقدر تطلعها ملزمة للطلاب، أو مراجعة محلولة الإجابة تحت كل سؤال — الاتنين جاهزين للطباعة أو الحفظ PDF.</p>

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
                        <span className="tsh-label">نوع المطبوع</span>
                        <select className="tsh-input" value={mode} onChange={(event) => setMode(event.target.value === 'review' ? 'review' : 'booklet')}>
                            <option value="booklet">ملزمة — الأسئلة وبعدها مفتاح الإجابة</option>
                            <option value="review">مراجعة محلولة — الإجابة تحت كل سؤال</option>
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
                        {busy === 'create' ? 'بنعمل…' : mode === 'review' ? 'اعمل المراجعة المحلولة' : 'اعمل الملزمة'}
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
