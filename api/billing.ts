// الاشتراك والمدفوعات: خطة المدرس (١٤٩ج/شهر)، تحويل إنستاباي، وفواتير بتتأكد يدوي من الإدارة.
// مفيش أي بوابة دفع هنا — التأكيد يدوي، والاشتراك بيتفعّل بعد التأكيد بس.

import { bearer, ensureStudentSchema, fail, one, q, readBody, userFromToken, type Req, type Res } from './_lib.js';

const PRICE = 149;

type Invoice = {
    id: string; amount: number; method: string; reference: string; note: string;
    status: string; created_at: string; decided_at: string | null;
};

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        await ensureStudentSchema();
        const user = await userFromToken(bearer(req));
        if (!user) return fail(res, 401, 'الجلسة باطلة');

        // ===== المدرس =====
        if (action === 'status') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
            const sub = await q<{ status: string; amount: number; started_at: string; renews_at: string | null }>(
                'select status, amount, started_at, renews_at from subscriptions where teacher_id = $1',
                [user.id],
            );
            const invoices = await q<Invoice>(
                `select id, amount, method, reference, note, status, created_at, decided_at
                 from invoices where teacher_id = $1 order by created_at desc limit 50`,
                [user.id],
            );
            const instapay = await one<{ value: string }>("select value from app_settings where key = 'instapay_number'");
            const confirmed = await one<{ value: string }>("select value from app_settings where key = 'instapay_confirmed'");
            return res.status(200).json({
                subscription: sub[0] || { status: 'trial', amount: PRICE, started_at: null, renews_at: null },
                invoices,
                price: PRICE,
                instapayNumber: confirmed?.value === '1' ? (instapay?.value || '') : '',
                instapayPending: confirmed?.value !== '1',
            });
        }

        // المدرس بيقول إنه حوّل: بنسجّل الفاتورة «مستنية تأكيد» ومش بنفعّل حاجة.
        if (action === 'submitPayment') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
            const reference = String(body.reference || '').trim();
            if (reference.length < 4) return fail(res, 400, 'اكتب رقم عملية التحويل');
            const open = await q<{ id: string }>(
                "select id from invoices where teacher_id = $1 and status = 'pending' limit 1",
                [user.id],
            );
            if (open.length) return fail(res, 409, 'فيه فاتورة مستنية التأكيد بالفعل');
            const rows = await q<Invoice>(
                `insert into invoices (teacher_id, amount, method, reference, note)
                 values ($1, $2, 'instapay', $3, $4)
                 returning id, amount, method, reference, note, status, created_at, decided_at`,
                [user.id, PRICE, reference, String(body.note || '').trim()],
            );
            return res.status(200).json({ invoice: rows[0] });
        }

        // ===== الإدارة: تأكيد أو رفض يدوي =====
        if (action === 'pending') {
            if (!user.admin) return fail(res, 403, 'الصفحة دي للإدارة بس');
            const rows = await q<Invoice & { teacher_name: string; teacher_email: string }>(
                `select i.id, i.amount, i.method, i.reference, i.note, i.status, i.created_at, i.decided_at,
                        coalesce(p.full_name, '') as teacher_name, coalesce(p.email, '') as teacher_email
                 from invoices i join profiles p on p.id = i.teacher_id
                 where i.status = 'pending' order by i.created_at asc limit 200`,
            );
            return res.status(200).json({ invoices: rows });
        }

        if (action === 'decide') {
            if (!user.admin) return fail(res, 403, 'الصفحة دي للإدارة بس');
            const id = String(body.id || '');
            const ok = body.confirmed === true;
            if (!id) return fail(res, 400, 'الفاتورة مش محددة');
            const rows = await q<{ id: string; teacher_id: string; status: string }>(
                `update invoices set status = $2, decided_at = now()
                 where id = $1 and status = 'pending'
                 returning id, teacher_id, status`,
                [id, ok ? 'confirmed' : 'rejected'],
            );
            if (!rows.length) return fail(res, 404, 'الفاتورة مش موجودة أو اتقررت قبل كده');
            if (ok) {
                // التفعيل شهر من آخر تاريخ تجديد (أو من النهارده لو الاشتراك واقف).
                await q(
                    `insert into subscriptions (teacher_id, status, amount, started_at, renews_at)
                     values ($1, 'active', $2, now(), now() + interval '1 month')
                     on conflict (teacher_id) do update
                       set status = 'active',
                           amount = excluded.amount,
                           renews_at = greatest(coalesce(subscriptions.renews_at, now()), now()) + interval '1 month'`,
                    [rows[0].teacher_id, PRICE],
                );
            }
            return res.status(200).json({ invoice: rows[0] });
        }

        return fail(res, 400, 'طلب غير معروف');
    } catch (err) {
        return fail(res, 500, err instanceof Error ? err.message : 'خطأ في السيرفر');
    }
}
