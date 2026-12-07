// اقتراح درجة السؤال المقالي. الملف ده معزول عن أي حاجة تانية:
// دلوقتي بيحسب تقدير من الكلمات المشتركة مع الإجابة النموذجية،
// ولما يتوفر مفتاح موديل ذكاء اصطناعي بيتغيّر الملف ده لوحده.

export type SuggestInput = {
    questionText: string;
    modelAnswer: string;
    rubric?: string | null;
    answerText: string;
    marks: number;
};

export type Suggestion = { marks: number; reason: string; method: 'estimate' | 'model' };

const DIACRITICS = /[\u064B-\u0652\u0670\u0640]/g;

function words(text: string): string[] {
    return text
        .replace(DIACRITICS, '')
        .replace(/[^\p{L}\p{N}\s]/gu, ' ')
        .split(/\s+/)
        .map((word) => word.trim())
        .filter((word) => word.length > 1);
}

const STOP = new Set(['في', 'من', 'على', 'عن', 'إلى', 'الى', 'أن', 'ان', 'التي', 'الذي', 'هو', 'هي', 'ما', 'لا', 'مع', 'هذا', 'هذه', 'ذلك', 'كل', 'بين', 'حتى', 'أو', 'او', 'ثم', 'قد', 'كان', 'كانت']);

function content(list: string[]): string[] {
    return list.filter((word) => !STOP.has(word));
}

export function suggestMarks(input: SuggestInput): Suggestion {
    const answer = content(words(input.answerText || ''));
    const model = content(words(input.modelAnswer || ''));
    const marks = Number(input.marks) || 0;

    if (!answer.length) {
        return { marks: 0, reason: 'مفيش إجابة مكتوبة، فالدرجة صفر لحد ما المدرس يراجع.', method: 'estimate' };
    }
    if (!model.length) {
        return { marks: 0, reason: 'مفيش إجابة نموذجية للسؤال ده، فالمدرس هو اللي يحدد الدرجة.', method: 'estimate' };
    }

    const modelSet = new Set(model);
    const shared = new Set(answer.filter((word) => modelSet.has(word)));
    const coverage = shared.size / modelSet.size;
    const lengthFactor = Math.min(1, answer.length / Math.max(3, Math.round(model.length * 0.5)));
    const ratio = Math.max(0, Math.min(1, coverage * 0.75 + lengthFactor * 0.25));
    const raw = marks * ratio;
    const rounded = Math.round(raw * 4) / 4;
    const suggested = Math.max(0, Math.min(marks, rounded));

    return {
        marks: suggested,
        reason: `تقدير مش موديل ذكاء اصطناعي: الإجابة فيها ${shared.size} كلمة من ${modelSet.size} كلمة أساسية في الإجابة النموذجية (${Math.round(coverage * 100)}%)، وطولها ${answer.length} كلمة. المراجعة النهائية للمدرس.`,
        method: 'estimate',
    };
}
