import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ar } from '../lib/text';
import { banks } from '../data/banks';
import { PAPERS } from '../data/papers';
import type { Year } from '../data/curriculum';

export function YearScreen({ year, onHome, onBack, onSubject, onBooks }: {
    year: Year;
    onHome: () => void;
    onBack: () => void;
    onSubject: (id: string) => void;
    onBooks: () => void;
}) {
    const bankCount = (bankId?: string) => {
        const found = banks.filter((b) => b.id === bankId)[0];
        return found ? found.questions.length : 0;
    };
    return <PageShell>
        <div className="bwq-home">
            <SiteHead onHome={onHome} />
            <Crumb title={year.name} onBack={onBack} />
            {year.officialLinks && year.officialLinks.length > 0
                ? <section className="bwq-sec">
                    <h2 className="bwq-sec-t">نماذج الوزارة</h2>
                    <div className="bwq-links">
                        {year.officialLinks.map((link) => <a
                            key={link.url}
                            className="bwq-link"
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <span>{link.label}</span>
                            <small>موقع الوزارة</small>
                        </a>)}
                    </div>
                </section>
                : null}
            <section className="bwq-sec">
                <button type="button" className="bwq-big bwq-big-alt" onClick={onBooks}>كتب {year.name}</button>
            </section>
            <section className="bwq-sec">
                <h2 className="bwq-sec-t">اختار المادة</h2>
                <div className="bwq-banks">
                    {year.subjects.map((item) => {
                        const books = item.resources.filter((r) => r.kind === 'book').length;
                        const models = item.resources.filter((r) => r.kind === 'models').length;
                        return <button
                            key={item.id}
                            type="button"
                            className="bwq-bank"
                            onClick={() => onSubject(item.id)}
                        >
                            <span className="bwq-bank-grade">{item.name}</span>
                            <span className="bwq-bank-row">
                                {item.bankId
                                    ? <span className="bwq-bank-count is-on">{ar(bankCount(item.bankId))} سؤال</span>
                                    : <span className="bwq-bank-count">{books > 0 ? 'كتاب الوزارة' : 'قريب'}</span>}
                                <span className="bwq-bank-sub">{models > 0 ? `${ar(models)} نماذج وزارة` : books > 1 ? `${ar(books)} كتب` : 'كتاب الطالب'}</span>
                            </span>
                        </button>;
                    })}
                    {PAPERS
                        .filter((paper) => paper.year === year.id && !year.subjects.some((sub) => sub.name === paper.subject))
                        .filter((paper, index, list) => list.findIndex((other) => other.subject === paper.subject) === index)
                        .map((paper) => {
                            const count = PAPERS.filter((other) => other.year === year.id && other.subject === paper.subject).length;
                            return <button
                                key={`extra-${paper.subject}`}
                                type="button"
                                className="bwq-bank"
                                onClick={() => onSubject(paper.subject)}
                            >
                                <span className="bwq-bank-grade">{paper.subject}</span>
                                <span className="bwq-bank-row">
                                    <span className="bwq-bank-count is-on">{ar(count)} نماذج</span>
                                    <span className="bwq-bank-sub">بإجابات دودة الكتب</span>
                                </span>
                            </button>;
                        })}
                </div>
            </section>
            <SiteFoot />
        </div>
    </PageShell>;
}
