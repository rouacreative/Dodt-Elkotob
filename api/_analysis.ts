// تحليل مستوى الطالب من إجاباته: دقة كل درس/محور، أضعف ٣ دروس، و«ركّز على».
// الطالب بيتعرف بكود جلسته (توكن محفوظ في متصفحه)، والمدرس بيفتح نفس التحليل بمحاولة في امتحانه.

import { fail, readBody, requireApprovedTeacher, serverError, withTx, type Req, type Res } from './_lib.js';

type AnswerRow = {
    question_id: string;
    type: string;
    topic: string;
    marks: string | number;
    earned: string | number | null;
    student_name: string;
};

type TopicBucket = { topic: string; questions: number; earned: number; total: number };

const NO_TOPIC = 'أسئلة عامة';

const bucketize = (rows: AnswerRow[]) => {
    const map = new Map<string, TopicBucket>();
    for (const row of rows) {
        const name = (row.topic || '').trim() || NO_TOPIC;
        const bucket = map.get(name) || { topic: name, questions: 0, earned: 0, total: 0 };
        bucket.questions += 1;
        bucket.total += Number(row.marks || 0);
        bucket.earned += Number(row.earned || 0);
        map.set(name, bucket);
    }
    return Array.from(map.values())
        .map((bucket) => ({
            ...bucket,
            earned: Math.round(bucket.earned * 100) / 100,
            total: Math.round(bucket.total * 100) / 100,
            percent: bucket.total > 0 ? Math.round((bucket.earned / bucket.total) * 1000) / 10 : 0,
        }))
        .sort((a, b) => a.percent - b.percent);
};

const summarize = (topics: ReturnType<typeof bucketize>) => {
    const total = topics.reduce((sum, item) => sum + item.total, 0);
    const earned = topics.reduce((sum, item) => sum + item.earned, 0);
    // «ضعيف» = أقل من ٧٠٪ في درس، والأضعف الأول.
    const weakest = topics.filter((item) => item.total > 0 && item.percent < 70).slice(0, 3);
    return {
        topics,
        overall: { earned: Math.round(earned * 100) / 100, total: Math.round(total * 100) / 100, percent: total > 0 ? Math.round((earned / total) * 1000) / 10 : 0 },
        weakest,
        focus: weakest.map((item) => ({
            topic: item.topic,
            percent: item.percent,
            advice: `راجع ${item.topic} تاني وحل أسئلته: جاوبت صح ${Math.round(item.percent)}٪ بس.`,
        })),
    };
};

type Run = <R = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<R[]>;

const answersForToken = (run: Run, token: string) => run<AnswerRow>(
    `select an.question_id, q.type, q.topic, q.marks, coalesce(an.awarded_marks, an.auto_marks) as earned,
            a.student_name
     from attempts a
     join answers an on an.attempt_id = a.id
     join questions q on q.id = an.question_id
     where a.token = $1`,
    [token],
);

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        // تحليل محاولة واحدة: للطالب بتوكنه، أو للمدرس بمحاولة في امتحان بتاعه.
        if (action === 'attempt') {
            const token = String(body.token || '');
            const attemptId = String(body.attemptId || '');
            if (!token && !attemptId) return fail(res, 400, 'المحاولة مش محددة');

            // المسار بالتوكن capability (الطالب نفسه)، والمسار بالـattemptId للمدرس.
            // المدرس لازم يكون معتمد: قبل كده كان مدرس موقوف/مرفوض بيقرأ تحليل طلبته.
            let teacher: { id: string } | null = null;
            if (!token) {
                const user = await requireApprovedTeacher(req, res);
                if (!user) return;
                teacher = user;
            }

            const out = await withTx(async (run) => {
                if (token) {
                    // امتحان الدرجة فيه مخفية: التحليل ميرجعش أرقام تكشف الدرجة.
                    const meta = await run<{ hide_score: boolean }>(
                        'select e.hide_score from attempts a join exams e on e.id = a.exam_id where a.token = $1',
                        [token],
                    );
                    if (meta[0]?.hide_score) return { error: 'الدرجة على الامتحان ده مخفية', code: 403 };
                    const rows = await answersForToken(run, token);
                    if (!rows.length) return { error: 'مفيش إجابات على المحاولة دي', code: 404 };
                    return { studentName: rows[0].student_name, attempts: 1, ...summarize(bucketize(rows)) };
                }
                const owned = await run<{ id: string; student_name: string }>(
                    `select a.id, a.student_name from attempts a join exams e on e.id = a.exam_id
                     where a.id = $1 and e.teacher_id = $2`,
                    [attemptId, teacher!.id],
                );
                if (!owned[0]) return { error: 'المحاولة مش موجودة', code: 404 };
                const rows = await run<AnswerRow>(
                    `select an.question_id, q.type, q.topic, q.marks, coalesce(an.awarded_marks, an.auto_marks) as earned,
                            a.student_name
                     from attempts a
                     join answers an on an.attempt_id = a.id
                     join questions q on q.id = an.question_id
                     where a.id = $1`,
                    [attemptId],
                );
                if (!rows.length) return { error: 'مفيش إجابات على المحاولة دي', code: 404 };
                return { studentName: owned[0].student_name, attempts: 1, ...summarize(bucketize(rows)) };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        // تراكمي: كل محاولات الطالب على أجهزته (توكنات محفوظة في متصفحه).
        // أي محاولة على امتحان درجته مخفية بتتشال من التجميع (A2): قبل كده كانت
        // بتتحسب وتتسرّب في المتوسطات، يعني نفس الطالب يقدر يقرا درجته المخفية.
        if (action === 'multi') {
            const tokens = (Array.isArray(body.tokens) ? body.tokens : []).map((item: unknown) => String(item)).filter(Boolean).slice(0, 50);
            if (!tokens.length) return fail(res, 400, 'مفيش محاولات محفوظة');
            const out = await withTx(async (run) => {
                const meta = await run<{ token: string; hide_score: boolean }>(
                    `select a.token, e.hide_score
                     from attempts a join exams e on e.id = a.exam_id
                     where a.token = any($1::text[])`,
                    [tokens],
                );
                const visible = meta.filter((row) => row.hide_score !== true).map((row) => row.token);
                const hiddenExcluded = meta.length - visible.length;
                if (!visible.length) {
                    return {
                        error: hiddenExcluded ? 'الدرجة على الامتحانات دي مخفية' : 'مفيش إجابات محفوظة',
                        code: hiddenExcluded ? 403 : 404,
                    };
                }
                const rows = await run<AnswerRow>(
                    `select an.question_id, q.type, q.topic, q.marks, coalesce(an.awarded_marks, an.auto_marks) as earned,
                            a.student_name
                     from attempts a
                     join answers an on an.attempt_id = a.id
                     join questions q on q.id = an.question_id
                     where a.token = any($1::text[])`,
                    [visible],
                );
                if (!rows.length) return { error: 'مفيش إجابات محفوظة', code: 404 };
                return {
                    studentName: rows[0].student_name,
                    attempts: visible.length,
                    hiddenExcluded,
                    ...summarize(bucketize(rows)),
                };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
