// بنك التدريب: أسئلة مولّدة من كتاب الطالب، منفصلة تمامًا عن بنوك المنهج.
// ملف لكل بنك، وده الفهرس اللي بيجمعهم. متعدّلش بإيدك — استخدم scripts/merge-training.mjs.
import type { Question } from '../types';
import { SETS as sets0 } from './am2s-t1';
import { SETS as sets1 } from './am3s-t1';
import { SETS as sets2 } from './am3s-t1-pred';
import { SETS as sets3 } from './ar1s-t1';
import { SETS as sets4 } from './ar1s-t1-pred';
import { SETS as sets5 } from './ar2s-t1';
import { SETS as sets6 } from './ar2s-t1-pred';
import { SETS as sets7 } from './ar3s-t1';
import { SETS as sets8 } from './ar3s-t1-pred';
import { SETS as sets9 } from './bio3s-t1';
import { SETS as sets10 } from './bio3s-t1-pred';
import { SETS as sets11 } from './chem2s-t1';
import { SETS as sets12 } from './chem2s-t1-pred';
import { SETS as sets13 } from './chem3s-t1';
import { SETS as sets14 } from './chem3s-t1-pred';
import { SETS as sets15 } from './christ1s-t1';
import { SETS as sets16 } from './christ1s-t1-pred';
import { SETS as sets17 } from './christ2s-t1';
import { SETS as sets18 } from './christ3s-t1';
import { SETS as sets19 } from './citizenship2s-t1';
import { SETS as sets20 } from './de1s-t1';
import { SETS as sets21 } from './de2s-t1';
import { SETS as sets22 } from './de3s-t1';
import { SETS as sets23 } from './eng1s-t1';
import { SETS as sets24 } from './eng2s-t1';
import { SETS as sets25 } from './eng3s-t1';
import { SETS as sets26 } from './eng3s-t1-pred';
import { SETS as sets27 } from './eng3s2-t1';
import { SETS as sets28 } from './es1s-t1';
import { SETS as sets29 } from './es2s-t1';
import { SETS as sets30 } from './es3s-t1';
import { SETS as sets31 } from './esl1s-t1';
import { SETS as sets32 } from './esl2s-t1';
import { SETS as sets33 } from './fr1s-t1';
import { SETS as sets34 } from './fr2s-t1';
import { SETS as sets35 } from './fr3s-t1';
import { SETS as sets36 } from './fr3s2-t1';
import { SETS as sets37 } from './fsl1s-t1';
import { SETS as sets38 } from './fsl2s-t1';
import { SETS as sets39 } from './geo3s-t1';
import { SETS as sets40 } from './geo3s-t1-pred';
import { SETS as sets41 } from './geodev2s-t1';
import { SETS as sets42 } from './geodev2s-t1-pred';
import { SETS as sets43 } from './gm2s-t1';
import { SETS as sets44 } from './history1s-t1';
import { SETS as sets45 } from './history1s-t1-pred';
import { SETS as sets46 } from './history2s-t1';
import { SETS as sets47 } from './history3s-t1';
import { SETS as sets48 } from './history3s-t1-pred';
import { SETS as sets49 } from './ict1s-t1';
import { SETS as sets50 } from './ict1s-t1-pred';
import { SETS as sets51 } from './ict2s-t1';
import { SETS as sets52 } from './ict3s-t1';
import { SETS as sets53 } from './isl1s-t1';
import { SETS as sets54 } from './isl1s-t1-pred';
import { SETS as sets55 } from './isl2s-t1';
import { SETS as sets56 } from './isl2s-t1-pred';
import { SETS as sets57 } from './isl3s-t1';
import { SETS as sets58 } from './it1s-t1';
import { SETS as sets59 } from './it2s-t1';
import { SETS as sets60 } from './it3s-t1';
import { SETS as sets61 } from './math1s-t1';
import { SETS as sets62 } from './math1s-t1-pred';
import { SETS as sets63 } from './nat3s-t1';
import { SETS as sets64 } from './phil1s-t1';
import { SETS as sets65 } from './phil1s-t1-pred';
import { SETS as sets66 } from './phy2s-t1';
import { SETS as sets67 } from './phy3s-t1';
import { SETS as sets68 } from './phy3s-t1-pred';
import { SETS as sets69 } from './pm2s-t1';
import { SETS as sets70 } from './pms3-t1';
import { SETS as sets71 } from './pms3-t1-pred';
import { SETS as sets72 } from './psy2s-t1';
import { SETS as sets73 } from './psy2s-t1-pred';
import { SETS as sets74 } from './psy3s-t1';
import { SETS as sets75 } from './sci1s-t1';
import { SETS as sets76 } from './sci1s-t1-pred';
import { SETS as sets77 } from './st3s-t1';
import { SETS as sets78 } from './st3s-t1-pred';

export type TrainingSet = { bankId: string; unit: string; questions: Question[] };

export const TRAINING_SETS: TrainingSet[] = [...sets0, ...sets1, ...sets2, ...sets3, ...sets4, ...sets5, ...sets6, ...sets7, ...sets8, ...sets9, ...sets10, ...sets11, ...sets12, ...sets13, ...sets14, ...sets15, ...sets16, ...sets17, ...sets18, ...sets19, ...sets20, ...sets21, ...sets22, ...sets23, ...sets24, ...sets25, ...sets26, ...sets27, ...sets28, ...sets29, ...sets30, ...sets31, ...sets32, ...sets33, ...sets34, ...sets35, ...sets36, ...sets37, ...sets38, ...sets39, ...sets40, ...sets41, ...sets42, ...sets43, ...sets44, ...sets45, ...sets46, ...sets47, ...sets48, ...sets49, ...sets50, ...sets51, ...sets52, ...sets53, ...sets54, ...sets55, ...sets56, ...sets57, ...sets58, ...sets59, ...sets60, ...sets61, ...sets62, ...sets63, ...sets64, ...sets65, ...sets66, ...sets67, ...sets68, ...sets69, ...sets70, ...sets71, ...sets72, ...sets73, ...sets74, ...sets75, ...sets76, ...sets77, ...sets78];

export function trainingFor(bankId: string): TrainingSet[] {
    return TRAINING_SETS.filter((set) => set.bankId === bankId);
}

// أسئلة التدريب لدرس واحد بعينه
export function trainingQuestions(bankId: string, lessonKey: string | null): Question[] {
    const all = trainingFor(bankId).flatMap((set) => set.questions);
    if (!lessonKey) return all;
    return all.filter((q) => `${q.unit || ''}||${q.lesson}` === lessonKey);
}
