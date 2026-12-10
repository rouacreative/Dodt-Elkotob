import { useEffect, useRef, useState } from 'react';
import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { ZoomFig } from '../components/ZoomFig';
import { fmt, fmtBlocks, fmtMixed, mixedDir, ar } from '../lib/text';
import { gradeTraining, trainingCorrectText, trainingAnswerText, type TrainingAnswerValue } from '../lib/training';
import type { Question } from '../data/types';
import type { QuizQ } from '../lib/quiz';
import { paperMarks, paperTime, markingLoaded, paperPrintedTotal, paperOpenMarks } from '../lib/quiz';
import type { ModelPaper } from '../data/types';
import type { Attempt } from '../lib/attempts';
import { fingerprint, loadAttempts, recordAttempt } from '../lib/attempts';
import { loadDraft } from '../lib/drafts';

type Status = 'right' | 'wrong' | 'empty' | 'none';

const STATUS_LABEL: Record<Status, string> = {
    right: 'صح',
    wrong: 'غلط',
    empty: 'مش جاوبت',
    none: 'مش محسوب',
};

// سؤال mrq: الاختيارين الصح بيتخزنوا كبت-ماسك، والمقارنة على الماسك كامل.
function mrqMaskOf(q: QuizQ): number | null {
    const list = (q as unknown as { answers?: number[] | null }).answers;
    return list && list.length > 1 ? list.reduce((m, i) => m | (1 << i), 0) : null;
}

function mrqEarned(q: QuizQ, chosen: number | undefined): number {
    const mask = mrqMaskOf(q);
    if (mask === null) return 0;
    const pick = chosen || 0;
    let hits = 0;
    for (let b = 0; b < 8; b += 1) if ((pick & (1 << b)) !== 0 && (mask & (1 << b)) !== 0) hits += 1;
    const total = q.marks === undefined ? 1 : q.marks;
    const list = (q as unknown as { answers?: number[] | null }).answers || [];
    const per = total / (list.length || 1);
    return Math.min(total, per * hits);
}

function statusOf(q: QuizQ, chosen: number | undefined, tValue?: TrainingAnswerValue): Status {
    if ((q as Question).training) return tValue === undefined ? 'empty' : (gradeTraining(q as Question, tValue) ? 'right' : 'wrong');
    if (q.answer < 0 && mrqMaskOf(q) === null) return 'none';
    const mask = mrqMaskOf(q);
    if (mask !== null) return (chosen || 0) === mask ? 'right' : 'wrong';
    if (chosen === undefined) return 'empty';
    return chosen === q.answer ? 'right' : 'wrong';
}

// دايرة الدرجة: النسبة في دايرة واحدة تبان من أول نظرة، بدل سطر أرقام.
function ScoreRing({ pct }: { pct: number }) {
    const radius = 42;
    const circumference = 2 * Math.PI * radius;
    return <div className="ex-ring-wrap">
        <svg className="ex-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="ex-ring-track" cx="50" cy="50" r={radius} />
            <circle
                className="ex-ring-bar"
                cx="50" cy="50" r={radius}
                style={{ strokeDasharray: circumference, strokeDashoffset: circumference * (1 - pct / 100) }}
            />
        </svg>
        <span className="ex-ring-t">{pct === 0 ? <b className="is-zero">صفر</b> : <b>{ar(pct)}</b>}<i>٪</i></span>
    </div>;
}

// المقارنة باللي قبلها: بنقرا المحاولات القديمة الأول، وبعدين نسجّل المحاولة دي مرة واحدة.
function useAttempt(examKey: string | undefined, pct: number, right: number, total: number, queue: QuizQ[]) {
    const [prev, setPrev] = useState<Attempt[]>([]);
    const [cur, setCur] = useState<Attempt | null>(null);
    const saved = useRef(false);
    useEffect(() => {
        if (!examKey || saved.current) return;
        saved.current = true;
        const fp = fingerprint(queue.map((q) => q.id));
        const before = loadAttempts(examKey);
        const attempt: Attempt = { pct, right, total, at: Date.now(), fp };
        recordAttempt(examKey, attempt);
        setPrev(before);
        setCur(attempt);
    }, [examKey, pct, right, total, queue]);
    return { prev, cur };
}

