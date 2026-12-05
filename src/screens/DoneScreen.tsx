import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { ZoomFig } from '../components/ZoomFig';
import { fmt, ar } from '../lib/text';
import type { QuizQ } from '../lib/quiz';
import { paperMarks, paperMinutes } from '../lib/quiz';
import type { ModelPaper } from '../data/types';

// نتيجة امتحان نموذج وزارة: الدرجة على الأسئلة المحسوبة، ومراجعة كل سؤال بإجابته.
export function PaperDoneScreen({ queue, answers, paper, onHome, onBack, onRetry }: {
    queue: QuizQ[];
    answers: Record<string, number>;
    paper?: ModelPaper;
    onHome: () => void;
    onBack: () => void;
    onRetry: () => void;
}) {
    const scoredList = queue.filter((q) => q.scored !== false);
    const right = scoredList.filter((q) => answers[q.id] === q.answer).length;
    const earned = scoredList.filter((q) => answers[q.id] === q.answer).reduce((sum, q) => sum + (q.marks === undefined ? 1 : q.marks), 0);
    const total = paper ? paperMarks(paper) : scoredList.length;
    const minutes = paper ? paperMinutes(paper) : 30;
    const declaredTime = paper && paper.minutes ? `${ar(paper.minutes)} دقيقة (من ترويسة الورقة)` : `${ar(minutes)} دقيقة (الزمن مش مذكور في الورقة، فده مؤقت الموقع)`;
    return <PageShell>
        <div className="bwq-shell">
            <SiteHead onHome={onHome} />
            <div className="bwq-quizrow">
                <button type="button" className="bwq-back-sm" onClick={onBack}>رجوع</button>
                <span className="bwq-count-sm">{paper ? paper.title : ''}</span>
            </div>
            <div className="bwq-done">
                <p className="bwq-done-label">خلّصت النموذج</p>
                <p className="bwq-done-score">درجتك {ar(earned)} من {ar(total)}</p>
                <p className="bwq-done-sub">جاوبت {ar(right)} صح من {ar(scoredList.length)} سؤال</p>
                <p className="bwq-done-sub">الدرجة دي محسوبة على الأسئلة المنشورة عندنا، مش الدرجة الرسمية للورقة</p>
                <p className="bwq-done-sub">الزمن: {declaredTime}</p>
                {paper && paper.sections && paper.sections.length ? <p className="bwq-done-sub">توزيع الدرجات في الورقة: {paper.sections.map((sec) => sec.marks ? `${sec.title} (${ar(sec.marks)} لكل سؤال)` : sec.title).join(' · ')}</p> : null}
                {paper && paper.note ? <p className="bwq-done-sub">{paper.note}</p> : null}
                {scoredList.length < queue.length ? <p className="bwq-done-sub">فيه {ar(queue.length - scoredList.length)} سؤال مش محسوب فى الدرجة</p> : null}
            </div>
            <main className="bwq-dmain">
                <p className="bwq-srcband">{paper && paper.kind === 'ours'
                    ? 'نموذج من إعداد دودة الكتب على أسلوب الوزارة · الإجابات والشرح من دودة الكتب'
                    : 'الإجابات والشرح من دودة الكتب، مش منشورة من الوزارة'}</p>
                <div className="bwq-review bwq-scroll">
                    {queue.map((q, i) => <div key={q.id} className="bwq-review-item">
                        {q.image ? <ZoomFig src={q.image} small /> : null}
                        <p className="bwq-review-q"><span className="bwq-review-n">{ar(i + 1)}</span>{fmt(q.text)}</p>
                        <p className="bwq-review-right">الصح: <span dir="ltr">{q.options[q.answer]}</span></p>
                        {q.explain ? <p className="bwq-fb-e">{fmt(q.explain)}</p> : null}
                        <p className="bwq-fb-by">{q.scored === false ? 'إجابة دودة الكتب · السؤال ده مش محسوب فى الدرجة' : 'إجابة دودة الكتب'}</p>
                    </div>)}
                </div>
            </main>
            <footer className="bwq-qfoot">
                <button type="button" className="bwq-big bwq-big-main" onClick={onRetry}>حل تاني</button>
                <button type="button" className="bwq-big bwq-big-alt" onClick={onBack}>رجوع للمادة</button>
                <p className="bwq-footline"><b>دودة الكتب</b><span>أسئلة على المنهج</span></p>
            </footer>
        </div>
    </PageShell>;
}

// نتيجة المذاكرة أو الامتحان على بنك أسئلة المنهج.
export function DoneScreen({ queue, answers, onHome, onBack, onRetry }: {
    queue: QuizQ[];
    answers: Record<string, number>;
    onHome: () => void;
    onBack: () => void;
    onRetry: () => void;
}) {
    const right = queue.filter((q) => answers[q.id] === q.answer).length;
    const missed = queue.filter((q) => answers[q.id] !== q.answer);
    return <PageShell>
        <div className="bwq-shell">
            <SiteHead onHome={onHome} />
            <div className="bwq-quizrow">
                <button type="button" className="bwq-back-sm" onClick={onBack}>رجوع</button>
                <span className="bwq-count-sm">{ar(queue.length)} أسئلة</span>
            </div>
            <div className="bwq-done">
                <p className="bwq-done-label">خلّصت</p>
                <p className="bwq-done-score">جاوبت {ar(right)} صح من {ar(queue.length)}</p>
            </div>
            <main className="bwq-dmain">
                {missed.length > 0 ? <div className="bwq-review bwq-scroll">
                    <p className="bwq-dmain-t">الأسئلة اللي محتاجة مراجعة</p>
                    {missed.map((q, i) => <div key={q.id} className="bwq-review-item">
                        {q.image ? <ZoomFig src={q.image} small /> : null}
                        <p className="bwq-review-q"><span className="bwq-review-n">{ar(i + 1)}</span>{fmt(q.text)}</p>
                        <p className="bwq-review-right">الصح: <span dir="ltr">{q.options[q.answer]}</span></p>
                    </div>)}
                </div> : <p className="bwq-sub">كله صح، برافو 👏</p>}
            </main>
            <footer className="bwq-qfoot">
                <button type="button" className="bwq-big bwq-big-main" onClick={onRetry}>من الأول تاني</button>
                <button type="button" className="bwq-big bwq-big-alt" onClick={onBack}>رجوع للمادة</button>
                <p className="bwq-footline"><b>دودة الكتب</b><span>أسئلة على المنهج</span></p>
            </footer>
        </div>
    </PageShell>;
}
