import { useState } from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ar, arLessons } from '../lib/text';
import { EXAM_SIZE, FULL_EXAM_SIZE, FULL_MINUTES, LESSON_EXAM_SIZE, examVariants, groupLessons, paperMarks } from '../lib/quiz';
import { PAPER_HEADERS } from '../data/papers/examInfo';
import { paperEstimateMinutes } from '../lib/quiz';
import { subjectSections } from '../data/subjectSections';
import type { Bank, ModelPaper } from '../data/types';
import type { Subject } from '../data/curriculum';
import { absoluteUrl, copyText, lessonPath } from '../lib/routes';
import { LessonMeter, SubjectProgressCard } from '../components/ProgressUI';
import { trainingFor } from '../data/training';

export type SubjectTab = 'lessons' | 'exams' | 'books' | 'training';

// كارت النموذج: المصدر، العنوان، وتلات أرقام الطالب بيدور عليها (أسئلة / وقت / درجة).
function PaperCard({ paper, onPaper }: { paper: ModelPaper; onPaper: (id: string) => void }) {
    const ours = paper.kind === 'ours';
    const header = PAPER_HEADERS[paper.id];
    const minutes = paper.minutes || (header ? header.minutes : undefined);
    const auto = paperMarks(paper);
    const secTotal = (paper.sections || []).reduce((sum, sec) => sum + (sec.marks || 0), 0);
    // مجموع الأقسام هو إجمالي الورقة بس لو مش أقل من المحسوب آليًا؛ أقل منه معناه إن الترويسة ناقصة
    const printed = secTotal > 0 && secTotal >= auto ? secTotal : 0;
    return <button type="button" className={ours ? 'ex-pcard is-ours' : 'ex-pcard is-gov'} onClick={() => onPaper(paper.id)}>
        <span className="ex-pcard-top">
            <span className="ex-pcard-title">{paper.title}</span>
            <span className={ours ? 'ex-chip is-ours' : 'ex-chip is-gov'}>{ours ? 'إعداد دودة الكتب' : 'ورقة وزارة'}</span>
        </span>
        <span className="ex-pcard-stats">
            <span className="ex-stat"><b>{ar(paper.questions.length)}</b> سؤال</span>
            {minutes ? <span className="ex-stat"><b>{ar(minutes)}</b> دقيقة</span> : <span className="ex-stat is-none"><b>{ar(paperEstimateMinutes(paper))}</b> دقيقة تقديرية</span>}
            {printed > 0
                ? <span className="ex-stat"><b>{ar(printed)}</b> درجة الورقة</span>
                : <span className="ex-stat"><b>{ar(auto)}</b> درجة محسوبة</span>}
            {printed > 0 && auto > 0 && auto !== printed ? <span className="ex-stat"><b>{ar(auto)}</b> محسوبة آليًا</span> : null}
            {printed > 0 && auto === 0 ? <span className="ex-stat is-none">كلها مقالية بتتصحح يدويًا</span> : null}
        </span>
        {minutes ? null : <span className="ex-pcard-timenote">الورقة نفسها مش مذكورة فيها مدة. المؤقت هنا تقديري على عدد الأسئلة، ومكتوب على الشاشة إنه تقدير.</span>}
        <span className="ex-pcard-cta">ابدأ النموذج<span aria-hidden="true">‹</span></span>
    </button>;
}

