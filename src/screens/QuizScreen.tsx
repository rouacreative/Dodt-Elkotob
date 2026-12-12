import { PathMotion } from '../components/PathMotion';
import { PageShell } from '../components/PageShell';
import { AppHeader } from '../components/AppHeader';
import { ZoomFig } from '../components/ZoomFig';
import { useEffect, useRef, useState } from 'react';
import { fmt, fmtBlocks, fmtMixed, mixedDir, ar, marksLabel } from '../lib/text';
import type { QuizQ } from '../lib/quiz';
import { copyText } from '../lib/routes';
import { loadDraft, saveDraft } from '../lib/drafts';
import { TrainingBody } from '../components/TrainingBody';
import { gradeTraining, isScored, trainingCorrectText, type TrainingAnswerValue } from '../lib/training';
import { isListeningQuestion } from '../lib/flags';
import { isListeningSection } from '../lib/listening';
import type { Question } from '../data/types';

// ساعة صغيرة في شريط الوقت، عشان الطالب يفرّق بين المؤقت والعداد.
// رقم الصفحة بيتخزن بصيغ مختلفة («ص٨٣» أو «٣» أو 164)؛ بنظهر الأرقام بس، ولو مفيش رقم مبنظهرش حاجة.
function pageLabel(page: unknown): string {
    const digits = String(page ?? '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^\d–\-]/g, '').replace(/^[–\-]+|[–\-]+$/g, '');
    if (!/\d/.test(digits)) return '';
    return digits.replace(/-/g, '–').replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
}

function ClockIcon() {
    return <svg className="ex-clock-i" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 7.4V12l3.1 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>;
}

// الوقت بأرقام عربية كلها (الساعات والدقايق والثواني)، ومعزول LTR عشان مايتقلبش في صفحة RTL.
function clockText(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const rest = seconds % 60;
    return `${ar(minutes)}:${ar(rest).padStart(2, '٠')}`;
}

// شاشة السؤال: ورقة الامتحان نفسها — السؤال، أربع اختيارات كبيرة، تقدم واضح، ومؤقت.
// نص فيه حروف عربية بيتقرأ من اليمين؛ نص أرقام ورموز بس (زي ١/٢) لازم يتقرأ من الشمال،
// وإلا الكسر بيتقلب على الشاشة (٥/١ يظهر ١/٥).
const AR_LETTERS = /[\u0621-\u0652]/;
function dirOf(text: string): 'rtl' | 'ltr' {
    return AR_LETTERS.test(text) ? 'rtl' : 'ltr';
}

// رابط الفيديو على نفس توقيت السؤال عشان الطالب يسمع الكلام بنفسه.
function sourceLink(source: { url: string; timestampSeconds?: number }) {
    const t = typeof source.timestampSeconds === 'number' ? source.timestampSeconds : 0;
    if (!t) return source.url;
    return source.url + (source.url.indexOf('?') >= 0 ? '&' : '?') + 't=' + t + 's';
}

export function QuizScreen({ queue, mode, pos, chosen, picked, onHome, onBack, onPrev, onAnswer, trainingValue, onTrainingAnswer, onNext, footTitle, deadline, onTimeUp, timeSource, documentText, draftScope, onClearSession, restored, paperListening }: {
    queue: QuizQ[];
    mode: 'study' | 'exam' | 'paper';
    pos: number;
    chosen: number | undefined;
    picked: number | null;
    onHome: () => void;
    onBack: () => void;
    onPrev?: () => void;
    onAnswer: (index: number) => void;
    // إجابة سؤال التدريب لما نوعه مش اختيار من متعدد
    trainingValue?: TrainingAnswerValue;
    onTrainingAnswer?: (value: TrainingAnswerValue) => void;
    onNext: () => void;
    footTitle?: string;
    deadline?: number;
    onTimeUp?: () => void;
    // مصدر مدة الورقة: من الورقة نفسها، ولا تقدير من عدد الأسئلة
    timeSource?: 'paper' | 'estimate' | 'none';
    documentText?: string;
    // نطاق المسودة (بنك أو ورقة) عشان الـids المتكررة بين البنوك ماتتلخبطش
    draftScope?: string;
    // مسح الجلسة المحفوظة والبدء من جديد
    onClearSession?: () => void;
    // نص الاستماع بتاع ورقة الامتحان (لو الورقة فيها قسم استماع)
    paperListening?: string;
    // الجلسة دي رجعت بعد ريفريش، فبنقول للطالب إن إجاباته رجعت معاها
    restored?: boolean;
}) {
    const q = queue[pos];
    // سؤال تدريب من نوع غير الاختيار من متعدد: بيتعرض ويتصحح بجسمه الخاص
    const isTraining = !!q.training;
    // بلاغ عن خطأ في السؤال: بيتخزن في القاعدة وبيتراجع من الإدارة.
    const [reportKind, setReportKind] = useState('answer');
    const [reportNote, setReportNote] = useState('');
    const [reportBusy, setReportBusy] = useState(false);
    const [reportDone, setReportDone] = useState('');
    const sendReport = async (event: React.FormEvent) => {
        event.preventDefault();
        if (reportBusy) return;
        setReportBusy(true);
        setReportDone('');
        try {
            const res = await fetch('/api/report', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    bankId: draftScope || '',
                    questionId: q.id,
                    kind: reportKind,
                    note: reportNote,
                    mode,
                    page: q.page || '',
                }),
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok) setReportDone(data.error || 'مش قادرين نبعت البلاغ دلوقتي.');
            else { setReportDone('وصل البلاغ، شكرًا. هنراجعه.'); setReportNote(''); }
        } catch {
            setReportDone('مش قادرين نبعت البلاغ دلوقتي. جرّب تاني بعد شوية.');
        } finally {
            setReportBusy(false);
        }
    };
    const docText = documentText;
    void docText;
    // سؤال mrq: الطالب بيختار اختيارين من خمسة، والاختيار بيتخزن كبت-ماسك في نفس الحقل الرقمي.
    const mrqAnswers = (q.answers && q.answers.length > 1) ? q.answers : null;
    const isMrq = !!mrqAnswers && q.options.length > 1;
    const mrqMask = typeof chosen === 'number' ? chosen : 0;
    const mrqPick = (index: number) => {
        const bit = 1 << index;
        let next = mrqMask ^ bit;
        const bits = [0, 1, 2, 3, 4, 5, 6, 7].filter((b) => (next & (1 << b)) !== 0);
        if (bits.length > 2) return; // أقصى اختيارين
        onAnswer(next);
    };
    // سؤال mrq بيفضل مفتوح لحد ما الطالب يختار اختيارين، وبعدها بس بيظهر التصحيح.
    const mrqFull = typeof chosen === 'number' && [0,1,2,3,4,5,6,7].filter((b) => ((chosen >> b) & 1) === 1).length >= 2;
    // المطابقة محتاجة كل الصفوف تتظبط قبل التصحيح، وإلا السؤال بيتقفل بعد أول اختيار
    // وبيتصحح غلط. الترتيب بيبعت إجابته من زر «تحقّق» فبيوصل هنا كامل.
    const trainingPayload = (q as Question).training;
    const trainingDone = (() => {
        if (trainingValue === undefined) return false;
        if (!trainingPayload || trainingPayload.type !== 'match') return true;
        const picks = typeof trainingValue === 'object' && !Array.isArray(trainingValue)
            ? (trainingValue as Record<string, string>)
            : {};
        return trainingPayload.pairs.every((_, index) => !!picks[String(index)]);
    })();
    const showResult = isTraining
        ? mode !== 'exam' && trainingDone
        : mode !== 'exam' && picked !== null && (!isMrq || mrqFull);
    // تصحيح mrq: صح لما الطالب يختار نفس المجموعة الصح بالظبط، مش لما رقمه يساوي رقم الإجابة.
    const mrqChosenBits = [0,1,2,3,4,5,6,7].filter((b) => (((chosen || 0) >> b) & 1) === 1);
    const mrqOk = !!mrqAnswers && mrqFull
        && mrqChosenBits.length === mrqAnswers.length
        && mrqAnswers.every((i) => (((chosen || 0) >> i) & 1) === 1);
    const isRightAnswer = isTraining ? gradeTraining(q as Question, trainingValue) : (isMrq ? mrqOk : picked === q.answer);
    // سؤال إجابته مش منشورة (مش محسوب في الدرجة): مفيش «صح» نعرضه.
    // والمقالي كمان: بيتكتب وبيتقارن بالنموذج، مفيش تصحيح آلي ومش محسوب.
    const isEssay = isTraining && !isScored(q as Question);
    const unscored = isEssay || (!isTraining && q.answer < 0 && !(q.answers && q.answers.length > 1));
    // سؤال مقالي: مفيش اختيارات، وبيتصحح يدويًا، والإجابة النموذجية بتظهر لما الطالب يطلبها.
    const isOpen = !isTraining && q.options.length === 0;
    const [revealed, setRevealed] = useState(false);
    useEffect(() => { setRevealed(false); }, [pos]);
    // إجابة الطالب في السؤال المقالي: بتتحفظ على جهازه هو، ولو التخزين مش متاح بتفضل في الصفحة.
    const [draft, setDraft] = useState('');
    useEffect(() => { setDraft(isOpen ? loadDraft(q.id, draftScope) : ''); }, [pos, isOpen, q.id, draftScope]);
    const [left, setLeft] = useState(() => (deadline ? Math.max(0, Math.round((deadline - Date.now()) / 1000)) : -1));
    useEffect(() => {
        if (!deadline) return undefined;
        const tick = () => {
            const rest = Math.max(0, Math.round((deadline - Date.now()) / 1000));
            setLeft(rest);
            if (rest === 0 && onTimeUp) onTimeUp();
        };
        tick();
        const id = window.setInterval(tick, 1000);
        return () => window.clearInterval(id);
    }, [deadline, onTimeUp]);
    // بعد ما الطالب يجاوب، بنزحلق الشرح لفوق شوية عشان مايستخبىش تحت زراير الأسفل.
    const fbRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (picked === null || !fbRef.current) return;
        const box = fbRef.current.getBoundingClientRect();
        const foot = document.querySelector('.ex-foot');
        const limit = (foot ? foot.getBoundingClientRect().top : window.innerHeight) - 10;
        if (box.bottom > limit) window.scrollBy({ top: box.bottom - limit, behavior: 'smooth' });
    }, [picked, pos]);
    const clock = left >= 0 ? clockText(left) : '';
    const clockState = left < 0 ? '' : left <= 60 ? ' is-low' : left <= 300 ? ' is-warn' : '';
    const isLast = pos + 1 >= queue.length;
    // زرار نسخ رابط النموذج من جوّه شاشة الامتحان.
    const [copied, setCopied] = useState(false);
    const copyPaper = async () => {
        const ok = await copyText(window.location.href);
        setCopied(ok);
        window.setTimeout(() => setCopied(false), 1800);
    };
    const progress = Math.round(((pos + 1) / queue.length) * 100);
    const nextLabel = isLast ? (mode === 'exam' ? 'خلّص واعرف درجتك' : 'شوف درجتك') : 'التالي';
    return <PathMotion><PageShell>
        <div className="bwq-shell bwq-exam">
            <AppHeader onHome={onHome} />
            <div className="ex-wrap">
                <div className="ex-bar">
                    <button type="button" className="ex-exit" onClick={onBack}>رجوع</button>
                    {onClearSession
                        ? <button type="button" className="ex-exit ex-reset" onClick={onClearSession} title="امسح الجلسة المحفوظة على الجهاز وابدأ من جديد">جلسة جديدة</button>
                        : null}
                    {mode === 'paper'
                        ? <button type="button" className="ex-copy" aria-label="انسخ رابط النموذج" onClick={copyPaper}>⧉</button>
                        : null}
                    <div className="ex-bar-mid">
                        <p className="ex-count">سؤال <b>{ar(pos + 1)}</b> من {ar(queue.length)}{q.source === 'predictions' ? <span className="ex-pred">توقعات</span> : null}</p>
                        <div className="ex-progress" role="progressbar" aria-valuemin={1} aria-valuemax={queue.length} aria-valuenow={pos + 1}>
                            <i style={{ width: `${progress}%` }} />
                        </div>
                    </div>
                    {clock
                        ? <span className={`ex-clock${clockState}`} dir="ltr"><ClockIcon />{clock}</span>
                        : null}
                </div>
                {timeSource === 'estimate'
                    ? <p className="ex-time-note">الورقة مش مذكورة فيها مدة، فمفيش مؤقت.</p>
                    : null}
                {restored
                    ? <p className="ex-time-note ex-restored">رجّعنا جلستك زي ما سيبتها: نفس الأسئلة ونفس الإجابات. لو عايز تبدأ من الأول اضغط «جلسة جديدة».</p>
                    : null}
                <main className="ex-main">
                    {mode === 'paper'
                        ? <p className="ex-src">
                            <span className={q.paperKind === 'ours' ? 'ex-chip is-ours' : 'ex-chip is-gov'}>
                                {q.paperKind === 'ours' ? 'نموذج دودة الكتب' : 'نموذج الوزارة'}
                            </span>
                            {q.hasMarks && q.marks ? <span className="ex-chip is-ours">{marksLabel(q.marks)}</span> : null}
                            <span>الإجابة والشرح من دودة الكتب</span>
                        </p>
                        : null}
                    {mode !== 'paper' && pageLabel(q.page)
                        ? <p className="ex-src">
                            <span className="ex-chip is-page">صفحة {pageLabel(q.page)} من كتاب الوزارة</span>
                        </p>
                        : null}
                    {mode === 'paper' && paperListening && isListeningSection(q.section)
                        ? <section className="ex-transcript">
                            <p className="ex-transcript-t">نص الاستماع — اقرأه الأول</p>
                            <p className="ex-transcript-b">{paperListening}</p>
                        </section>
                        : null}
                    {q.transcript
                        ? <section className="ex-transcript">
                            <p className="ex-transcript-t">
                                نص الاستماع — اقرأه الأول
                                {q.transcriptPage ? <span className="ex-transcript-p"> · صفحة {q.transcriptPage} من كتاب الوزارة</span> : null}
                            </p>
                            <p className="ex-transcript-b">{q.transcript}</p>
                        </section>
                        : null}
                    {isListeningQuestion(q as Question) && !q.transcript
                        ? <p className="ex-time-note ex-listen-note">سؤال استماع: النص الصوتي مش متاح على المنصة لسه، والسؤال مش محسوب في أي امتحان.</p>
                        : null}
                    <section className="ex-paper">
                        {q.passage
                            ? <details className="bwq-passage">
                                <summary>اقرأ القطعة</summary>
                                <p>{q.passage}</p>
                            </details>
                            : null}
                        {q.image
                            ? <>
                                <ZoomFig src={q.image} full={!q.paperKind} />
                                <p className="bwq-fig-hint">اضغط على الصورة تكبّرها</p>
                            </>
                            : null}
                        {docText && q.section && /Compréhension|Comprens|Text|Texterfassung|Leitura|قراءة|فهم/i.test(q.section)
                            ? <div className="ex-doc"><p className="ex-doc-h">النص</p>{fmtBlocks(docText)}</div>
                            : null}
                        {q.text
                            ? <div className="ex-q">{fmtBlocks(q.text)}</div>
                            : null}
                    </section>
                    {isOpen
                        ? <div className="ex-open">
                            <p className="ex-open-h">سؤال مقالي · بيتصحح يدويًا{q.marks ? ` · ${marksLabel(q.marks)}` : ''}</p>
                            <textarea
                                className="ex-write"
                                value={draft}
                                onChange={(e) => { setDraft(e.target.value); saveDraft(q.id, e.target.value, draftScope); }}
                                placeholder="اكتب إجابتك هنا…"
                                rows={6}
                                dir="rtl"
                            />
                            <p className="ex-write-note">{draft.trim() ? 'إجابتك محفوظة على جهازك، وهتظهر جنب الإجابة النموذجية في آخر الورقة.' : 'اكتب إجابتك، وهتلاقيها جنب الإجابة النموذجية في آخر الورقة.'}</p>
                            {revealed
                                ? <div className="ex-fb is-none">
                                    <p className="ex-fb-h"><span className="ex-fb-i" aria-hidden="true">!</span>الإجابة النموذجية</p>
                                    {q.provisional ? <p className="ex-fb-e is-prov">إجابة نموذجية مبدئية — تحتاج مراجعة مدرس</p> : null}
                                    <p className="ex-fb-e" dir={mixedDir(q.modelAnswer || '')}>{fmtMixed(q.modelAnswer || '')}</p>
                                    {q.explain ? (mode === 'paper' ? <p className="ex-fb-e" dir={mixedDir(q.explain)}>{fmtMixed(q.explain)}</p> : <p className="ex-fb-e">{fmt(q.explain)}</p>) : null}
                                    <p className="ex-fb-by">إجابة دودة الكتب</p>
                                </div>
                                : <button type="button" className="ex-next" onClick={() => setRevealed(true)}>شوف الإجابة النموذجية</button>}
                        </div>
                        : isTraining
                        ? <div className="ex-opts is-training">
                            <TrainingBody q={q as Question} value={trainingValue} showResult={showResult} onAnswer={(value) => { if (onTrainingAnswer) onTrainingAnswer(value); }} />
                        </div>
                        : <div className="ex-opts">
                        {q.options.map((option, index) => {
                            const classes = ['ex-opt'];
                            const isChosen = isMrq ? (((chosen || 0) >> index) & 1) === 1 : chosen === index;
                            const isRight = showResult && !unscored && (mrqAnswers ? mrqAnswers.indexOf(index) >= 0 : index === q.answer);
                            const isWrong = showResult && !unscored && isChosen && (mrqAnswers ? mrqAnswers.indexOf(index) < 0 : index !== q.answer);
                            if (isChosen) classes.push('is-chosen');
                            if (isRight) classes.push('is-right');
                            if (isWrong) classes.push('is-wrong');
                            if (showResult && !isChosen && !isRight) classes.push('is-dim');
                            return <button
                                key={`${q.id}-${index}`}
                                type="button"
                                className={classes.join(' ')}
                                aria-pressed={isChosen}
                                disabled={showResult}
                                onClick={() => (isMrq ? mrqPick(index) : onAnswer(index))}
                            >
                                <span className="ex-opt-n">{ar(index + 1)}</span>
                                <span className="ex-opt-t" dir={dirOf(option)}>{fmt(option)}</span>
                                {isRight ? <span className="ex-opt-mark" aria-hidden="true">✓</span> : null}
                                {isWrong ? <span className="ex-opt-mark" aria-hidden="true">✕</span> : null}
                            </button>;
                        })}
                    </div>}
                    {showResult
                        ? <div ref={fbRef} className={`ex-fb${unscored ? ' is-none' : isRightAnswer ? ' is-right' : ' is-wrong'}`}>
                            <p className="ex-fb-h">
                                <span className="ex-fb-i" aria-hidden="true">{unscored ? '!' : isRightAnswer ? '✓' : '✕'}</span>
                                {isEssay
                                    ? 'المقالي مش بيتصحح آليًا — قارن إجابتك بالنموذج'
                                    : unscored
                                    ? 'السؤال ده مش محسوب في الدرجة'
                                    : isRightAnswer
                                        ? 'إجابة صح'
                                        : <>غلط · الصح: <span className="ex-fb-ok" dir={dirOf((isTraining ? trainingCorrectText(q as Question) : q.options[q.answer]) || '')}>{isTraining ? trainingCorrectText(q as Question) : q.options[q.answer]}</span></>}
                            </p>
                            {q.explain ? (mode === 'paper' ? <p className="ex-fb-e" dir={mixedDir(q.explain)}>{fmtMixed(q.explain)}</p> : <p className="ex-fb-e">{fmt(q.explain)}</p>) : null}
                            {q.source && typeof q.source !== 'string' ? <p className="ex-fb-src">
                                سؤال متوقع من فيديو <a href={sourceLink(q.source)} target="_blank" rel="noreferrer">{q.source.channel || 'يوتيوب'}</a>
                                {q.source.timestamp ? ' — الدقيقة ' + q.source.timestamp : ''}
                                {q.source.answerTimestamp ? ' · الإجابة عند ' + q.source.answerTimestamp : ''}
                            </p> : q.source === 'training' ? <p className="ex-fb-src">سؤال تدريب من كتاب الطالب</p> : null}
                            {mode === 'paper' ? <p className="ex-fb-by">إجابة دودة الكتب{q.scored === false ? ' · السؤال ده مش محسوب في الدرجة' : ''}</p> : null}
                        </div>
                        : null}
                    <details className="ex-report">
                        <summary>بلّغ عن خطأ في السؤال</summary>
                        <form onSubmit={sendReport}>
                            <label>
                                المشكلة في
                                <select value={reportKind} onChange={(event) => setReportKind(event.target.value)}>
                                    <option value="answer">الإجابة الصح</option>
                                    <option value="text">نص السؤال</option>
                                    <option value="options">الاختيارات</option>
                                    <option value="page">رقم الصفحة</option>
                                    <option value="other">حاجة تانية</option>
                                </select>
                            </label>
                            <textarea
                                value={reportNote}
                                onChange={(event) => setReportNote(event.target.value)}
                                placeholder="اكتب بالتفصيل إيه الغلط، والصفحة اللي في الكتاب لو تعرفها"
                                rows={3}
                                maxLength={800}
                            />
                            <button type="submit" disabled={reportBusy || reportNote.trim().length < 3}>
                                {reportBusy ? 'بنبعت…' : 'ابعت البلاغ'}
                            </button>
                            {reportDone ? <p className="ex-report-note">{reportDone}</p> : null}
                        </form>
                    </details>
                </main>
                <footer className="ex-foot is-sticky">
                    <div className="ex-foot-btns">
                        {pos > 0 && onPrev
                            ? <button type="button" className="ex-prev" onClick={onPrev}>السابق</button>
                            : null}
                        <button
                            type="button"
                            className="ex-next"
                            disabled={mode !== 'exam' && !isOpen && (isTraining ? (trainingValue === undefined && !isEssay) : picked === null)}
                            onClick={onNext}
                        >{nextLabel}</button>
                    </div>
                    <p className="bwq-footline"><b>دودة الكتب</b><span>{footTitle || 'أسئلة على المنهج'}</span></p>
                </footer>
                {copied ? <p className="bwq-copied" role="status">اتنسخ رابط النموذج ✓</p> : null}
            </div>
        </div>
    </PageShell></PathMotion>;
}
