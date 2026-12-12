import type { Bank, Question, ModelPaper } from '../data/types';
import aliasesByBank from '../data/lesson-aliases.json';

// سؤال جاي من نموذج وزارة: نص السؤال للوزارة، والإجابة والشرح من دودة الكتب.
export type QuizQ = Question & { passage?: string; passageId?: string; scored?: boolean; image?: string; marks?: number; section?: string; paperKind?: 'ministry' | 'ours'; n?: number; modelAnswer?: string; provisional?: boolean; hasMarks?: boolean; answers?: number[] | null };

export const EXAM_SIZE = 10;
// امتحان الدرس بياخد أسئلة الدرس كلها لحد ٢٠ سؤال، والوقت دقيقة لكل سؤال.
export const LESSON_EXAM_SIZE = 20;
// أقل وقت لامتحان الدرس، حتى لو الدرس فيه سؤال أو سؤالين.
export const LESSON_EXAM_MINUTES = 5;
export const FULL_EXAM_SIZE = 30;
export const LESSON_MINUTES = 10;
export const FULL_MINUTES = 30;

// عدد نسخ الامتحان الشامل اللي بنعرضها حسب حجم البنك
export function examVariants(total: number): number {
    if (total >= 90) return 3;
    if (total >= 40) return 2;
    return 1;
}

// مولّد أرقام شبه عشوائي ببذرة ثابتة: نفس البذرة = نفس الترتيب، عشان الجلسة
// المحفوظة تقدر تعيد بناء نفس الأسئلة بنفس الترتيب بعد الريفريش.
export function seededRandom(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
        state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
        return state / 4294967296;
    };
}

export function shuffle<T>(list: T[], rnd: () => number = Math.random): T[] {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(rnd() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
    }
    return copy;
}

// كل محاولة بتاخد ترتيب أسئلة جديد وترتيب اختيارات جديد، ومؤشر الإجابة بيتحرك مع الاختيار.
export function prepare(list: Question[], limit?: number, rnd: () => number = Math.random): Question[] {
    const picked = limit ? shuffle(list, rnd).slice(0, Math.min(limit, list.length)) : shuffle(list, rnd);
    return picked.map((q) => {
        const order = shuffle(q.options.map((_, i) => i), rnd);
        return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
    });
}

export function scrollToId(id: string) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function paperQuestions(paper: ModelPaper, images: Record<string, string>): QuizQ[] {
    // القطعة بتتطبع مرة واحدة مع أول سؤال في مجموعتها، وباقي المجموعة بيحمل معرّفها بس،
    // فبنجمع النصوص الأول عشان كل سؤال في المجموعة يلاقي قطعته.
    const passageById: Record<string, string> = {};
    paper.questions.forEach((q) => {
        if (q.passageId && q.passage) passageById[q.passageId] = q.passage;
    });
    // المعرّف بيتاخد من ترتيب السؤال في الورقة مش من رقمه المطبوع، لأن الأوراق المجمعة
    // بترقّم من جديد داخل كل مادة وده كان بيكرّر نفس المعرّف.
    return paper.questions.map((q, i) => ({
        id: `${paper.id}-q${i + 1}`,
        n: q.n,
        lesson: paper.title,
        text: q.text,
        options: q.options,
        answer: q.answer === null ? -1 : q.answer,
        explain: q.why,
        passage: q.passage || (q.passageId ? passageById[q.passageId] : undefined) || undefined,
        passageId: q.passageId || undefined,
        answers: q.answers || undefined,
        scored: q.scored,
        modelAnswer: q.modelAnswer || undefined,
        provisional: q.provisional || undefined,
        // هل الورقة نفسها بتحمل درجات؟ الورقة اللي بلا درجات مايتعرضش فيها شارة درجة لكل سؤال.
        hasMarks: Boolean((paper.sections || []).some((sec) => sec.marks)) || paper.questions.some((q) => typeof q.marks === 'number'),
        marks: q.marks === undefined ? (q.scored === false ? 0 : 1) : q.marks,
        paperKind: paper.kind || 'ministry',
        section: q.section,
        image: q.image ? images[q.image] : undefined,
    }));
}

// درجة الورقة على الأسئلة المنشورة: مجموع درجات الأسئلة المحسوبة.
// دي مش الدرجة الرسمية للورقة، لأن الأسئلة المقالية مش منشورة.
export function paperMarks(paper: ModelPaper): number {
    return paper.questions.reduce((sum, q) => sum + (q.scored === false ? 0 : (q.marks === undefined ? 1 : q.marks)), 0);
}

// ورقة ترويستها فيها قسم بدرجتين وأسئلتها مش متسجّلة عليها الدرجة: الحساب هيطلع ناقص،
// فبنوقف عرض الدرجة بدل ما نطلع رقم غلط شكله نتيجة.
export function markingLoaded(paper: ModelPaper): boolean {
    const hasTwoMarkSection = (paper.sections || []).some((sec) => (sec.marks || 0) > 1);
    if (!hasTwoMarkSection) return true;
    return paper.questions.every((q) => q.scored === false || typeof q.marks === 'number');
}

