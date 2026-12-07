// الطبقة المعزولة الوحيدة اللي بتكلّم مولّد الأسئلة.
// كل حاجة تانية في المنصة بتستخدم الملف ده، فلو العنوان أو شكل الطلب اتغيّر
// بيتغيّر هنا لوحده. السكرت بيتقرأ من متغير البيئة EXAM_API_KEY ومش مكتوب في الكود.

export const EXAM_GEN_URL = 'https://roua.rouacreative.workers.dev/api/exam-gen';

// الموديل على كلاودفلير، والوضع ده مخفي ورا علم لحد ما يتراجع محتواه.
export const examGenEnabled = () => process.env.EXAM_GEN_ENABLED === '1';
export const examGenConfigured = () => Boolean(process.env.EXAM_API_KEY);

export type DraftQuestion = {
    n: number;
    type: 'mcq' | 'open';
    text: string;
    marks: number;
    options?: string[];
    answer?: number;
    answer_text?: string;
    model_answer?: string;
};

export type DraftExam = {
    subject: string;
    grade: string;
    topic: string;
    count: number;
    marks: number;
    difficulty: 'easy' | 'medium' | 'hard';
    model: string;
    questions: DraftQuestion[];
};

export type ExamGenInput = {
    subject: string;
    grade: string;
    topic: string;
    count: number;
    types: ('mcq' | 'essay')[];
    marks: number;
    difficulty: 'easy' | 'medium' | 'hard';
};

export class ExamGenError extends Error {
    code: string;
    constructor(code: string, message: string) {
        super(message);
        this.code = code;
    }
}

// رسائل عربية لأخطاء الـendpoint، عشان المدرس يفهم اللي حصل.
const MESSAGES: Record<string, string> = {
    missing_fields: 'الطلب ناقص: المادة والصف والعدد مطلوبين.',
    bad_types: 'نوع الأسئلة المطلوب مش مدعوم.',
    ai_bad_json: 'المولّد رجّع رد مش مفهوم، جرّب تاني.',
    ai_quota: 'المولّد وصل حده دلوقتي، جرّب بعد شوية.',
    ai_busy: 'المولّد مشغول دلوقتي، جرّب تاني بعد لحظات.',
    unauthorized: 'مفتاح المولّد غلط، محتاج مراجعة من الإدارة.',
    not_configured: 'المولّد مش متوصل على السيرفر لسه.',
};

const clampInt = (value: unknown, min: number, max: number, fallback: number) => {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, Math.round(number)));
};

export function normalizeInput(raw: Record<string, unknown>): ExamGenInput {
    const subject = String(raw.subject || '').trim();
    const grade = String(raw.grade || '').trim();
    if (!subject || !grade) throw new ExamGenError('missing_fields', MESSAGES.missing_fields);
    const rawTypes = Array.isArray(raw.types) ? raw.types.map((type) => String(type)) : ['mcq'];
    const types = rawTypes
        .map((type) => (type === 'essay' || type === 'open' ? 'essay' : type === 'mcq' ? 'mcq' : null))
        .filter((type): type is 'mcq' | 'essay' => Boolean(type));
    if (!types.length) throw new ExamGenError('bad_types', MESSAGES.bad_types);
    const difficultyRaw = String(raw.difficulty || 'medium');
    const difficulty = difficultyRaw === 'easy' || difficultyRaw === 'hard' ? difficultyRaw : 'medium';
    return {
        subject,
        grade,
        topic: String(raw.topic || '').trim(),
        count: clampInt(raw.count, 1, 15, 5),
        types: types.filter((type, index) => types.indexOf(type) === index),
        marks: clampInt(raw.marks, 1, 20, 1),
        difficulty,
    };
}

// تنظيف أسئلة المولّد: نوع صريح، اختيارات غير فاضية، إجابة جوه الاختيارات، ودرجة موجبة.
export function normalizeQuestions(list: unknown, fallbackMarks: number): DraftQuestion[] {
    if (!Array.isArray(list)) throw new ExamGenError('ai_bad_json', MESSAGES.ai_bad_json);
    const out: DraftQuestion[] = [];
    list.forEach((item, index) => {
        const row = (item || {}) as Record<string, unknown>;
        const text = String(row.text || '').trim();
        if (!text) return;
        const rawType = String(row.type || '').toLowerCase();
        const options = Array.isArray(row.options) ? row.options.map((option) => String(option).trim()).filter(Boolean) : [];
        const type: 'mcq' | 'open' = rawType === 'essay' || rawType === 'open' || !options.length ? 'open' : 'mcq';
        const marks = clampInt(row.marks, 1, 20, fallbackMarks);
        if (type === 'mcq') {
            if (options.length < 2) return;
            const answer = Number(row.answer);
            if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) return;
            out.push({ n: out.length + 1, type, text, marks, options, answer });
            return;
        }
        const modelAnswer = String(row.model_answer || row.answer_text || '').trim();
        out.push({ n: out.length + 1, type, text, marks, model_answer: modelAnswer || undefined });
    });
    if (!out.length) throw new ExamGenError('ai_bad_json', MESSAGES.ai_bad_json);
    return out;
}

export async function generateExam(raw: Record<string, unknown>): Promise<DraftExam> {
    if (!examGenConfigured()) throw new ExamGenError('not_configured', MESSAGES.not_configured);
    const input = normalizeInput(raw);
    let response: Response;
    try {
        response = await fetch(EXAM_GEN_URL, {
            method: 'POST',
            headers: { 'content-type': 'application/json', 'x-exam-key': String(process.env.EXAM_API_KEY || '') },
            body: JSON.stringify(input),
        });
    } catch {
        throw new ExamGenError('ai_busy', MESSAGES.ai_busy);
    }
    const data = (await response.json().catch(() => ({}))) as Record<string, unknown>;
    if (response.status === 401) throw new ExamGenError('unauthorized', MESSAGES.unauthorized);
    if (response.status === 503) {
        const code = String(data.error || 'ai_busy');
        throw new ExamGenError(code, MESSAGES[code] || MESSAGES.ai_busy);
    }
    if (response.status === 502) throw new ExamGenError('ai_bad_json', MESSAGES.ai_bad_json);
    if (!response.ok || data.ok === false) {
        const code = String(data.error || 'ai_busy');
        throw new ExamGenError(code, MESSAGES[code] || 'المولّد مش قادر يجهّز الامتحان دلوقتي.');
    }
    return {
        ...input,
        model: String(data.model || 'cloudflare'),
        questions: normalizeQuestions(data.questions, input.marks),
    };
}
