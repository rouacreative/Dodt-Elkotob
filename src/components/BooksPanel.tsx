// قسم «الكتب»: المدرس بيجمع ملازمه في كتاب واحد، والكتاب بيطلع غلاف + فهرس + الفصول.
import React from 'react';
import { ar } from '../lib/text';
import { bookletsApi, booksApi, type BookletRow, type BookRow } from '../exams/api';

export function BooksPanel() {
    const [books, setBooks] = React.useState<BookRow[] | null>(null);
    const [booklets, setBooklets] = React.useState<BookletRow[]>([]);
    const [title, setTitle] = React.useState('');
    const [picked, setPicked] = React.useState<string[]>([]);
    const [busy, setBusy] = React.useState('');
    const [error, setError] = React.useState('');
    const [notice, setNotice] = React.useState('');

    const load = React.useCallback(() => {
        void Promise.all([booksApi.list(), bookletsApi.list()])
            .then(([bookData, bookletData]) => {
                setBooks(bookData.books);
                setBooklets(bookletData.booklets);
            })
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب كتبك'));
    }, []);

    React.useEffect(() => { load(); }, [load]);

    const toggle = (id: string) => {
        setPicked((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
    };

    const create = async () => {
        setBusy('create');
        setError('');
        setNotice('');
        try {
            const data = await booksApi.create({ title: title.trim(), bookletIds: picked });
            setNotice(`اتعمل الكتاب «${data.book.title}» فيه ${ar(data.book.chapters)} فصل و${ar(data.book.questions)} سؤال.`);
            setTitle('');
            setPicked([]);
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نعمل الكتاب');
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

    const total = booklets.filter((booklet) => picked.includes(booklet.id)).reduce((sum, booklet) => sum + booklet.count, 0);

    return (
        <>
            <section className="tsh-block">
                <h2 className="tsh-block-title">كتاب جديد</h2>
                <p className="tsh-soon-text">اختار ملزماتك بالترتيب اللي تحبه، وهنجمعهم في كتاب بغلاف وفهرس وفصول.</p>

                <div className="tsh-form">
                    <label className="tsh-field">
                        <span className="tsh-label">اسم الكتاب</span>
                        <input
                            className="tsh-input"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="مثال: مراجعة العلوم — الترم الأول"
                        />
                    </label>

                    <div className="tsh-field">
                        <span className="tsh-label">الملازم ({ar(picked.length)} مختارة · {ar(total)} سؤال)</span>
                        {booklets.length === 0 ? (
                            <p className="tsh-soon-text">مفيش ملازم لسه. اعمل ملزمة الأول من قسم الملازم.</p>
                        ) : (
                            <ul className="tsh-pick">
                                {booklets.map((booklet) => (
                                    <li key={booklet.id} className="tsh-pick-row">
                                        <label className="tsh-pick-label">
                                            <input
                                                type="checkbox"
                                                checked={picked.includes(booklet.id)}
                                                onChange={() => toggle(booklet.id)}
                                            />
                                            <span className="tsh-pick-name">{booklet.title}</span>
                                        </label>
                                        <span className="tsh-pick-meta">
                                            {ar(booklet.count)} سؤال · {booklet.status === 'published' ? 'منشورة' : 'مسودة'}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <button
                        type="button"
                        className="tsh-btn is-primary"
                        disabled={busy === 'create' || !picked.length || title.trim().length < 2}
                        onClick={() => { void create(); }}
                    >
                        {busy === 'create' ? 'بنجمع الكتاب…' : 'اعمل الكتاب'}
                    </button>
                </div>

                {notice ? <p className="tsh-note is-ok">{notice}</p> : null}
                {error ? <p className="tsh-note is-err">{error}</p> : null}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">كتبي</h2>
                <p className="tsh-soon-text">
                    {books === null ? 'بنحمّل…' : books.length ? `${ar(books.length)} كتاب` : 'لسه مفيش كتب. اعمل أول واحد من فوق.'}
                </p>
                {books && books.length ? (
                    <ul className="tsh-students">
                        {books.map((book) => (
                            <li key={book.id} className="tsh-student tsh-booklet">
                                <span className="tsh-student-name">{book.title}</span>
                                <span className="tsh-student-meta">
                                    {ar(book.chapters)} فصل · {ar(book.questions)} سؤال
                                </span>
                                <span className="tsh-booklet-actions">
                                    <span className={`tsh-chip ${book.status === 'published' ? 'is-live' : 'is-draft'}`}>
                                        {book.status === 'published' ? 'منشور' : 'مسودة'}
                                    </span>
                                    <a className="tsh-btn" href={`/books/${book.id}/print`} target="_blank" rel="noreferrer">طباعة / PDF</a>
                                    <button
                                        type="button"
                                        className="tsh-btn"
                                        disabled={busy === `st-${book.id}`}
                                        onClick={() => {
                                            void run(
                                                `st-${book.id}`,
                                                () => booksApi.setStatus(book.id, book.status !== 'published'),
                                                book.status === 'published' ? 'الكتاب رجع مسودة.' : 'الكتاب بقى منشور.',
                                            );
                                        }}
                                    >
                                        {book.status === 'published' ? 'رجّعه مسودة' : 'انشره'}
                                    </button>
                                    <button
                                        type="button"
                                        className="tsh-btn is-danger"
                                        disabled={busy === `del-${book.id}`}
                                        onClick={() => { void run(`del-${book.id}`, () => booksApi.remove(book.id), 'اتحذف الكتاب.'); }}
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
