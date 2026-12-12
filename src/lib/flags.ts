// مفاتيح تشغيل الميزات اللي لسه محتاجة محتوى أو قرار.
import type { Question } from '../data/types';

// دروس الاستماع: مفيش ملفات صوت في المنصة لسه، فالأسئلة اللي مربوطة بدرس استماع
// بتتعرض كنص قراءة (لما يكون فيه نص) وبتتستثنى من الامتحانات المحسوبة لحد ما يتسجل صوت.
export const listeningEnabled = false;

// سؤال مربوط بدرس استماع أو موضوع استماع.
export const isListeningQuestion = (q: Question): boolean =>
    /(استماع|Listening)/i.test(`${q.lesson || ''} ${q.topic || ''} ${q.unit || ''}`);

// سؤال استماع مالوش نص: الطالب مش قادر يحله، فمش بيتحسب في أي امتحان.
export const isUnanswerableListening = (q: Question): boolean => isListeningQuestion(q) && !q.transcript;
