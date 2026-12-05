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
};

export type ModelPaper = {
    id: string;
    title: string;
    subject: string;
    year: string;
    sourceUrl: string;
    questions: ModelQuestion[];
    skipped?: string | null;
};
