// بنك التدريب: أسئلة مولّدة من كتاب الطالب، منفصلة تمامًا عن بنوك المنهج.
// البيانات نفسها في ملف لكل بنك، وبتتحمّل وقت الحاجة عن طريق trainingLoaders؛
// اللي بيتحمّل مع الموقع هو الوصف الخفيف في meta.ts بس.
import type { Question } from '../types';
import { TRAINING_META, trainingLoaders, type TrainingBankMeta } from './meta';

export type { TrainingBankMeta, TrainingLessonMeta } from './meta';

export type TrainingSet = { bankId: string; unit: string; questions: Question[] };

const cache = new Map<string, TrainingSet[]>();

// وصف البنك (عدد الأسئلة، دروسه، مصدرها) من غير ما نحمّل الأسئلة.
export function trainingMetaFor(bankId: string): TrainingBankMeta | undefined {
    return TRAINING_META[bankId];
}

export const trainingBankIds = (): string[] => Object.keys(TRAINING_META);

// تحميل بنك تدريب كامل. النتيجة بتتخزن في الذاكرة فالرجوع لنفس المادة مش بيعيد التحميل.
export async function trainingFor(bankId: string): Promise<TrainingSet[]> {
    const hit = cache.get(bankId);
    if (hit) return hit;
    const loader = trainingLoaders[bankId];
    if (!loader) return [];
    try {
        const sets = await loader();
        cache.set(bankId, sets);
        return sets;
    } catch {
        return [];
    }
}

// أسئلة التدريب لدرس واحد بعينه
export async function trainingQuestions(bankId: string, lessonKey: string | null): Promise<Question[]> {
    const all = (await trainingFor(bankId)).flatMap((set) => set.questions);
    if (!lessonKey) return all;
    return all.filter((q) => `${q.unit || ''}||${q.lesson}` === lessonKey);
}
