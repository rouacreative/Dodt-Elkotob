import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import { BOOK_SIZES } from '../data/bookSizes';
import type { Year } from '../data/curriculum';

// كتب الوزارة: صف ← مادة ← ترم، وكل النسخ المتعددة بتظهر في نفس صفحة المادة.
// الكتاب بيفتح في المتصفح وبينزّل من نفس اللينك الرسمي.

function sizeLabel(url: string): string {
    const mb = BOOK_SIZES[url];
    return mb ? `${ar(mb)} م.ب` : '';
}

function BookList({ year }: { year: Year }) {
    const subjects = year.subjects
        .map((subject) => ({ subject, books: subject.resources.filter((r) => r.kind === 'book') }))
        .filter((row) => row.books.length > 0);
    return <div className="bwq-books">
        {subjects.map(({ subject, books }) => <div key={subject.id} className="bwq-book-sub">
            <p className="bwq-book-subname">{subject.name} <span className="bwq-book-term">الترم الأول</span></p>
            <div className="bwq-links">
                {books.map((book) => <a
                    key={book.url}
                    className="bwq-link"
                    href={book.url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <span>{book.label}</span>
                    <small>{sizeLabel(book.url) ? `تحميل · ${sizeLabel(book.url)}` : 'تحميل'}</small>
                </a>)}
            </div>
        </div>)}
    </div>;
}

export function BooksScreen({ onHome, onBack, year }: {
    onHome: () => void;
    onBack: () => void;
    year?: Year;
}) {
    const single = year;
    return <PageShell>
        <div className="bwq-home">
            <SiteHead onHome={onHome} />
            <Crumb title={single ? `كتب ${single.name}` : 'كتب المنهج'} onBack={onBack} />
            <section className="bwq-sec">
                <h2 className="bwq-sec-t">{single ? `كتب ${single.name} — الترم الأول` : 'كتب الوزارة — الترم الأول'}</h2>
                <p className="bwq-note-line">الكتب دي من مكتبة الوزارة الرسمية. الكتاب بيفتح في المتصفح وبينزّل على جهازك.</p>
                {single
                    ? <BookList year={single} />
                    : STAGES.map((stage) => <div key={stage.id} className="bwq-books-stage">
                        <h3 className="bwq-sec-t">{stage.name}</h3>
                        {stage.years.map((item) => <details key={item.id} className="bwq-books-year">
                            <summary>
                                <span className="bwq-bank-grade">{item.name}</span>
                                <span className="bwq-bank-sub">
                                    {ar(item.subjects.filter((s) => s.resources.some((r) => r.kind === 'book')).length)} مادة
                                </span>
                            </summary>
                            <BookList year={item} />
                        </details>)}
                    </div>)}
            </section>
            <SiteFoot />
        </div>
    </PageShell>;
}
