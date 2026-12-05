import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ar } from '../lib/text';
import { EXAM_SIZE } from '../lib/quiz';
import type { ModelPaper } from '../data/types';
import type { Subject } from '../data/curriculum';

export function SubjectScreen({ subject, subjectPapers, onHome, onBack, onStudy, onExam, onPaper }: {
    subject?: Subject;
    subjectPapers: ModelPaper[];
    onHome: () => void;
    onBack: () => void;
    onStudy: () => void;
    onExam: () => void;
    onPaper: (id: string) => void;
}) {
    const books = subject ? subject.resources.filter((r) => r.kind === 'book') : [];
    const models = subject ? subject.resources.filter((r) => r.kind === 'models') : [];
    return <PageShell>
        <div className="bwq-home">
            <SiteHead onHome={onHome} />
            <Crumb title={subject ? subject.name : ''} onBack={onBack} />
            <section className="bwq-sec">
                {subject && subject.bankId
                    ? <>
                        <button type="button" className="bwq-big bwq-big-main" onClick={onStudy}>ذاكر بالأسئلة</button>
                        <button type="button" className="bwq-big bwq-big-alt" onClick={onExam}>امتحان {ar(EXAM_SIZE)} أسئلة</button>
                    </>
                    : subjectPapers.length > 0
                        ? null
                        : <p className="bwq-note-line">الأسئلة قريبًا. لحد ما نخلّصها، تقدر تفتح كتاب الوزارة والنماذج الرسمية من تحت.</p>}
            </section>
            {subjectPapers.length > 0
                ? <section className="bwq-sec">
                    <h2 className="bwq-sec-t">أسئلة نماذج الوزارة</h2>
                    <p className="bwq-note-line">الأسئلة دي من نماذج الوزارة الرسمية. الإجابات والشرح من دودة الكتب، مش منشورة من الوزارة.</p>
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
                                <span className="bwq-bank-sub">بإجابات دودة الكتب</span>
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
