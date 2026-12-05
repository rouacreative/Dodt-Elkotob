import type { Question, ModelPaper } from '../data/types';

// سؤال جاي من نموذج وزارة: نص السؤال للوزارة، والإجابة والشرح من دودة الكتب.
export type QuizQ = Question & { passage?: string; scored?: boolean; image?: string };

export const EXAM_SIZE = 10;

export function shuffle<T>(list: T[]): T[] {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
    }
    return copy;
}

// كل محاولة بتاخد ترتيب أسئلة جديد وترتيب اختيارات جديد، ومؤشر الإجابة بيتحرك مع الاختيار.
export function prepare(list: Question[], limit?: number): Question[] {
    const picked = limit ? shuffle(list).slice(0, Math.min(limit, list.length)) : shuffle(list);
    return picked.map((q) => {
        const order = shuffle(q.options.map((_, i) => i));
        return { ...q, options: order.map((i) => q.options[i]), answer: order.indexOf(q.answer) };
    });
}

export function scrollToId(id: string) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function paperQuestions(paper: ModelPaper, images: Record<string, string>): QuizQ[] {
    return paper.questions.map((q) => ({
        id: `${paper.id}-q${q.n}`,
        lesson: paper.title,
        text: q.text,
        options: q.options,
        answer: q.answer === null ? -1 : q.answer,
        explain: q.why,
        passage: q.passage || undefined,
        scored: q.scored,
        image: q.image ? images[q.image] : undefined,
    }));
}
