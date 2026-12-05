// ترويسة أوراق الوزارة: الزمن وتوزيع درجات الأقسام كما هو مكتوب في الورقة نفسها.
// أي ورقة مش مكتوب فيها الزمن أو الدرجات بتتسجل من غير الحقل ده، ومابنخمنش حاجة.

export type PaperSection = { title: string; marks?: number };

export type PaperHeader = {
    minutes?: number;
    sections?: PaperSection[];
    // ملاحظة عن الترويسة لما يكون فيها حاجة ناقصة أو مختلفة
    note?: string;
};

const OBJECTIVE_2 = [
    { title: 'أولاً: أسئلة موضوعية', marks: 1 },
    { title: 'ثانياً: أسئلة موضوعية', marks: 2 },
    { title: 'ثالثاً: أسئلة مقالية', marks: 2 },
];

const ENGLISH_M1 = [
    { title: 'أولاً: موضوعية', marks: 1 },
    { title: 'ثانياً: موضوعية', marks: 2 },
    { title: 'ثالثاً: مقالية', marks: 2 },
    { title: 'رابعاً: مقالية', marks: 5 },
];

const ENGLISH_M2 = [
    { title: 'أولاً: موضوعية', marks: 1 },
    { title: 'ثانياً: موضوعية', marks: 2 },
    { title: 'ثالثاً: مقالية', marks: 2 },
    { title: 'رابعاً: مقالية', marks: 5 },
];

const ESSAY_ONLY = [{ title: 'قسم مقالي (الدرجات غير مذكورة)' }];

export const PAPER_HEADERS: Record<string, PaperHeader> = {
    'bio-sec3-m2': { sections: [{ title: 'أولاً: أسئلة موضوعية', marks: 1 }, { title: 'ثانياً: أسئلة موضوعية', marks: 2 }], note: 'الزمن مش مكتوب في الورقة' },
    'bio-sec3-m1': { sections: [{ title: 'أولاً: أسئلة موضوعية', marks: 1 }, { title: 'ثانياً: أسئلة موضوعية', marks: 2 }], note: 'الزمن مش مكتوب في الورقة' },
    'applied-sec3-m2': { minutes: 120, sections: OBJECTIVE_2 },
    'puremath-sec3-en1': { minutes: 120, sections: OBJECTIVE_2 },
    'puremath-sec3-m1': { minutes: 120, sections: OBJECTIVE_2 },
    'puremath-sec3-m2': { minutes: 120, sections: OBJECTIVE_2 },
    'statistics-sec3-m1': { minutes: 180, sections: OBJECTIVE_2 },
    'statistics-sec3-m2': { minutes: 180, sections: OBJECTIVE_2 },
    'statistics-sec3-en2': { minutes: 180, sections: OBJECTIVE_2 },
    'eng-sec3-m1': { sections: ENGLISH_M1, note: 'الزمن مش مكتوب في الورقة' },
    'eng-sec3-m2': { sections: ENGLISH_M2, note: 'الزمن مش مكتوب في الورقة' },
    'physics-sec3-m1': { sections: OBJECTIVE_2, note: 'الزمن مش مكتوب في الورقة' },
    'physics-sec3-m2': { sections: OBJECTIVE_2, note: 'الزمن مش مكتوب في الورقة' },
    'physics-sec3-m3': { sections: OBJECTIVE_2, note: 'الزمن مش مكتوب في الورقة' },
    'physics-sec3-m4': { sections: OBJECTIVE_2, note: 'الزمن مش مكتوب في الورقة' },
    'chem-sec3-m1': { sections: ESSAY_ONLY, note: 'الترويسة فيها قسم مقالي بدون درجات مكتوبة.' },
    'chem-sec3-m2': { sections: ESSAY_ONLY, note: 'الترويسة فيها قسم مقالي بدون درجات مكتوبة.' },
    'chem-sec3-m3': { sections: ESSAY_ONLY, note: 'الترويسة فيها قسم مقالي بدون درجات مكتوبة.' },
    'ar-sec3-m1': { note: 'ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.' },
    'ar-sec3-m2': { note: 'ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.' },
    'geo-sec3-m1': { sections: [{ title: 'ثانياً: أسئلة مقالية (الدرجات غير مذكورة)' }], note: 'الترويسة فيها قسم مقالي بدون زمن أو درجات.' },
    'geo-sec3-m2': { sections: [{ title: 'ثانياً: أسئلة مقالية (الدرجات غير مذكورة)' }], note: 'الترويسة فيها قسم مقالي بدون زمن أو درجات.' },
    'hist-sec3-m2': { note: 'ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.' },
    'fr-sec3-m1': { note: 'ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.' },
};

// الزمن الافتراضي لما الورقة ماتذكرش زمن: مؤقت الموقع، وبيتكتب جنبه إنه مش من الورقة.
export const PAPER_MINUTES_FALLBACK = 30;
