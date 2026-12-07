// المصادقة: تسجيل دخول المدرس والتحقق من الجلسة.
// الواجهة مابتشوفش أي مفتاح؛ السيرفر هو اللي بيكلم Supabase Auth.

import { fail, profileOf, readBody, readUser, sb, bearer, type Req, type Res } from './_lib';

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = body.action;

    try {
        if (action === 'login') {
            const email = String(body.email || '').trim().toLowerCase();
            const password = String(body.password || '');
            if (!email || !password) return fail(res, 400, 'الإيميل والباسورد مطلوبين');
            const session = await sb(
                '/auth/v1/token?grant_type=password',
                { method: 'POST', body: JSON.stringify({ email, password }) },
                process.env.SUPABASE_ANON_KEY,
            );
            const user = session?.user;
            if (!user?.id) return fail(res, 401, 'بيانات الدخول غلط');
            const profile = await profileOf(user.id as string);
            if (!profile) return fail(res, 403, 'الحساب ده مش متفعّل على المنصة');
            return res.status(200).json({
                token: session.access_token as string,
                user: { id: user.id, email: user.email || email, role: profile.role, name: profile.full_name || '' },
            });
        }

        if (action === 'me') {
            const user = await readUser(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            const profile = await profileOf(user.id);
            if (!profile) return fail(res, 403, 'الحساب ده مش متفعّل على المنصة');
            return res.status(200).json({
                user: { id: user.id, email: user.email, role: profile.role, name: profile.full_name || '' },
            });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
