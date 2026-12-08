// حسابات التلاميذ من ناحية الحساب: بيانات التلميذ نفسه، وكود المدرس وطلبته.
// التلميذ بيدخل برقم موبايله، والمدرس بيعرض كوده فيكتبه التلميذ فيتربط بيه.

import {
    addGroupMember, bearer, createGroup, deleteGroup, ensureStudentSchema, ensureTeacherCode, fail,
    readBody, removeGroupMember, serverError, studentAccount, teacherGroups, teacherStudents, userFromToken,
    type Req, type Res,
} from './_lib.js';

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        await ensureStudentSchema();
        const user = await userFromToken(bearer(req));
        if (!user) return fail(res, 401, 'الجلسة باطلة');

        if (action === 'me') {
            if (user.role !== 'student') return fail(res, 403, 'ده مش حساب تلميذ');
            const account = await studentAccount(user.id);
            if (!account) return fail(res, 404, 'الحساب مش موجود');
            return res.status(200).json({ account });
        }

        // كود الربط بتاع المدرس + طلبته اللي اتربطوا بيه + مجموعاته.
        if (action === 'list') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');
            const code = await ensureTeacherCode(user.id);
            const students = await teacherStudents(user.id);
            const groups = await teacherGroups(user.id);
            return res.status(200).json({ code, students, groups });
        }

        // ===== المجموعات =====
        if (action === 'createGroup') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');
            const out = await createGroup(user.id, String(body.name || ''));
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ group: out.group });
        }

        if (action === 'deleteGroup') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');
            const ok = await deleteGroup(user.id, String(body.groupId || ''));
            if (!ok) return fail(res, 404, 'المجموعة مش موجودة');
            return res.status(200).json({ ok: true });
        }

        if (action === 'addMember') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');
            const out = await addGroupMember(user.id, String(body.groupId || ''), String(body.phone || ''));
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ student: out.student });
        }

        if (action === 'removeMember') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');
            const ok = await removeGroupMember(user.id, String(body.groupId || ''), String(body.studentId || ''));
            if (!ok) return fail(res, 404, 'المجموعة مش موجودة');
            return res.status(200).json({ ok: true });
        }

        if (action === 'code') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');
            return res.status(200).json({ code: await ensureTeacherCode(user.id) });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
