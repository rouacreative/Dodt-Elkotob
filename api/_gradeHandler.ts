// تصحيح الأسئلة المقالية: المدرس يشوف المحاولات، يشوف اقتراح الدرجة،
// يوافق أو يعدّل، والدرجة النهائية بتتحسب من جديد.

import { fail, readBody, requireApprovedTeacher, serverError, withTx, type Req, type Res } from './_lib.js';
import { suggestMarks } from './_grade.js';

type Row = Record<string, unknown>;

async function ownedExam(run: (text: string, params?: unknown[]) => Promise<Row[]>, examId: string, teacherId: string) {
    const rows = await run('select id, title from exams where id = $1 and teacher_id = $2', [examId, teacherId]);
    return rows[0] || null;
}

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const user = await requireApprovedTeacher(req, res);
    if (!user) return;

    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'attempts') {
            const examId = String(body.examId || '');
            const out = await withTx(async (run) => {
                const exam = await ownedExam(run, examId, user.id);
                if (!exam) return { error: 'الامتحان مش موجود', code: 404 };
                const rows = await run(
                    `select a.id, a.student_name, a.status, a.score, a.max_score, a.started_at, a.submitted_at, a.late,
                            (select count(*)::int from answers an
                              join questions q on q.id = an.question_id
                             where an.attempt_id = a.id and q.type = 'open' and an.awarded_marks is null) as pending
                     from attempts a
                     where a.exam_id = $1 and a.status <> 'in_progress'
                     order by a.submitted_at desc nulls last limit 200`,
                    [examId],
                );
                return { exam, attempts: rows };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        if (action === 'paper') {
            const attemptId = String(body.attemptId || '');
            const out = await withTx(async (run) => {
                const rows = await run(
                    `select a.id, a.exam_id, a.student_name, a.score, a.max_score, a.status, e.teacher_id
                     from attempts a join exams e on e.id = a.exam_id
                     where a.id = $1`,
                    [attemptId],
                );
                const attempt = rows[0];
                if (!attempt) return { error: 'المحاولة مش موجودة', code: 404 };
                if (attempt.teacher_id !== user.id) return { error: 'المحاولة دي مش امتحانك', code: 403 };
                const items = await run(
                    `select q.id as question_id, q.n, q.type, q.text, q.marks, k.model_answer,
                            an.chosen, an.text as answer_text, an.auto_marks, an.awarded_marks,
                            an.ai_suggested, an.ai_reason
                     from questions q
                     left join question_keys k on k.question_id = q.id
                     left join answers an on an.question_id = q.id and an.attempt_id = $1
                     where q.exam_id = $2
                     order by q.n asc`,
                    [attemptId, attempt.exam_id],
                );
                return { attempt, items };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        if (action === 'suggest') {
            const attemptId = String(body.attemptId || '');
            const out = await withTx(async (run) => {
                // قفل المحاولة قبل أي كتابة تصحيح (A5).
                const rows = await run<{ id: string; exam_id: string; teacher_id: string; status: string }>(
                    `select a.id, a.exam_id, a.status, e.teacher_id
                     from attempts a join exams e on e.id = a.exam_id where a.id = $1 for update of a`,
                    [attemptId],
                );
                const attempt = rows[0];
                if (!attempt) return { error: 'المحاولة مش موجودة', code: 404 };
                if (attempt.teacher_id !== user.id) return { error: 'المحاولة دي مش امتحانك', code: 403 };
                if (attempt.status === 'in_progress') return { error: 'المحاولة دي لسه متسلّمتش', code: 409 };

                const items = await run(
                    `select q.id, q.text, q.marks, k.model_answer, an.text as answer_text, an.awarded_marks
                     from questions q
                     left join question_keys k on k.question_id = q.id
                     left join answers an on an.question_id = q.id and an.attempt_id = $1
                     where q.exam_id = $2 and q.type = 'open'
                     order by q.n asc`,
                    [attemptId, attempt.exam_id],
                );

                let count = 0;
                for (const item of items) {
                    if (item.awarded_marks !== null && item.awarded_marks !== undefined) continue;
                    const suggestion = suggestMarks({
                        questionText: String(item.text || ''),
                        modelAnswer: String(item.model_answer || ''),
                        answerText: String(item.answer_text || ''),
                        marks: Number(item.marks || 0),
                    });
                    await run(
                        `update answers set ai_suggested = $3, ai_reason = $4
                         where attempt_id = $1 and question_id = $2`,
                        [attemptId, item.id, suggestion.marks, suggestion.reason],
                    );
                    count += 1;
                }
                return { suggested: count };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        if (action === 'grade') {
            const attemptId = String(body.attemptId || '');
            const questionId = String(body.questionId || '');
            const marks = Number(body.marks);
            if (!Number.isFinite(marks) || marks < 0) return fail(res, 400, 'الدرجة غلط');

            const out = await withTx(async (run) => {
                // قفل صف المحاولة قبل قراءة الدرجات وكتابتها: التصحيح اليدوي
                // والتسليم بيعدّلوا نفس المجموع، فلازم يتسلسلوا (A5).
                const rows = await run<{ id: string; exam_id: string; teacher_id: string; status: string }>(
                    `select a.id, a.exam_id, a.status, e.teacher_id
                     from attempts a join exams e on e.id = a.exam_id where a.id = $1 for update of a`,
                    [attemptId],
                );
                const attempt = rows[0];
                if (!attempt) return { error: 'المحاولة مش موجودة', code: 404 };
                if (attempt.teacher_id !== user.id) return { error: 'المحاولة دي مش امتحانك', code: 403 };
                if (attempt.status === 'in_progress') return { error: 'المحاولة دي لسه متسلّمتش', code: 409 };

                const qrows = await run('select marks, type from questions where id = $1 and exam_id = $2', [questionId, attempt.exam_id]);
                const question = qrows[0];
                if (!question) return { error: 'السؤال مش في الامتحان ده', code: 404 };
                if (Number(marks) > Number(question.marks)) return { error: 'الدرجة أكبر من درجة السؤال', code: 400 };

                await run(
                    `update answers set awarded_marks = $3, approved_by = $4, approved_at = now()
                     where attempt_id = $1 and question_id = $2`,
                    [attemptId, questionId, marks, user.id],
                );

                // الدرجة النهائية = مجموع الدرجات المعتمدة (الآلي + المقالي).
                const totals = await run(
                    `select coalesce(sum(coalesce(an.awarded_marks, 0)), 0) as score,
                            coalesce(sum(q.marks), 0) as max_score,
                            count(*) filter (where an.awarded_marks is null) as pending
                     from questions q
                     left join answers an on an.question_id = q.id and an.attempt_id = $1
                     where q.exam_id = $2`,
                    [attemptId, attempt.exam_id],
                );
                const total = totals[0] || { score: 0, max_score: 0, pending: 0 };
                const status = Number(total.pending) === 0 ? 'graded' : 'submitted';
                await run('update attempts set score = $2, max_score = $3, status = $4 where id = $1', [
                    attemptId, total.score, total.max_score, status,
                ]);
                return { score: Number(total.score), maxScore: Number(total.max_score), pending: Number(total.pending), status };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
