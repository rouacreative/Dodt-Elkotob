// المصادقة: تسجيل دخول المدرس والتحقق من الجلسة والخروج.
// الحساب والباسورد في قاعدة البيانات نفسها، والسيرفر بيكلمها مباشرة.

import { bearer, createSession, dropSession, fail, loginWithPassword, readBody, registerTeacher, userFromToken, type Req, type Res } from './_lib.js';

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

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
