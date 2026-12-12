import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ChevronEnd } from '../components/Icon';
import { ar } from '../lib/text';
import { banks } from '../data/banks';
import { PAPER_META } from '../data/papers';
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
        return found ? found.total : 0;
    };
    const yearPapers = PAPER_META.filter((paper) => paper.year === year.id);
    const paperSubjects: { name: string; count: number; ministry: number; ours: number }[] = [];
    yearPapers.forEach((paper) => {
        // مواد «مواد أخرى» ليها قسم لوحدها تحت، فمش بتتكرر في قائمة النماذج فوق.
        if (!year.subjects.some((sub) => sub.name === paper.subject)) return;
        const found = paperSubjects.filter((item) => item.name === paper.subject)[0];
        if (found) {
            found.count += 1;
            if (paper.kind === 'ours') found.ours += 1; else found.ministry += 1;
        } else {
            paperSubjects.push({ name: paper.subject, count: 1, ministry: paper.kind === 'ours' ? 0 : 1, ours: paper.kind === 'ours' ? 1 : 0 });
        }
    });
    // بنوك التوقعات مش منهج رسمي: ليها قسم لوحدها ومش داخلة في عدّاد أسئلة الصف.
    const officialSubjects = year.subjects.filter((item) => !item.predictions);
    const predictionSubjects = year.subjects.filter((item) => item.predictions);
    const yearQuestions = officialSubjects.reduce((sum, item) => sum + bankCount(item.bankId), 0);
    // مواد بتتدرس فعلًا في المدارس بس مش من مواد المنهج الأساسية: بتظهر في قسم لوحده «مواد أخرى».
    const otherNames: string[] = [];
    const pushOther = (name: string) => {
        if (!name) return;
        if (year.subjects.some((sub) => sub.name === name)) return;
        if (otherNames.indexOf(name) >= 0) return;
        otherNames.push(name);
    };
    (year.extraSubjects || []).forEach(pushOther);
    yearPapers.forEach((paper) => pushOther(paper.subject));
    const otherSubjects = otherNames
        .map((name) => ({ name, count: yearPapers.filter((paper) => paper.subject === name).length }))
        .filter((item) => item.count > 0);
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
                {officialSubjects.map((item) => {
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
            </div>
        </section>

        {predictionSubjects.length > 0
            ? <section className="bwq-sec">
                <div className="bwq-sec-head">
                    <h2 className="bwq-sec-t">توقعات الامتحان</h2>
                    <span className="bwq-sec-n">{ar(predictionSubjects.length)} بنك</span>
                </div>
                <p className="bwq-sec-note">أسئلة متوقعة من فيديوهات مراجعة على يوتيوب. مش أسئلة وزارية ومش جزء من المنهج، ومحسوبة لوحدها.</p>
                <div className="bwq-grid">
                    {predictionSubjects.map((item) => {
                        const meta = banks.filter((row) => row.id === item.bankId)[0];
                        return <button
                            key={item.id}
                            type="button"
                            className="bwq-card is-pred"
                            onClick={() => onSubject(item.id)}
                        >
                            <span className="bwq-card-body">
                                <span className="bwq-card-title">
                                    <span className="bwq-chipx is-pred">توقعات</span>
                                    {item.name}
                                </span>
                                <span className="bwq-card-meta">
                                    <span className="bwq-chipx is-solid">{ar(bankCount(item.bankId))} سؤال متوقع</span>
                                    {meta && meta.channel ? <span className="bwq-chipx is-soft">من فيديو {meta.channel}</span> : null}
                                </span>
                                <span className="bwq-pred-note">مش أسئلة وزارية{meta && meta.channel ? ' — من فيديو ' + meta.channel : ''}</span>
                            </span>
                            <span className="bwq-chev"><ChevronEnd /></span>
                        </button>;
                    })}
                </div>
            </section>
            : null}

        {otherSubjects.length > 0
            ? <section className="bwq-sec">
                <div className="bwq-sec-head">
                    <h2 className="bwq-sec-t">مواد أخرى</h2>
                    <span className="bwq-sec-n">{ar(otherSubjects.length)} مادة</span>
                </div>
                <p className="bwq-sec-note">مواد وامتحانات بتتدرس فعلًا في مدارس تانية. عندها نماذج امتحانات من إعداد دودة الكتب، وباقي عليها بنك الأسئلة.</p>
                <div className="bwq-grid">
                    {otherSubjects.map((item) => <button
                        key={`other-${item.name}`}
                        type="button"
                        className="bwq-card"
                        onClick={() => onExams(item.name)}
                    >
                        <span className="bwq-card-body">
                            <span className="bwq-card-title">{item.name}</span>
                            <span className="bwq-card-meta">
                                <span className="bwq-chipx is-gold">{ar(item.count)} نماذج امتحانات</span>
                            </span>
                        </span>
                        <span className="bwq-chev"><ChevronEnd /></span>
                    </button>)}
                </div>
            </section>
            : null}
    </SiteLayout>;
}
