// حسابات التلاميذ من ناحية الحساب: بيانات التلميذ نفسه، وكود المدرس وطلبته.
// التلميذ بيدخل برقم موبايله، والمدرس بيعرض كوده فيكتبه التلميذ فيتربط بيه.

import { bearer, ensureStudentSchema, ensureTeacherCode, fail, readBody, studentAccount, teacherStudents, userFromToken, type Req, type Res } from './_lib.js';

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

        // كود الربط بتاع المدرس + طلبته اللي اتربطوا بيه.
        if (action === 'list') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
            const code = await ensureTeacherCode(user.id);
            const students = await teacherStudents(user.id);
            return res.status(200).json({ code, students });
        }

        if (action === 'code') {
            if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
            return res.status(200).json({ code: await ensureTeacherCode(user.id) });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return fail(res, 500, error instanceof Error ? error.message : 'خطأ في السيرفر');
    }
}
