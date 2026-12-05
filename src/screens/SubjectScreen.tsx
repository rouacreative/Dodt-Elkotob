import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ar } from '../lib/text';
import { EXAM_SIZE, FULL_EXAM_SIZE, FULL_MINUTES, examVariants, groupLessons, paperMarks, paperMinutes } from '../lib/quiz';
import type { Bank, ModelPaper } from '../data/types';
import type { Subject } from '../data/curriculum';

export type SubjectTab = 'lessons' | 'exams' | 'books';

function PaperCard({ paper, onPaper }: { paper: ModelPaper; onPaper: (id: string) => void }) {
    const ours = paper.kind === 'ours';
    return <button type="button" className="bwq-paper" onClick={() => onPaper(paper.id)}>
        <span className="bwq-paper-head">
            <span className="bwq-paper-title">{paper.title}</span>
            <span className={ours ? 'bwq-chip is-ours' : 'bwq-chip is-gov'}>{ours ? 'إعداد دودة الكتب' : 'ورقة وزارة'}</span>
        </span>
        <span className="bwq-paper-meta">
            <span className="bwq-paper-n">{ar(paper.questions.length)} سؤال</span>
            <span>{ar(paperMinutes(paper))} دقيقة</span>
            <span>{ar(paperMarks(paper))} درجة</span>
        </span>
    </button>;
}