export function SubjectScreen({ subject, yearId, yearName, subjectPapers, bank, tab, onTab, onHome, onBack, onStudy, onExam, onFullExam, onPaper, onBooks, onTraining }: {
    subject?: Subject;
    yearId: string;
    yearName?: string;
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
    onTraining: (lesson: string | null) => void;
}) {
    const books = subject ? subject.resources.filter((r) => r.kind === 'book') : [];
    const models = subject ? subject.resources.filter((r) => r.kind === 'models') : [];
    const ministryPapers = subjectPapers.filter((p) => p.kind !== 'ours');
    const ourPapers = subjectPapers.filter((p) => p.kind === 'ours');
    const pdfLinks = subjectPapers.filter((p) => p.sourceUrl && p.kind !== 'ours');
    const specLinks = subjectPapers.filter((p) => p.sourceUrl && p.kind === 'ours');
    const skippedPapers = subjectPapers.filter((p) => p.skipped);
    // زرار نسخ رابط الدرس: الرابط بيفتح الدرس نفسه على طول.
    const [copied, setCopied] = useState('');
    const copyLesson = async (key: string) => {
        const ok = await copyText(absoluteUrl(lessonPath(yearId, subject ? subject.id : '', key)));
        setCopied(ok ? 'اتنسخ رابط الدرس ✓' : 'مش قادر أنسخ الرابط');
        window.setTimeout(() => setCopied(''), 1800);
    };
    // أقسام المادة: قسم لكل بنك. مادة من غير أقسام بتفضل زي ما هي.
    const sections = subjectSections(yearId, subject ? subject.name : '');
    // الأوراق الموقوفة (مفيش كتاب طالب) مش بتتحسب كنماذج جاهزة.
    const readyPapers = subjectPapers.filter((p) => !p.skipped);
    const hasExams = readyPapers.length > 0;
    const hasBooks = books.length > 0 || models.length > 0;
    // بنك التدريب: أسئلة مولّدة من كتاب الطالب، منفصلة عن بنك المنهج وعن عدّاده.
    const training = bank ? trainingFor(bank.id) : [];
    const trainingTotal = training.reduce((n, set) => n + set.questions.length, 0);
    const trainingLessons = (() => {
        const map = new Map<string, { unit: string; lesson: string; count: number }>();
        training.forEach((set) => set.questions.forEach((q) => {
            const key = `${q.unit || ''}||${q.lesson}`;
            const row = map.get(key) || { unit: q.unit || set.unit, lesson: q.lesson, count: 0 };
            row.count += 1;
            map.set(key, row);
        }));
        return Array.from(map.entries()).map((entry) => ({ key: entry[0], unit: entry[1].unit, lesson: entry[1].lesson, count: entry[1].count }));
    })();
    const trainingUnits = Array.from(new Set(trainingLessons.map((item) => item.unit)));
    // اسم الوحدة المطبوع في الكتاب لو البنك معرّفه في جدول units — المفتاح بيفضل زي ما هو.
    const unitOfficial = new Map((bank && bank.units ? bank.units : []).map((row) => [row.unit, row.official]));
    // عدد وحدات التدريب بنحسبه من البنك نفسه، مش مكتوب في النص.
    const trainingUnitsPhrase = trainingUnits.length === 1 ? "وحدة واحدة"
        : trainingUnits.length === 2 ? "وحدتين"
            : trainingUnits.length <= 10 ? `${ar(trainingUnits.length)} وحدات`
                : `${ar(trainingUnits.length)} وحدة`;
    // التوقعات جاية من فيديوهات مراجعة مش من كتاب الطالب، فالنص لازم يفرّق.
    const hasPredictions = training.some((set) => set.questions.some((q) => q.source === 'predictions'));
    const hasBookTraining = training.some((set) => set.questions.some((q) => q.source !== 'predictions'));
    const trainingLabel = hasPredictions && hasBookTraining ? 'تدريب وتوقعات'
        : hasPredictions ? 'توقعات من فيديوهات مراجعة'
            : 'تدريب مولّدين من كتاب الطالب';
    const tabButton = (id: SubjectTab, label: string, count?: number) => <button
        type="button"
        className={tab === id ? 'bwq-tab is-on' : 'bwq-tab'}
        aria-pressed={tab === id}
        onClick={() => onTab(id)}
    >
        {label}
        {count === undefined ? null : <span className="bwq-tab-n">{ar(count)}</span>}
    </button>;
    return <SiteLayout
        head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />}
        trail={<Crumb
            onBack={onBack}
            items={[
                { label: 'الرئيسية', onClick: onHome },
                { label: yearName || 'الصف', onClick: onBack },
                { label: subject ? subject.name : '' },
            ]}
        />}
        foot={<SiteFoot onHome={onHome} onBooks={onBooks} />}
    >
        <header className="bwq-pagehead">
            <h1 className="bwq-h1">{subject ? subject.name : ''}</h1>
            <div className="bwq-headmeta">
                {bank && bank.kind === 'predictions' ? <span className="bwq-chipx is-pred">توقعات</span> : null}
                {bank ? <span className="bwq-chipx is-solid">{ar(bank.questions.length)} سؤال{bank.kind === 'predictions' ? ' متوقع' : ' على المنهج'}</span> : null}
                {hasExams ? <span className="bwq-chipx is-gold">{ar(readyPapers.length)} نموذج امتحان</span> : null}
                {hasBooks ? <span className="bwq-chipx">{ar(books.length + models.length)} ملف من الوزارة</span> : null}
            </div>
        </header>

        {bank && bank.kind === 'predictions'
            ? <div className="ex-pred-banner">
                <p className="ex-pred-banner-h"><span className="bwq-chipx is-pred">توقعات</span>أسئلة متوقعة، مش أسئلة وزارية</p>
                <p className="ex-pred-banner-note">
                    دي أسئلة اتقالت في فيديوهات مراجعة على يوتيوب، وصياغتها من كلام المعلم نفسه. مش جزء من كتاب الوزارة ومش امتحان رسمي،
                    والاختيارات الغلط حواليها اتضافت عشان تبقى سؤال اختيار من متعدد.
                </p>
                {(bank.videos || []).length > 0
                    ? <div className="ex-pred-videos">
                        {(bank.videos || []).map((video) => <a
                            key={video.url + (video.scope || '')}
                            className="ex-pred-video"
                            href={video.url}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <span className="ex-pred-video-t">{video.title || video.url}</span>
                            <span className="ex-pred-video-m">
                                {video.channel || 'يوتيوب'}{video.duration ? ' · ' + video.duration : ''}{video.scope ? ' · ' + video.scope : ''}
                            </span>
                        </a>)}
                    </div>
                    : null}
            </div>
            : null}

        <div className="bwq-tabsbar">
            <nav className="bwq-tabs" aria-label="أقسام المادة">
                {bank ? tabButton('lessons', 'الدروس', bank.questions.length) : null}
                {bank && bank.kind === 'predictions' ? null : tabButton('exams', 'نماذج الامتحانات', hasExams ? readyPapers.length : undefined)}
                {trainingTotal ? tabButton('training', 'تدريب', trainingTotal) : null}
                {hasBooks ? tabButton('books', 'الكتب') : null}
            </nav>
        </div>

        {tab === 'lessons'
            ? <>
                <section className="bwq-sec bwq-sec-flush">
                    <div className="bwq-terms">
                        <span className="bwq-term is-on">الترم الأول</span>
                        <span className="bwq-term is-soon">الترم الثاني — قريبًا</span>
                    </div>
                    {sections && bank
                        ? <div className="bwq-sec-head">
                            <h2 className="bwq-sec-t">{sections[0].title}</h2>
                            <span className="bwq-sec-n">{ar(bank.questions.length)} سؤال</span>
                        </div>
                        : null}
                    {bank
                        ? <>
                            <SubjectProgressCard bankId={bank.id} lessonKeys={groupLessons(bank).flatMap((group) => group.lessons.map((lesson) => lesson.key))} />
                            <div className="bwq-actions">
                                <button type="button" className="bwq-big bwq-big-main" onClick={() => onStudy(null)}>ذاكر كل الدروس</button>
                                <button type="button" className="bwq-big bwq-big-alt" onClick={() => onExam(null)}>امتحان {ar(EXAM_SIZE)} أسئلة من كل الدروس</button>
                            </div>
                            <p className="bwq-sec-note">{ar(bank.questions.length)} سؤال على المنهج. الإجابات والشروح من إعداد دودة الكتب، مش منشورة من الوزارة.</p>
                        </>
                        : <p className="bwq-note-line">{sections && sections[0] && sections[0].note ? sections[0].note : 'الأسئلة قريبًا. لحد ما نخلّصها، تقدر تفتح نماذج الامتحانات أو كتاب الوزارة من التابات فوق.'}</p>}
                </section>

                {bank
                    ? groupLessons(bank).map((group) => <section className="bwq-sec" key={group.unit}>
                        <div className="bwq-sec-head">
                            <h2 className="bwq-sec-t">{group.official || group.unit}</h2>
                            <span className="bwq-sec-n">{arLessons(group.lessons.length)}</span>
                        </div>
                        <div className="bwq-lessons">
                            {group.lessons.map((item) => <div className={`bwq-lesson${item.count ? '' : ' is-empty'}`} key={item.key}>
                                <div className="bwq-lesson-name">{item.official || item.lesson}</div>
                                {item.count ? <LessonMeter bankId={bank.id} lessonKey={item.key} /> : null}
                                <div className="bwq-lesson-row">
                                    {item.count
                                        ? <>
                                            <span className="bwq-chipx is-solid">{ar(item.count)} سؤال</span>
                                            <button type="button" className="bwq-mini" onClick={() => onStudy(item.key)}>ذاكر</button>
                                            <button type="button" className="bwq-mini is-alt" onClick={() => onExam(item.key)}>امتحان {ar(Math.min(LESSON_EXAM_SIZE, item.count))}</button>
                                            <button type="button" className="bwq-mini is-link" aria-label={`انسخ رابط ${item.lesson}`} onClick={() => copyLesson(item.key)}>رابط</button>
                                        </>
                                        : <span className="bwq-chipx">الأسئلة قريبًا</span>}
                                </div>
                            </div>)}
                        </div>
                    </section>)
                    : null}

                {sections && sections[1]
                    ? <section className="bwq-sec is-soon">
                        <div className="bwq-sec-head">
                            <h2 className="bwq-sec-t">{sections[1].title}</h2>
                            <span className="bwq-sec-n">قريبًا</span>
                        </div>
                        <p className="bwq-sec-note">{sections[1].note}</p>
                    </section>
                    : null}

                {bank && bank.kind !== 'predictions'
                    ? <section className="bwq-sec">
                        <div className="bwq-sec-head">
                            <h2 className="bwq-sec-t">امتحان شامل على الترم</h2>
                            <span className="bwq-sec-n">{ar(FULL_EXAM_SIZE)} سؤال · {ar(FULL_MINUTES)} دقيقة</span>
                        </div>
                        <p className="bwq-sec-note">{ar(FULL_EXAM_SIZE)} سؤال مختلط من كل الدروس، بمؤقت {ar(FULL_MINUTES)} دقيقة، وبعدها درجتك ومراجعة كل سؤال.</p>
                        <div className="bwq-lessons">
                            {Array.from({ length: examVariants(bank.questions.length) }, (_, i) => i + 1).map((v) => <div className="bwq-lesson" key={`full-${v}`}>
                                <div className="bwq-lesson-name">نسخة {ar(v)}</div>
                                <div className="bwq-lesson-row">
                                    <span className="bwq-chipx is-solid">{ar(FULL_EXAM_SIZE)} سؤال</span>
                                    <span className="bwq-chipx">{ar(FULL_MINUTES)} دقيقة</span>
                                    <button type="button" className="bwq-mini is-alt" onClick={onFullExam}>ابدأ</button>
                                </div>
                            </div>)}
                        </div>
                    </section>
                    : null}
            </>
            : null}

        {tab === 'training'
            ? <section className="bwq-sec bwq-sec-flush">
                <div className="bwq-sec-head">
                    <h2 className="bwq-sec-t">تدريب</h2>
                    <span className="bwq-sec-n">{ar(trainingTotal)} سؤال</span>
                </div>
                <p className="bwq-sec-note">{ar(trainingTotal)} سؤال {trainingLabel}، في {trainingUnitsPhrase}. دول زيادة على {ar(bank ? bank.questions.length : 0)} سؤال المنهج، ومش داخلين في عدّادهم.</p>
                {trainingUnits.map((unit) => <div className="bwq-sec" key={`tr-${unit}`}>
                    <div className="bwq-sec-head">
                        <h2 className="bwq-sec-t">{unitOfficial.get(unit) || unit}</h2>
                        <span className="bwq-sec-n">{arLessons(trainingLessons.filter((item) => item.unit === unit).length)}</span>
                    </div>
                    <div className="bwq-lessons">
                        {trainingLessons.filter((item) => item.unit === unit).map((item) => <div className="bwq-lesson" key={item.key}>
                            <div className="bwq-lesson-name">{item.lesson}</div>
                            <LessonMeter bankId={bank ? bank.id : ''} lessonKey={`training:${item.key}`} />
                            <div className="bwq-lesson-row">
                                <span className="bwq-chipx is-solid">{ar(item.count)} سؤال تدريب</span>
                                <button type="button" className="bwq-mini" onClick={() => onTraining(item.key)}>ذاكر التدريب</button>
                            </div>
                        </div>)}
                    </div>
                </div>)}
                <div className="bwq-actions">
                    <button type="button" className="bwq-big bwq-big-main" onClick={() => onTraining(null)}>ذاكر كل أسئلة التدريب</button>
                </div>
            </section>
            : null}

        {tab === 'exams'
            ? <div className="ex-exams">
                {subjectPapers.length === 0
                    ? <section className="bwq-sec">
                        <div className="bwq-sec-head">
                            <h2 className="bwq-sec-t">نماذج الامتحانات</h2>
                            <span className="bwq-sec-n">لسه فاضية</span>
                        </div>
                        <p className="bwq-sec-note">لسه مفيش نماذج امتحانات لمادة {subject ? subject.name : 'دي'}. بننشر كل ورقة وزارة لوحدها، بترتيب أسئلتها وبإجابة وشرح لكل سؤال، ودي لسه بتتجمّع.</p>
                        <p className="bwq-note-line">تقدر تذاكر من تاب الدروس، أو تفتح كتاب الوزارة من تاب الكتب.</p>
                    </section>
                    : null}
                {subjectPapers.length > 0
                    ? <p className="ex-intro">الأسئلة هنا بترتيب الورقة الأصلية. الإجابات والشروح من إعداد دودة الكتب، مش منشورة من الوزارة.</p>
                    : null}
                {ministryPapers.length > 0
                    ? <section className="ex-group">
                        <h2 className="bwq-sec-t">نماذج الوزارة الرسمية <span className="ex-badge">{ar(ministryPapers.length)}</span></h2>
                        <p className="ex-group-sub">ورق الوزارة نفسه، بنفس ترتيب الأسئلة والدرجات.</p>
                        <div className="ex-pcards">
                            {ministryPapers.map((paper) => <PaperCard key={paper.id} paper={paper} onPaper={onPaper} />)}
                        </div>
                    </section>
                    : null}
                {ourPapers.length > 0
                    ? <section className="ex-group">
                        <h2 className="bwq-sec-t">نماذج دودة الكتب (بأسلوب الوزارة) <span className="ex-badge">{ar(ourPapers.length)}</span></h2>
                        <p className="ex-group-sub">أسئلة كتبناها على نفس شكل ورقة الوزارة وعدد أسئلتها، بشرح لكل سؤال.</p>
                        <div className="ex-pcards">
                            {ourPapers.map((paper) => <PaperCard key={paper.id} paper={paper} onPaper={onPaper} />)}
                        </div>
                    </section>
                    : null}
                {skippedPapers.length > 0
                    ? <details className="ex-missing">
                        <summary>
                            <span className="ex-missing-h">تفاصيل الناقص <span className="ex-badge">{ar(skippedPapers.length)}</span></span>
                            <span className="ex-missing-x" aria-hidden="true">▾</span>
                        </summary>
                        <ul className="ex-missing-list">
                            {skippedPapers.map((paper) => <li key={`${paper.id}-skip`}>
                                <b>{paper.title}</b>
                                <p>{paper.skipped}</p>
                            </li>)}
                        </ul>
                    </details>
                    : null}
                {specLinks.length > 0
                    ? <section className="bwq-sec">
                        <h2 className="bwq-sec-t">مصدر المواصفة على موقع الوزارة</h2>
                        <div className="bwq-links">
                            {specLinks.map((paper) => <a key={`${paper.id}-spec`} className="bwq-link" href={paper.sourceUrl} target="_blank" rel="noopener noreferrer">
                                <span className="bwq-link-tag">صفحة</span>
                                <span className="bwq-link-body">
                                    <span className="bwq-link-t">{paper.title} — صفحة مواصفات الوزارة، والورقة نفسها من إعداد دودة الكتب</span>
                                </span>
                            </a>)}
                        </div>
                    </section>
                    : null}
                {pdfLinks.length > 0
                    ? <section className="bwq-sec">
                        <h2 className="bwq-sec-t">ملفات الوزارة الأصلية (PDF)</h2>
                        <div className="bwq-links">
                            {pdfLinks.map((paper) => <a key={`${paper.id}-src`} className="bwq-link" href={paper.sourceUrl} target="_blank" rel="noopener noreferrer">
                                <span className="bwq-link-tag">PDF</span>
                                <span className="bwq-link-body">
                                    <span className="bwq-link-t">{paper.title} — ملف الوزارة</span>
                                </span>
                            </a>)}
                        </div>
                    </section>
                    : null}
            </div>
            : null}

        {tab === 'books'
            ? <>
                <section className="bwq-sec bwq-sec-flush">
                    <div className="bwq-sec-head">
                        <h2 className="bwq-sec-t">كتب وملفات المادة</h2>
                        <span className="bwq-sec-n">{ar(books.length + models.length)} ملف</span>
                    </div>
                    <div className="bwq-links">
                        {books.concat(models).map((link) => <a key={link.url} className="bwq-link" href={link.url} target="_blank" rel="noopener noreferrer">
                            <span className="bwq-link-body">
                                <span className="bwq-link-t">{link.label}</span>
                                <small>{link.kind === 'book' ? 'كتاب' : 'نموذج'} · PDF</small>
                            </span>
                            <span className="bwq-link-tag">PDF</span>
                        </a>)}
                    </div>
                </section>
                <section className="bwq-sec">
                    <button type="button" className="bwq-big bwq-big-alt" onClick={onBooks}>كل كتب الصف</button>
                </section>
            </>
            : null}

        {copied ? <p className="bwq-copied" role="status">{copied}</p> : null}
    </SiteLayout>;
}
