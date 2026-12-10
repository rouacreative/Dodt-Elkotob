// الملازم: المدرس بيعمل ملزمة من أسئلة درس أو بنك، وبتتخزن كنسخة كاملة من الأسئلة.
// الطباعة PDF بتحصل في المتصفح (صفحة طباعة)، فمفيش أي مكتبة PDF على السيرفر.

import { bearer, ensureStudentSchema, fail, q, readBody, serverError, userFromToken, type Req, type Res } from './_lib.js';

type BookletQuestion = {
    text?: string; options?: unknown; answer?: unknown; explain?: unknown; page?: unknown;
    kind?: unknown; payload?: unknown;
};

// أنواع الأسئلة اللي بتدخل المراجعة: اختياري + الأنواع الأربعة التانية + المقالي.
const KINDS = ['mcq', 'tf', 'fill', 'match', 'order', 'essay'];

// حمولة السؤال حسب نوعه، بنقبل منها الحقول المعروفة بس.
const cleanPayload = (kind: string, raw: unknown) => {
    const payload = (raw || {}) as Record<string, unknown>;
    if (kind === 'tf') return { type: 'tf', answer: payload.answer === true, ...(payload.fix ? { fix: String(payload.fix) } : {}) };
    if (kind === 'fill') {
        return {
            type: 'fill',
            answer: String(payload.answer || ''),
            ...(Array.isArray(payload.bank) ? { bank: payload.bank.map((item) => String(item)).slice(0, 20) } : {}),
        };
    }
    if (kind === 'match') {
        const pairs = Array.isArray(payload.pairs) ? payload.pairs.slice(0, 20) : [];
        return {
            type: 'match',
            pairs: pairs
                .map((pair) => (Array.isArray(pair) ? [String(pair[0] || ''), String(pair[1] || '')] : ['', '']))
                .filter((pair) => pair[0] && pair[1]),
        };
    }
    if (kind === 'essay') return { type: 'essay', modelAnswer: String(payload.modelAnswer || '').slice(0, 4000) };
    if (kind === 'order') {
        return {
            type: 'order',
            items: Array.isArray(payload.items) ? payload.items.map((item) => String(item)).slice(0, 20) : [],
            answer: Array.isArray(payload.answer) ? payload.answer.map((index) => Number(index) || 0).slice(0, 20) : [],
        };
    }
    return undefined;
};

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        await ensureStudentSchema();
        const user = await userFromToken(bearer(req));
        if (!user) return fail(res, 401, 'الجلسة باطلة');
        if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');

        if (action === 'list') {
            const rows = await q<{
                id: string; title: string; subject: string; grade: string; status: string; mode: string;
                created_at: string; count: number;
            }>(
                `select id, title, subject, grade, status, mode, created_at,
                        jsonb_array_length(questions) as count
                 from booklets where teacher_id = $1
                 order by created_at desc limit 100`,
                [user.id],
            );
            return res.status(200).json({ booklets: rows });
        }

        if (action === 'create') {
            const title = String(body.title || '').trim();
            if (title.length < 2) return fail(res, 400, 'اكتب اسم الملزمة');
            // المراجعة المحلولة بتاخد أسئلة المادة كلها، فالحد فيها أعلى من الملزمة.
            const mode = String(body.mode || 'booklet') === 'review' ? 'review' : 'booklet';
            const cap = mode === 'review' ? 600 : 300;
            const raw = Array.isArray(body.questions) ? body.questions : [];
            const questions = raw.slice(0, cap).map((item) => {
                const question = (item || {}) as BookletQuestion;
                const kind = KINDS.indexOf(String(question.kind || 'mcq')) >= 0 ? String(question.kind || 'mcq') : 'mcq';
                const payload = kind === 'mcq' ? undefined : cleanPayload(kind, question.payload);
                return {
                    text: String(question.text || '').trim(),
                    kind,
                    options: kind === 'mcq' && Array.isArray(question.options) ? question.options.map((option) => String(option)) : [],
                    answer: kind === 'mcq' ? Number(question.answer) || 0 : 0,
                    ...(payload ? { payload } : {}),
                    ...(question.explain ? { explain: String(question.explain) } : {}),
                    ...(question.page ? { page: String(question.page) } : {}),
                };
            }).filter((question) => question.text && (
                question.kind !== 'mcq' || question.options.length >= 2
            ));
            if (!questions.length) return fail(res, 400, 'مفيش أسئلة في الملزمة');
            const rows = await q<{ id: string; title: string; status: string; created_at: string }>(
                `insert into booklets (teacher_id, title, subject, grade, lesson_key, mode, questions)
                 values ($1, $2, $3, $4, $5, $6, $7::jsonb)
                 returning id, title, status, mode, created_at`,
                [
                    user.id,
                    title,
                    String(body.subject || '').trim(),
                    String(body.grade || '').trim(),
                    String(body.lessonKey || '').trim(),
                    mode,
                    JSON.stringify(questions),
                ],
            );
            return res.status(200).json({ booklet: { ...rows[0], count: questions.length } });
        }

        if (action === 'setStatus') {
            const id = String(body.id || '');
            const status = body.published === true ? 'published' : 'draft';
            const rows = await q<{ id: string; status: string }>(
                'update booklets set status = $3 where id = $1 and teacher_id = $2 returning id, status',
                [id, user.id, status],
            );
            if (!rows[0]) return fail(res, 404, 'الملزمة مش موجودة');
            return res.status(200).json({ booklet: rows[0] });
        }

        if (action === 'delete') {
            const rows = await q<{ id: string }>(
                'delete from booklets where id = $1 and teacher_id = $2 returning id',
                [String(body.id || ''), user.id],
            );
            if (!rows[0]) return fail(res, 404, 'الملزمة مش موجودة');
            return res.status(200).json({ ok: true });
        }

        // الملزمة كاملة للطباعة: عنوانها واسم المدرس وأسئلتها.
        if (action === 'get') {
            const row = await q<{
                id: string; title: string; subject: string; grade: string; status: string; mode: string;
                created_at: string; questions: unknown; teacher_name: string | null;
            }>(
                `select b.id, b.title, b.subject, b.grade, b.status, b.mode, b.created_at, b.questions,
                        p.full_name as teacher_name
                 from booklets b join profiles p on p.id = b.teacher_id
                 where b.id = $1 and b.teacher_id = $2`,
                [String(body.id || ''), user.id],
            );
            if (!row[0]) return fail(res, 404, 'الملزمة مش موجودة');
            return res.status(200).json({ booklet: row[0] });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