export function SubjectScreen({ subject, subjectPapers, bank, tab, onTab, onHome, onBack, onStudy, onExam, onFullExam, onPaper, onBooks }: {
    subject?: Subject;
    subjectPapers: ModelPaper[];
    bank?: Bank;
    tab: SubjectTab;
    onTab: (tab: SubjectTab) => void;
    onHome: () => void;
    onBack: () => void;
    onStudy: (lesson: string | null) => void;
    onExam: (lesson: string | null) => void;
    onFullExam: () => void;
    onPaper: (id: string) => void;
    onBooks: () => void;
}) {
    const books = subject ? subject.resources.filter((r) => r.kind === 'book') : [];
    const models = subject ? subject.resources.filter((r) => r.kind === 'models') : [];
    const ministryPapers = subjectPapers.filter((p) => p.kind !== 'ours');
    const ourPapers = subjectPapers.filter((p) => p.kind === 'ours');
    const pdfLinks = subjectPapers.filter((p) => p.sourceUrl);
    const hasExams = subjectPapers.length > 0;
    const hasBooks = books.length > 0 || models.length > 0;
    return <PageShell>
        <div className="bwq-home">
            <SiteHead onHome={onHome} />
            <Crumb title={subject ? subject.name : ''} onBack={onBack} />
            <nav className="bwq-tabs" aria-label="أقسام المادة">
                {bank
                    ? <button type="button" className={tab === 'lessons' ? 'bwq-tab is-on' : 'bwq-tab'} onClick={() => onTab('lessons')}>
                        الدروس <span className="bwq-tab-n">{ar(bank.questions.length)}</span>
                    </button>
                    : null}
                {hasExams
                    ? <button type="button" className={tab === 'exams' ? 'bwq-tab is-on' : 'bwq-tab'} onClick={() => onTab('exams')}>
                        نماذج الامتحانات <span className="bwq-tab-n">{ar(subjectPapers.length)}</span>
                    </button>
                    : null}
                {hasBooks
                    ? <button type="button" className={tab === 'books' ? 'bwq-tab is-on' : 'bwq-tab'} onClick={() => onTab('books')}>
                        الكتب
                    </button>
                    : null}
            </nav>
            {tab === 'lessons'
                ? <>
                    <section className="bwq-sec">
                        <div className="bwq-terms">
                            <span className="bwq-term is-on">الترم الأول</span>
                            <span className="bwq-term">الترم الثاني — قريبًا</span>
                        </div>
                        {bank
                            ? <>
                                <button type="button" className="bwq-big bwq-big-main" onClick={() => onStudy(null)}>ذاكر كل الدروس</button>
                                <button type="button" className="bwq-big bwq-big-alt" onClick={() => onExam(null)}>امتحان {ar(EXAM_SIZE)} من كل الدروس</button>
                                <p className="bwq-note-line">{ar(bank.questions.length)} سؤال على المنهج. الإجابات والشروح من إعداد دودة الكتب، مش منشورة من الوزارة.</p>
                            </>
                            : <p className="bwq-note-line">الأسئلة قريبًا. لحد ما نخلّصها، تقدر تفتح نماذج الامتحانات أو كتاب الوزارة من التابات فوق.</p>}
                    </section>
                    {bank
                        ? groupLessons(bank).map((group) => <section className="bwq-sec" key={group.unit}>
                            <h2 className="bwq-sec-t">{group.unit}</h2>
                            <div className="bwq-lessons">
                                {group.lessons.map((item) => <div className="bwq-lesson" key={item.key}>
                                    <div className="bwq-lesson-name">{item.lesson}</div>
                                    <div className="bwq-lesson-row">
                                        <span className="bwq-bank-count is-on">{ar(item.count)} سؤال</span>
                                        <button type="button" className="bwq-mini" onClick={() => onStudy(item.key)}>ذاكر</button>
                                        <button type="button" className="bwq-mini bwq-mini-alt" onClick={() => onExam(item.key)}>امتحان {ar(Math.min(EXAM_SIZE, item.count))}</button>
                                    </div>
                                </div>)}
                            </div>
                        </section>)
                        : null}
                    {bank
                        ? <section className="bwq-sec">
                            <h2 className="bwq-sec-t">امتحان شامل على الترم</h2>
                            <p className="bwq-note-line">{ar(FULL_EXAM_SIZE)} سؤال مختلط من كل الدروس، بمؤقت {ar(FULL_MINUTES)} دقيقة، وبعدها درجتك ومراجعة كل سؤال.</p>
                            <div className="bwq-lessons">
                                {Array.from({ length: examVariants(bank.questions.length) }, (_, i) => i + 1).map((v) => <div className="bwq-lesson" key={`full-${v}`}>
                                    <div className="bwq-lesson-name">نسخة {ar(v)}</div>
                                    <div className="bwq-lesson-row">
                                        <span className="bwq-bank-count is-on">{ar(FULL_EXAM_SIZE)} سؤال</span>
                                        <span className="bwq-bank-sub">{ar(FULL_MINUTES)} دقيقة</span>
                                        <button type="button" className="bwq-mini bwq-mini-alt" onClick={onFullExam}>ابدأ</button>
                                    </div>
                                </div>)}
                            </div>
                        </section>
                        : null}
                </>
                : null}
            {tab === 'exams'
                ? <>
                    <section className="bwq-sec">
                        <p className="bwq-note-line">الأسئلة هنا بترتيب الورقة الأصلية. الإجابات والشروح من إعداد دودة الكتب، مش منشورة من الوزارة.</p>
                    </section>
                    {ministryPapers.length > 0
                        ? <section className="bwq-sec">
                            <h2 className="bwq-sec-t">نماذج الوزارة الرسمية</h2>
                            <p className="bwq-note-line">ورق الوزارة نفسه، بنفس ترتيب الأسئلة والدرجات.</p>
                            <div className="bwq-papers">
                                {ministryPapers.map((paper) => <PaperCard key={paper.id} paper={paper} onPaper={onPaper} />)}
                            </div>
                        </section>
                        : null}
                    {ourPapers.length > 0
                        ? <section className="bwq-sec">
                            <h2 className="bwq-sec-t">نماذج دودة الكتب (بأسلوب الوزارة)</h2>
                            <p className="bwq-note-line">أسئلة كتبناها على نفس شكل ورقة الوزارة وعدد أسئلتها، بشرح لكل سؤال.</p>
                            <div className="bwq-papers">
                                {ourPapers.map((paper) => <PaperCard key={paper.id} paper={paper} onPaper={onPaper} />)}
                            </div>
                        </section>
                        : null}
                    {subjectPapers.filter((p) => p.skipped).map((paper) => <section className="bwq-sec" key={`${paper.id}-skip`}>
                        <p className="bwq-note-line bwq-note-src">{paper.title}: {paper.skipped}</p>
                    </section>)}
                    {pdfLinks.length > 0
                        ? <section className="bwq-sec">
                            <h2 className="bwq-sec-t">ملفات الوزارة الأصلية (PDF)</h2>
                            <div className="bwq-links">
                                {pdfLinks.map((paper) => <a key={`${paper.id}-src`} className="bwq-link" href={paper.sourceUrl} target="_blank" rel="noopener noreferrer">
                                    <span>{paper.title} — ملف الوزارة</span>
                                    <small>PDF</small>
                                </a>)}
                            </div>
                        </section>
                        : null}
                </>
                : null}
            {tab === 'books'
                ? <>
                    {books.length > 0
                        ? <section className="bwq-sec">
                            <h2 className="bwq-sec-t">كتاب الوزارة</h2>
                            <div className="bwq-links">
                                {books.map((link) => <a key={link.url} className="bwq-link" href={link.url} target="_blank" rel="noopener noreferrer">
                                    <span>{link.label}</span>
                                    <small>PDF</small>
                                </a>)}
                            </div>
                        </section>
                        : null}
                    {models.length > 0
                        ? <section className="bwq-sec">
                            <h2 className="bwq-sec-t">نماذج الوزارة (ملفات)</h2>
                            <div className="bwq-links">
                                {models.map((link) => <a key={link.url} className="bwq-link" href={link.url} target="_blank" rel="noopener noreferrer">
                                    <span>{link.label}</span>
                                    <small>PDF</small>
                                </a>)}
                            </div>
                        </section>
                        : null}
                    <section className="bwq-sec">
                        <button type="button" className="bwq-big bwq-big-alt" onClick={onBooks}>كل كتب الصف</button>
                    </section>
                </>
                : null}
            <SiteFoot />
        </div>
    </PageShell>;
}
