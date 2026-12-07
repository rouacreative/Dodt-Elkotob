// المصادقة: تسجيل دخول المدرس والتحقق من الجلسة والخروج.
// الحساب والباسورد في قاعدة البيانات نفسها، والسيرفر بيكلمها مباشرة.

import {
    bearer, createSession, dropSession, ensureStudentSchema, fail, linkStudentToTeacher, loginStudent, loginWithPassword,
    normPhone, q, readBody, registerStudent, registerTeacher, unlinkStudentTeacher, userFromToken,
    validPhone, type Req, type Res,
} from './_lib.js';

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'login') {
            const email = String(body.email || '').trim().toLowerCase();
            const password = String(body.password || '');
            if (!email || !password) return fail(res, 400, 'الإيميل والباسورد مطلوبين');
            const user = await loginWithPassword(email, password);
            if (!user) return fail(res, 401, 'بيانات الدخول غلط');
            const token = await createSession(user.id);
            return res.status(200).json({ token, user });
        }

        if (action === 'register') {
            const email = String(body.email || '').trim().toLowerCase();
            const name = String(body.name || '').trim();
            const password = String(body.password || '');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail(res, 400, 'اكتب إيميل صح');
            if (name.length < 2) return fail(res, 400, 'اكتب اسمك');
            if (password.length < 8) return fail(res, 400, 'الباسورد لازم ٨ حروف أو أكتر');
            const out = await registerTeacher(email, name, password);
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            // مفيش جلسة هنا: الحساب مستني موافقة الإدارة.
            return res.status(200).json({ pending: true, email: out.user!.email });
        }

        if (action === 'me') {
            const user = await userFromToken(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            return res.status(200).json({ user });
        }

        if (action === 'logout') {
            await dropSession(bearer(req));
            return res.status(200).json({ ok: true });
        }

        // ===== التلميذ: دخول وتأسيس حساب بالموبايل =====
        if (action === 'student_login' || action === 'student_register' || action === 'link_teacher'
            || action === 'unlink_teacher' || action === 'claim_attempts') {
            await ensureStudentSchema();
        }

        if (action === 'student_login') {
            const phone = normPhone(String(body.phone || ''));
            const password = String(body.password || '');
            if (!validPhone(phone)) return fail(res, 400, 'اكتب رقم موبايل صح');
            if (!password) return fail(res, 400, 'اكتب كلمة السر');
            const user = await loginStudent(phone, password);
            if (!user) return fail(res, 401, 'الرقم أو كلمة السر غلط');
            if (user.status === 'rejected') return fail(res, 403, 'الحساب ده موقوف — كلّم الإدارة');
            const token = await createSession(user.id);
            return res.status(200).json({ token, user });
        }

        if (action === 'student_register') {
            const name = String(body.name || '').trim();
            const phone = normPhone(String(body.phone || ''));
            const password = String(body.password || '');
            const code = String(body.code || '').trim();
            if (name.length < 2) return fail(res, 400, 'اكتب اسمك');
            if (!validPhone(phone)) return fail(res, 400, 'اكتب رقم موبايل مصري صح (١١ رقم)');
            if (password.length < 6) return fail(res, 400, 'كلمة السر ٦ حروف أو أكتر');
            const out = await registerStudent({ phone, name, password, code: code || undefined });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            const token = await createSession(out.user!.id);
            return res.status(200).json({ token, user: out.user });
        }

        if (action === 'link_teacher') {
            const user = await userFromToken(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            if (user.role !== 'student') return fail(res, 403, 'ده مش حساب تلميذ');
            const out = await linkStudentToTeacher(user.id, String(body.code || ''));
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ teacher: out.teacher });
        }

        if (action === 'unlink_teacher') {
            const user = await userFromToken(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            if (user.role !== 'student') return fail(res, 403, 'ده مش حساب تلميذ');
            await unlinkStudentTeacher(user.id);
            return res.status(200).json({ ok: true });
        }

        // محاولات التلميذ اللي عملها قبل ما يسجّل: بتتنقل على حسابه من نفس الجهاز.
        if (action === 'claim_attempts') {
            const user = await userFromToken(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            if (user.role !== 'student') return fail(res, 403, 'ده مش حساب تلميذ');
            const tokens = (Array.isArray(body.tokens) ? body.tokens : [])
                .map((value) => String(value || ''))
                .filter(Boolean)
                .slice(0, 40);
            if (!tokens.length) return res.status(200).json({ claimed: 0 });
            const rows = await q<{ id: string }>(
                `update attempts set student_id = $1
                 where token = any($2::text[]) and student_id is null
                 returning id`,
                [user.id, tokens],
            );
            return res.status(200).json({ claimed: rows.length });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
