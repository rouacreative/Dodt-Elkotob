// دعوات المدرسين: المدرس بيعمل لينك دعوة، والمدرس الجديد بيفتحه ويعمل حساب بكلمة سر.
// مفيش تسجيل مفتوح: أي حساب مدرس لازم يبدأ من دعوة.

import { bearer, createSession, fail, hashPassword, one, readBody, userFromToken, withTx, type Req, type Res } from './_lib';

type Invitation = {
    id: string;
    email: string;
    inviter_id: string;
    used_at: string | null;
    expires_at: string;
    inviter_name: string | null;
};

const emailOk = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'peek') {
            const token = String(body.token || '').trim();
            if (!token) return fail(res, 400, 'لينك الدعوة ناقص');
            const row = await one<Invitation>(
                `select i.id, i.email, i.inviter_id, i.used_at, i.expires_at, p.full_name as inviter_name
                 from invitations i left join profiles p on p.id = i.inviter_id
                 where i.token = $1`,
                [token],
            );
            if (!row) return fail(res, 404, 'لينك الدعوة غلط');
            if (row.used_at) return fail(res, 410, 'الدعوة دي اتستخدمت قبل كده');
            if (new Date(row.expires_at).getTime() < Date.now()) return fail(res, 410, 'الدعوة دي انتهت');
            return res.status(200).json({ email: row.email, inviter: row.inviter_name || '' });
        }

        if (action === 'accept') {
            const token = String(body.token || '').trim();
            const name = String(body.name || '').trim();
            const password = String(body.password || '');
            if (!token) return fail(res, 400, 'لينك الدعوة ناقص');
            if (name.length < 2) return fail(res, 400, 'اكتب اسمك');
            if (password.length < 8) return fail(res, 400, 'الباسورد لازم ٨ حروف أو أكتر');

            const out = await withTx(async (run) => {
                const found = await run<Invitation>(
                    'select id, email, inviter_id, used_at, expires_at from invitations where token = $1 for update',
                    [token],
                );
                const invitation = found[0];
                if (!invitation) return { error: 'لينك الدعوة غلط', code: 404 };
                if (invitation.used_at) return { error: 'الدعوة دي اتستخدمت قبل كده', code: 410 };
                if (new Date(invitation.expires_at).getTime() < Date.now()) return { error: 'الدعوة دي انتهت', code: 410 };

                const exists = await run(
                    'select id from profiles where lower(email) = lower($1) limit 1',
                    [invitation.email],
                );
                if (exists[0]) return { error: 'فيه حساب بالإيميل ده بالفعل', code: 409 };

                const created = await run<{ id: string; role: 'teacher'; full_name: string; email: string }>(
                    `insert into profiles (role, full_name, email, password_hash, created_by)
                     values ('teacher', $1, $2, $3, $4)
                     returning id, role, full_name, email`,
                    [name, invitation.email, hashPassword(password), invitation.inviter_id],
                );
                await run('update invitations set used_at = now() where id = $1', [invitation.id]);
                return { user: created[0] };
            });

            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            const user = out.user!;
            const session = await createSession(user.id);
            return res.status(200).json({
                token: session,
                user: { id: user.id, email: user.email, role: user.role, name: user.full_name },
            });
        }

        const user = await userFromToken(bearer(req));
        if (!user) return fail(res, 401, 'الجلسة باطلة');
        if (user.role !== 'teacher') return fail(res, 403, 'الصفحة دي للمدرسين بس');

        if (action === 'create') {
            const email = String(body.email || '').trim().toLowerCase();
            if (!emailOk(email)) return fail(res, 400, 'اكتب إيميل صح');
            const exists = await one('select id from profiles where lower(email) = $1 limit 1', [email]);
            if (exists) return fail(res, 409, 'فيه حساب بالإيميل ده بالفعل');
            const rows = await withTx((run) =>
                run<{ token: string; email: string; expires_at: string }>(
                    `insert into invitations (inviter_id, email, role) values ($1, $2, 'teacher')
                     returning token, email, expires_at`,
                    [user.id, email],
                ),
            );
            const invite = rows[0];
            return res.status(200).json({ email: invite.email, token: invite.token, link: `/teacher/join?token=${invite.token}`, expiresAt: invite.expires_at });
        }

        if (action === 'list') {
            const rows = await withTx((run) =>
                run(
                    `select id, email, token, used_at, expires_at, created_at from invitations
                     where inviter_id = $1 order by created_at desc limit 50`,
                    [user.id],
                ),
            );
            return res.status(200).json({ invitations: rows.map((row: Record<string, unknown>) => ({ ...row, link: `/teacher/join?token=${row.token}` })) });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
