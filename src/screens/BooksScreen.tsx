import { SiteLayout } from '../components/SiteLayout';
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
                    <span className="bwq-link-body">
                        <span className="bwq-link-t">{book.label}</span>
                        <small>{sizeLabel(book.url) ? `تحميل · ${sizeLabel(book.url)}` : 'تحميل'}</small>
                    </span>
                    <span className="bwq-link-tag">PDF</span>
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
    const bookCount = single
        ? single.subjects.reduce((sum, subject) => sum + subject.resources.filter((r) => r.kind === 'book').length, 0)
        : STAGES.reduce((sum, stage) => sum + stage.years.reduce((n, item) => n + item.subjects.reduce((m, subject) => m + subject.resources.filter((r) => r.kind === 'book').length, 0), 0), 0);
    return <SiteLayout
        head={<SiteHead variant="inner" onHome={onHome} />}
        trail={<Crumb
            onBack={onBack}
            items={single
                ? [{ label: 'الرئيسية', onClick: onHome }, { label: `كتب ${single.name}` }]
                : [{ label: 'الرئيسية', onClick: onHome }, { label: 'كتب المنهج' }]}
        />}
        foot={<SiteFoot onHome={onHome} />}
    >
        <header className="bwq-pagehead">
            <h1 className="bwq-h1">{single ? `كتب ${single.name} — الترم الأول` : 'كتب المنهج'}</h1>
            {single ? null : <p className="bwq-lede">كتب الوزارة — الترم الأول</p>}
            <div className="bwq-headmeta">
                <span className="bwq-chipx is-solid">{ar(bookCount)} كتاب</span>
            </div>
        </header>

        <section className="bwq-sec bwq-sec-flush">
            <p className="bwq-note-line">الكتب دي من مكتبة الوزارة الرسمية. الكتاب بيفتح في المتصفح وبينزّل على جهازك.</p>
            {single
                ? <BookList year={single} />
                : STAGES.map((stage) => <div key={stage.id} className="bwq-books-stage">
                    <h2 className="bwq-sec-t">{stage.name}</h2>
                    {stage.years.map((item) => <details key={item.id} className="bwq-books-year">
                        <summary>
                            <span className="bwq-stage-name">{item.name}</span>
                            <span className="bwq-sec-n">
                                {ar(item.subjects.filter((s) => s.resources.some((r) => r.kind === 'book')).length)} مادة
                            </span>
                        </summary>
                        <BookList year={item} />
                    </details>)}
                </div>)}
        </section>
    </SiteLayout>;
}