// الشريط ده بيظهر من المحاولة التانية بس: النسبة الماية هي العنوان، والفرق جنبها.
function AttemptStrip({ prev, cur }: { prev: Attempt[]; cur: Attempt | null }) {
    if (!cur || prev.length === 0) return null;
    const last = prev[prev.length - 1];
    const diff = cur.pct - last.pct;
    const diffText = diff === 0 ? 'زي اللي فاتت' : `${diff > 0 ? '+' : '−'}${ar(Math.abs(diff))}`;
    const history = prev.concat([cur]).slice(-5).reverse();
    return <section className="ex-att">
        <p className="ex-att-row">
            <span className="ex-att-k">اللي فاتت</span><b>{ar(last.pct)}٪</b>
            <span className="ex-att-k">دلوقتي</span><b className="ex-att-now">{ar(cur.pct)}٪</b>
            <span className={diff > 0 ? 'ex-att-d is-up' : diff < 0 ? 'ex-att-d is-down' : 'ex-att-d'}>{diffText}</span>
        </p>
        {last.fp !== cur.fp
            ? <p className="ex-att-note">أسئلة المرة دي مش نفس أسئلة المرة اللي فاتت، فالفرق بين النسبتين مش مقارنة عادلة.</p>
            : null}
        <ol className="ex-att-list">
            {history.map((a) => <li key={`${a.at}-${a.pct}`}>
                <span>{new Date(a.at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'numeric' })}</span>
                <b>{ar(a.pct)}٪</b>
            </li>)}
        </ol>
    </section>;
}

function AnswerLine({ kind, label, text }: { kind: 'right' | 'wrong' | 'none'; label: string; text: string }) {
    return <p className={`ex-ans is-${kind}`}>
        <span className="ex-ans-k" aria-hidden="true">{kind === 'right' ? '✓' : kind === 'wrong' ? '✕' : '·'}</span>
        <span className="ex-ans-l">{label}</span>
        <span className="ex-ans-t" dir={dirOf(text)}>{fmt(text)}</span>
    </p>;
}

function ReviewItem({ q, chosen, n, sec, tValue }: { q: QuizQ; chosen: number | undefined; n: number; sec?: string; tValue?: TrainingAnswerValue }) {
    const status = statusOf(q, chosen, tValue);
    const mask = mrqMaskOf(q);
    // mrq: الاختيارين محفوظين كبت-ماسك في نفس الحقل، فبنفك الماسك ونعرض الاختيارات المختارة.
    const mrqPicked = mask === null ? [] : (((q as unknown as { answers?: number[] | null }).answers) || [])
        .filter((i) => ((chosen || 0) & (1 << i)) !== 0)
        .map((i) => q.options[i]);
    const chosenText = (q as Question).training
        ? trainingAnswerText(q as Question, tValue)
        : chosen === undefined ? ''
            : mask !== null ? mrqPicked.join(' و ')
                : q.options[chosen];
    const rightText = (q as Question).training
        ? trainingCorrectText(q as Question)
        : q.answer >= 0 ? q.options[q.answer] : (mask !== null ? String(q.modelAnswer || '') : '');
    // إجابة الطالب في السؤال المقالي محفوظة على جهازه، وبتتعرض جنب الإجابة النموذجية.
    const draft = q.modelAnswer && mask === null ? loadDraft(q.id) : '';
    return <article className={`ex-ritem is-${status}`}>
        <header className="ex-ritem-h">
            <span className="ex-ritem-n">{ar(n)}</span>
            {sec ? <span className="ex-ritem-sec">{sec}</span> : null}
            <span className={`ex-pill is-${status}`}>{q.modelAnswer && mask === null ? 'مقالي' : STATUS_LABEL[status]}</span>
        </header>
        {q.image ? <ZoomFig src={q.image} small /> : null}
        {q.text ? <div className="ex-ritem-q">{fmtBlocks(q.text)}</div> : null}
        {status === 'right' ? <AnswerLine kind="right" label="إجابتك" text={chosenText} /> : null}
        {status === 'wrong' ? <>
            <AnswerLine kind="wrong" label="إجابتك" text={chosenText} />
            <AnswerLine kind="right" label="الصح" text={rightText} />
        </> : null}
        {status === 'empty' ? <AnswerLine kind="right" label="الصح" text={rightText} /> : null}
        {status === 'none' && !q.modelAnswer ? <p className="ex-ans is-none"><span className="ex-ans-l">الإجابة مش منشورة عندنا</span></p> : null}
        {q.modelAnswer
            ? <>
                <div className="ex-why is-mine"><span className="ex-why-l">إجابتك</span>{draft.trim() ? fmt(draft) : 'مكتبتش إجابة في السؤال ده'}</div>
                {q.provisional ? <div className="ex-why is-prov"><span className="ex-why-l">ملاحظة</span>إجابة نموذجية مبدئية — تحتاج مراجعة مدرس</div> : null}
                <div className="ex-why"><span className="ex-why-l">الإجابة النموذجية</span><span className="ex-why-t" dir={mixedDir(q.modelAnswer)}>{fmtMixed(q.modelAnswer)}</span></div>
            </>
            : null}
        {q.explain ? <p className="ex-why"><span className="ex-why-l">الشرح</span>{q.section ? <span className="ex-why-t" dir={mixedDir(q.explain)}>{fmtMixed(q.explain)}</span> : fmt(q.explain)}</p> : null}
        {q.paperKind
            ? <p className="ex-by">إجابة دودة الكتب{q.scored === false ? ' · السؤال ده مش محسوب في الدرجة' : ''}</p>
            : null}
    </article>;
}

