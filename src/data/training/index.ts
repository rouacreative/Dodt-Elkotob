// بنك التدريب: أسئلة مولّدة من كتاب الطالب، منفصلة تمامًا عن بنوك المنهج.
// ملف لكل بنك، وده الفهرس اللي بيجمعهم. متعدّلش بإيدك — استخدم scripts/merge-training.mjs.
import type { Question } from '../types';
import { SETS as sets0 } from './ar3s-t1';
import { SETS as sets1 } from './chem3s-t1';
import { SETS as sets2 } from './christ3s-t1';
import { SETS as sets3 } from './eng3s-t1';
import { SETS as sets4 } from './eng3s2-t1';
import { SETS as sets5 } from './es3s-t1';
import { SETS as sets6 } from './geo3s-t1';
import { SETS as sets7 } from './history3s-t1';
import { SETS as sets8 } from './isl3s-t1';
import { SETS as sets9 } from './psy3s-t1';

export type TrainingSet = { bankId: string; unit: string; questions: Question[] };

export const TRAINING_SETS: TrainingSet[] = [...sets0, ...sets1, ...sets2, ...sets3, ...sets4, ...sets5, ...sets6, ...sets7, ...sets8, ...sets9];

export function trainingFor(bankId: string): TrainingSet[] {
    return TRAINING_SETS.filter((set) => set.bankId === bankId);
}

// أسئلة التدريب لدرس واحد بعينه
export function trainingQuestions(bankId: string, lessonKey: string | null): Question[] {
    const all = trainingFor(bankId).flatMap((set) => set.questions);
    if (!lessonKey) return all;
    return all.filter((q) => `${q.unit || ''}||${q.lesson}` === lessonKey);
}
