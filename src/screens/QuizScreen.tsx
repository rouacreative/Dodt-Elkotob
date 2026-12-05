import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { ZoomFig } from '../components/ZoomFig';
import { useEffect, useState } from 'react';
import { fmt, ar, isArabic } from '../lib/text';
import type { QuizQ } from '../lib/quiz';

export function QuizScreen({ queue, mode, pos, chosen, picked, onHome, onBack, onAnswer, onNext, footTitle, deadline, onTimeUp }: {
    queue: QuizQ[];
    mode: 'study' | 'exam' | 'paper';
    pos: number;
    chosen: number | undefined;
    picked: number | null;
    onHome: () => void;
    onBack: () => void;
    onAnswer: (index: number) => void;
    onNext: () => void;
    footTitle?: string;
    deadline?: number;
    onTimeUp?: () => void;
}) {
    const q = queue[pos];
    const showResult = mode !== 'exam' && picked !== null;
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
    // المؤقت بأرقام عربية كلها ومعزول LTR عشان الساعات والدقايق مايتقلبوش في صفحة RTL.
    const clock = left >= 0 ? `${ar(Math.floor(left / 60))}:${ar(left % 60).padStart(2, '0')}` : '';
    const isLast = pos + 1 >= queue.length;
    return <PageShell>
        <div className="bwq-shell">
            <SiteHead onHome={onHome} />
            <div className="bwq-quizrow">
                <button type="button" className="bwq-back-sm" onClick={onBack}>رجوع</button>
                <div className="bwq-bar"><i style={{ width: `${Math.round(((pos + (chosen === undefined ? 0 : 1)) / queue.length) * 100)}%` }} /></div>
                <span className="bwq-count-sm">{ar(pos + 1)} / {ar(queue.length)}</span>
                {clock ? <span className="bwq-clock" dir="ltr">{clock}</span> : null}
            </div>
            <main className="bwq-qmain">
                {mode === 'paper'
                    ? <p className="bwq-srcband">{q.paperKind === 'ours'
                        ? 'سؤال من نموذج دودة الكتب على أسلوب الوزارة · الإجابة والشرح من دودة الكتب'
                        : 'سؤال من نموذج الوزارة الرسمي · الإجابة والشرح من دودة الكتب'}</p>
                    : null}
                {q.passage
                    ? <details className="bwq-passage">
                        <summary>اقرأ القطعة</summary>
                        <p>{q.passage}</p>
                    </details>
                    : null}
                {q.image
                    ? <>
                        <ZoomFig src={q.image} />
                        <p className="bwq-fig-hint">اضغط على الصورة تكبّرها</p>
                    </>
                    : null}
                {q.text
                    ? <p className="bwq-q" dir={isArabic(q.text) ? 'rtl' : 'ltr'}>{fmt(q.text)}</p>
                    : null}
                <div className="bwq-opts">
                    {q.options.map((option, index) => {
                        const classes = ['bwq-opt'];
                        if (chosen === index) classes.push('is-chosen');
                        if (showResult && index === q.answer) classes.push('is-right');
                        if (showResult && chosen === index && index !== q.answer) classes.push('is-wrong');
                        return <button
                            key={`${q.id}-${index}`}
                            type="button"
                            className={classes.join(' ')}
                            disabled={showResult}
                            onClick={() => onAnswer(index)}
                        >
                            <span className="bwq-opt-n">{ar(index + 1)}</span>
                            <span className="bwq-opt-t" dir={isArabic(option) ? 'rtl' : 'ltr'}>{fmt(option)}</span>
                        </button>;
                    })}
                </div>
                {showResult ? <div className={`bwq-fb${picked === q.answer ? ' is-right' : ' is-wrong'}`}>
                    <p className="bwq-fb-t">{picked === q.answer ? 'صح ✓' : <>غلط ✗ الصح: <span dir="ltr">{q.options[q.answer]}</span></>}</p>
                    {q.explain ? <p className="bwq-fb-e">{fmt(q.explain)}</p> : null}
                    {mode === 'paper' ? <p className="bwq-fb-by">{q.scored === false ? 'إجابة دودة الكتب · السؤال ده مش محسوب فى الدرجة' : 'إجابة دودة الكتب'}</p> : null}
                </div> : null}
            </main>
            <footer className="bwq-qfoot">
                <button
                    type="button"
                    className="bwq-big bwq-big-main"
                    disabled={mode !== 'exam' && picked === null}
                    onClick={onNext}
                >{isLast ? (mode === 'exam' ? 'خلّص واعرف درجتك' : 'شوف درجتك') : 'التالي'}</button>
                <p className="bwq-footline"><b>دودة الكتب</b><span>{footTitle || 'أسئلة على المنهج'}</span></p>
            </footer>
        </div>
    </PageShell>;
}
