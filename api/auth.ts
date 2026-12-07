// المصادقة: تسجيل دخول المدرس والتحقق من الجلسة والخروج.
// الحساب والباسورد في قاعدة البيانات نفسها، والسيرفر بيكلمها مباشرة.

import { bearer, createSession, dropSession, fail, loginWithPassword, readBody, userFromToken, type Req, type Res } from './_lib';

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
