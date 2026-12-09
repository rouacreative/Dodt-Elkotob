// عناصر التقدّم: شريط النقاط والستريك، مقياس الدرس، ولحظة الاحتفال بعد الجلسة.
// كلها RTL وبنفس هوية الموقع (كحلي + ذهبي).

import { useEffect, useSyncExternalStore, useState } from 'react';
import { ar } from '../lib/text';
import {
    badgeLabel,
    getProgress,
    lessonProgress,
    subscribeProgress,
    subjectMastery,
    type SessionAward,
} from '../lib/progress';

// أي شاشة بتقرا التقدّم بتشترك هنا، فأي تغيير بيوصل لكل الشاشات في نفس اللحظة
export function useProgress() {
    return useSyncExternalStore(subscribeProgress, getProgress, getProgress);
}

export function ProgressBar({ pct, tone = 'gold' }: { pct: number; tone?: 'gold' | 'navy' }) {
    const safe = Math.max(0, Math.min(100, Math.round(pct)));
    return <span className={`pg-bar is-${tone}`} role="progressbar" aria-valuenow={safe} aria-valuemin={0} aria-valuemax={100}>
        <span className="pg-bar-fill" style={{ width: `${safe}%` }} />
    </span>;
}

// شريط المادة: نقاط الطالب + ستريك + نسبة إتقان المادة
export function SubjectProgressCard({ bankId, lessonKeys }: { bankId: string; lessonKeys: string[] }) {
    const progress = useProgress();
    const { pct, mastered, total } = subjectMastery(bankId, lessonKeys);
    return <div className="pg-card">
        <div className="pg-card-head">
            <span className="pg-card-title">تقدّمك في المادة</span>
            <span className="pg-pill"><b>{ar(progress.points)}</b> نقطة</span>
            <span className={`pg-pill is-flame${progress.streak > 0 ? ' is-on' : ''}`}>🔥 <b>{ar(progress.streak)}</b> يوم</span>
        </div>
        <div className="pg-card-body">
            <ProgressBar pct={pct} />
            <span className="pg-card-note">
                إتقان <b>{ar(pct)}٪</b> · خلّصت <b>{ar(mastered)}</b> من <b>{ar(total)}</b> درس
            </span>
        </div>
    </div>
}

// مقياس صغير جوه سطر الدرس: نسبة أفضل جلسة + شارة الإتقان
export function LessonMeter({ bankId, lessonKey }: { bankId: string; lessonKey: string }) {
    useProgress();
    const row = lessonProgress(bankId, lessonKey);
    if (!row || !row.attempts) return null;
    const mastered = row.bestPct >= 80;
    return <span className={`pg-meter${mastered ? ' is-mastered' : ''}`}>
        <ProgressBar pct={row.bestPct} tone={mastered ? 'navy' : 'gold'} />
        <span className="pg-meter-n">{ar(row.bestPct)}٪{mastered ? ' · أتقنت' : ''}</span>
    </span>;
}

// لحظة الاحتفال: بتظهر مرة واحدة بعد إنهاء درس
export function Celebration({ award, onClose, kind = 'lesson' }: { award: SessionAward; onClose: () => void; kind?: 'lesson' | 'training' }) {
    const [shown, setShown] = useState(false);
    useEffect(() => {
        const id = window.setTimeout(() => setShown(true), 60);
        return () => window.clearTimeout(id);
    }, []);
    return <div className={`pg-celebrate${shown ? ' is-in' : ''}`} role="status">
        <div className="pg-celebrate-emoji" aria-hidden="true">{award.pct >= 80 ? '🏅' : '✨'}</div>
        <div className="pg-celebrate-body">
            <b className="pg-celebrate-title">
                {kind === 'training'
                    ? (award.pct >= 80 ? 'أتقنت التدريب!' : 'خلصت التدريب!')
                    : (award.pct >= 80 ? 'أتقنت الدرس!' : 'خلّصت الدرس!')}
            </b>
            <span className="pg-celebrate-line">
                {ar(award.pct)}٪ إجابات صح · رصيدك بقى <b>{ar(award.points)}</b> نقطة · ستريك <b>{ar(award.streak)}</b> يوم
            </span>
            {award.newBadges.length ? <span className="pg-celebrate-badges">
                {award.newBadges.map((id) => <span className="pg-badge" key={id}>🏅 {badgeLabel(id)}</span>)}
            </span> : null}
        </div>
        <button type="button" className="pg-celebrate-x" onClick={onClose} aria-label="إغلاق">×</button>
    </div>;
}
