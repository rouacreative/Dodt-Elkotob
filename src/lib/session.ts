// جلسة حل محفوظة على جهاز الطالب: الريفريش مابيضيّعش التقدم ولا بيغيّر الأسئلة.
// كل جلسة ليها معرّف في الرابط (?s=...)، وحالتها (الأسئلة، ترتيب الاختيارات، الإجابات،
// الموضع، ووقت النهاية) بتتحفظ في localStorage. التخزين محلي بالكامل ومربوط بالجهاز:
// لو الجلسة مش موجودة على الجهاز (لينك مفتوح على موبايل تاني) بنرجع لبداية جديدة بأمان.

import type { Question } from '../data/types';

const PREFIX = 'dodt:session:';
const LAST = 'dodt:session:last';

export type SessionKind = 'study' | 'exam' | 'paper';

export type SessionState = {
    v: 1;
    id: string;
    kind: SessionKind;
    // بنك المنهج أو التدريب اللي الجلسة جاية منه (فاضي في الأوراق)
    bankId: string;
    // الصف والمادة اللي الجلسة جواهم، عشان الرابط يفضل صح بعد الاسترجاع
    yearId?: string;
    subjectId?: string;
    lessonKey: string | null;
    // الورقة اللي الجلسة بتاعت أسئلتها
    paperId: string | null;
    trainingMode: boolean;
    // الأسئلة كاملة بترتيبها وترتيب اختياراتها وقت بدء الجلسة
    queue: Question[];
    answers: Record<string, number>;
    // إجابات أسئلة التدريب (صح/خطأ، أكمل، مطابقة...) زي ما هي في الشاشة
    trainingAnswers: Record<string, unknown>;
    pos: number;
    // وقت النهاية كوقت مطلق (ms) عشان الريفريش مايديش وقت زيادة
    deadlineAt: number | null;
    spanMin: number;
    timedOut: boolean;
    startedAt: number;
};

const keyOf = (id: string) => `${PREFIX}${id}`;

// معرّف عشوائي قصير بيتحط في الرابط.
export function newSessionId(): string {
    const bytes = new Uint8Array(9);
    try {
        window.crypto.getRandomValues(bytes);
    } catch {
        for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes, (b) => b.toString(36).padStart(2, '0')).join('').slice(0, 12);
}

// بذرة التوليد: من معرّف الجلسة، عشان نفس الجلسة تطلع نفس الترتيب لو احتجنا نعيد بناءها.
export function seedOf(id: string): number {
    let h = 2166136261;
    for (let i = 0; i < id.length; i += 1) h = (Math.imul(h ^ id.charCodeAt(i), 16777619) >>> 0);
    return h >>> 0;
}

export function saveSession(state: SessionState): void {
    try {
        window.localStorage.setItem(keyOf(state.id), JSON.stringify(state));
        window.localStorage.setItem(LAST, state.id);
    } catch {
        // التخزين مقفول أو مليان: الجلسة بتكمل في الصفحة عادي من غير استرجاع.
    }
}

export function loadSession(id: string): SessionState | null {
    try {
        const raw = window.localStorage.getItem(keyOf(id));
        if (!raw) return null;
        const parsed = JSON.parse(raw) as SessionState;
        if (!parsed || parsed.v !== 1 || !Array.isArray(parsed.queue) || !parsed.queue.length) return null;
        return parsed;
    } catch {
        return null;
    }
}

export function clearSession(id: string): void {
    try {
        window.localStorage.removeItem(keyOf(id));
        if (window.localStorage.getItem(LAST) === id) window.localStorage.removeItem(LAST);
    } catch {
        // مفيش حاجة نعملها لو التخزين مقفول.
    }
}

export function lastSessionId(): string | null {
    try {
        return window.localStorage.getItem(LAST);
    } catch {
        return null;
    }
}

// معرّف الجلسة من الرابط (?s=...)، ومن غيره مفيش جلسة محفوظة.
export function sessionIdFromUrl(): string | null {
    try {
        const id = new URLSearchParams(window.location.search).get('s');
        return id && /^[a-z0-9]{6,24}$/.test(id) ? id : null;
    } catch {
        return null;
    }
}

// بنحط المعرّف في الرابط من غير ما نغيّر المسار (المسارات بتتقرأ من pathname).
export function setSessionIdInUrl(id: string | null): void {
    try {
        const url = new URL(window.location.href);
        if (id) url.searchParams.set('s', id);
        else url.searchParams.delete('s');
        window.history.replaceState(window.history.state, '', url.toString());
    } catch {
        // لو المتصفح رفض، الجلسة بتفضل شغالة في الصفحة.
    }
}
