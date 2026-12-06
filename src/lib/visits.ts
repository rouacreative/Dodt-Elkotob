// عداد زوار الموقع: عدّاد خارجي مجاني (abacus) بيحفظ الرقم على سيرفره،
// فالرقم واحد لكل الزوار وبيكمّل بين كل نشر.
// مفيش رقم سليم (صفر أو رد مش رقم) = بنرجع null والواجهة ما بتعرضش الخانة،
// عشان ما نعرضش رقم غلط.
const BASE = 'https://abacus.jasoncameron.dev';
const NS = 'dodt-elkotob-site';
const KEY = 'visits';

async function call(kind: 'hit' | 'get'): Promise<number | null> {
    try {
        const ctl = new AbortController();
        const t = setTimeout(() => ctl.abort(), 5000);
        // no-store + بارامتر عشوائي: عشان أي كاش في النص ما يرجّعش رد قديم.
        const res = await fetch(`${BASE}/${kind}/${NS}/${KEY}?t=${Date.now()}`, {
            signal: ctl.signal,
            cache: 'no-store',
        });
        clearTimeout(t);
        if (!res.ok) return null;
        const j = await res.json();
        return typeof j.value === 'number' && Number.isFinite(j.value) && j.value > 0 ? j.value : null;
    } catch {
        return null;
    }
}

function seen(): boolean {
    try { return window.sessionStorage.getItem('dodt-visit') === '1'; } catch { return false; }
}
function markSeen() {
    try { window.sessionStorage.setItem('dodt-visit', '1'); } catch { /* ignore */ }
}

let pending: Promise<number | null> | null = null;

// زيارة واحدة لكل جلسة متصفح: أول تحميل بيزوّد العدّاد، والباقي بيقرأ الرقم.
// لو أول محاولة رجعت فاضية بنحاول مرة تانية بعد شوية قبل ما نستسلم.
export function siteVisits(): Promise<number | null> {
    if (pending) return pending;
    pending = (async () => {
        const first = seen() ? 'get' : 'hit';
        let n = await call(first);
        if (n === null && first === 'hit') {
            await new Promise(r => setTimeout(r, 1200));
            n = await call('hit');
        }
        if (n !== null && first === 'hit') markSeen();
        return n;
    })();
    return pending;
}
