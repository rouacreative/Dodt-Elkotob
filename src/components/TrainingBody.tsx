// جسم سؤال التدريب للأنواع اللي مش اختيار من متعدد: صح/خطأ · أكمل · مطابقة · ترتيب.
// كل نوع بياخد إجابته ويبعتها لبره بـonAnswer، والتصحيح بيتم في src/lib/training.ts.
import { useEffect, useMemo, useState } from 'react';
import type { Question } from '../data/types';
import { normalizeFill, stableShuffle, type TrainingAnswerValue } from '../lib/training';
import { ar } from '../lib/text';

export function TrainingBody({ q, value, showResult, onAnswer }: {
    q: Question;
    value: TrainingAnswerValue | undefined;
    showResult: boolean;
    onAnswer: (value: TrainingAnswerValue) => void;
}) {
    const payload = q.training;
    const [text, setText] = useState(typeof value === 'string' ? value : '');
    const [matchPick, setMatchPick] = useState<Record<string, string>>(
        value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, string>) : {},
    );
    const [order, setOrder] = useState<number[]>([]);

    // ترتيب مخلوط ثابت للطرف الأيمن في المطابقة ولعناصر الترتيب
    const rights = useMemo(() => (payload && payload.type === 'match' ? stableShuffle(Array.from(new Set(payload.pairs.map((p) => p[1]))), q.id) : []), [payload, q.id]);
    const shuffled = useMemo(() => (payload && payload.type === 'order' ? stableShuffle(payload.items.map((_, i) => i), q.id) : []), [payload, q.id]);
    useEffect(() => { setOrder(Array.isArray(value) ? (value as number[]) : shuffled); }, [shuffled, q.id]);
    useEffect(() => {
        setText(typeof value === 'string' ? value : '');
        setMatchPick(value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, string>) : {});
    }, [q.id]);

    if (!payload) return null;

    if (payload.type === 'tf') {
        const pickedValue = typeof value === 'boolean' ? value : null;
        return <div className="tr-tf">
            <button
                type="button"
                className={`tr-tf-btn${pickedValue === true ? ' is-chosen' : ''}${showResult && payload.answer === true ? ' is-right' : ''}`}
                disabled={showResult}
                onClick={() => onAnswer(true)}
            >صح</button>
            <button
                type="button"
                className={`tr-tf-btn${pickedValue === false ? ' is-chosen' : ''}${showResult && payload.answer === false ? ' is-right' : ''}`}
                disabled={showResult}
                onClick={() => onAnswer(false)}
            >غلط</button>
        </div>;
    }

    if (payload.type === 'fill') {
        return <div className="tr-fill">
            <input
                className="tr-fill-in"
                type="text"
                dir="rtl"
                value={text}
                placeholder="اكتب الإجابة…"
                disabled={showResult}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && normalizeFill(text)) onAnswer(text); }}
            />
            {showResult ? null : <button
                type="button"
                className="tr-submit"
                disabled={!normalizeFill(text)}
                onClick={() => onAnswer(text)}
            >تحقّق</button>}
        </div>;
    }

    // المقالي: الطالب بيكتب إجابته، وبعد ما يسلّم بتظهر الإجابة النموذجية للمقارنة (مفيش تصحيح آلي).
    if (payload.type === 'essay') {
        return <div className="tr-essay">
            <textarea
                className="tr-essay-in"
                dir="rtl"
                rows={6}
                value={text}
                placeholder="اكتب إجابتك هنا…"
                disabled={showResult}
                onChange={(e) => setText(e.target.value)}
            />
            {showResult
                ? <div className="tr-essay-model">
                    <p className="tr-essay-h">الإجابة النموذجية</p>
                    <p className="tr-essay-a">{payload.modelAnswer}</p>
                </div>
                : <div className="tr-fill">
                    <button
                        type="button"
                        className="tr-submit"
                        disabled={!text.trim()}
                        onClick={() => onAnswer(text)}
                    >قارن بالإجابة النموذجية</button>
                </div>}
        </div>;
    }

    if (payload.type === 'match') {
        return <div className="tr-match">
            {payload.pairs.map((pair, index) => <div className="tr-match-row" key={index}>
                <span className="tr-match-l">{ar(index + 1)}. {pair[0]}</span>
                <select
                    className="tr-match-s"
                    value={matchPick[String(index)] || ''}
                    disabled={showResult}
                    onChange={(e) => {
                        const next = { ...matchPick, [String(index)]: e.target.value };
                        setMatchPick(next);
                        onAnswer(next);
                    }}
                >
                    <option value="">اختر…</option>
                    {rights.map((right) => <option value={right} key={right}>{right}</option>)}
                </select>
            </div>)}
            {showResult ? null : <p className="tr-hint">{Object.keys(matchPick).filter((k) => matchPick[k]).length} من {payload.pairs.length} اتظبطوا</p>}
        </div>;
    }

    // ترتيب: بنعرض العناصر بترتيب الطالب، وبيحرّكها بأسهم فوق/تحت
    const move = (at: number, dir: -1 | 1) => {
        const to = at + dir;
        if (to < 0 || to >= order.length) return;
        const next = order.slice();
        const tmp = next[at];
        next[at] = next[to];
        next[to] = tmp;
        setOrder(next);
    };
    // الترتيب مبيتصححش غير لما الطالب يخلص ويضغط «تحقّق»، وإلا بيتقفل بعد أول سهم.
    return <div className="tr-order">
        {order.map((itemIndex, at) => <div className="tr-order-row" key={itemIndex}>
            <span className="tr-order-n">{ar(at + 1)}</span>
            <span className="tr-order-t">{payload.items[itemIndex]}</span>
            {showResult ? null : <span className="tr-order-mv">
                <button type="button" className="tr-arrow" aria-label="فوق" disabled={at === 0} onClick={() => move(at, -1)}>↑</button>
                <button type="button" className="tr-arrow" aria-label="تحت" disabled={at === order.length - 1} onClick={() => move(at, 1)}>↓</button>
            </span>}
        </div>)}
        {showResult ? null : <div className="tr-fill">
            <button type="button" className="tr-submit" onClick={() => onAnswer(order)}>تحقّق</button>
        </div>}
    </div>;
}
