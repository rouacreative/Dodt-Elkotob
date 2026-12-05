import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ar } from '../lib/text';
import { EXAM_SIZE, FULL_EXAM_SIZE, FULL_MINUTES, examVariants, groupLessons, paperMarks, paperMinutes } from '../lib/quiz';
import type { Bank, ModelPaper } from '../data/types';
import type { Subject } from '../data/curriculum';

export function SubjectScreen({ subject, subjectPapers, bank, onHome, onBack, onStudy, onExam, onFullExam, onPaper }: {
    subject?: Subject;
    subjectPapers: ModelPaper[];
    bank?: Bank;
    onHome: () => void;
    onBack: () => void;
    onStudy: (lesson: string | null) => void;
    onExam: (lesson: string | null) => void;
    onFullExam: () => void;
    onPaper: (id: string) => void;
}) {
    const books = subject ? subject.resources.filter((r) => r.kind === 'book') : [];
    const models = subject ? subject.resources.filter((r) => r.kind === 'models') : [];
    return <PageShell>
        <div className="bwq-home">
            <SiteHead onHome={onHome} />
            <Crumb title={subject ? subject.name : ''} onBack={onBack} />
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
                    : subjectPapers.length > 0
                        ? null
                        : <p className="bwq-note-line">الأسئلة قريبًا. لحد ما نخلّصها، تقدر تفتح كتاب الوزارة والنماذج الرسمية من تحت.</p>}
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
            {subjectPapers.length > 0
                ? <section className="bwq-sec">
                    <h2 className="bwq-sec-t">أسئلة نماذج الوزارة</h2>
                    <p className="bwq-note-line">النماذج الرسمية من الوزارة، والنماذج اللي مكتوب عليها «نموذج دودة الكتب» من إعدادنا على نفس الأسلوب. الإجابات والشرح دايمًا من دودة الكتب، مش منشورة من الوزارة.</p>
                    <div className="bwq-banks">
                        {subjectPapers.map((paper) => <button
                            key={paper.id}
                            type="button"
                            className="bwq-bank"
                            onClick={() => onPaper(paper.id)}
                        >
                            <span className="bwq-bank-grade">{paper.title}</span>
                            <span className="bwq-bank-row">
                                <span className="bwq-bank-count is-on">{ar(paper.questions.length)} سؤال</span>
                                <span className="bwq-bank-sub">{paper.kind === 'ours' ? 'نموذج دودة الكتب · ' : ''}{ar(paperMinutes(paper))} دقيقة · {ar(paperMarks(paper))} درجة محسوبة</span>
                            </span>
                        </button>)}
                    </div>
                    {subjectPapers.filter((p) => p.skipped).map((paper) => <p key={`${paper.id}-skip`} className="bwq-note-line bwq-note-src">{paper.title}: {paper.skipped}</p>)}
                    <div className="bwq-links">
                        {subjectPapers.map((paper) => <a key={`${paper.id}-src`} className="bwq-link" href={paper.sourceUrl} target="_blank" rel="noopener noreferrer">
                            <span>{paper.title} — ملف الوزارة</span>
                            <small>PDF</small>
                        </a>)}
                    </div>
                </section>
                : null}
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
                    <h2 className="bwq-sec-t">نماذج الوزارة</h2>
                    <div className="bwq-links">
                        {models.map((link) => <a key={link.url} className="bwq-link" href={link.url} target="_blank" rel="noopener noreferrer">
                            <span>{link.label}</span>
                            <small>PDF</small>
                        </a>)}
                    </div>
                </section>
                : null}
            <SiteFoot />
        </div>
    </PageShell>;
}