// إجمالي درجات الورقة المطبوع في ترويسة أقسامها (زي ٤٠ درجة).
// إجمالي الورقة = مجموع درجات أسئلتها. درجات الأقسام في الترويسة هي درجة السؤال الواحد
// (زي «ثانياً: أسئلة موضوعية — ٢ درجة»)، فمجموعها مش إجمالي الورقة.
export function paperPrintedTotal(paper: ModelPaper): number {
    if (typeof paper.totalMarks === 'number' && paper.totalMarks > 0) return paper.totalMarks;
    // مجموع درجات الورقة من درجات أسئلتها نفسها. أقسام الورقة بتحمل درجة السؤال الواحد
    // مش مجموع القسم، فجمعها بيدّي رقم غلط لما يكون القسم فيه أكتر من سؤال.
    const fromQuestions = paper.questions.reduce(
        (sum, q) => sum + (typeof q.marks === 'number' ? q.marks : q.scored === false ? 0 : 1),
        0,
    );
    if (fromQuestions > 0) return fromQuestions;
    return (paper.sections || []).reduce((sum, sec) => sum + (sec.marks || 0), 0);
}

// درجات الأسئلة المقالية اللي بتتصحح يدويًا.
export function paperOpenMarks(paper: ModelPaper): number {
    return paper.questions.reduce((sum, q) => sum + (q.scored === false ? (q.marks || 0) : 0), 0);
}

// مدة الورقة لما ماتكونش مكتوبة في الورقة نفسها: تقدير من عدد أسئلتها، مش رقم ثابت.
// دقيقة ونص لكل سؤال اختيار من متعدد، وعشر دقايق لكل سؤال مقالي، مقرّبة لأقرب ٥ دقايق،
// وبين ١٥ و١٨٠ دقيقة. التقدير ده بيتقال للطالب صريح إنه تقدير.
export function paperEstimateMinutes(paper: ModelPaper): number {
    const open = paper.questions.filter((q) => q.options.length === 0).length;
    const mcq = paper.questions.length - open;
    const raw = mcq * 1.5 + open * 10;
    const rounded = Math.round(raw / 5) * 5;
    return Math.min(180, Math.max(15, rounded));
}

// مدة الورقة ومصدرها: من ترويسة الورقة نفسها، أو تقدير من عدد الأسئلة.
export function paperTime(paper: ModelPaper): { minutes: number; source: 'paper' | 'estimate' | 'none' } {
    // الورقة اللي مش مذكور فيها زمن مالهاش مؤقت خالص، مش تقدير.
    if (paper.minutes) return { minutes: paper.minutes, source: 'paper' };
    return { minutes: 0, source: 'none' };
}

export function paperMinutes(paper: ModelPaper): number {
    return paperTime(paper).minutes;
}

// كل سؤال بينتمي لوحدة ودرس، والدرس هو أصغر وحدة يذاكرها الطفل.
export type LessonItem = { key: string; lesson: string; official?: string; page?: string; count: number };
export type LessonGroup = { unit: string; official?: string; lessons: LessonItem[] };

export function lessonKey(q: Question): string {
    return `${q.unit || ''}||${q.lesson}`;
}

export function groupLessons(bank: Bank): LessonGroup[] {
    const groups: LessonGroup[] = [];
    const index: Record<string, LessonGroup> = {};
    const table = bank.lessons || [];
    const officialOf = (unit: string, lesson: string) => table.filter((l) => l.unit === unit && l.lesson === lesson)[0];
    bank.questions.forEach((q) => {
        const unit = q.unit || bank.unit;
        const key = lessonKey({ ...q, unit } as Question);
        if (!index[unit]) {
            const uname = (bank.units || []).filter((u) => u.unit === unit)[0];
            index[unit] = { unit, official: uname && uname.official, lessons: [] };
            groups.push(index[unit]);
        }
        const found = index[unit].lessons.filter((l) => l.key === key)[0];
        if (found) found.count += 1;
        else {
            const row = officialOf(unit, q.lesson);
            index[unit].lessons.push({
                key,
                lesson: q.lesson,
                official: q.officialLesson || (row && row.official) || undefined,
                page: row && row.page,
                count: 1,
            });
        }
    });
    // دروس موجودة في الكتاب ومفيش عليها أسئلة بعد: بتظهر بسطر فاضي بدل ما تختفي
    table.forEach((row) => {
        const key = `${row.unit}||${row.lesson}`;
        const group = index[row.unit] || (index[row.unit] = { unit: row.unit, lessons: [] }, groups.push(index[row.unit]), index[row.unit]);
        if (group.lessons.filter((l) => l.key === key).length) return;
        group.lessons.push({ key, lesson: row.lesson, official: row.official, page: row.page, count: 0 });
    });
    return groups;
}

// أسماء دروس قديمة اتغيّرت: مفتاح الدرس القديم بيتحوّل للاسم الحالي بدل ما اللينك يكسر
const lessonAliases: Record<string, string> = (() => {
    const flat: Record<string, string> = {};
    Object.values(aliasesByBank as Record<string, Record<string, string>>).forEach((rows) => {
        Object.entries(rows || {}).forEach(([from, to]) => {
            flat[from] = to;
        });
    });
    return flat;
})();

export function questionsForLesson(list: Question[], key: string | null): Question[] {
    if (!key) return list;
    const direct = list.filter((q) => lessonKey(q) === key);
    if (direct.length) return direct;
    const [unit, lesson] = key.split('||');
    const current = lessonAliases[lesson || ''];
    if (!current) return direct;
    return list.filter((q) => lessonKey(q) === `${unit}||${current}`);
}
