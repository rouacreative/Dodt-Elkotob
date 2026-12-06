import { useEffect, useState } from 'react';
import { siteVisits } from '../lib/visits';
import { ar } from '../lib/text';
import { Eye } from './Icon';

// خانة عدّاد الزوار جوه صف الإحصائيات، بنفس شكل الخانات اللي جنبها.
// مفيش رقم سليم = مفيش خانة خالص.
export function VisitStat() {
    const [n, setN] = useState<number | null>(null);
    useEffect(() => {
        let live = true;
        siteVisits().then(v => { if (live) setN(v); });
        return () => { live = false; };
    }, []);
    if (!n) return null;
    return <div className="bwq-stat">
        <span className="bwq-stat-n">{ar(n)}</span>
        <span className="bwq-stat-l bwq-stat-l-ico"><Eye /> زيارة للموقع</span>
    </div>;
}
