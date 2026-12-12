// A2: serializers صريحة للردود اللي بترجع للطالب أو للينك العام.
//
// المشكلة قبل كده إن كل handler كان بيرجّع الصف كامل من القاعدة، والفلاجز
// (hide_score في الامتحان، وshow_score/show_percent/show_class في البيان) كانت
// بتتحكم في الرسم في الواجهة بس. يعني أي حد بيفتح الـendpoint كان بيشوف الأرقام
// حتى لو المدرس قافلها. دلوقتي الرد العام بيتبني هنا، والفلاج بتتشيك على السيرفر.

export type SubmitInput = {
    attemptId: string;
    examId: string;
    status: string;
    late: boolean;
    score: number;
    maxScore: number;
    hasOpen: boolean;
    perQuestion: { id: string; n: number; autoMarks: number | null; marks: number }[];
    hideScore: boolean;
};

// رد التسليم: لو الدرجة مخفية، مفيش أي رقم متسرب (لا مجموع، ولا درجة سؤال).
export function submitResult(input: SubmitInput) {
    const base = {
        attempt: { id: input.attemptId, examId: input.examId, status: input.status, late: input.late },
        exam: { id: input.examId },
        hasOpen: input.hasOpen,
        late: input.late,
        hideScore: input.hideScore,
    };
    if (input.hideScore) return base;
    return {
        ...base,
        score: input.score,
        maxScore: input.maxScore,
        perQuestion: input.perQuestion,
    };
}

type ResultRow = {
    id: string; student_name: string; status: string; submitted_at: string | null;
    late: boolean; hide_score: boolean; title: string;
    score: string | null; max_score: string | null;
};

// رد «نتيجة محاولة» بتوكنها.
export function attemptResult(row: ResultRow) {
    const hideScore = row.hide_score === true;
    return {
        attempt: {
            id: row.id,
            studentName: row.student_name,
            status: row.status,
            submittedAt: row.submitted_at,
            late: row.late === true,
        },
        exam: { title: row.title },
        hideScore,
        ...(hideScore ? {} : { score: row.score, maxScore: row.max_score }),
    };
}

type MineRow = {
    token: string; title: string; status: string; submitted_at: string | null; started_at: string;
    late: boolean; hide_score: boolean; score: string | null; max_score: string | null;
};

// صف في «محاولاتي».
export function attemptSummary(row: MineRow) {
    const hideScore = row.hide_score === true;
    return {
        token: row.token,
        title: row.title,
        status: row.status,
        submittedAt: row.submitted_at,
        startedAt: row.started_at,
        late: row.late === true,
        hideScore,
        ...(hideScore ? {} : { score: row.score, maxScore: row.max_score }),
    };
}

export type StatementFlags = { showScore: boolean; showPercent: boolean; showClass: boolean };

type StatementItem = {
    rank: number; name: string; score: number; max: number; percent: number | null; seconds: number; grade: string;
};

// صفوف البيان العام: كل رقم بيظهر بس لو الفلاج بتاعه مفتوح.
// ولو الدرجة والنسبة الاتنين مقفولين، الترتيب نفسه (اللي هو ترتيب درجات) بيتشال،
// فالصفوف بتترتب بالاسم من غير rank — وإلا كان الترتيب كشف الدرجات بشكل غير مباشر.
export function statementRows(items: StatementItem[], flags: StatementFlags) {
    const hideRanking = !flags.showScore && !flags.showPercent;
    const ordered = hideRanking
        ? [...items].sort((a, b) => a.name.localeCompare(b.name, 'ar'))
        : items;

    return ordered.map((item) => ({
        name: item.name,
        ...(hideRanking ? {} : { rank: item.rank }),
        ...(flags.showScore ? { score: Math.round(item.score * 100) / 100, maxScore: Math.round(item.max * 100) / 100 } : {}),
        ...(flags.showPercent && item.percent !== null ? { percent: item.percent } : {}),
        seconds: item.seconds,
        ...(flags.showClass ? { grade: item.grade } : {}),
    }));
}
