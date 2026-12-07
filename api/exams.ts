// إدارة الامتحانات من ناحية المدرس: إنشاء، إضافة أسئلة، نشر.
// كل إجراء بيتأكد إن المستخدم مدرس وإن الامتحان بتاعه هو.

import { bearer, fail, profileOf, readBody, readUser, sb, type Req, type Res } from './_lib';

type Question = { text?: string; options?: string[]; answer?: number; marks?: number; modelAnswer?: string };

async function ownedExam(examId: string, teacherId: string) {
    const rows = await sb(`/rest/v1/exams?id=eq.${encodeURIComponent(examId)}&select=id,teacher_id,status`, { method: 'GET' });
    const exam = Array.isArray(rows) ? rows[0] : null;
    if (!exam) return null;
    return exam.teacher_id === teacherId ? exam : null;
}

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const user = await readUser(bearer(req));
    if (!user) return fail(res, 401, 'الجلسة باطلة');
    const profile = await profileOf(user.id);
    if (!profile || profile.role !== 'teacher') return fail(res, 403, 'الصفحة دي للمدرسين بس');

    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'list') {
            const exams = await sb(
                `/rest/v1/exams?teacher_id=eq.${encodeURIComponent(user.id)}&select=id,title,subject,grade,minutes,status,created_at,questions(count)&order=created_at.desc`,
                { method: 'GET' },
            );
            return res.status(200).json({
                exams: (Array.isArray(exams) ? exams : []).map((exam: Record<string, unknown>) => ({
                    ...exam,
                    questions: Array.isArray(exam.questions) && exam.questions[0]
                        ? (exam.questions[0] as { count: number }).count
                        : 0,
                })),
            });
        }

        if (action === 'create') {
            const exam = (body.exam || {}) as Record<string, unknown>;
            const title = String(exam.title || '').trim();
            if (!title) return fail(res, 400, 'عنوان الامتحان مطلوب');
            const minutes = exam.minutes === null || exam.minutes === undefined || exam.minutes === ''
                ? null
                : Number(exam.minutes);
            const rows = await sb('/rest/v1/exams', {
                method: 'POST',
                headers: { prefer: 'return=representation' },
                body: JSON.stringify({
                    teacher_id: user.id,
                    title,
                    subject: String(exam.subject || '').trim(),
                    grade: String(exam.grade || '').trim(),
                    minutes: minutes && minutes > 0 ? Math.round(minutes) : null,
                }),
            });
            return res.status(200).json({ exam: Array.isArray(rows) ? rows[0] : rows });
        }

        if (action === 'addQuestion') {
            const examId = String(body.examId || '');
            const exam = await ownedExam(examId, user.id);
            if (!exam) return fail(res, 404, 'الامتحان مش موجود');
            if (exam.status !== 'draft') return fail(res, 409, 'الامتحان اتنشر، مش هينفع تعدّل فيه');

            const question = (body.question || {}) as Question;
            const text = String(question.text || '').trim();
            const options = Array.isArray(question.options) ? question.options.map((option) => String(option).trim()) : [];
            if (!text) return fail(res, 400, 'نص السؤال مطلوب');
            if (options.length < 2 || options.some((option) => !option)) return fail(res, 400, 'الاختيارات ناقصة');
            const answer = Number(question.answer);
            if (!Number.isInteger(answer) || answer < 0 || answer >= options.length) {
                return fail(res, 400, 'الإجابة الصح لازم تكون واحد من الاختيارات');
            }

            const countRows = await sb(`/rest/v1/questions?exam_id=eq.${encodeURIComponent(examId)}&select=n&order=n.desc&limit=1`, {
                method: 'GET',
            });
            const n = Array.isArray(countRows) && countRows[0] ? Number(countRows[0].n) + 1 : 1;

            const inserted = await sb('/rest/v1/questions', {
                method: 'POST',
                headers: { prefer: 'return=representation' },
                body: JSON.stringify({
                    exam_id: examId,
                    n,
                    type: 'mcq',
                    text,
                    options,
                    marks: Number(question.marks) > 0 ? Number(question.marks) : 1,
                }),
            });
            const questionId = Array.isArray(inserted) ? inserted[0]?.id : inserted?.id;
            if (!questionId) return fail(res, 500, 'السؤال ماتسجلش');

            await sb('/rest/v1/question_keys', {
                method: 'POST',
                body: JSON.stringify({
                    question_id: questionId,
                    answers: [answer],
                    model_answer: question.modelAnswer ? String(question.modelAnswer) : null,
                }),
            });
            return res.status(200).json({ ok: true, n });
        }

        if (action === 'publish') {
            const examId = String(body.examId || '');
            const exam = await ownedExam(examId, user.id);
            if (!exam) return fail(res, 404, 'الامتحان مش موجود');
            const questions = await sb(`/rest/v1/questions?exam_id=eq.${encodeURIComponent(examId)}&select=id`, { method: 'GET' });
            if (!Array.isArray(questions) || questions.length === 0) return fail(res, 400, 'مفيش أسئلة في الامتحان');
            await sb(`/rest/v1/exams?id=eq.${encodeURIComponent(examId)}`, {
                method: 'PATCH',
                body: JSON.stringify({ status: 'published', published_at: new Date().toISOString() }),
            });
            return res.status(200).json({ ok: true, link: `/e/${examId}` });
        }

        if (action === 'remove') {
            const examId = String(body.examId || '');
            const exam = await ownedExam(examId, user.id);
            if (!exam) return fail(res, 404, 'الامتحان مش موجود');
            await sb(`/rest/v1/exams?id=eq.${encodeURIComponent(examId)}`, { method: 'DELETE' });
            return res.status(200).json({ ok: true });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
