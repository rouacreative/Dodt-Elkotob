// تصحيح أسئلة التدريب: اختيار من متعدد (على الحقول العادية) + الأنواع الأربعة التانية
// (صح/خطأ، أكمل، مطابقة، ترتيب) اللي حمولتها في q.training.
import type { Question } from '../data/types';

// إجابة الطالب حسب نوع السؤال
export type TrainingAnswerValue =
    | boolean // صح/خطأ
    | string // أكمل
    | number[] // ترتيب: ترتيب المؤشرات
    | Record<string, string>; // مطابقة: الطرف الأيسر ← الطرف الأيمن

// تطبيع للمقارنة: نشيل التشكيل والتطويل ونظبط المسافات، ونشيل الترقيم في آخر الإجابة،
// واللاتيني يبقى غير حسّاس لحالة الحرف (study = Study = STUDY).
// الهمزات (أ/إ/آ) والتاء المربوطة/الهاء بتفضل زي ما هي — التسامح فيها بيخلي الغلط يعدي.
export const normalizeFill = (value: string): string =>
    value
        .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/[.,،؛;:!?؟…"'«»()\[\]]+$/g, '')
        .trim()
        .toLowerCase();

export const trainingType = (q: Question): 'mcq' | 'tf' | 'fill' | 'match' | 'order' | 'essay' => (q.training ? q.training.type : 'mcq');

// المقالي بيتكتب وبيتقارن بنموذج الإجابة، ومابيتصححش آليًا ومابيدخلش في حساب الإتقان.
export const isScored = (q: Question): boolean => trainingType(q) !== 'essay';

// هل الإجابة صح؟ (المطابقة والترتيب: درجة كاملة أو صفر، مفيش نصف درجة)
export function gradeTraining(q: Question, value: TrainingAnswerValue | undefined): boolean {
    const payload = q.training;
    if (!payload) return false;
    if (value === undefined || value === null) return false;
    if (payload.type === 'tf') return typeof value === 'boolean' && value === payload.answer;
    if (payload.type === 'fill') {
        if (typeof value !== 'string') return false;
        const got = normalizeFill(value);
        if (!got) return false;
        const accepted = [payload.answer, ...(payload.bank || [])].map(normalizeFill);
        return accepted.indexOf(got) >= 0;
    }
    if (payload.type === 'match') {
        if (typeof value !== 'object' || Array.isArray(value)) return false;
        const map = value as Record<string, string>;
        // المطابقة بتتخزن بترتيب الزوج (مش بنص الطرف الأيسر) عشان الكتاب فيه أكتر من صف بنفس الطرف
        return payload.pairs.every((pair, index) => map[String(index)] === pair[1]);
    }
    if (payload.type === 'essay') return typeof value === 'string' && value.trim() !== '';
    if (!Array.isArray(value)) return false;
    return value.length === payload.answer.length && value.every((index, at) => index === payload.answer[at]);
}

// نص إجابة الطالب في سؤال تدريب (للعرض في المراجعة)
export function trainingAnswerText(q: Question, value: TrainingAnswerValue | undefined): string {
    const payload = q.training;
    if (!payload || value === undefined) return '';
    if (payload.type === 'tf') return value === true ? 'صح' : 'غلط';
    if (payload.type === 'fill') return typeof value === 'string' ? value : '';
    if (payload.type === 'match') {
        const map = value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, string>) : {};
        return payload.pairs.map((pair, index) => pair[0] + ' ← ' + (map[String(index)] || '—')).join(' · ');
    }
    if (payload.type === 'essay') return typeof value === 'string' ? value : '';
    if (payload.type !== 'order') return '';
    if (!Array.isArray(value)) return '';
    return value.map((index: number) => payload.items[index]).join(' ← ');
}

// نص الإجابة الصح للعرض في المراجعة
export function trainingCorrectText(q: Question): string {
    const payload = q.training;
    if (!payload) return q.answer >= 0 ? q.options[q.answer] || '' : '';
    if (payload.type === 'tf') return payload.answer ? 'صح' : 'غلط';
    if (payload.type === 'fill') return payload.answer;
    if (payload.type === 'match') return payload.pairs.map((pair) => pair[0] + ' ← ' + pair[1]).join(' · ');
    if (payload.type === 'essay') return payload.modelAnswer;
    return payload.answer.map((index) => payload.items[index]).join(' ← ');
}

// خلط ثابت للاختيارات (بذرة من نص السؤال) عشان الترتيب ميتغيّرش مع كل رندر
export function stableShuffle<T>(list: T[], seed: string): T[] {
    let hash = 2166136261;
    for (let i = 0; i < seed.length; i++) {
        hash ^= seed.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
        hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
        const j = Math.abs(hash) % (i + 1);
        const tmp = out[i];
        out[i] = out[j];
        out[j] = tmp;
    }
    return out;
}
