// طبقة التقدّم: نقاط، ستريك، شارات، وإتقان كل درس.
// كل التخزين بيتلم من هنا ورا واجهة واحدة (ProgressStore)، عشان يتبدّل بحساب
// على Supabase بعدين من غير ما أي شاشة تتغيّر.

export type LessonProgress = {
    // آخر جلسة: كام سؤال اتجاوب وكام صح
    answered: number;
    correct: number;
    // أعلى نسبة إتقان وصلها الطالب في الدرس (٠–١٠٠)
    bestPct: number;
    attempts: number;
    updatedAt: string;
};

export type ProgressState = {
    version: 1;
    points: number;
    streak: number;
    // آخر يوم ذاكر فيه (YYYY-MM-DD) — منه بيتحسب الستريك
    lastDay: string;
    days: string[];
    // المفتاح: bankId||مفتاح الدرس
    lessons: Record<string, LessonProgress>;
    badges: string[];
};

export type ProgressStore = {
    read: () => ProgressState | null;
    write: (state: ProgressState) => void;
};

export const emptyProgress = (): ProgressState => ({
    version: 1,
    points: 0,
    streak: 0,
    lastDay: '',
    days: [],
    lessons: {},
    badges: [],
});

// أوزان النقاط حسب صعوبة السؤال: الصعب يستاهل أكتر.
const LEVEL_POINTS: Record<string, number> = {
    'سهل': 8,
    'متوسط': 10,
    'صعب': 15,
};

export const pointsForLevel = (level?: string) => LEVEL_POINTS[level || ''] ?? 10;

// شارات الإتقان والستريك: نفس التسمية بتتخزن في badges
export const badgeLabel = (id: string): string => {
    if (id.startsWith('mastery:')) return 'إتقان درس';
    const streak = id.match(/^streak:(\d+)$/);
    if (streak) return `ستريك ${streak[1]} يوم`;
    const points = id.match(/^points:(\d+)$/);
    if (points) return `${points[1]} نقطة`;
    return id;
};

const DAY_MS = 24 * 60 * 60 * 1000;
const dayKey = (date = new Date()) => {
    const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
};

const yesterdayKey = () => dayKey(new Date(Date.now() - DAY_MS));

const localStore: ProgressStore = {
    read() {
        if (typeof window === 'undefined') return null;
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw) as ProgressState;
            if (!parsed || parsed.version !== 1) return null;
            return { ...emptyProgress(), ...parsed };
        } catch {
            return null;
        }
    },
    write(state) {
        if (typeof window === 'undefined') return;
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
            // التخزين مقفول (وضع خاص مثلًا): التقدّم بيفضل في الذاكرة لحد ما الصفحة تقفل
        }
    },
};

const STORAGE_KEY = 'dodt-progress-v1';

let store: ProgressStore = localStore;
let state: ProgressState = localStore.read() || emptyProgress();
const listeners = new Set<() => void>();

// تبديل طبقة التخزين (Supabase بعدين) من غير لمس الشاشات
export function setProgressStore(next: ProgressStore) {
    store = next;
    state = next.read() || emptyProgress();
    listeners.forEach((fn) => fn());
}

export const getProgress = () => state;

export function subscribeProgress(fn: () => void) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}

function commit(next: ProgressState) {
    state = next;
    store.write(next);
    listeners.forEach((fn) => fn());
}

export const lessonStoreKey = (bankId: string, lessonKey: string) => `${bankId}||${lessonKey}`;

// بيتنادى مع كل إجابة في جلسة الحل
export function recordAnswer(input: { bankId: string; lessonKey: string; level?: string; correct: boolean }) {
    const key = lessonStoreKey(input.bankId, input.lessonKey);
    const prev = state.lessons[key] || { answered: 0, correct: 0, bestPct: 0, attempts: 0, updatedAt: '' };
    const today = dayKey();
    let streak = state.streak;
    let lastDay = state.lastDay;
    if (lastDay !== today) {
        streak = lastDay === yesterdayKey() ? state.streak + 1 : 1;
        lastDay = today;
    }
    const days = state.days.includes(today) ? state.days : [...state.days, today].slice(-400);
    commit({
        ...state,
        points: state.points + (input.correct ? pointsForLevel(input.level) : 0),
        streak,
        lastDay,
        days,
        lessons: {
            ...state.lessons,
            [key]: {
                ...prev,
                answered: prev.answered + 1,
                correct: prev.correct + (input.correct ? 1 : 0),
                updatedAt: new Date().toISOString(),
            },
        },
    });
}

export type SessionAward = {
    points: number;
    pct: number;
    streak: number;
    newBadges: string[];
};

// نهاية جلسة درس: بيثبت نسبة الإتقان، ويطلع الشارات الجديدة
// masteryBadge: false لجلسات التدريب، عشان شارة الإتقان تفضل على أسئلة المنهج بس.
export function finishLesson(input: { bankId: string; lessonKey: string; answered: number; correct: number; masteryBadge?: boolean }): SessionAward {
    const key = lessonStoreKey(input.bankId, input.lessonKey);
    const pct = input.answered ? Math.round((input.correct / input.answered) * 100) : 0;
    const prev = state.lessons[key] || { answered: 0, correct: 0, bestPct: 0, attempts: 0, updatedAt: '' };
    const badges = [...state.badges];
    const newBadges: string[] = [];
    const push = (id: string) => {
        if (!badges.includes(id)) {
            badges.push(id);
            newBadges.push(id);
        }
    };
    if (pct >= 80 && input.masteryBadge !== false) push(`mastery:${key}`);
    if (state.streak >= 3) push('streak:3');
    if (state.streak >= 7) push('streak:7');
    if (state.streak >= 30) push('streak:30');
    if (state.points >= 100) push('points:100');
    if (state.points >= 500) push('points:500');
    if (state.points >= 1000) push('points:1000');
    commit({
        ...state,
        badges,
        lessons: {
            ...state.lessons,
            [key]: {
                ...prev,
                answered: input.answered,
                correct: input.correct,
                bestPct: Math.max(prev.bestPct, pct),
                attempts: prev.attempts + 1,
                updatedAt: new Date().toISOString(),
            },
        },
    });
    return { points: state.points, pct, streak: state.streak, newBadges };
}

// نسبة إتقان مادة كاملة: متوسط أفضل نسبة لكل درس فيها
export function subjectMastery(bankId: string, lessonKeys: string[]): { pct: number; mastered: number; total: number } {
    const rows = lessonKeys.map((key) => state.lessons[lessonStoreKey(bankId, key)]);
    const done = rows.filter(Boolean) as LessonProgress[];
    const total = lessonKeys.length;
    const mastered = done.filter((row) => row.bestPct >= 80).length;
    const pct = total ? Math.round((done.reduce((sum, row) => sum + row.bestPct, 0) / total)) : 0;
    return { pct, mastered, total };
}

export function lessonProgress(bankId: string, lessonKey: string): LessonProgress | undefined {
    return state.lessons[lessonStoreKey(bankId, lessonKey)];
}
