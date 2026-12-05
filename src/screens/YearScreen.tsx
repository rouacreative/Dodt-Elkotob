import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ChevronEnd } from '../components/Icon';
import { ar } from '../lib/text';
import { banks } from '../data/banks';
import { PAPERS } from '../data/papers';
import type { Year } from '../data/curriculum';

export function YearScreen({ year, onHome, onBack, onSubject, onBooks, onExams }: {
    year: Year;
    onHome: () => void;
    onBack: () => void;
    onSubject: (id: string) => void;
    onBooks: () => void;
    onExams: (id: string) => void;
}) {
    const bankCount = (bankId?: string) => {
        const found = banks.filter((b) => b.id === bankId)[0];
        return found ? found.questions.length : 0;
    };
    const yearPapers = PAPERS.filter((paper) => paper.year === year.id);
    const paperSubjects: { name: string; count: number; ministry: number; ours: number }[] = [];
    yearPapers.forEach((paper) => {
        const found = paperSubjects.filter((item) => item.name === paper.subject)[0];
        if (found) {
            found.count += 1;
            if (paper.kind === 'ours') found.ours += 1; else found.ministry += 1;
        } else {
            paperSubjects.push({ name: paper.subject, count: 1, ministry: paper.kind === 'ours' ? 0 : 1, ours: paper.kind === 'ours' ? 1 : 0 });
        }
    });
    const yearQuestions = year.subjects.reduce((sum, item) => sum + bankCount(item.bankId), 0);
    return <SiteLayout
        head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />}
        trail={<Crumb onBack={onBack} items={[{ label: 'الرئيسية', onClick: onHome }, { label: year.name }]} />}
        foot={<SiteFoot onHome={onHome} onBooks={onBooks} />}
    >
        <header className="bwq-pagehead">
            <h1 className="bwq-h1">{year.name}</h1>
            <div className="bwq-headmeta">
                <span className="bwq-chipx is-solid">{ar(year.subjects.length)} مادة</span>
                {yearQuestions > 0 ? <span className="bwq-chipx">{ar(yearQuestions)} سؤال على المنهج</span> : null}
                {yearPapers.length > 0 ? <span className="bwq-chipx">{ar(yearPapers.length)} نموذج امتحان</span> : null}
            </div>
            <div className="bwq-actions bwq-pagehead-actions">
                <button type="button" className="bwq-big bwq-big-alt" onClick={onBooks}>كتب {year.name}</button>
            </div>
        </header>

        {paperSubjects.length > 0
            ? <section className="bwq-sec">
                <div className="bwq-sec-head">
                    <h2 className="bwq-sec-t">نماذج الامتحانات</h2>
                    <span className="bwq-sec-n">{ar(paperSubjects.length)} مادة</span>
                </div>
                <p className="bwq-sec-note">ورق الوزارة الرسمية ونماذج دودة الكتب اللي على نفس أسلوبها، كل مادة لوحدها.</p>
                <div className="bwq-quick">
                    {paperSubjects.map((item) => <button
                        key={`papers-${item.name}`}
                        type="button"
                        className="bwq-quick-item"
                        onClick={() => onExams(item.name)}
                    >
                        <span className="bwq-quick-name">{item.name}</span>
                        <span className="bwq-quick-n">{ar(item.count)} نماذج</span>
                    </button>)}
                </div>
            </section>
            : null}

        <section className="bwq-sec">
            <h2 className="bwq-sec-t">اختار المادة</h2>
            <div className="bwq-grid">
                {year.subjects.map((item) => {
                    const books = item.resources.filter((r) => r.kind === 'book').length;
                    const models = item.resources.filter((r) => r.kind === 'models').length;
                    const papers = yearPapers.filter((paper) => paper.subject === item.name).length;
                    return <button
                        key={item.id}
                        type="button"
                        className="bwq-card"
                        onClick={() => onSubject(item.id)}
                    >
                        <span className="bwq-card-body">
                            <span className="bwq-card-title">{item.name}</span>
                            <span className="bwq-card-meta">
                                {item.bankId
                                    ? <span className="bwq-chipx is-solid">{ar(bankCount(item.bankId))} سؤال</span>
                                    : <span className="bwq-chipx is-soft">{books > 0 ? 'كتاب الوزارة' : 'قريب'}</span>}
                                {papers > 0
                                    ? <span className="bwq-chipx is-gold">{ar(papers)} نماذج امتحانات</span>
                                    : models > 0
                                        ? <span className="bwq-chipx is-gold">{ar(models)} نماذج وزارة</span>
                                        : books > 1
                                            ? <span className="bwq-chipx">{ar(books)} كتب</span>
                                            : <span className="bwq-chipx">كتاب الطالب</span>}
                            </span>
                        </span>
                        <span className="bwq-chev"><ChevronEnd /></span>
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
                            className="bwq-card"
                            onClick={() => onSubject(paper.subject)}
                        >
                            <span className="bwq-card-body">
                                <span className="bwq-card-title">{paper.subject}</span>
                                <span className="bwq-card-meta">
                                    <span className="bwq-chipx is-solid">{ar(count)} نماذج</span>
                                    <span className="bwq-chipx">بإجابات دودة الكتب</span>
                                </span>
                            </span>
                            <span className="bwq-chev"><ChevronEnd /></span>
                        </button>;
                    })}
            </div>
        </section>
    </SiteLayout>;
}
