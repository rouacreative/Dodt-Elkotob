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
};

export type NewQuestion = {
    text: string;
    options: string[];
    answer: number;
    marks: number;
};

export const examsApi = {
    list: () => call<{ exams: TeacherExam[] }>('/api/exams', { action: 'list' }),
    create: (exam: { title: string; subject: string; grade: string; minutes: number | null }) =>
        call<{ exam: TeacherExam }>('/api/exams', { action: 'create', exam }),
    addQuestion: (examId: string, question: NewQuestion) =>
        call<{ ok: true }>('/api/exams', { action: 'addQuestion', examId, question }),
    publish: (examId: string) => call<{ ok: true; link: string }>('/api/exams', { action: 'publish', examId }),
    remove: (examId: string) => call<{ ok: true }>('/api/exams', { action: 'remove', examId }),
};


export type PendingTeacher = { id: string; full_name: string; email: string; approval_status: string; created_at: string };

export const adminApi = {
    pending: () => call<{ teachers: PendingTeacher[] }>('/api/admin', { action: 'pending' }),
    approve: (teacherId: string) => call<{ teacher: PendingTeacher }>('/api/admin', { action: 'approve', teacherId }),
    reject: (teacherId: string) => call<{ teacher: PendingTeacher }>('/api/admin', { action: 'reject', teacherId }),
};
