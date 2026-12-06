import { useEffect, useState } from 'react';
import { visitCounts, type VisitCounts } from '../lib/visits';
import { ar } from '../lib/text';

// خانات عداد الزوار جوه صف الإحصائيات. مفيش رقم سليم = مفيش خانات.
export function VisitStats() {
    const [c, setC] = useState<VisitCounts | null>(null);
    useEffect(() => {
        let live = true;
        visitCounts().then(v => { if (live) setC(v); });
        return () => { live = false; };
    }, []);
    if (!c) return null;
    return <>
        <div className="bwq-stat">
            <span className="bwq-stat-n">{ar(c.total)}</span>
            <span className="bwq-stat-l">زيارة للموقع</span>
        </div>
        {c.unique !== null ? <div className="bwq-stat">
            <span className="bwq-stat-n">{ar(c.unique)}</span>
            <span className="bwq-stat-l">زائر</span>
        </div> : null}
    </>;
}
