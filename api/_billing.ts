// الاشتراك والمدفوعات: خطة المدرس (١٤٩ج/شهر)، تحويل إنستاباي، وفواتير بتتأكد يدوي من الإدارة.
// مفيش أي بوابة دفع هنا — التأكيد يدوي، والاشتراك بيتفعّل بعد التأكيد بس.

import { fail, one, q, readBody, requireAdmin, requireApprovedTeacher, serverError, withTx, type Req, type Res } from './_lib.js';

const PRICE = 149;
// حدود حقول الدفع: رقم العملية والملاحظة بيتخزنوا في القاعدة وبيتعرضوا للإدارة.
const MAX_REFERENCE = 80;
const MAX_NOTE = 500;

type Invoice = {
    id: string; amount: number; method: string; reference: string; note: string;
    status: string; created_at: string; decided_at: string | null;
};

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        // ===== المدرس =====
        if (action === 'status') {
            // الاشتراك والفواتير بيانات مالية: مدرس معتمد بس.
            const user = await requireApprovedTeacher(req, res);
            if (!user) return;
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
            const user = await requireApprovedTeacher(req, res);
            if (!user) return;
            const reference = String(body.reference || '').trim();
            const note = String(body.note || '').trim();
            if (reference.length < 4) return fail(res, 400, 'اكتب رقم عملية التحويل');
            if (reference.length > MAX_REFERENCE) return fail(res, 400, 'رقم العملية أطول من المسموح');
            if (note.length > MAX_NOTE) return fail(res, 400, 'الملاحظة أطول من المسموح');
            const open = await q<{ id: string }>(
                "select id from invoices where teacher_id = $1 and status = 'pending' limit 1",
                [user.id],
            );
            if (open.length) return fail(res, 409, 'فيه فاتورة مستنية التأكيد بالفعل');
            try {
                const rows = await q<Invoice>(
                    `insert into invoices (teacher_id, amount, method, reference, note)
                     values ($1, $2, 'instapay', $3, $4)
                     returning id, amount, method, reference, note, status, created_at, decided_at`,
                    [user.id, PRICE, reference, note],
                );
                return res.status(200).json({ invoice: rows[0] });
            } catch (error) {
                // القيد invoices_pending_teacher_key هو اللي بيمنع فاتورتين متوازيين؛
                // الشيك اللي فوق للرسالة الحلوة بس، مش ضمان.
                if ((error as { code?: string }).code === '23505') {
                    return fail(res, 409, 'فيه فاتورة مستنية التأكيد بالفعل');
                }
                throw error;
            }
        }

        // ===== الإدارة: تأكيد أو رفض يدوي =====
        if (action === 'pending') {
            const user = await requireAdmin(req, res);
            if (!user) return;
            const rows = await q<Invoice & { teacher_name: string; teacher_email: string }>(
                `select i.id, i.amount, i.method, i.reference, i.note, i.status, i.created_at, i.decided_at,
                        coalesce(p.full_name, '') as teacher_name, coalesce(p.email, '') as teacher_email
                 from invoices i join profiles p on p.id = i.teacher_id
                 where i.status = 'pending' order by i.created_at asc limit 200`,
            );
            return res.status(200).json({ invoices: rows });
        }

        if (action === 'decide') {
            const user = await requireAdmin(req, res);
            if (!user) return;
            const id = String(body.id || '');
            const ok = body.confirmed === true;
            if (!id) return fail(res, 400, 'الفاتورة مش محددة');
            // تأكيد الفاتورة وتجديد الاشتراك في معاملة واحدة (A6): قبل كده كانوا
            // معاملتين، فلو التانية فشلت بيفضل «مدفوع» من غير اشتراك، وإعادة
            // المحاولة مش بتصلّح حاجة لأن الفاتورة بقت confirmed.
            const out = await withTx(async (run) => {
                const found = await run<{ id: string; teacher_id: string; status: string }>(
                    'select id, teacher_id, status from invoices where id = $1 for update',
                    [id],
                );
                const invoice = found[0];
                if (!invoice) return { error: 'الفاتورة مش موجودة', code: 404 };
                if (invoice.status !== 'pending') return { error: 'الفاتورة اتقررت قبل كده', code: 409 };

                const rows = await run<{ id: string; teacher_id: string; status: string }>(
                    `update invoices set status = $2, decided_at = now()
                     where id = $1 and status = 'pending'
                     returning id, teacher_id, status`,
                    [id, ok ? 'confirmed' : 'rejected'],
                );
                if (!rows.length) return { error: 'الفاتورة اتقررت قبل كده', code: 409 };
                if (ok) {
                    // التفعيل شهر من آخر تاريخ تجديد (أو من النهارده لو الاشتراك واقف).
                    await run(
                        `insert into subscriptions (teacher_id, status, amount, started_at, renews_at)
                         values ($1, 'active', $2, now(), now() + interval '1 month')
                         on conflict (teacher_id) do update
                           set status = 'active',
                               amount = excluded.amount,
                               renews_at = greatest(coalesce(subscriptions.renews_at, now()), now()) + interval '1 month'`,
                        [invoice.teacher_id, PRICE],
                    );
                }
                return { invoice: rows[0] };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ invoice: out.invoice });
        }

        return fail(res, 400, 'طلب غير معروف');
    } catch (err) {
        // رسالة القاعدة الخام بتكشف أسماء الأنواع والقيود، فمش بتخرج للعميل (A6).
        return serverError(res, err);
    }
}