// قايمة المراجعة: الكل أو الغلط بس، وكل سؤال بإجابته الصح والشرح.
function ReviewList({ queue, answers, trainingValues }: { queue: QuizQ[]; answers: Record<string, number>; trainingValues?: Record<string, TrainingAnswerValue> }) {
    const tAt = (id: string) => (trainingValues ? trainingValues[id] : undefined);
    const [filter, setFilter] = useState<'all' | 'wrong'>('all');
    const wrongCount = queue.filter((q) => {
        const status = statusOf(q, answers[q.id], tAt(q.id));
        return status === 'wrong' || status === 'empty';
    }).length;
    // الأوراق المجمعة بترقّم الأسئلة من جديد داخل كل مادة، فبنعرض رقم الورقة نفسه
    // مع اسم القسم بدل الرقم المتصل؛ البنوك والأوراق العادية زي ما هي.
    const perSection = new Set(queue.map((q) => q.n)).size < queue.length;
    const shown = filter === 'wrong'
        ? queue.filter((q) => {
            const status = statusOf(q, answers[q.id], tAt(q.id));
            return status === 'wrong' || status === 'empty';
        })
        : queue;
    return <section className="ex-review">
        <div className="ex-filter" role="group" aria-label="تصفية المراجعة">
            <button
                type="button"
                className={filter === 'all' ? 'ex-filter-b is-on' : 'ex-filter-b'}
                aria-pressed={filter === 'all'}
                onClick={() => setFilter('all')}
            >كل الأسئلة <span>{ar(queue.length)}</span></button>
            <button
                type="button"
                className={filter === 'wrong' ? 'ex-filter-b is-on' : 'ex-filter-b'}
                aria-pressed={filter === 'wrong'}
                disabled={wrongCount === 0}
                onClick={() => setFilter('wrong')}
            >اللي غلطت فيه <span>{ar(wrongCount)}</span></button>
        </div>
        {shown.length === 0
            ? <p className="ex-empty">كله صح، برافو 👏</p>
            : <div className="ex-review-list">
                {shown.map((q) => <ReviewItem
                    key={q.id}
                    q={q}
                    chosen={answers[q.id]}
                    tValue={tAt(q.id)}
                    n={perSection && q.n ? q.n : queue.indexOf(q) + 1}
                    sec={perSection ? q.section : undefined}
                />)}
            </div>}
    </section>;
}

// نص فيه حروف عربية بيتقرأ من اليمين؛ نص أرقام ورموز بس (زي ١/٢) لازم يتقرأ من الشمال،
// وإلا الكسر بيتقلب على الشاشة (٥/١ يظهر ١/٥).
const AR_LETTERS = /[\u0621-\u0652]/;
function dirOf(text: string): 'rtl' | 'ltr' {
    return AR_LETTERS.test(text) ? 'rtl' : 'ltr';
}

