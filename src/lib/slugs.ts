// سلاجات إنجليزية مفهومة لأسماء المواد (بدل الأسماء العربية في الرابط).
// العربي لسه شغال: أي لينك قديم باسم المادة بيتحوّل لنفس الصفحة.

const SUBJECT_SLUGS: Record<string, string> = {
    'اللغة العربية': 'arabic',
    'اللغة الإنجليزية': 'english',
    'الرياضيات': 'math',
    'التربية الدينية الإسلامية': 'islamic-education',
    'التربية الدينية المسيحية': 'christian-education',
    'العلوم': 'science',
    'الدراسات الاجتماعية': 'social-studies',
    'تكنولوجيا المعلومات والاتصالات': 'ict',
    'التربية المسرحية': 'theater-education',
    'المكتبات ومهارات البحث': 'library-research-skills',
    'مهارات إدارة الأسرة وريادة الأعمال': 'family-management-entrepreneurship',
    'مهارات الزراعة وريادة الأعمال': 'agriculture-entrepreneurship',
    'الإعلام التربوي': 'educational-media',
    'اللغة الإنجليزية (لغة ثانية)': 'english-second-language',
    'اللغة اليابانية (لغة ثانية)': 'japanese-second-language',
    'مهارات الصناعة وريادة الأعمال': 'industry-entrepreneurship',
    'التربية الفنية': 'art-education',
    'التربية الموسيقية': 'music-education',
    'اللغة الإيطالية (لغة ثانية)': 'italian-second-language',
    'اللغة الفرنسية-لغة أجنبية أولى': 'french-first-foreign-language',
    'اللغة الفرنسية-لغة أجنبية ثانية': 'french-second-foreign-language',
    'اللغة الألمانية-لغة أجنبية ثانية': 'german-second-foreign-language',
    'اللغة الإسبانية-لغة أجنبية ثانية': 'spanish-second-foreign-language',
    'اللغة الفرنسية (لغة ثانية)': 'french-second-language',
    'اللغة الألمانية (لغة ثانية)': 'german-second-language',
    'اللغة الإسبانية (لغة ثانية)': 'spanish-second-language',
    'اللغة الصينية (لغة ثانية)': 'chinese-second-language',
    'اللغة الفرنسية': 'french',
    'العلوم المتكاملة': 'integrated-science',
    'التاريخ': 'history',
    'الفلسفة والمنطق': 'philosophy-logic',
    'البرمجة والذكاء الاصطناعي': 'programming-ai',
    'الرياضيات البحتة': 'pure-math',
    'الرياضيات العامة': 'general-math',
    'تطبيقات الرياضيات': 'applied-math',
    'الرياضيات التطبيقية': 'applied-mathematics',
    'الفيزياء': 'physics',
    'الكيمياء': 'chemistry',
    'جغرافيا التنمية': 'development-geography',
    'علم النفس والاجتماع': 'psychology-sociology',
    'المواطنة وحقوق الإنسان': 'citizenship-human-rights',
    'الأحياء': 'biology',
    'الإحصاء': 'statistics',
    'الجغرافيا السياسية': 'political-geography',
    'التربية الوطنية': 'national-education',
};

const normalize = (value: string) => value.normalize('NFKC').trim().replace(/\s+/g, ' ');

// سلاج قصير ثابت لأي مادة مش في القايمة (بدل ما نطلع حروف عربية في الرابط).
function fallbackSlug(name: string) {
    let hash = 5381;
    for (let i = 0; i < name.length; i += 1) hash = ((hash * 33) ^ name.charCodeAt(i)) >>> 0;
    return `subject-${hash.toString(36)}`;
}

export function subjectSlug(name: string) {
    const key = normalize(name);
    return SUBJECT_SLUGS[key] || fallbackSlug(key);
}

// كل الأسماء اللي ليها نفس السلاج (لو حصل تكرار بالغلط، بنرجّع الأول).
const BY_SLUG: Record<string, string> = Object.entries(SUBJECT_SLUGS).reduce((acc, [name, slug]) => {
    if (!acc[slug]) acc[slug] = name;
    return acc;
}, {} as Record<string, string>);

export function subjectNameFromSlug(slug: string) {
    return BY_SLUG[normalize(slug).toLowerCase()];
}

export function slugMatchesSubject(name: string, candidate: string) {
    const value = normalize(candidate).toLowerCase();
    if (!value) return false;
    if (subjectSlug(name) === value) return true;
    // لو الرابط جاي بالاسم العربي القديم
    return normalize(name) === normalize(candidate);
}
