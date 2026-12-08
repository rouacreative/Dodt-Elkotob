// الكتب: المدرس بيجمع ملازمه في كتاب واحد بفهرس وغلاف، والطباعة PDF من المتصفح.
// الكتاب نسخة كاملة من محتوى الملازم وقت الإنشاء، فلو الملزمة اتغيرت بعدين الكتاب مايتأثرش.

import { bearer, ensureStudentSchema, fail, q, readBody, serverError, userFromToken, type Req, type Res } from './_lib.js';

type BookletItem = { title: string; questions: unknown[] };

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
                id: string; title: string; subject: string; grade: string; status: string;
                created_at: string; chapters: number; questions: number;
            }>(
                `select id, title, subject, grade, status, created_at,
                        jsonb_array_length(items) as chapters,
                        coalesce((select sum(jsonb_array_length(item->'questions')) from jsonb_array_elements(items) item), 0)::int as questions
                 from books where teacher_id = $1
                 order by created_at desc limit 100`,
                [user.id],
            );
            return res.status(200).json({ books: rows });
        }

        if (action === 'create') {
            const title = String(body.title || '').trim();
            if (title.length < 2) return fail(res, 400, 'اكتب اسم الكتاب');
            const ids = (Array.isArray(body.bookletIds) ? body.bookletIds : []).map((id) => String(id)).filter(Boolean);
            if (!ids.length) return fail(res, 400, 'اختار ملزمة واحدة على الأقل');
            const rows = await q<{ id: string; title: string; questions: unknown[] }>(
                `select id, title, questions from booklets
                 where teacher_id = $1 and id = any($2::uuid[])
                 order by created_at asc`,
                [user.id, ids],
            );
            if (!rows.length) return fail(res, 404, 'الملازم مش موجودة');
            const items: BookletItem[] = rows.map((row) => ({ title: row.title, questions: row.questions }));
            const created = await q<{ id: string; title: string; status: string; created_at: string }>(
                `insert into books (teacher_id, title, subject, grade, items)
                 values ($1, $2, $3, $4, $5::jsonb)
                 returning id, title, status, created_at`,
                [user.id, title, String(body.subject || '').trim(), String(body.grade || '').trim(), JSON.stringify(items)],
            );
            const questions = items.reduce((sum, item) => sum + item.questions.length, 0);
            return res.status(200).json({ book: { ...created[0], chapters: items.length, questions } });
        }

        if (action === 'setStatus') {
            const rows = await q<{ id: string; status: string }>(
                'update books set status = $3 where id = $1 and teacher_id = $2 returning id, status',
                [String(body.id || ''), user.id, body.published === true ? 'published' : 'draft'],
            );
            if (!rows[0]) return fail(res, 404, 'الكتاب مش موجود');
            return res.status(200).json({ book: rows[0] });
        }

        if (action === 'delete') {
            const rows = await q<{ id: string }>(
                'delete from books where id = $1 and teacher_id = $2 returning id',
                [String(body.id || ''), user.id],
            );
            if (!rows[0]) return fail(res, 404, 'الكتاب مش موجود');
            return res.status(200).json({ ok: true });
        }

        if (action === 'get') {
            const rows = await q<{
                id: string; title: string; subject: string; grade: string; status: string;
                created_at: string; items: unknown; teacher_name: string | null;
            }>(
                `select b.id, b.title, b.subject, b.grade, b.status, b.created_at, b.items,
                        p.full_name as teacher_name
                 from books b join profiles p on p.id = b.teacher_id
                 where b.id = $1 and b.teacher_id = $2`,
                [String(body.id || ''), user.id],
            );
            if (!rows[0]) return fail(res, 404, 'الكتاب مش موجود');
            return res.status(200).json({ book: rows[0] });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
