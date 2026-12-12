// حسابات التلاميذ من ناحية الحساب: بيانات التلميذ نفسه، وكود المدرس وطلبته.
// التلميذ بيدخل برقم موبايله، والمدرس بيعرض كوده فيكتبه التلميذ فيتربط بيه.
//
// الصلاحيات من helpers مركزية (A1): me للتلميذ، وباقي الإجراءات للمدرس المعتمد.

import {
    addGroupMember, createGroup, deleteGroup, ensureTeacherCode, fail, readBody, removeGroupMember,
    requireApprovedTeacher, requireStudent, serverError, studentAccount, teacherGroups, teacherStudents,
    type Req, type Res,
} from './_lib.js';

const TEACHER_ACTIONS = new Set(['list', 'createGroup', 'deleteGroup', 'addMember', 'removeMember', 'code']);

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'me') {
            const user = await requireStudent(req, res);
            if (!user) return;
            const account = await studentAccount(user.id);
            if (!account) return fail(res, 404, 'الحساب مش موجود');
            return res.status(200).json({ account });
        }

        if (!TEACHER_ACTIONS.has(action)) return fail(res, 400, 'إجراء غير معروف');

        const user = await requireApprovedTeacher(req, res);
        if (!user) return;

        // كود الربط بتاع المدرس + طلبته اللي اتربطوا بيه + مجموعاته.
        if (action === 'list') {
            const code = await ensureTeacherCode(user.id);
            const students = await teacherStudents(user.id);
            const groups = await teacherGroups(user.id);
            return res.status(200).json({ code, students, groups });
        }

        // ===== المجموعات =====
        if (action === 'createGroup') {
            const out = await createGroup(user.id, String(body.name || ''));
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ group: out.group });
        }

        if (action === 'deleteGroup') {
            const ok = await deleteGroup(user.id, String(body.groupId || ''));
            if (!ok) return fail(res, 404, 'المجموعة مش موجودة');
            return res.status(200).json({ ok: true });
        }

        if (action === 'addMember') {
            const out = await addGroupMember(user.id, String(body.groupId || ''), String(body.phone || ''));
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ student: out.student });
        }

        if (action === 'removeMember') {
            const ok = await removeGroupMember(user.id, String(body.groupId || ''), String(body.studentId || ''));
            if (!ok) return fail(res, 404, 'المجموعة مش موجودة');
            return res.status(200).json({ ok: true });
        }

        if (action === 'code') {
            return res.status(200).json({ code: await ensureTeacherCode(user.id) });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
