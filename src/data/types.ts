// أنواع بيانات المحتوى: بنوك الأسئلة على المنهج، ونماذج الوزارة الرسمية.

export type Question = {
    id: string;
    unit?: string;
    lesson: string;
    topic?: string;
    level?: 'سهل' | 'متوسط' | 'صعب';
    text: string;
    options: string[];
    answer: number;
    explain: string;
};

export type Bank = {
    id: string;
    stage: string;
    grade: string;
    subject: string;
    term: string;
    unit: string;
    note: string;
    questions: Question[];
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
    // درجة السؤال في الورقة، وبتتحسب من توزيع درجات القسم لما يكون مذكور
    marks?: number;
    section?: string;
};

export type ModelPaper = {
    id: string;
    // ministry: ورقة رسمية منشورة من الوزارة، ours: نموذج من إعداد دودة الكتب على نفس الشكل
    kind?: 'ministry' | 'ours';
    title: string;
    subject: string;
    year: string;
    sourceUrl: string;
    questions: ModelQuestion[];
    skipped?: string | null;
    // من ترويسة الورقة نفسها، وبتتساب فاضية لما ماتكونش مذكورة
    minutes?: number;
    sections?: { title: string; marks?: number }[];
    note?: string;
};
