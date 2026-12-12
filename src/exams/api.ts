// عميل الـAPI بتاع منصة الامتحانات. كل النداءات بتروح لسيرفرنا،
// ومفيش أي مفتاح سرّي في الواجهة.

import { auth } from './auth';

async function call<T>(path: string, body: unknown): Promise<T> {
    const token = auth.token();
    const res = await fetch(path, {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof data?.error === 'string' ? data.error : 'تعذّر إكمال الطلب');
    return data as T;
}

export type TeacherExam = {
    id: string;
    title: string;
    subject: string;
    grade: string;
    minutes: number | null;
    status: 'draft' | 'published' | 'closed';
    questions: number;
    created_at: string;
    // كود دخول الطلبة، بيتطلع أول مرة مع النشر.
    code: string | null;
    // المدرس يقدر يخفي الدرجة عن الطالب بعد التسليم.
    hide_score: boolean;
};

export type NewQuestion = {
    // المحور/الدرس اللي السؤال بيتبع له (اختياري) — عليه بيتحسب تحليل مستوى الطالب.
    topic?: string;
    // نوع السؤال: اختيار من متعدد أو مقالي (المقالي بيتصحح يدويًا وبيحتاج إجابة نموذجية)
    type?: 'mcq' | 'open';
    text: string;
    options: string[];
    answer: number;
    marks: number;
    modelAnswer?: string;
};

// سؤال كما هو محفوظ في الامتحان (للمعاينة والتصحيح قبل النشر).
export type DraftQuestion = {
    id: string;
    n: number;
    type: 'mcq' | 'open';
    text: string;
    options: string[];
    marks: string | number;
    answers: number[] | null;
    model_answer: string | null;
};

export const examsApi = {
    list: () => call<{ exams: TeacherExam[] }>('/api/exams', { action: 'list' }),
    create: (exam: { title: string; subject: string; grade: string; minutes: number | null }) =>
        call<{ exam: TeacherExam }>('/api/exams', { action: 'create', exam }),
    addQuestion: (examId: string, question: NewQuestion) =>
        call<{ ok: true }>('/api/exams', { action: 'addQuestion', examId, question }),
    publish: (examId: string) => call<{ ok: true; link: string; code: string }>('/api/exams', { action: 'publish', examId }),
    // خيارات المدرس على الامتحان: إخفاء الدرجة عن الطالب أو إظهارها.
    options: (examId: string, hideScore: boolean) =>
        call<{ ok: true; hideScore: boolean }>('/api/exams', { action: 'options', examId, hideScore }),
    remove: (examId: string) => call<{ ok: true }>('/api/exams', { action: 'remove', examId }),
    // أسئلة امتحان واحد بترتيبها، للمعاينة قبل النشر وللمساعد.
    questions: (examId: string) => call<{ exam: { id: string; title: string; status: string; minutes: number | null }; questions: DraftQuestion[] }>('/api/exams', { action: 'questions', examId }),
};


export type PendingTeacher = {
    id: string; full_name: string; email: string; approval_status: string; created_at: string;
    school?: string | null; subject?: string | null; stage?: string | null; whatsapp?: string | null;
};

// المدرس زي ما بيظهر في لوحة الإدارة: حالته وعدد امتحاناته والمنشور منها.
export type AdminTeacher = PendingTeacher & { is_admin: boolean; exams: number; published: number };

export type AdminExam = TeacherExam & { attempts: number };

export type AdminAttempt = {
    id: string;
    student_name: string;
    status: string;
    score: number | null;
    max_score: number | null;
    started_at: string | null;
    submitted_at: string | null;
};

// إجراءات الإدارة: الحساب الإداري بس اللي بيقدر يناديها، وأي حساب تاني بياخد 403.
export type AdminStudent = {
    id: string;
    full_name: string;
    phone: string;
    teacher_name: string | null;
    attempts: number;
    last_at: string | null;
    created_at: string;
    approval_status: string;
};

export type AdminReport = {
    id: string;
    bank_id: string;
    question_id: string;
    kind: string;
    note: string;
    mode: string;
    page: string;
    status: 'new' | 'handled' | 'ignored';
    created_at: string;
};

export const adminApi = {
    students: (query = '') =>
        call<{ students: AdminStudent[] }>('/api/admin', { action: 'students', query }),
    deleteStudent: (studentId: string) =>
        call<{ deleted: { id: string; full_name: string; phone: string } }>('/api/admin', {
            action: 'deleteStudent',
            studentId,
        }),
    resetStudentPassword: (studentId: string) =>
        call<{ student: { id: string; full_name: string; phone: string }; password: string }>('/api/admin', {
            action: 'resetStudentPassword',
            studentId,
        }),
    pending: () => call<{ teachers: PendingTeacher[] }>('/api/admin', { action: 'pending' }),
    teachers: () => call<{ teachers: AdminTeacher[] }>('/api/admin', { action: 'teachers' }),
    approve: (teacherId: string) => call<{ teacher: PendingTeacher }>('/api/admin', { action: 'approve', teacherId }),
    reject: (teacherId: string) => call<{ teacher: PendingTeacher }>('/api/admin', { action: 'reject', teacherId }),
    suspend: (teacherId: string) => call<{ teacher: PendingTeacher }>('/api/admin', { action: 'suspend', teacherId }),
    activate: (teacherId: string) => call<{ teacher: PendingTeacher }>('/api/admin', { action: 'activate', teacherId }),
    deleteTeacher: (teacherId: string) => call<{ deleted: { id: string; email: string } }>('/api/admin', { action: 'deleteTeacher', teacherId }),
    resetPassword: (teacherId: string) =>
        call<{ teacher: { id: string; full_name: string; email: string }; password: string; once: true }>('/api/admin', {
            action: 'resetPassword',
            teacherId,
        }),
    exams: (teacherId?: string) => call<{ exams: AdminExam[] }>('/api/admin', { action: 'exams', teacherId: teacherId || '' }),
    closeExam: (examId: string) => call<{ exam: { id: string; title: string; status: string } }>('/api/admin', { action: 'closeExam', examId }),
    openExam: (examId: string) => call<{ exam: { id: string; title: string; status: string } }>('/api/admin', { action: 'openExam', examId }),
    deleteExam: (examId: string) => call<{ deleted: { id: string; title: string } }>('/api/admin', { action: 'deleteExam', examId }),
    attempts: (examId: string) => call<{ attempts: AdminAttempt[] }>('/api/admin', { action: 'attempts', examId }),
    reports: (status = '') => call<{ reports: AdminReport[] }>('/api/admin', { action: 'reports', status }),
    setReportStatus: (id: string, status: 'new' | 'handled' | 'ignored') =>
        call<{ report: { id: string; status: string } }>('/api/admin', { action: 'reportStatus', id, status }),
};

export type AttemptRow = {
    id: string;
    student_name: string;
    status: string;
    score: string | null;
    max_score: string | null;
    started_at: string | null;
    submitted_at: string | null;
    // سلّم بعد ما وقت الامتحان خلص (بيتسجّل من السيرفر).
    late?: boolean;
    pending: number;
};

// نتيجة الطالب: السيرفر بيرجّع الدرجة إلا لو المدرس مخفيها.
export type AttemptResult = {
    attempt: { id: string; studentName: string; status: string; submittedAt: string | null; late: boolean };
    exam: { title: string };
    hideScore: boolean;
    score?: string | number | null;
    maxScore?: string | number | null;
};

export const attemptApi = {
    result: (token: string) => call<AttemptResult>('/api/attempt', { action: 'result', token }),
};

export type PaperItem = {
    question_id: string;
    n: number;
    type: 'mcq' | 'mrq' | 'open';
    text: string;
    marks: string;
    model_answer: string | null;
    chosen: number[] | null;
    answer_text: string | null;
    auto_marks: string | null;
    awarded_marks: string | null;
    ai_suggested: string | null;
    ai_reason: string | null;
};

export const gradeApi = {
    attempts: (examId: string) => call<{ exam: { id: string; title: string }; attempts: AttemptRow[] }>('/api/grade', { action: 'attempts', examId }),
    paper: (attemptId: string) => call<{ attempt: Record<string, unknown>; items: PaperItem[] }>('/api/grade', { action: 'paper', attemptId }),
    suggest: (attemptId: string) => call<{ suggested: number }>('/api/grade', { action: 'suggest', attemptId }),
    grade: (attemptId: string, questionId: string, marks: number) =>
        call<{ score: number; maxScore: number; pending: number; status: string }>('/api/grade', { action: 'grade', attemptId, questionId, marks }),
};

// بيان الأوائل: المدرس بيحفظ إعداداته مرة واحدة، والبيان بيتفتح بلينك عام.
export type StatementInput = {
    examIds: string[];
    scope: 'single' | 'term';
    topN: number | null;
    showScore: boolean;
    showPercent: boolean;
    showClass: boolean;
    school: string;
    logo?: string | null;
    signature: string;
    issuedOn?: string;
};

export const statementApi = {
    create: (input: StatementInput) => call<{ ok: true; slug: string; link: string }>('/api/statement', { action: 'create', ...input }),
    list: () => call<{ statements: { slug: string; scope: string; top_n: number | null; school: string; issued_on: string; attempts: number }[] }>('/api/statement', { action: 'list' }),
};

// تحليل مستوى الطالب من إجاباته.
export type TopicStat = { topic: string; questions: number; earned: number; total: number; percent: number };
export type Analysis = {
    studentName: string;
    attempts: number;
    topics: TopicStat[];
    overall: { earned: number; total: number; percent: number };
    weakest: TopicStat[];
    focus: { topic: string; percent: number; advice: string }[];
};

export const analysisApi = {
    attempt: (input: { token?: string; attemptId?: string }) =>
        call<Analysis>('/api/analysis', { action: 'attempt', ...input }),
    multi: (tokens: string[]) => call<Analysis>('/api/analysis', { action: 'multi', tokens }),
};

// ===== حساب التلميذ =====
export type MyAttempt = {
    token: string;
    title: string;
    status: string;
    submittedAt: string | null;
    startedAt: string;
    late: boolean;
    hideScore: boolean;
    score: string | number | null;
    maxScore: string | number | null;
};

export type StudentAccount = {
    id: string;
    name: string;
    phone: string;
    joinedAt: string | null;
    teacher: { id: string; name: string; code: string } | null;
    attempts: number;
    submitted: number;
};

export type TeacherStudentRow = {
    id: string;
    name: string;
    phone: string;
    attempts: number;
    submitted: number;
    last_at: string | null;
    avg: string | null;
};

export const studentAttemptsApi = {
    mine: () => call<{ attempts: MyAttempt[] }>('/api/attempt', { action: 'mine' }),
};

export type GroupMember = {
    id: string;
    name: string;
    phone: string;
    attempts: number;
    avg: string | null;
    last_at: string | null;
};

export type StudentGroup = {
    id: string;
    name: string;
    code: string;
    created_at: string;
    members: number;
    students: GroupMember[];
};

export const studentAccountApi = {
    me: () => call<{ account: StudentAccount }>('/api/students', { action: 'me' }),
    list: () => call<{ code: string; students: TeacherStudentRow[]; groups: StudentGroup[] }>('/api/students', { action: 'list' }),
    createGroup: (name: string) => call<{ group: StudentGroup }>('/api/students', { action: 'createGroup', name }),
    deleteGroup: (groupId: string) => call<{ ok: boolean }>('/api/students', { action: 'deleteGroup', groupId }),
    addMember: (groupId: string, phone: string) =>
        call<{ student: { id: string; name: string; phone: string } }>('/api/students', { action: 'addMember', groupId, phone }),
    removeMember: (groupId: string, studentId: string) =>
        call<{ ok: boolean }>('/api/students', { action: 'removeMember', groupId, studentId }),
};

// ===== الملازم =====
export type BookletRow = {
    id: string;
    title: string;
    subject: string;
    grade: string;
    status: 'draft' | 'published';
    mode?: 'booklet' | 'review';
    created_at: string;
    count: number;
};

export type BookletFull = {
    id: string;
    title: string;
    subject: string;
    grade: string;
    status: string;
    mode?: 'booklet' | 'review';
    created_at: string;
    teacher_name: string | null;
    questions: BookletQuestion[];
};

// سؤال في الملزمة أو المراجعة: اختياري أو واحد من الأنواع الأربعة التانية.
export type BookletPayload =
    | { type: 'tf'; answer: boolean; fix?: string }
    | { type: 'fill'; answer: string; bank?: string[] }
    | { type: 'match'; pairs: [string, string][] }
    | { type: 'order'; items: string[]; answer: number[] }
    | { type: 'essay'; modelAnswer: string };

export type BookletQuestion = {
    text: string;
    kind?: 'mcq' | 'tf' | 'fill' | 'match' | 'order' | 'essay';
    options: string[];
    answer: number;
    payload?: BookletPayload;
    explain?: string;
    page?: string;
};

export const bookletsApi = {
    list: () => call<{ booklets: BookletRow[] }>('/api/booklets', { action: 'list' }),
    create: (input: {
        title: string;
        subject?: string;
        grade?: string;
        lessonKey?: string;
        mode?: 'booklet' | 'review';
        questions: BookletQuestion[];
    }) => call<{ booklet: BookletRow }>('/api/booklets', { action: 'create', ...input }),
    setStatus: (id: string, published: boolean) =>
        call<{ booklet: { id: string; status: string } }>('/api/booklets', { action: 'setStatus', id, published }),
    remove: (id: string) => call<{ ok: boolean }>('/api/booklets', { action: 'delete', id }),
    get: (id: string) => call<{ booklet: BookletFull }>('/api/booklets', { action: 'get', id }),
};

// ===== الكتب =====
export type BookRow = {
    id: string;
    title: string;
    subject: string;
    grade: string;
    status: 'draft' | 'published';
    created_at: string;
    chapters: number;
    questions: number;
};

export type BookFull = {
    id: string;
    title: string;
    subject: string;
    grade: string;
    status: string;
    created_at: string;
    teacher_name: string | null;
    items: { title: string; questions: { text: string; options: string[]; answer: number }[] }[];
};

export const booksApi = {
    list: () => call<{ books: BookRow[] }>('/api/books', { action: 'list' }),
    create: (input: { title: string; subject?: string; grade?: string; bookletIds: string[] }) =>
        call<{ book: BookRow }>('/api/books', { action: 'create', ...input }),
    setStatus: (id: string, published: boolean) =>
        call<{ book: { id: string; status: string } }>('/api/books', { action: 'setStatus', id, published }),
    remove: (id: string) => call<{ ok: boolean }>('/api/books', { action: 'delete', id }),
    get: (id: string) => call<{ book: BookFull }>('/api/books', { action: 'get', id }),
};

// ===== التقارير والتحليلات =====
export type ReportStudent = { id: string; name: string; phone: string; attempts: number; submitted: number; last_at: string | null; avg: string | null };
export type ReportTopic = { topic: string; asked: number; wrong: number; wrongPct: number };
export type ReportWeek = { attempts: number; students: number; avg: string | null };
export type ReportDay = { day: string; attempts: number; avg: string | null };
export type ReportStudentWeek = { name: string; attempts: number; avg: string | null; last_at: string | null };
export type Reports = {
    students: ReportStudent[];
    topics: ReportTopic[];
    week: ReportWeek;
    before: ReportWeek;
    days: ReportDay[];
    studentWeek: ReportStudentWeek[];
    generatedAt: string;
};

export const reportsApi = {
    summary: () => call<Reports>('/api/reports', { action: 'summary' }),
};

// ===== الاشتراك والمدفوعات =====
export type Subscription = { status: string; amount: number; started_at: string | null; renews_at: string | null };
export type Invoice = {
    id: string;
    amount: number;
    method: string;
    reference: string;
    note: string;
    status: 'pending' | 'confirmed' | 'rejected';
    created_at: string;
    decided_at: string | null;
};
export type PendingInvoice = Invoice & { teacher_name: string; teacher_email: string };

export const billingApi = {
    status: () => call<{ subscription: Subscription; invoices: Invoice[]; price: number; instapayNumber: string; instapayPending: boolean }>('/api/billing', { action: 'status' }),
    submitPayment: (input: { reference: string; note?: string }) =>
        call<{ invoice: Invoice }>('/api/billing', { action: 'submitPayment', ...input }),
    pending: () => call<{ invoices: PendingInvoice[] }>('/api/billing', { action: 'pending' }),
    decide: (id: string, confirmed: boolean) =>
        call<{ invoice: { id: string; status: string } }>('/api/billing', { action: 'decide', id, confirmed }),
};

// ===== الإعدادات =====
export type TeacherProfile = { name: string; email: string; phone: string; whatsapp: string };
export type SettingsData = { profile: TeacherProfile; code: string; instapayNumber: string; instapayPending: boolean; isAdmin: boolean };

export const settingsApi = {
    get: () => call<SettingsData>('/api/settings', { action: 'get' }),
    saveProfile: (input: { name: string; phone: string; whatsapp: string }) =>
        call<{ ok: boolean }>('/api/settings', { action: 'saveProfile', ...input }),
    newCode: () => call<{ code: string }>('/api/settings', { action: 'newCode' }),
    changePassword: (input: { current: string; next: string }) =>
        call<{ ok: boolean }>('/api/settings', { action: 'changePassword', ...input }),
    saveInstapay: (number: string) => call<{ number: string; confirmed: boolean }>('/api/settings', { action: 'saveInstapay', number }),
};

// ===== فريق المدرس =====
export type TeamTeacher = {
    id: string;
    full_name: string | null;
    email: string | null;
    approval_status: string;
    created_at: string;
};

export const teamApi = {
    list: () => call<{ teachers: TeamTeacher[] }>('/api/auth', { action: 'team_list' }),
    add: (input: { name: string; email: string; password?: string }) =>
        call<{ teacher: TeamTeacher; password: string }>('/api/auth', { action: 'team_add', ...input }),
    reset: (id: string) => call<{ password: string }>('/api/auth', { action: 'team_reset', id }),
    remove: (id: string) => call<{ ok: boolean }>('/api/auth', { action: 'team_remove', id }),
};
