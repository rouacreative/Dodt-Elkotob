// المصادقة: تسجيل دخول المدرس والتحقق من الجلسة والخروج.
// الحساب والباسورد في قاعدة البيانات نفسها، والسيرفر بيكلمها مباشرة.

import {
    addTeamTeacher, bearer, clearFailures, clientIp, createSession, dropSession, ensureStudentSchema, fail,
    linkStudentToTeacher, listTeam, loginStudent, loginWithPassword, normPhone, ownerIdOf, q, readBody,
    recordFailure, recentFailures, registerStudent, registerTeacher, removeTeamTeacher, resetTeamPassword,
    serverError, tempPassword, unlinkStudentTeacher, userFromToken, validPhone, type Req, type Res,
} from './_lib.js';

// حدود المحاولات: ١٠ محاولات فاشلة على نفس الحساب في ١٥ دقيقة،
// و٣٠ محاولة فاشلة من نفس الـIP. بعدها 429 بدل ما نكمل تخمين.
const LOGIN_WINDOW = 15 * 60;
const LOGIN_PER_ACCOUNT = 10;
const LOGIN_PER_IP = 30;

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        // جدول عدّاد المحاولات وجداول التلميذ بتتظبط هنا كمان،
        // عشان حد الدخول يشتغل من أول طلب حتى على نشر جديد.
        await ensureStudentSchema();

        if (action === 'login') {
            const email = String(body.email || '').trim().toLowerCase();
            const password = String(body.password || '');
            if (!email || !password) return fail(res, 400, 'الإيميل والباسورد مطلوبين');
            const ipKey = `login-ip:${clientIp(req)}`;
            const accountKey = `login:${email}`;
            if (await recentFailures(ipKey, LOGIN_WINDOW) >= LOGIN_PER_IP) {
                return fail(res, 429, 'محاولات كتير من الشبكة دي، استنى ربع ساعة وجرّب تاني');
            }
            if (await recentFailures(accountKey, LOGIN_WINDOW) >= LOGIN_PER_ACCOUNT) {
                return fail(res, 429, 'محاولات كتير على الحساب ده، استنى ربع ساعة وجرّب تاني');
            }
            const user = await loginWithPassword(email, password);
            if (!user) {
                await recordFailure(ipKey, LOGIN_WINDOW);
                await recordFailure(accountKey, LOGIN_WINDOW);
                return fail(res, 401, 'بيانات الدخول غلط');
            }
            await clearFailures(accountKey);
            // حساب المدرس مش بيتصدر له جلسة قبل الموافقة: الواجهة بتعرض حالته بس،
            // ومفيش توكن يفضل في إيده يقدر ينادي بيه أي مسار.
            if (user.role === 'teacher' && user.status !== 'approved') {
                return res.status(200).json({ pending: true, status: user.status, user });
            }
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
            // بيانات الطلب: المدرسة والمادة والمرحلة ورقم الواتساب اللي الإدارة هترد عليه.
            const school = String(body.school || '').trim().slice(0, 120);
            const subject = String(body.subject || '').trim().slice(0, 60);
            const stage = String(body.stage || '').trim().slice(0, 60);
            const whatsapp = String(body.whatsapp || '').replace(/[^0-9]/g, '').slice(0, 15);
            if (school.length < 2) return fail(res, 400, 'اكتب اسم المدرسة');
            if (subject.length < 2) return fail(res, 400, 'اكتب المادة');
            if (stage.length < 2) return fail(res, 400, 'اختار المرحلة');
            if (!/^01[0125][0-9]{8}$/.test(whatsapp)) return fail(res, 400, 'اكتب رقم واتساب مصري صح (٠١…)');
            const out = await registerTeacher(email, name, password, { school, subject, stage, whatsapp });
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
            const ipKey = `login-ip:${clientIp(req)}`;
            const accountKey = `login-student:${phone}`;
            if (await recentFailures(ipKey, LOGIN_WINDOW) >= LOGIN_PER_IP) {
                return fail(res, 429, 'محاولات كتير من الشبكة دي، استنى ربع ساعة وجرّب تاني');
            }
            if (await recentFailures(accountKey, LOGIN_WINDOW) >= LOGIN_PER_ACCOUNT) {
                return fail(res, 429, 'محاولات كتير على الحساب ده، استنى ربع ساعة وجرّب تاني');
            }
            const user = await loginStudent(phone, password);
            if (!user) {
                await recordFailure(ipKey, LOGIN_WINDOW);
                await recordFailure(accountKey, LOGIN_WINDOW);
                return fail(res, 401, 'الرقم أو كلمة السر غلط');
            }
            await clearFailures(accountKey);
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
            const ipKey = `register-ip:${clientIp(req)}`;
            if (await recentFailures(ipKey, 60 * 60) >= 5) {
                return fail(res, 429, 'حسابات كتير من الشبكة دي — جرّب بعد شوية');
            }
            const out = await registerStudent({ phone, name, password, code: code || undefined });
            if ('error' in out) await recordFailure(ipKey, 60 * 60);
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            const token = await createSession(out.user!.id);
            return res.status(200).json({ token, user: out.user });
        }

        if (action === 'link_teacher') {
            const user = await userFromToken(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            if (user.role !== 'student') return fail(res, 403, 'ده مش حساب تلميذ');
            const userKey = `link-teacher:${user.id}`;
            if (await recentFailures(userKey, 10 * 60) >= 10) {
                return fail(res, 429, 'محاولات كتير على كود المدرس، استنى شوية');
            }
            const out = await linkStudentToTeacher(user.id, String(body.code || ''));
            if ('error' in out) await recordFailure(userKey, 10 * 60);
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

        // ===== فريق المدرس: إضافة مدرسين تحت الحساب =====
        // كل مدرس بيشوف مادته ومراجعاته وطلابه بس، وكلهم بيفضلوا تحت راس الفريق.
        if (action === 'team_list' || action === 'team_add' || action === 'team_reset' || action === 'team_remove') {
            const user = await userFromToken(bearer(req));
            if (!user) return fail(res, 401, 'الجلسة باطلة');
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
            if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');
            const ownerId = await ownerIdOf(user.id);

            if (action === 'team_list') {
                return res.status(200).json({ teachers: await listTeam(ownerId) });
            }

            if (action === 'team_add') {
                const email = String(body.email || '').trim().toLowerCase();
                const name = String(body.name || '').trim();
                const password = String(body.password || '').trim() || tempPassword();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail(res, 400, 'اكتب إيميل صح');
                if (name.length < 2) return fail(res, 400, 'اكتب اسم المدرس');
                if (password.length < 8) return fail(res, 400, 'الباسورد لازم ٨ حروف أو أكتر');
                const out = await addTeamTeacher(ownerId, email, name, password);
                if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
                return res.status(200).json({ teacher: out.teacher, password });
            }

            if (action === 'team_reset') {
                const password = await resetTeamPassword(ownerId, String(body.id || ''));
                if (!password) return fail(res, 404, 'المدرس ده مش في فريقك');
                return res.status(200).json({ password });
            }

            if (action === 'team_remove') {
                const ok = await removeTeamTeacher(ownerId, String(body.id || ''));
                if (!ok) return fail(res, 404, 'المدرس ده مش في فريقك');
                return res.status(200).json({ ok: true });
            }
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
