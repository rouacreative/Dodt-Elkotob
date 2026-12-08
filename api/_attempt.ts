// محاولة الطالب: بدء بكود الامتحان أو باللينك، تسليم، ونتيجة.
// الطالب مابيشوفش مفاتيح الإجابة في أي رد، والتصحيح بيحصل هنا على السيرفر.
// الوقت بيتحسب من السيرفر: التسليم بعد وقت الامتحان بيتسجّل late، والمدرس بيشوفه.

import { randomBytes } from 'node:crypto';
import {
    bearer, clientIp, ensureStudentSchema, fail, q, readBody, recordFailure, recentFailures, serverError,
    userFromToken, withTx, type Req, type Res,
} from './_lib.js';

type QuestionRow = { id: string; n: number; type: string; text: string; options: string[]; marks: string | number };
type ExamRow = { id: string; title: string; minutes: number | null; status: string; hide_score: boolean };

const newToken = () => randomBytes(24).toString('hex');
// مهلة صغيرة بعد آخر الوقت عشان النت البطيء مايضيّعش إجابة الطالب.
const GRACE_MS = 2 * 60 * 1000;

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'start') {
            const examId = String(body.examId || '');
            const code = String(body.code || '').trim().toUpperCase();
            const name = String(body.name || '').trim();
            if (!examId && !code) return fail(res, 400, 'اكتب كود الامتحان');
            if (name.length < 2) return fail(res, 400, 'اكتب اسمك الأول');

            // الكود ٦ حروف: بنحدد عدد المحاولات الغلط لكل IP عشان التخمين يبقى مكلف.
            const codeKey = `exam-code:${clientIp(req)}`;
            if (code) {
                await ensureStudentSchema();
                if (await recentFailures(codeKey, 10 * 60) >= 20) {
                    return fail(res, 429, 'محاولات كتير على كود الامتحان، استنى شوية');
                }
            }

            // الجلسة بتتقرأ قبل المعاملة: قراءة الحساب مش جزء من حفظ المحاولة.
            const sessionUser = await userFromToken(bearer(req));
            if (sessionUser && sessionUser.role === 'student') await ensureStudentSchema();
            const studentId = sessionUser && sessionUser.role === 'student' ? sessionUser.id : null;

            const out = await withTx(async (run) => {
                const exams = examId
                    ? await run<ExamRow>('select id, title, minutes, status, hide_score from exams where id = $1', [examId])
                    : await run<ExamRow>('select id, title, minutes, status, hide_score from exams where upper(code) = $1', [code]);
                const exam = exams[0];
                if (!exam) return { error: code ? 'مفيش امتحان بالكود ده' : 'الامتحان مش موجود', code: 404 };
                if (exam.status !== 'published') return { error: 'الامتحان ده مش مفتوح', code: 403 };

                const questions = await run<QuestionRow>(
                    'select id, n, type, text, options, marks from questions where exam_id = $1 order by n asc',
                    [exam.id],
                );
                if (!questions.length) return { error: 'الامتحان ملهوش أسئلة', code: 409 };

                // المحاولة بتتسجل على حساب التلميذ لو داخل بحساب.
                const attempts = await run<{ id: string; token: string; started_at: string }>(
                    'insert into attempts (exam_id, student_name, student_id, token) values ($1, $2, $3, $4) returning id, token, started_at',
                    [exam.id, name, studentId, newToken()],
                );
                const attempt = attempts[0];
                const maxScore = questions.reduce((sum, question) => sum + Number(question.marks || 0), 0);
                const deadline = exam.minutes
                    ? await run<{ deadline_at: string }>(
                        "select ($1::timestamptz + ($2 || ' minutes')::interval) as deadline_at",
                        [attempt.started_at, exam.minutes],
                    )
                    : [];

                return {
                    attempt: { id: attempt.id, token: attempt.token, startedAt: attempt.started_at },
                    exam: { title: exam.title, minutes: exam.minutes, maxScore, hideScore: exam.hide_score === true },
                    deadlineAt: deadline[0] ? deadline[0].deadline_at : null,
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

            if ('error' in out) {
                if (code && Number(out.code) === 404) await recordFailure(codeKey, 10 * 60);
                return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            }
            return res.status(200).json(out);
        }

        if (action === 'submit') {
            const raw = String(body.token || '');
            if (!raw) return fail(res, 400, 'المحاولة مش محددة');
            const answers = (body.answers || []) as { questionId?: string; chosen?: number | null; text?: string }[];

            const out = await withTx(async (run) => {
                const attempts = await run<{ id: string; exam_id: string; status: string; started_at: string; minutes: number | null }>(
                    `select a.id, a.exam_id, a.status, a.started_at, e.minutes
                     from attempts a join exams e on e.id = a.exam_id
                     where a.token = $1`,
                    [raw],
                );
                const attempt = attempts[0];
                if (!attempt) return { error: 'المحاولة مش موجودة', code: 404 };
                if (attempt.status !== 'in_progress') return { error: 'المحاولة دي اتسلّمت قبل كده', code: 409 };

                const late = attempt.minutes
                    ? Date.now() > new Date(attempt.started_at).getTime() + attempt.minutes * 60_000 + GRACE_MS
                    : false;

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
                    "update attempts set status = 'submitted', submitted_at = now(), score = $2, max_score = $3, late = $4 where id = $1",
                    [attempt.id, score, maxScore, late],
                );

                return {
                    attempt: { id: attempt.id, examId: attempt.exam_id, status: 'submitted', late },
                    exam: { id: attempt.exam_id },
                    score,
                    maxScore,
                    hasOpen: questions.some((question) => question.type === 'open'),
                    late,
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
                run<{
                    id: string; student_name: string; score: string | null; max_score: string | null;
                    status: string; submitted_at: string | null; late: boolean; hide_score: boolean; title: string;
                }>(
                    `select a.id, a.student_name, a.score, a.max_score, a.status, a.submitted_at, a.late, e.hide_score, e.title
                     from attempts a join exams e on e.id = a.exam_id
                     where a.token = $1`,
                    [raw],
                ),
            );
            const row = rows[0];
            if (!row) return fail(res, 404, 'المحاولة مش موجودة');
            const hideScore = row.hide_score === true;
            return res.status(200).json({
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
            });
        }

        // محاولات التلميذ المسجّل: بتتقرأ من الحساب مش من الجهاز.
        if (action === 'mine') {
            await ensureStudentSchema();
            const user = await userFromToken(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            if (user.role !== 'student') return fail(res, 403, 'ده مش حساب تلميذ');
            const rows = await q<{
                token: string; title: string; status: string; score: string | null;
                max_score: string | null; submitted_at: string | null; started_at: string;
                late: boolean; hide_score: boolean;
            }>(
                `select a.token, e.title, a.status, a.score, a.max_score, a.submitted_at, a.started_at, a.late, e.hide_score
                 from attempts a join exams e on e.id = a.exam_id
                 where a.student_id = $1
                 order by coalesce(a.submitted_at, a.started_at) desc
                 limit 50`,
                [user.id],
            );
            return res.status(200).json({
                attempts: rows.map((row) => ({
                    token: row.token,
                    title: row.title,
                    status: row.status,
                    submittedAt: row.submitted_at,
                    startedAt: row.started_at,
                    late: row.late === true,
                    hideScore: row.hide_score === true,
                    // المدرس اللي قافل عرض الدرجة: الرقم ميرجعش في أي مسار للطالب.
                    ...(row.hide_score === true ? {} : { score: row.score, maxScore: row.max_score }),
                })),
            });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