// نتيجة امتحان نموذج وزارة: الدرجة على الأسئلة المحسوبة، ومراجعة كل سؤال بإجابته.
export function PaperDoneScreen({ queue, answers, paper, onHome, onBack, onRetry, timedOut }: {
    queue: QuizQ[];
    answers: Record<string, number>;
    paper?: ModelPaper;
    onHome: () => void;
    onBack: () => void;
    onRetry: () => void;
    // امتحان الدرس في آخر الأسئلة: بيظهر بس في جلسة درس لها امتحان.
    onExam?: () => void;
    // الوقت خلص والطالب لسه في النص: النتيجة مش نهائية، ولازم تتقال كده
    timedOut?: boolean;
}) {
    const scoredList = queue.filter((q) => q.scored !== false);
    // بند mrq بيتحسب «صح» لما الطالب يختار الاختيارين الصح بالظبط (الماسك كامل).
    const right = scoredList.filter((q) => {
        const mask = mrqMaskOf(q);
        if (mask !== null) return (answers[q.id] || 0) === mask;
        return answers[q.id] === q.answer;
    }).length;
    const earned = scoredList.reduce((sum, q) => {
        if (mrqMaskOf(q) !== null) return sum + mrqEarned(q, answers[q.id]);
        return sum + (answers[q.id] === q.answer ? (q.marks === undefined ? 1 : q.marks) : 0);
    }, 0);
    const total = paper ? paperMarks(paper) : scoredList.length;
    const paperClock = paper ? paperTime(paper) : undefined;
    const minutes = paperClock ? paperClock.minutes : 30;
    const pct = total > 0 ? Math.round((earned / total) * 100) : 0;
    const attempt = useAttempt(paper ? `paper:${paper.id}` : undefined, pct, earned, total, queue);
    const declaredMinutes = minutes < 1 ? 'أقل من دقيقة' : `${ar(minutes)} دقيقة`;
    const minutesNote = paperClock && paperClock.source === 'paper'
        ? 'من ترويسة الورقة'
        : (paperClock && paperClock.source === 'none' ? 'الورقة مش مذكورة فيها مدة' : 'مدة تقديرية على عدد الأسئلة');
    // ورقة من غير درجات معلنة: بنعرض عدد الإجابات الصح بدل أي درجة.
    const noMarks = !paper || !(paper.questions || []).some((q) => typeof q.marks === 'number');
    const unscoredCount = queue.length - scoredList.length;
    const openList = queue.filter((q) => q.scored === false);
    const openCount = openList.length;
    const openMarks = paper ? paperOpenMarks(paper) : openList.reduce((sum, q) => sum + (q.marks || 0), 0);
    const printedTotal = paper ? paperPrintedTotal(paper) : total;
    // الأسئلة اللي الطالب ماوصلش يجاوبها لما الوقت خلص.
    const missed = timedOut ? queue.filter((q) => answers[q.id] === undefined) : [];
    const reached = queue.length - missed.length;
    const missedNums = missed.map((q, i) => Number(q.n) || i + 1);
    const missedFrom = missedNums.length ? missedNums[0] : 0;
    const missedTo = missedNums.length ? missedNums[missedNums.length - 1] : 0;
    const missedContiguous = missedNums.every((n, i) => i === 0 || n === missedNums[i - 1] + 1);
    const marking = paper ? (markingLoaded(paper) && !noMarks) : true;
    return <PageShell>
        <div className="bwq-shell bwq-exam">
            <SiteHead onHome={onHome} />
            <div className="ex-wrap">
                <div className="ex-top">
                    <button type="button" className="bwq-back-sm" onClick={onBack}>رجوع</button>
                    <span className="ex-top-t">{paper ? paper.title : ''}</span>
                </div>
                {timedOut
                    ? <section className="ex-timeup">
                        <p className="ex-timeup-h">خلص وقت الورقة</p>
                        <p className="ex-timeup-b">
                            {reached === 0
                                ? <>{`ماوصلتش ولا سؤال من ${ar(queue.length)}`}{missedContiguous && missedFrom === 1 ? `، من أول سؤال لسؤال ${ar(missedTo)}` : ''}.</>
                                : <>
                                    {`وصلت لـ${ar(reached)} سؤال من ${ar(queue.length)}`}
                                    {missed.length > 0
                                        ? (missedContiguous
                                            ? (missedFrom === 1
                                                ? <>، وفيه {ar(missed.length)} سؤال ماوصلتلهمش، من أول سؤال لسؤال {ar(missedTo)}.</>
                                                : <>، وفيه {ar(missed.length)} سؤال ماوصلتلهمش، من سؤال {ar(missedFrom)} لسؤال {ar(missedTo)}.</>)
                                            : <>، وفيه {ar(missed.length)} سؤال ماوصلتلهمش.</>)
                                        : <>، ووصلت لكل الأسئلة.</>}
                                </>}
                        </p>
                        <p className="ex-timeup-b">الأسئلة اللي ماوصلتهاش محسوبة صفر، فالدرجة اللي تحت درجة على اللي جاوبته — مش نتيجتك النهائية في الورقة.</p>
                    </section>
                    : null}
                {marking
                    ? <section className="ex-score">
                        <ScoreRing pct={pct} />
                        <div className="ex-score-txt">
                            <p className="ex-score-label">{timedOut ? 'درجتك على الأسئلة اللي جاوبتها' : (openCount > 0 ? 'درجتك في الأسئلة المصححة آليًا' : 'درجتك')}</p>
                            <p className="ex-score-big">{earned === 0 ? 'صفر' : ar(earned)} <span>من {ar(total)}</span></p>
                            <p className="ex-score-sub">{right === 0
                                ? `ما جاوبتش ولا سؤال صح من أصل ${ar(scoredList.length)} سؤال اختيار من متعدد`
                                : `جاوبت ${ar(right)} صح من أصل ${ar(scoredList.length)} سؤال اختيار من متعدد`}</p>
                            {openCount > 0
                                ? <p className="ex-score-sub">وفيه {ar(openCount)} سؤالًا مقاليًا ({ar(openMarks)} درجة) بيتصحح يدويًا، وإجمالي الورقة {ar(printedTotal)} درجة</p>
                                : null}
                        </div>
                    </section>
                    : <section className="ex-score is-unloaded">
                        <div className="ex-score-txt">
                            <p className="ex-score-label">{noMarks ? 'إجاباتك الصح' : 'درجات الورقة مش محمّلة'}</p>
                            <p className="ex-score-sub">{noMarks
                                ? `${ar(right)} من ${ar(scoredList.length)} سؤال. الورقة الرسمية مش منشورة فيها درجات، فمفيش درجة إجمالية.`
                                : `الورقة فيها قسم بدرجتين للسؤال، ودرجات الأسئلة لسه مش متسجّلة، فمش بنحسب درجة عشان ماتطلعش ناقصة. جاوبت ${ar(right)} صح من ${ar(scoredList.length)} سؤال.`}</p>
                        </div>
                    </section>}
                <AttemptStrip prev={attempt.prev} cur={attempt.cur} />
                {noMarks ? null : <p className="ex-disclaimer">
                    <span aria-hidden="true">i</span>
                    الدرجة دي محسوبة على الأسئلة المنشورة عندنا، مش الدرجة الرسمية للورقة.
                </p>}
                <div className="ex-facts">
                    <p><span>الزمن</span><b>{declaredMinutes}</b><em>{minutesNote}</em></p>
                    {paper && paper.sections && paper.sections.length
                        ? <div className="ex-secs">
                            <span className="ex-secs-h">{paper.sections.some((sec) => sec.marks) ? 'توزيع الدرجات' : 'أقسام الورقة'}</span>
                            <ul>{paper.sections.map((sec) => {
                                const secMarks = queue.filter((q) => q.section === sec.title).reduce((sum, q) => sum + (q.marks || 0), 0);
                                const shown = secMarks > 0 ? secMarks : (sec.marks || 0);
                                return <li key={sec.title}><span className="ex-secs-t" dir={mixedDir(sec.title)}>{fmtMixed(sec.title)}</span>{shown > 0 ? <b className="ex-secs-m">{ar(shown)} درجة</b> : null}</li>;
                            })}</ul>
                        </div>
                        : null}
                    {openCount > 0 && !noMarks
                        ? <p><span>إجمالي الورقة</span><b>{ar(printedTotal)} درجة</b><em>{ar(scoredList.length)} سؤال اختيار من متعدد ({ar(total)} درجة) + {ar(openCount)} سؤالًا مقاليًا ({ar(openMarks)} درجة)</em></p>
                        : null}
                    {unscoredCount > 0
                        ? <p><span>مش محسوب</span><b>{ar(unscoredCount)} سؤال</b><em>{openCount > 0 ? 'أسئلة مقالية بتتصحح يدويًا، والإجابة النموذجية معروضة لكل سؤال' : 'إجابته مش منشورة، فمش داخل في الدرجة'}</em></p>
                        : null}
                </div>
                {paper && paper.note
                    ? <details className="ex-note">
                        <summary>ملاحظات النموذج</summary>
                        <p>{paper.note}</p>
                    </details>
                    : null}
                <p className="ex-src">
                    <span className={paper && paper.kind === 'ours' ? 'ex-chip is-ours' : 'ex-chip is-gov'}>
                        {paper && paper.kind === 'ours' ? 'نموذج دودة الكتب' : 'نموذج الوزارة'}
                    </span>
                    <span>{paper && paper.kind === 'ours'
                        ? 'نموذج من إعداد دودة الكتب على أسلوب الوزارة · الإجابات والشرح من دودة الكتب'
                        : 'الإجابات والشرح من دودة الكتب، مش منشورة من الوزارة'}</span>
                </p>
                <ReviewList queue={queue} answers={answers} />
                <footer className="ex-foot">
                    <div className="ex-foot-btns">
                        <button type="button" className="ex-prev" onClick={onBack}>رجوع للمادة</button>
                        <button type="button" className="ex-next" onClick={onRetry}>حل تاني</button>
                    </div>
                    <p className="bwq-footline"><b>دودة الكتب</b><span>أسئلة على المنهج</span></p>
                </footer>
            </div>
        </div>
    </PageShell>;
}

