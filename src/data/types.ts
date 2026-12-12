// أنواع بيانات المحتوى: بنوك الأسئلة على المنهج، ونماذج الوزارة الرسمية.

// مصدر سؤال التوقعات: الفيديو والتوقيت اللي اتقال فيه السؤال والإجابة.
export type QuestionSource = {
    // 'training' = سؤال تدريب مولّد من كتاب الطالب، مش من بنك المنهج
    type: string;
    url: string;
    title?: string;
    channel?: string;
    videoDuration?: string;
    timestamp?: string;
    timestampSeconds?: number;
    answerTimestamp?: string;
    answerTimestampSeconds?: number;
    examScope?: string;
};

export type BankVideo = {
    url: string;
    title?: string;
    channel?: string;
    duration?: string;
    scope?: string;
};

export type Question = {
    // نص الاستماع اللي الطالب بيقراه قبل السؤال (لحد ما يتسجل صوت حقيقي)
    transcript?: string;
    // صفحة نص الاستماع المطبوعة في الكتاب (مش صفحة الدرس)
    transcriptPage?: string;
    id: string;
    unit?: string;
    lesson: string;
    // الاسم الرسمي للدرس كما هو مطبوع في كتاب الوزارة؛ الاسم اللي فوق بيفضل مفتاح الروابط
    officialLesson?: string;
    topic?: string;
    level?: 'سهل' | 'متوسط' | 'صعب';
    text: string;
    options: string[];
    answer: number;
    explain: string;
    page?: string;
    // صورة السؤال (خريطة أو رسم مقصوص من صفحة الكتاب). المسار بيتحط في مجلد
    // public/figs، والعارض بيوريها فوق الاختيارات وبتتكبر بالضغط عليها.
    image?: string;
    // سؤال من بنك توقعات: عليه وسم «توقعات» ومصدره فيديو مش كتاب وزاري
    tag?: string;
    // مصدر السؤال: فيديو توقعات، أو علامة 'training' لأسئلة بنك التدريب
    source?: QuestionSource | 'training' | 'predictions';
    // نوع سؤال التدريب وحمولته. الغياب معناه mcq (زي الـ٦١ سؤال الأولى).
    training?: TrainingPayload;
};

export type TrainingType = 'mcq' | 'tf' | 'fill' | 'match' | 'order';

// حمولة سؤال التدريب حسب نوعه. الاختيار من متعدد بيفضل على الحقول العادية
// (options + answer رقم)، والأنواع التانية بتاخد حمولتها هنا.
export type TrainingPayload =
    | { type: 'tf'; answer: boolean; fix?: string }
    | { type: 'fill'; answer: string; bank?: string[] }
    | { type: 'match'; pairs: [string, string][] }
    | { type: 'order'; items: string[]; answer: number[] }
    // المقالي: الطالب بيكتب إجابته بحرية وبعدها بتظهر الإجابة النموذجية للمقارنة، ومابيتصححش آليًا.
    | { type: 'essay'; modelAnswer: string };

export type Bank = {
    id: string;
    // 'predictions' = بنك توقعات من فيديوهات، مش بنك منهج رسمي
    kind?: 'predictions';
    label?: string;
    sourceBank?: string;
    videos?: BankVideo[];
    stage: string;
    grade: string;
    subject: string;
    term: string;
    unit: string;
    note: string;
    // جدول أسماء الدروس الرسمية على مستوى البنك (بيمشي على الوحدة + اسم الدرس المخزن)
    lessons?: BankLesson[];
    // أسماء الوحدات الرسمية من كتاب الوزارة
    units?: BankUnit[];
    questions: Question[];
};

// بيانات البنك من غير الأسئلة: بتتحمّل مع الموقع، والأسئلة بتتحمّل كسول وقت فتح الدرس
export type BankMeta = {
    id: string;
    kind?: string;
    label?: string;
    channel?: string;
    stage: string;
    grade: string;
    subject: string;
    term: string;
    total: number;
};

export type BankUnit = {
    unit: string;
    official: string;
    page?: string;
    // صورة السؤال (خريطة أو رسم مقصوص من صفحة الكتاب). المسار بيتحط في مجلد
    // public/figs، والعارض بيوريها فوق الاختيارات وبتتكبر بالضغط عليها.
    image?: string;
};

export type BankLesson = {
    unit: string;
    lesson: string;
    official?: string;
    page?: string;
    // صورة السؤال (خريطة أو رسم مقصوص من صفحة الكتاب). المسار بيتحط في مجلد
    // public/figs، والعارض بيوريها فوق الاختيارات وبتتكبر بالضغط عليها.
    image?: string;
};

export type ModelQuestion = {
    n: number;
    text: string;
    image?: string | null;
    options: string[];
    answer: number | null;
    why: string;
    passage?: string | null;
    scored: boolean;
    // نوع السؤال كما هو مطبوع في الورقة (اختيار من متعدد / مقالي)، ومستواه
    type?: string | null;
    level?: string | null;
    // إجابة نموذجية للسؤال المقالي: بتتعرض للطالب ومابتتحسبش في الدرجة الآلية
    modelAnswer?: string | null;
    // إجابة نموذجية مبدئية محتاجة مراجعة مدرس قبل ما تبقى نهائية
    provisional?: boolean | null;
    // معرّف القطعة اللي السؤال تابع لها: أول سؤال في المجموعة بيحمل النص، والباقي بيحمل المعرّف بس
    passageId?: string | null;
    // درجة السؤال في الورقة، وبتتحسب من توزيع درجات القسم لما يكون مذكور
    marks?: number;
    section?: string;
    // سؤال اختيار متعدد بإجابتين: فهارس الاختيارات الصح (mrq)
    answers?: number[] | null;
};

export type ModelPaper = {
    id: string;
    // ministry: ورقة رسمية منشورة من الوزارة، ours: نموذج من إعداد دودة الكتب على نفس الشكل
    kind?: 'ministry' | 'ours';
    title: string;
    subject: string;
    year: string;
    sourceUrl?: string;
    questions: ModelQuestion[];
    skipped?: string | null;
    // من ترويسة الورقة نفسها، وبتتساب فاضية لما ماتكونش مذكورة
    minutes?: number;
    // الدرجة الكلية المطبوعة في ترويسة الورقة لما تكون أكبر من مجموع درجات الأسئلة المنشورة
    // (قسم مطبوع مش عندنا أسئلته)، عشان الورقة تتعرض ٢٧/٣٠ مش ٢٧/٢٧.
    totalMarks?: number;
    sections?: { title: string; marks?: number }[];
    note?: string;
    // النص القرائي للورقة لما يكون في حقل منفصل عن الأسئلة
    document?: string | null;
    // نص الاستماع اللي المعلم بيقراه: مايتعرضش للطالب في أي شاشة، وبيتعرض في نسخة المعلم بس
    teacherScript?: string | null;
};
