// إدارة الامتحانات من ناحية المدرس: إنشاء، إضافة أسئلة، نشر، حذف.
// كل إجراء بيتأكد إن المستخدم مدرس وإن الامتحان بتاعه هو.

import { randomBytes } from 'node:crypto';
import { bearer, fail, readBody, userFromToken, withTx, type Req, type Res } from './_lib.js';

// كود دخول قصير: حروف وأرقام من غير اللي بيتلخبط في الكتابة (0/O، 1/I).
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const makeCode = () => {
    const bytes = randomBytes(6);
    let out = '';
    for (let index = 0; index < 6; index += 1) out += CODE_ALPHABET[bytes[index] % CODE_ALPHABET.length];
    return out;
};

type Question = { type?: string; text?: string; options?: string[]; answer?: number; marks?: number; modelAnswer?: string; topic?: string };

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const user = await userFromToken(bearer(req));
    if (!user) return fail(res, 401, 'الجلسة باطلة');
    if (user.role !== 'teacher') return fail(res, 403, 'الصفحة دي للمدرسين بس');
    if (user.status !== 'approved') return fail(res, 403, 'حسابك لسه مستني موافقة الإدارة');

    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'list') {
            const exams = await withTx((run) =>
                run(
                    `select e.id, e.title, e.subject, e.grade, e.minutes, e.status, e.code, e.hide_score, e.created_at,
                            (select count(*)::int from questions q where q.exam_id = e.id) as questions
                     from exams e where e.teacher_id = $1 order by e.created_at desc`,
                    [user.id],
                ),
            );
            return res.status(200).json({ exams });
        }

        if (action === 'create') {
            const exam = (body.exam || {}) as Record<string, unknown>;
            const title = String(exam.title || '').trim();
            if (!title) return fail(res, 400, 'عنوان الامتحان مطلوب');
            const rawMinutes = exam.minutes === null || exam.minutes === undefined || exam.minutes === '' ? 0 : Number(exam.minutes);
            const minutes = rawMinutes > 0 ? Math.round(rawMinutes) : null;
            const rows = await withTx((run) =>
                run(
                    `insert into exams (teacher_id, title, subject, grade, minutes)
                     values ($1, $2, $3, $4, $5)
                     returning id, title, subject, grade, minutes, status, created_at, 0 as questions`,
                    [user.id, title, String(exam.subject || '').trim(), String(exam.grade || '').trim(), minutes],
                ),
            );
            return res.status(200).json({ exam: rows[0] });
        }

        if (action === 'addQuestion') {
            const examId = String(body.examId || '');
            const question = (body.question || {}) as Question;
            const text = String(question.text || '').trim();
            const options = Array.isArray(question.options) ? question.options.map((option) => String(option).trim()) : [];
            if (!text) return fail(res, 400, 'نص السؤال مطلوب');
            // نوع السؤال: اختيار من متعدد (افتراضي) أو مقالي بيتصحح يدويًا.
            const type = question.type === 'open' ? 'open' : 'mcq';
            if (type === 'mcq' && (options.length < 2 || options.some((option) => !option))) {
                return fail(res, 400, 'الاختيارات ناقصة');
            }
            const answer = Number(question.answer);
            if (type === 'mcq' && (!Number.isInteger(answer) || answer < 0 || answer >= options.length)) {
                return fail(res, 400, 'الإجابة الصح لازم تكون واحد من الاختيارات');
            }
            const marks = Number(question.marks) > 0 ? Number(question.marks) : 1;
            const modelAnswer = question.modelAnswer ? String(question.modelAnswer).trim() : '';
            // المحور/الدرس اللي السؤال بيتبع له، عليه بيتحسب تحليل مستوى الطالب.
            const topic = question.topic ? String(question.topic).trim() : '';

            const out = await withTx(async (run) => {
                const exams = await run<{ status: string }>(
                    'select status from exams where id = $1 and teacher_id = $2',
                    [examId, user.id],
                );
                if (!exams[0]) return { error: 'الامتحان مش موجود', code: 404 };
                if (exams[0].status !== 'draft') return { error: 'الامتحان اتنشر، مش هينفع تعدّل فيه', code: 409 };
                const next = await run<{ n: number }>(
                    'select coalesce(max(n), 0)::int + 1 as n from questions where exam_id = $1',
                    [examId],
                );
                const n = Number(next[0]?.n || 1);
                const inserted = await run<{ id: string }>(
                    `insert into questions (exam_id, n, type, text, options, marks, topic)
                     values ($1, $2, $3::question_type, $4, $5::jsonb, $6, $7) returning id`,
                    [examId, n, type, text, JSON.stringify(type === 'open' ? [] : options), marks, topic],
                );
                const questionId = inserted[0]?.id;
                if (!questionId) return { error: 'السؤال ماتسجلش', code: 500 };
                await run(
                    'insert into question_keys (question_id, answers, model_answer) values ($1, $2::int[], $3)',
                    [questionId, type === 'open' ? null : [answer], modelAnswer || null],
                );
                return { n };
            });

            if ('error' in out) return fail(res, Number(out.code) || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ ok: true, n: out.n });
        }

        if (action === 'questions') {
            const examId = String(body.examId || '');
            const out = await withTx(async (run) => {
                const found = await run<{ id: string; title: string; status: string; minutes: number | null }>(
                    'select id, title, status, minutes from exams where id = $1 and teacher_id = $2',
                    [examId, user.id],
                );
                if (!found[0]) return { error: 'الامتحان مش موجود', code: 404 };
                const questions = await run(
                    `select q.id, q.n, q.type, q.text, q.options, q.marks, q.topic, k.answers, k.model_answer
                     from questions q left join question_keys k on k.question_id = q.id
                     where q.exam_id = $1 order by q.n asc`,
                    [examId],
                );
                return { exam: found[0], questions };
            });
            if ('error' in out) return fail(res, Number(out.code) || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        if (action === 'publish') {
            const examId = String(body.examId || '');
            const out = await withTx(async (run) => {
                const exams = await run<{ id: string; code: string | null }>(
                    'select id, code from exams where id = $1 and teacher_id = $2',
                    [examId, user.id],
                );
                if (!exams[0]) return { error: 'الامتحان مش موجود', code: 404 };
                const count = await run<{ c: number }>('select count(*)::int as c from questions where exam_id = $1', [examId]);
                if (!Number(count[0]?.c)) return { error: 'مفيش أسئلة في الامتحان', code: 400 };
                let code = exams[0].code;
                if (!code) {
                    for (let attempt = 0; attempt < 6 && !code; attempt += 1) {
                        const candidate = makeCode();
                        const clash = await run('select 1 from exams where upper(code) = $1', [candidate]);
                        if (!clash[0]) code = candidate;
                    }
                    if (!code) return { error: 'مش قادرين نطلع كود دخول، جرب تاني', code: 500 };
                }
                await run(
                    "update exams set status = 'published', published_at = coalesce(published_at, now()), code = $2 where id = $1",
                    [examId, code],
                );
                return { ok: true, link: `/e/${examId}`, code };
            });
            if ('error' in out) return fail(res, Number(out.code) || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ ok: true, link: out.link, code: out.code });
        }

        // خيارات المدرس على الامتحان: إخفاء الدرجة عن الطالب بعد التسليم.
        if (action === 'options') {
            const examId = String(body.examId || '');
            const hideScore = body.hideScore === true;
            const rows = await withTx((run) =>
                run<{ id: string; hide_score: boolean }>(
                    'update exams set hide_score = $3 where id = $1 and teacher_id = $2 returning id, hide_score',
                    [examId, user.id, hideScore],
                ),
            );
            if (!rows[0]) return fail(res, 404, 'الامتحان مش موجود');
            return res.status(200).json({ ok: true, hideScore: rows[0].hide_score === true });
        }

        if (action === 'remove') {
            const examId = String(body.examId || '');
            const rows = await withTx((run) =>
                run('delete from exams where id = $1 and teacher_id = $2 returning id', [examId, user.id]),
            );
            if (!rows[0]) return fail(res, 404, 'الامتحان مش موجود');
            return res.status(200).json({ ok: true });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
