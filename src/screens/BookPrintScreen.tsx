// طباعة الكتاب: غلاف، فهرس بالفصول، وبعدهم الأسئلة مرقّمة على مستوى الكتاب كله.
import { useEffect, useState } from 'react';
import { booksApi, type BookFull } from '../exams/api';
import { ar } from '../lib/text';
import { printOrders } from '../lib/print-order.mjs';
import '../styles/staff-chat.css';

const letters = 'أبجد';

export function BookPrintScreen({ id, onHome }: { id: string; onHome: () => void }) {
    const [book, setBook] = useState<BookFull | null>(null);
    const [error, setError] = useState('');

    useEffect(() => {
        let alive = true;
        void booksApi.get(id)
            .then((data) => { if (alive) setBook(data.book); })
            .catch((err: unknown) => { if (alive) setError(err instanceof Error ? err.message : 'مقدرناش نجيب الكتاب'); });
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

    if (!book) return <main className="bk-page"><p className="bk-loading">بنحمّل الكتاب…</p></main>;

    const day = new Date(book.created_at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
    let counter = 0;
    const answers: { n: number; letter: string }[] = [];
    // ترتيب الاختيارات في المطبوع ثابت لكل سؤال (نفس الترتيب في كل طبعة)، والتوزيع متوازن
    // على الخيارات في الكتاب كله، ومؤشر الإجابة بيتحرك مع الترتيب الجديد.
    const chapters = book.items.map((item) => ({ ...item, questions: item.questions.slice() }));
    const rows = chapters.flatMap((chapter, chapterIndex) =>
        chapter.questions.map((question, questionIndex) => ({ chapterIndex, questionIndex, question })));
    const ordered = printOrders(rows.map((row) => ({ key: row.question.text, options: row.question.options, answer: row.question.answer })));
    rows.forEach((row, index) => {
        chapters[row.chapterIndex].questions[row.questionIndex] = { ...row.question, ...ordered[index] };
    });

    return (
        <main className="bk-page">
            <div className="bk-toolbar">
                <button type="button" className="tsh-btn is-primary" onClick={() => window.print()}>اطبع / احفظ PDF</button>
                <button type="button" className="tsh-btn" onClick={onHome}>رجوع للوحة</button>
            </div>

            <article className="bk-sheet">
                <section className="bk-cover">
                                        <h1 className="bk-cover-title">{book.title}</h1>
                    <p className="bk-sub">{book.subject || 'مراجعة'} · {book.grade || ''}</p>
                    <p className="bk-sub">إعداد: {book.teacher_name || 'المدرس'} · {day}</p>
                    <p className="bk-sub">{ar(book.items.length)} فصل · {ar(book.items.reduce((sum, item) => sum + item.questions.length, 0))} سؤال</p>
                </section>

                <section className="bk-index">
                    <h2 className="bk-key-title">الفهرس</h2>
                    <ol className="bk-index-list">
                        {book.items.map((item, index) => (
                            <li key={index} className="bk-index-row">
                                <span className="bk-index-name">{item.title}</span>
                                <span className="bk-index-meta">{ar(item.questions.length)} سؤال</span>
                            </li>
                        ))}
                    </ol>
                </section>

                {chapters.map((item, chapterIndex) => (
                    <section key={chapterIndex} className="bk-chapter">
                        <h2 className="bk-chapter-title">
                            <span className="bk-chapter-n">{ar(chapterIndex + 1)}</span>
                            {item.title}
                        </h2>
                        <ol className="bk-questions">
                            {item.questions.map((question, questionIndex) => {
                                counter += 1;
                                answers.push({ n: counter, letter: letters[question.answer] || String(question.answer + 1) });
                                return (
                                    <li key={questionIndex} className="bk-question">
                                        <p className="bk-q-text">{question.text}</p>
                                        <ul className="bk-options">
                                            {question.options.map((option, optionIndex) => (
                                                <li key={optionIndex} className="bk-option">
                                                    <span className="bk-option-letter">{letters[optionIndex] || optionIndex + 1}</span>
                                                    <span>{option}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                ))}

                <section className="bk-key">
                    <h2 className="bk-key-title">مفتاح الإجابة</h2>
                    <ol className="bk-key-list">
                        {answers.map((row) => (
                            <li key={row.n} className="bk-key-row">
                                <span className="bk-key-n">{ar(row.n)}</span>
                                <span className="bk-key-a">{row.letter}</span>
                            </li>
                        ))}
                    </ol>
                </section>

                <footer className="bk-foot">
                    <span className="bk-foot-brand">دودة الكتب</span>
                    <span className="bk-foot-note">ملازم ومراجعات على مناهج وزارة التربية والتعليم</span>
                </footer>
            </article>
        </main>
    );
}
