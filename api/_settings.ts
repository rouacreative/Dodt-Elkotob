// الإعدادات: بيانات المدرس، كود المدرس (نسخ/تغيير)، كلمة السر، والواتساب.
// رقم إنستاباي بتاع المنصة بيتعدّل من هنا كمان (حساب الإدارة بس).

import { randomBytes } from 'node:crypto';
import { bearer, ensureTeacherCode, fail, hashPassword, one, q, readBody, requireApprovedTeacher, serverError, tokenHash, verifyPassword, type Req, type Res } from './_lib.js';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = (len = 6) => {
    const bytes = randomBytes(len);
    let out = '';
    for (let i = 0; i < len; i += 1) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    return out;
};

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        // إعدادات المدرس: حساب مدرس معتمد بس. قبل كده أي توكن غير منتهي كان بيعدّي
        // حتى لو الحساب مستني موافقة أو موقوف، وكان بيقدر يغيّر البروفايل والباسورد.
        const user = await requireApprovedTeacher(req, res);
        if (!user) return;

        if (action === 'get') {
            const rows = await q<{ name: string; email: string; phone: string; whatsapp: string }>(
                "select coalesce(full_name, '') as name, coalesce(email, '') as email, coalesce(phone, '') as phone, coalesce(whatsapp, '') as whatsapp from profiles where id = $1",
                [user.id],
            );
            const code = user.role === 'teacher' ? await ensureTeacherCode(user.id) : '';
            const instapay = await one<{ value: string }>("select value from app_settings where key = 'instapay_number'");
            const confirmed = await one<{ value: string }>("select value from app_settings where key = 'instapay_confirmed'");
            return res.status(200).json({
                profile: rows[0] || { name: '', email: '', phone: '', whatsapp: '' },
                code,
                // الرقم مايتعرضش قبل ما الإدارة تأكده (زي مسار الاشتراك بالظبط).
                instapayNumber: confirmed?.value === '1' ? (instapay?.value || '') : '',
                instapayPending: confirmed?.value !== '1',
                isAdmin: Boolean(user.admin),
            });
        }

        if (action === 'saveProfile') {
            const name = String(body.name || '').trim();
            if (name.length < 3) return fail(res, 400, 'اكتب اسمك بالكامل');
            const phone = String(body.phone || '').replace(/[^\d]/g, '');
            const whatsapp = String(body.whatsapp || '').replace(/[^\d]/g, '');
            await q('update profiles set full_name = $2, phone = nullif($3, \'\'), whatsapp = $4 where id = $1', [user.id, name, phone, whatsapp]);
            return res.status(200).json({ ok: true });
        }

        // كود جديد للتلاميذ: لو الكود اتصادم مع مدرس تاني بنجرّب تاني.
        if (action === 'newCode') {
            if (user.role !== 'teacher') return fail(res, 403, 'الكود للمدرسين بس');
            for (let attempt = 0; attempt < 6; attempt += 1) {
                const code = newCode();
                try {
                    const rows = await q<{ teacher_code: string }>(
                        'update profiles set teacher_code = $2 where id = $1 returning teacher_code',
                        [user.id, code],
                    );
                    if (rows[0]) return res.status(200).json({ code: rows[0].teacher_code });
                } catch {
                    // الكود مستخدم: بنجرّب واحد تاني.
                }
            }
            return fail(res, 500, 'مقدرناش نولّد كود جديد، جرّب تاني');
        }

        if (action === 'changePassword') {
            const current = String(body.current || '');
            const next = String(body.next || '');
            if (next.length < 8) return fail(res, 400, 'كلمة السر الجديدة ٨ حروف على الأقل');
            const row = await one<{ password_hash: string | null }>('select password_hash from profiles where id = $1', [user.id]);
            if (!verifyPassword(current, row?.password_hash || null)) return fail(res, 400, 'كلمة السر الحالية غلط');
            await q('update profiles set password_hash = $2 where id = $1', [user.id, hashPassword(next)]);
            // تغيير الباسورد بيقفل كل الجلسات التانية (لو حد كان داخل بحسابك على جهاز تاني).
            const activeToken = bearer(req);
            await q('delete from sessions where profile_id = $1 and token_hash <> $2', [
                user.id, tokenHash(activeToken || ''),
            ]);
            return res.status(200).json({ ok: true });
        }

        if (action === 'saveInstapay') {
            if (!user.admin) return fail(res, 403, 'رقم إنستاباي بيتعدّل من حساب الإدارة');
            const number = String(body.number || '').replace(/[^\d]/g, '');
            if (number.length < 8) return fail(res, 400, 'اكتب رقم إنستاباي صح');
            await q(
                "insert into app_settings (key, value, updated_at) values ('instapay_number', $1, now()) on conflict (key) do update set value = excluded.value, updated_at = now()",
                [number],
            );
            // حفظ الرقم من الإدارة = تأكيده، فيظهر للمدرسين في قسم الاشتراك.
            await q("insert into app_settings (key, value, updated_at) values ('instapay_confirmed', '1', now()) on conflict (key) do update set value = '1', updated_at = now()");
            return res.status(200).json({ number, confirmed: true });
        }

        return fail(res, 400, 'طلب غير معروف');
    } catch (err) {
        return serverError(res, err);
    }
}
