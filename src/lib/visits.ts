// عداد الزوار: عدّاد خارجي مجاني (abacus) بيحفظ الرقم على سيرفره، فالرقم بيكمّل بين الزوار وبين كل نشر.
// لو الخدمة وقعت أو الرد مش رقم سليم بنرجع null والواجهة ما بتعرض حاجة.
const BASE = 'https://abacus.jasoncameron.dev';
const NS = 'dodt-elkotob-site';

export type VisitCounts = { total: number; unique: number | null };

async function call(kind: 'hit' | 'get', key: string): Promise<number | null> {
    try {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 4000);
        const res = await fetch(`${BASE}/${kind}/${NS}/${key}`, { signal: ctl.signal });
        clearTimeout(t);
        if (!res.ok) return null;
        const j = await res.json();
        return typeof j.value === 'number' && Number.isFinite(j.value) && j.value >= 0 ? j.value : null;
    } catch {
        return null;
    }
}

function flag(store: Storage | null, k: string): boolean {
    try { return !!store && store.getItem(k) === '1'; } catch { return false; }
}
function setFlag(store: Storage | null, k: string) {
    try { store?.setItem(k, '1'); } catch { /* ignore */ }
}
function stores(): [Storage | null, Storage | null] {
    try { return [window.sessionStorage, window.localStorage]; } catch { return [null, null]; }
}

let pending: Promise<VisitCounts | null> | null = null;

// زيارة واحدة لكل جلسة متصفح، وزائر فريد لكل متصفح (تقريبي: متصفح مش شخص).
export function visitCounts(): Promise<VisitCounts | null> {
    if (pending) return pending;
    pending = (async () => {
        const [ses, loc] = stores();
        const newVisit = !flag(ses, 'dodt-visit');
        const newUnique = !flag(loc, 'dodt-unique');
        const total = await call(newVisit ? 'hit' : 'get', 'visits');
        if (total === null) return null;
        if (newVisit) setFlag(ses, 'dodt-visit');
        const unique = await call(newUnique ? 'hit' : 'get', 'uniques');
        if (unique !== null && newUnique) setFlag(loc, 'dodt-unique');
        return { total, unique };
    })();
    return pending;
}