// نتيجة المذاكرة أو الامتحان على بنك أسئلة المنهج.
export function DoneScreen({ queue, answers, examKey, onHome, onBack, onRetry, onExam, timedOut, trainingValues }: {
    queue: QuizQ[];
    answers: Record<string, number>;
    // إجابات أسئلة التدريب غير الاختيار من متعدد
    trainingValues?: Record<string, TrainingAnswerValue>;
    examKey?: string;
    onHome: () => void;
    onBack: () => void;
    onRetry: () => void;
    // امتحان الدرس في آخر الأسئلة: بيظهر بس في جلسة درس لها امتحان.
    onExam?: () => void;
    // الوقت خلص والطالب لسه في النص: الشاشة لازم تقول كده بدل ما تدّي انطباع إنه سلّم
    timedOut?: boolean;
}) {
    const right = queue.filter((q) => ((q as Question).training
        ? gradeTraining(q as Question, trainingValues ? trainingValues[q.id] : undefined)
        : answers[q.id] === q.answer)).length;
    const pct = queue.length > 0 ? Math.round((right / queue.length) * 100) : 0;
    const attempt = useAttempt(examKey, pct, right, queue.length, queue);
    const missed = timedOut ? queue.filter((q) => answers[q.id] === undefined) : [];
    const reached = queue.length - missed.length;
    return <PageShell>
        <div className="bwq-shell bwq-exam">
            <SiteHead onHome={onHome} />
            <div className="ex-wrap">
                <div className="ex-top">
                    <button type="button" className="bwq-back-sm" onClick={onBack}>رجوع</button>
                    <span className="ex-top-t">{ar(queue.length)} أسئلة</span>
                </div>
                {timedOut
                    ? <section className="ex-timeup">
                        <p className="ex-timeup-h">خلص وقت الامتحان</p>
                        <p className="ex-timeup-b">
                            {reached === 0
                                ? `ماوصلتش ولا سؤال من ${ar(queue.length)}`
                                : `وصلت لـ${ar(reached)} سؤال من ${ar(queue.length)}`}
                            {missed.length > 0 ? '، والأسئلة اللي ماوصلتهاش محسوبة غلط.' : '، ووصلت لكل الأسئلة.'}
                        </p>
                    </section>
                    : null}
                <section className="ex-score">
                    <ScoreRing pct={pct} />
                    <div className="ex-score-txt">
                        <p className="ex-score-label">{timedOut ? 'درجتك على اللي جاوبته' : 'خلّصت'}</p>
                        <p className="ex-score-big">{ar(right)} <span>صح من {ar(queue.length)}</span></p>
                        <p className="ex-score-sub">راجع اللي غلطت فيه تحت، وارجع للمادة عشان تذاكر الدرس تاني.</p>
                    </div>
                </section>
                <AttemptStrip prev={attempt.prev} cur={attempt.cur} />
                <ReviewList queue={queue} answers={answers} />
                <footer className="ex-foot">
                    <div className="ex-foot-btns">
                        <button type="button" className="ex-prev" onClick={onBack}>رجوع للمادة</button>
                        <button type="button" className="ex-next" onClick={onRetry}>من الأول تاني</button>
                        {onExam ? <button type="button" className="ex-next ex-exam-cta" onClick={onExam}>امتحان الدرس</button> : null}
                    </div>
                    <p className="bwq-footline"><b>دودة الكتب</b><span>أسئلة على المنهج</span></p>
                </footer>
            </div>
        </div>
    </PageShell>;
}
