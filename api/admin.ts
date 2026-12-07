// لوحة الإدارة: قايمة المدرسين المستنيين، وموافقة أو رفض.
// الموافقة على المدرس مرة واحدة بس، وبعدها كل امتحاناته بتنشر عادي.

import { bearer, fail, readBody, userFromToken, withTx, type Req, type Res } from './_lib.js';

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const user = await userFromToken(bearer(req));
    if (!user) return fail(res, 401, 'الجلسة باطلة');
    if (!user.admin) return fail(res, 403, 'الصفحة دي للإدارة بس');

    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'pending') {
            const rows = await withTx((run) =>
                run(
                    `select id, full_name, email, approval_status, created_at
                     from profiles
                     where role = 'teacher' and approval_status <> 'approved'
                     order by created_at asc limit 100`,
                ),
            );
            return res.status(200).json({ teachers: rows });
        }

        if (action === 'teachers') {
            const rows = await withTx((run) =>
                run(
                    `select id, full_name, email, approval_status, created_at
                     from profiles where role = 'teacher'
                     order by created_at desc limit 100`,
                ),
            );
            return res.status(200).json({ teachers: rows });
        }

        if (action === 'approve' || action === 'reject') {
            const teacherId = String(body.teacherId || '');
            if (!teacherId) return fail(res, 400, 'المدرس مش محدد');
            const status = action === 'approve' ? 'approved' : 'rejected';
            const rows = await withTx((run) =>
                run(
                    `update profiles
                     set approval_status = $2,
                         approved_at = case when $2 = 'approved' then now() else null end,
                         approved_by = $3
                     where id = $1 and role = 'teacher'
                     returning id, full_name, email, approval_status`,
                    [teacherId, status, user.id],
                ),
            );
            if (!rows[0]) return fail(res, 404, 'المدرس مش موجود');
            return res.status(200).json({ teacher: rows[0] });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
