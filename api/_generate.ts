// المسار اللي بيستخدم الطبقة المعزولة للمولّد. مخفي ورا علم (EXAM_GEN_ENABLED)
// لحد ما محتواه يتراجع، ومابينشرش حاجة لوحده: بيرجّع مسودة للمدرس يراجعها.

import { bearer, fail, readBody, userFromToken, withTx, type Req, type Res } from './_lib.js';
import { ExamGenError, examGenConfigured, examGenEnabled, generateExam, normalizeQuestions, type DraftQuestion } from './_examgen.js';

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const user = await userFromToken(bearer(req));
    if (!user) return fail(res, 401, 'الجلسة باطلة');
    if (user.role !== 'teacher') return fail(res, 403, 'الصفحة دي للمدرسين بس');
    if (user.status !== 'approved') return fail(res, 403, 'حسابك لسه مستني موافقة الإدارة');

    const body = await readBody(req);
    const action = String(body.action || '');

    // الحالة بتتقرأ حتى لو الوضع مقفول، عشان الواجهة تعرف تخفي الوضع.
    if (action === 'status') {
        return res.status(200).json({ enabled: examGenEnabled(), configured: examGenConfigured() });
    }
    if (!examGenEnabled()) return fail(res, 404, 'الوضع الآلي مقفول دلوقتي');

    try {
        if (action === 'generate') {
            const draft = await generateExam(body);
            return res.status(200).json({ draft });
        }

        if (action === 'save') {
            // بيحفظ المسودة اللي المدرس راجعها كامتحان «مسودة»، والنشر قراره هو.
            const raw = (body.draft || {}) as Record<string, unknown>;
            const title = String(raw.title || '').trim() || `${String(raw.subject || '').trim()} — ${String(raw.grade || '').trim()}`;
            const subject = String(raw.subject || '').trim();
            const grade = String(raw.grade || '').trim();
            const minutesRaw = Number(raw.minutes);
            const minutes = Number.isFinite(minutesRaw) && minutesRaw > 0 ? Math.round(minutesRaw) : null;
            const questions = normalizeQuestions(raw.questions, Number(raw.marks) || 1);

            const out = await withTx(async (run) => {
                const examRows = await run<{ id: string }>(
                    `insert into exams (teacher_id, title, subject, grade, minutes)
                     values ($1, $2, $3, $4, $5) returning id`,
                    [user.id, title, subject, grade, minutes],
                );
                const examId = examRows[0]?.id;
                if (!examId) return { error: 'الامتحان ماتسجلش', code: 500 };
                let n = 0;
                for (const question of questions as DraftQuestion[]) {
                    n += 1;
                    const inserted = await run<{ id: string }>(
                        `insert into questions (exam_id, n, type, text, options, marks)
                         values ($1, $2, $3::question_type, $4, $5::jsonb, $6) returning id`,
                        [examId, n, question.type, question.text, JSON.stringify(question.type === 'mcq' ? question.options || [] : []), question.marks],
                    );
                    const questionId = inserted[0]?.id;
                    if (!questionId) return { error: 'السؤال ماتسجلش', code: 500 };
                    await run(
                        'insert into question_keys (question_id, answers, model_answer) values ($1, $2::int[], $3)',
                        [questionId, question.type === 'mcq' && typeof question.answer === 'number' ? [question.answer] : null, question.model_answer || null],
                    );
                }
                return { examId, count: n };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ examId: out.examId, questions: out.count, link: `/teacher` });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        if (error instanceof ExamGenError) {
            const code = error.code === 'missing_fields' || error.code === 'bad_types' ? 400 : 502;
            return fail(res, code, error.message);
        }
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
