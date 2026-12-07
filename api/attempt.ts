// محاولة الطالب: بدء بمحاولة بلينك، تسليم، وتصحيح آلي.
// الطالب مابيشوفش مفاتيح الإجابة في أي رد، والتصحيح بيحصل هنا على السيرفر.

import { randomBytes } from 'node:crypto';
import { fail, readBody, withTx, type Req, type Res } from './_lib.js';

type QuestionRow = { id: string; n: number; type: string; text: string; options: string[]; marks: string | number };

const newToken = () => randomBytes(24).toString('hex');

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'start') {
            const examId = String(body.examId || '');
            const name = String(body.name || '').trim();
            if (!examId) return fail(res, 400, 'الامتحان مش محدد');
            if (name.length < 2) return fail(res, 400, 'اكتب اسمك الأول');

            const out = await withTx(async (run) => {
                const exams = await run<{ id: string; title: string; minutes: number | null; status: string }>(
                    'select id, title, minutes, status from exams where id = $1',
                    [examId],
                );
                const exam = exams[0];
                if (!exam) return { error: 'الامتحان مش موجود', code: 404 };
                if (exam.status !== 'published') return { error: 'الامتحان ده مش مفتوح', code: 403 };

                const questions = await run<QuestionRow>(
                    'select id, n, type, text, options, marks from questions where exam_id = $1 order by n asc',
                    [examId],
                );
                if (!questions.length) return { error: 'الامتحان ملهوش أسئلة', code: 409 };

                const attempts = await run<{ id: string; token: string; started_at: string }>(
                    'insert into attempts (exam_id, student_name, token) values ($1, $2, $3) returning id, token, started_at',
                    [examId, name, newToken()],
                );
                const attempt = attempts[0];
                const maxScore = questions.reduce((sum, question) => sum + Number(question.marks || 0), 0);

                return {
                    attempt: { id: attempt.id, token: attempt.token, startedAt: attempt.started_at },
                    exam: { title: exam.title, minutes: exam.minutes, maxScore },
                    questions: questions.map((question) => ({
                        id: question.id,
                        n: question.n,
                        type: question.type,
                        text: question.text,
                        options: question.options,
                        marks: Number(question.marks),
                    })),
                };
            });

            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        if (action === 'submit') {
            const raw = String(body.token || '');
            if (!raw) return fail(res, 400, 'المحاولة مش محددة');
            const answers = (body.answers || []) as { questionId?: string; chosen?: number | null; text?: string }[];

            const out = await withTx(async (run) => {
                const attempts = await run<{ id: string; exam_id: string; status: string }>(
                    'select id, exam_id, status from attempts where token = $1',
                    [raw],
                );
                const attempt = attempts[0];
                if (!attempt) return { error: 'المحاولة مش موجودة', code: 404 };
                if (attempt.status !== 'in_progress') return { error: 'المحاولة دي اتسلّمت قبل كده', code: 409 };

                const questions = await run<QuestionRow>(
                    'select id, n, type, options, marks from questions where exam_id = $1 order by n asc',
                    [attempt.exam_id],
                );
                const keys = await run<{ question_id: string; answers: number[] | null }>(
                    `select k.question_id, k.answers from question_keys k
                     join questions q on q.id = k.question_id
                     where q.exam_id = $1`,
                    [attempt.exam_id],
                );
                const keyOf = new Map(keys.map((key) => [key.question_id, key]));

                let score = 0;
                let maxScore = 0;
                const perQuestion: { id: string; n: number; autoMarks: number | null; marks: number }[] = [];

                for (const question of questions) {
                    const given = answers.filter((answer) => answer.questionId === question.id)[0];
                    const key = keyOf.get(question.id);
                    const marks = Number(question.marks || 0);
                    maxScore += marks;
                    const chosen = typeof given?.chosen === 'number' ? given.chosen : null;
                    const correct = Array.isArray(key?.answers) ? key!.answers : [];
                    const auto = question.type === 'open' ? null : chosen !== null && correct.indexOf(chosen) >= 0 ? marks : 0;
                    if (typeof auto === 'number') score += auto;

                    await run(
                        `insert into answers (attempt_id, question_id, chosen, text, auto_marks, awarded_marks)
                         values ($1, $2, $3::int[], $4, $5, $5)
                         on conflict (attempt_id, question_id)
                         do update set chosen = excluded.chosen, text = excluded.text,
                                       auto_marks = excluded.auto_marks, awarded_marks = excluded.awarded_marks`,
                        [attempt.id, question.id, chosen === null ? null : [chosen], given?.text ? String(given.text) : null, auto],
                    );
                    perQuestion.push({ id: question.id, n: question.n, autoMarks: auto, marks });
                }

                await run(
                    "update attempts set status = 'submitted', submitted_at = now(), score = $2, max_score = $3 where id = $1",
                    [attempt.id, score, maxScore],
                );

                return {
                    score,
                    maxScore,
                    hasOpen: questions.some((question) => question.type === 'open'),
                    perQuestion,
                };
            });

            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        if (action === 'result') {
            const raw = String(body.token || '');
            if (!raw) return fail(res, 400, 'المحاولة مش محددة');
            const rows = await withTx((run) =>
                run(
                    'select id, score, max_score, status, submitted_at from attempts where token = $1',
                    [raw],
                ),
            );
            if (!rows[0]) return fail(res, 404, 'المحاولة مش موجودة');
            return res.status(200).json({ attempt: rows[0] });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
