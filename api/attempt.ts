// محاولة الطالب: بدء بمحاولة بلينك، تسليم، وتصحيح آلي.
// الطالب مابيشوفش مفاتيح الإجابة في أي رد، والتصحيح بيحصل هنا على السيرفر.

import { fail, readBody, sb, type Req, type Res } from './_lib';

type QuestionRow = { id: string; n: number; type: string; text: string; options: string[]; marks: number };
type KeyRow = { question_id: string; answers: number[] | null; model_answer: string | null };

function newToken() {
    const bytes = new Uint8Array(24);
    crypto.getRandomValues(bytes);
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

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

            const exams = await sb(`/rest/v1/exams?id=eq.${encodeURIComponent(examId)}&select=id,title,minutes,status`, { method: 'GET' });
            const exam = Array.isArray(exams) ? exams[0] : null;
            if (!exam) return fail(res, 404, 'الامتحان مش موجود');
            if (exam.status !== 'published') return fail(res, 403, 'الامتحان ده مش مفتوح');

            const questions = await sb(
                `/rest/v1/questions?exam_id=eq.${encodeURIComponent(examId)}&select=id,n,type,text,options,marks&order=n.asc`,
                { method: 'GET' },
            ) as QuestionRow[];
            if (!Array.isArray(questions) || !questions.length) return fail(res, 409, 'الامتحان ملهوش أسئلة');

            const created = await sb('/rest/v1/attempts', {
                method: 'POST',
                headers: { prefer: 'return=representation' },
                body: JSON.stringify({ exam_id: examId, student_name: name, token: newToken() }),
            });
            const attempt = Array.isArray(created) ? created[0] : created;
            const maxScore = questions.reduce((sum, question) => sum + Number(question.marks || 0), 0);

            return res.status(200).json({
                attempt: { id: attempt.id, token: attempt.token, startedAt: attempt.started_at },
                exam: { title: exam.title, minutes: exam.minutes, maxScore },
                questions: questions.map((question) => ({
                    id: question.id,
                    n: question.n,
                    type: question.type,
                    text: question.text,
                    options: question.options,
                    marks: question.marks,
                })),
            });
        }

        if (action === 'submit') {
            const raw = String(body.token || '');
            if (!raw) return fail(res, 400, 'المحاولة مش محددة');
            const attempts = await sb(`/rest/v1/attempts?token=eq.${encodeURIComponent(raw)}&select=id,exam_id,status`, { method: 'GET' });
            const attempt = Array.isArray(attempts) ? attempts[0] : null;
            if (!attempt) return fail(res, 404, 'المحاولة مش موجودة');
            if (attempt.status !== 'in_progress') return fail(res, 409, 'المحاولة دي اتسلّمت قبل كده');

            const answers = (body.answers || []) as { questionId?: string; chosen?: number | null; text?: string }[];
            const questions = await sb(`/rest/v1/questions?exam_id=eq.${encodeURIComponent(attempt.exam_id)}&select=id,n,type,options,marks`, {
                method: 'GET',
            }) as QuestionRow[];
            const idList = questions.map((question) => `"${question.id}"`).join(',');
            const keys = await sb(`/rest/v1/question_keys?select=question_id,answers&question_id=in.(${idList})`, { method: 'GET' }) as KeyRow[];
            const keyOf = new Map(keys.map((key) => [key.question_id, key]));

            let score = 0;
            let maxScore = 0;
            const rows = questions.map((question) => {
                const given = answers.filter((answer) => answer.questionId === question.id)[0];
                const key = keyOf.get(question.id);
                const marks = Number(question.marks || 0);
                maxScore += marks;
                const chosen = typeof given?.chosen === 'number' ? given.chosen : null;
                const correct = Array.isArray(key?.answers) ? key!.answers : [];
                const auto = question.type === 'open'
                    ? null
                    : chosen !== null && correct.indexOf(chosen) >= 0 ? marks : 0;
                if (typeof auto === 'number') score += auto;
                return {
                    attempt_id: attempt.id,
                    question_id: question.id,
                    chosen: chosen === null ? null : [chosen],
                    text: given?.text ? String(given.text) : null,
                    auto_marks: auto,
                    awarded_marks: auto,
                };
            });

            await sb('/rest/v1/answers', {
                method: 'POST',
                headers: { prefer: 'resolution=merge-duplicates' },
                body: JSON.stringify(rows),
            });
            await sb(`/rest/v1/attempts?id=eq.${encodeURIComponent(attempt.id)}`, {
                method: 'PATCH',
                body: JSON.stringify({ status: 'submitted', submitted_at: new Date().toISOString(), score, max_score: maxScore }),
            });

            const byQuestion = new Map(rows.map((row) => [row.question_id, row.auto_marks]));
            return res.status(200).json({
                score,
                maxScore,
                hasOpen: questions.some((question) => question.type === 'open'),
                perQuestion: questions.map((question) => ({
                    id: question.id,
                    n: question.n,
                    autoMarks: byQuestion.get(question.id) ?? null,
                    marks: question.marks,
                })),
            });
        }

        if (action === 'result') {
            const raw = String(body.token || '');
            if (!raw) return fail(res, 400, 'المحاولة مش محددة');
            const attempts = await sb(`/rest/v1/attempts?token=eq.${encodeURIComponent(raw)}&select=id,score,max_score,status,submitted_at`, { method: 'GET' });
            const attempt = Array.isArray(attempts) ? attempts[0] : null;
            if (!attempt) return fail(res, 404, 'المحاولة مش موجودة');
            return res.status(200).json({ attempt });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
