// صفحة طباعة الملزمة: ورقة نضيفة بحجم A4 فيها الأسئلة، وفي آخرها مفتاح الإجابة.
// الطباعة PDF بتحصل من المتصفح نفسه (اطبع → حفظ كـPDF).
import { useEffect, useState } from 'react';
import { bookletsApi, type BookletFull, type BookletQuestion } from '../exams/api';
import { ar } from '../lib/text';
import { printOrders } from '../lib/print-order.mjs';
import '../styles/staff-chat.css';

// اسم النوع زي ما بيظهر في المطبوع.
const kindLabel = (kind: string) => (
    kind === 'tf' ? 'صح أم خطأ' : kind === 'fill' ? 'أكمل' : kind === 'match' ? 'وصّل' : kind === 'order' ? 'رتّب' : kind === 'essay' ? 'مقالي' : ''
);

// رسم الأنواع غير الاختيارية: صح/خطأ، أكمل، مطابقة، ترتيب.
// في المراجعة المحلولة الإجابة بتظهر، وفي الملزمة بتسيب مكان للطالب.
function renderNonMcq(question: BookletQuestion, solved: boolean) {
    const payload = question.payload;
    if (!payload) return null;

    if (payload.type === 'tf') {
        return solved
            ? <p className="bk-answer"><strong>الإجابة: </strong>{payload.answer ? 'صح' : 'خطأ'}{payload.fix ? <span className="bk-answer-why"> · {payload.fix}</span> : null}</p>
            : <p className="bk-blank">الإجابة: صح / خطأ</p>;
    }

    if (payload.type === 'fill') {
        return solved
            ? (
                <p className="bk-answer">
                    <strong>الإجابة: </strong>{payload.answer}
                    {payload.bank && payload.bank.length ? <span className="bk-answer-why"> · ويُقبل: {payload.bank.join(' / ')}</span> : null}
                </p>
            )
            : <p className="bk-blank">الإجابة: ....................................</p>;
    }

    if (payload.type === 'essay') {
        return solved
            ? <p className="bk-answer"><strong>الإجابة النموذجية: </strong>{payload.modelAnswer}</p>
            : <p className="bk-blank">الإجابة: ................................................................</p>;
    }

    if (payload.type === 'match') {
        return (
            <table className="bk-match">
                <tbody>
                    {payload.pairs.map((pair, pairIndex) => (
                        <tr key={pairIndex}>
                            <td className="bk-match-left">{pair[0]}</td>
                            <td className="bk-match-right">{solved ? pair[1] : '....................................'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    }

    // ترتيب: في المراجعة بنعرض العناصر بترتيبها الصح، وفي الملزمة بنعرضها مبعوّتة.
    const items = payload.items;
    const order = payload.answer.length === items.length ? payload.answer : items.map((_, itemIndex) => itemIndex);
    return (
        <ol className="bk-order">
            {order.map((itemIndex, position) => (
                <li key={position}>
                    {items[itemIndex]}
                    {solved ? <span className="bk-order-n"> ({position + 1})</span> : null}
                </li>
            ))}
        </ol>
    );
}

export function BookletPrintScreen({ id, onHome }: { id: string; onHome: () => void }) {
    const [booklet, setBooklet] = useState<BookletFull | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        let alive = true;
        void bookletsApi.get(id)
            .then((data) => { if (alive) setBooklet(data.booklet); })
            .catch((err: unknown) => { if (alive) setError(err instanceof Error ? err.message : 'مقدرناش نجيب الملزمة'); });
        return () => { alive = false; };
    }, [id]);

    if (error) {
        return (
            <main className="bk-page">
                <p className="tsh-note is-err">{error}</p>
                <button type="button" className="tsh-btn" onClick={onHome}>رجوع للوحة</button>
            </main>
        );
    }

    if (!booklet) {
        return <main className="bk-page"><p className="bk-loading">بنحمّل الملزمة…</p></main>;
    }

    const day = new Date(booklet.created_at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
    // ترتيب الاختيارات في المطبوع ثابت لكل سؤال (نفس الترتيب في كل طبعة)، ومفتاح الإجابة بيتحرك معاه.
    const ordered = printOrders(booklet.questions.map((question) => ({ key: question.text, options: question.options, answer: question.answer })));
    const questions = booklet.questions.map((question, index) => ({ ...question, ...ordered[index] }));
    // المراجعة المحلولة: الإجابة بتظهر تحت السؤال نفسه، ومفيش مفتاح في الآخر.
    const solved = booklet.mode === 'review';

    return (
        <main className="bk-page">
            <div className="bk-toolbar">
                <button type="button" className="tsh-btn is-primary" onClick={() => window.print()}>اطبع / احفظ PDF</button>
                <button type="button" className="tsh-btn" onClick={onHome}>رجوع للوحة</button>
            </div>

            <article className="bk-sheet">
                <header className="bk-head">
                    <div className="bk-head-meta">
                        <h1 className="bk-title">{booklet.title}</h1>
                        <p className="bk-sub">
                            {solved ? 'مراجعة محلولة' : 'ملزمة'} · {booklet.subject || 'مراجعة'} · {booklet.grade || ''} · {ar(booklet.questions.length)} سؤال
                        </p>
                        <p className="bk-sub">
                            إعداد: {booklet.teacher_name || 'المدرس'} · {day}
                        </p>
                    </div>
                </header>

                <ol className="bk-questions">
                    {questions.map((question, index) => (
                        <li key={index} className="bk-question">
                            <p className="bk-q-text">
                                {question.kind && question.kind !== 'mcq' ? <span className="bk-q-kind">{kindLabel(question.kind)}</span> : null}
                                {question.text}
                            </p>
                            {question.kind && question.kind !== 'mcq' ? renderNonMcq(question, solved) : (
                            <ul className="bk-options">
                                {question.options.map((option, optionIndex) => (
                                    <li key={optionIndex} className={`bk-option${solved && optionIndex === question.answer ? ' is-right' : ''}`}>
                                        <span className="bk-option-letter">{'أبجد'[optionIndex] || optionIndex + 1}</span>
                                        <span>{option}</span>
                                        {solved && optionIndex === question.answer ? <span className="bk-option-mark">✓</span> : null}
                                    </li>
                                ))}
                            </ul>
                            )}
                            {(!question.kind || question.kind === 'mcq') && solved ? (
                                <p className="bk-answer">
                                    <strong>الإجابة: </strong>
                                    {'أبجد'[question.answer] || question.answer + 1} — {question.options[question.answer]}
                                    {question.explain ? <span className="bk-answer-why"> · {question.explain}</span> : null}
                                </p>
                            ) : null}
                            {question.kind && question.kind !== 'mcq' && solved && question.explain ? (
                                <p className="bk-answer-why-line">{question.explain}</p>
                            ) : null}
                        </li>
                    ))}
                </ol>

                {solved ? null : <section className="bk-key">
                    <h2 className="bk-key-title">مفتاح الإجابة</h2>
                    <ol className="bk-key-list">
                        {questions.map((question, index) => (
                            question.kind && question.kind !== 'mcq' ? null : (
                                <li key={index} className="bk-key-row">
                                    <span className="bk-key-n">{ar(index + 1)}</span>
                                    <span className="bk-key-a">{'أبجد'[question.answer] || question.answer + 1}</span>
                                </li>
                            )
                        ))}
                    </ol>
                </section>}

                <footer className="bk-foot">
                    <span className="bk-foot-brand">دودة الكتب</span>
                    <span className="bk-foot-note">ملازم ومراجعات على مناهج وزارة التربية والتعليم</span>
                </footer>
            </article>
        </main>
    );
}
