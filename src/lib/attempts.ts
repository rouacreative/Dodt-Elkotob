// محاولات الامتحان: بنحفظ آخر المحاولات في المتصفح عشان شاشة النتيجة تقدر
// تقارن المحاولة الحالية باللي قبلها. مفيش سيرفر ومفيش حساب، وكل حاجة في localStorage.

export type Attempt = {
    pct: number;      // النسبة المئوية
    right: number;    // عدد الأسئلة الصح
    total: number;    // عدد الأسئلة المحسوبة
    at: number;       // وقت الخلاص (ms)
    fp: string;       // بصمة مجموعة الأسئلة، عشان نعرف لو الأسئلة اتغيرت
};

const STORE_KEY = 'dodt-attempts-v1';
const CAP = 20;

type Store = Record<string, Attempt[]>;

function isAttempt(x: unknown): x is Attempt {
    if (!x || typeof x !== 'object') return false;
    const a = x as Record<string, unknown>;
    return typeof a.pct === 'number' && isFinite(a.pct)
        && typeof a.right === 'number' && typeof a.total === 'number'
        && typeof a.at === 'number' && typeof a.fp === 'string';
}

function read(): Store {
    try {
        const raw = window.localStorage.getItem(STORE_KEY);
        if (!raw) return {};
        const parsed: unknown = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
        return parsed as Store;
    } catch {
        return {};
    }
}

function write(store: Store): void {
    try {
        window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch {
        // التخزين مقفول أو مليان: الشاشة لازم تفضل شغالة عادي.
    }
}

// بصمة مجموعة الأسئلة: نفس الأسئلة بنفس الترتيب = نفس البصمة.
export function fingerprint(ids: string[]): string {
    let h = 0;
    for (const id of ids) {
        for (let i = 0; i < id.length; i++) {
            h = (h * 31 + id.charCodeAt(i)) | 0;
        }
        h = (h * 31 + 7) | 0;
    }
    return `${ids.length}:${(h >>> 0).toString(36)}`;
}

export function loadAttempts(examKey: string): Attempt[] {
    if (!examKey) return [];
    const list = read()[examKey];
    if (!Array.isArray(list)) return [];
    return list.filter(isAttempt);
}

// بيسجّل محاولة ويرجّع القايمة كلها بعد التسجيل (الأقدم الأول).
export function recordAttempt(examKey: string, attempt: Attempt): Attempt[] {
    if (!examKey) return [];
    const store = read();
    const list = Array.isArray(store[examKey]) ? store[examKey].filter(isAttempt) : [];
    list.push(attempt);
    const capped = list.slice(-CAP);
    store[examKey] = capped;
    write(store);
    return capped;
}
