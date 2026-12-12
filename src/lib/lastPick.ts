// آخر صف ومادة اختارهم الطالب على الجهاز ده — بيتعرض كاقتراح بس، مش قفز تلقائي.
const LAST_PICK_KEY = 'dodt:last-pick';

export function readLastPick(): { yearId: string; subjectId: string } | null {
    try {
        const raw = window.localStorage.getItem(LAST_PICK_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as { yearId?: string; subjectId?: string };
        if (!parsed || !parsed.yearId || !parsed.subjectId) return null;
        return { yearId: parsed.yearId, subjectId: parsed.subjectId };
    } catch {
        return null;
    }
}

export function saveLastPick(yearId: string, subjectId: string) {
    try {
        window.localStorage.setItem(LAST_PICK_KEY, JSON.stringify({ yearId, subjectId }));
    } catch {
        // التخزين ممكن يكون مقفول (تصفح خاص) — الطالب هيختار عادي.
    }
}
