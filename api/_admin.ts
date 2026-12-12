// لوحة الإدارة: كل المدرسين وحالتهم، موافقة/رفض/إيقاف/حذف، امتحاناتهم،
// محاولات الطلبة ودرجاتهم، وإعادة تعيين باسورد مدرس.
// الحساب الإداري بس اللي بيوصل هنا؛ أي حساب تاني بياخد 403.

import { randomBytes } from 'node:crypto';
import { bearer, ensureStudentSchema, fail, hashPassword, q, readBody, serverError, userFromToken, withTx, type Req, type Res } from './_lib.js';

// باسورد مؤقت مقروء: حروف وأرقام من غير ما يتلخبط (بدون 0/O و1/l/I).
function tempPassword(length = 12) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
    const bytes = randomBytes(length);
    let out = '';
    for (let i = 0; i < length; i += 1) out += alphabet[bytes[i] % alphabet.length];
    return `${out}9aA!`;
}

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const user = await userFromToken(bearer(req));
    if (!user) return fail(res, 401, 'الجلسة باطلة');
    if (!user.admin) return fail(res, 403, 'الصفحة دي للإدارة بس');

    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        if (action === 'teachers' || action === 'pending') {
            const onlyPending = action === 'pending';
            const rows = await withTx((run) =>
                run(
                    `select p.id, p.full_name, p.email, p.approval_status, p.is_admin, p.created_at,
                            p.school, p.subject, p.stage, p.whatsapp,
                            (select count(*)::int from exams e where e.teacher_id = p.id) as exams,
                            (select count(*)::int from exams e where e.teacher_id = p.id and e.status = 'published') as published
                     from profiles p
                     where p.role = 'teacher' ${onlyPending ? "and p.approval_status <> 'approved'" : ''}
                     order by p.created_at desc limit 200`,
                ),
            );
            return res.status(200).json({ teachers: rows });
        }

        if (action === 'approve' || action === 'reject' || action === 'suspend' || action === 'activate') {
            const teacherId = String(body.teacherId || '');
            if (!teacherId) return fail(res, 400, 'المدرس مش محدد');
            const status = action === 'approve' || action === 'activate' ? 'approved' : action === 'reject' ? 'rejected' : 'suspended';
            const rows = await withTx((run) =>
                run(
                    `update profiles
                     set approval_status = $2,
                         approved_at = case when $2 = 'approved' then now() else approved_at end,
                         approved_by = $3
                     where id = $1 and role = 'teacher' and is_admin = false
                     returning id, full_name, email, approval_status`,
                    [teacherId, status, user.id],
                ),
            );
            if (!rows[0]) return fail(res, 404, 'المدرس مش موجود أو إنه حساب إداري');
            // الإيقاف بيقفل امتحاناته المنشورة كمان، عشان الطلبة مايقدموش فيها.
            if (status !== 'approved') {
                await withTx((run) => run("update exams set status = 'closed' where teacher_id = $1 and status = 'published'", [teacherId]));
            }
            return res.status(200).json({ teacher: rows[0] });
        }

        if (action === 'deleteTeacher') {
            const teacherId = String(body.teacherId || '');
            if (!teacherId) return fail(res, 400, 'المدرس مش محدد');
            const rows = await withTx((run) =>
                run(
                    "delete from profiles where id = $1 and role = 'teacher' and is_admin = false returning id, email",
                    [teacherId],
                ),
            );
            if (!rows[0]) return fail(res, 404, 'المدرس مش موجود أو إنه حساب إداري');
            return res.status(200).json({ deleted: rows[0] });
        }

        if (action === 'resetPassword') {
            const teacherId = String(body.teacherId || '');
            if (!teacherId) return fail(res, 400, 'المدرس مش محدد');
            const password = tempPassword();
            const rows = await withTx((run) =>
                run(
                    `update profiles set password_hash = $2
                     where id = $1 and role = 'teacher'
                     returning id, full_name, email`,
                    [teacherId, hashPassword(password)],
                ),
            );
            if (!rows[0]) return fail(res, 404, 'المدرس مش موجود');
            // الباسورد المؤقت بيظهر مرة واحدة هنا وبس؛ مش بيتخزن بأي شكل قابل للقراءة.
            await withTx((run) => run('delete from sessions where profile_id = $1', [teacherId]));
            return res.status(200).json({ teacher: rows[0], password, once: true });
        }

        // ===== التلاميذ: قايمة حسابات التلاميذ وإعادة تعيين كلمة سرهم =====
        if (action === 'students' || action === 'resetStudentPassword' || action === 'deleteStudent') {
            await ensureStudentSchema();
        }

        if (action === 'students') {
            const term = String(body.query || '').trim();
            const rows = await withTx((run) =>
                run(
                    `select p.id, p.full_name, p.phone, p.created_at, p.approval_status,
                            t.full_name as teacher_name,
                            (select count(*)::int from attempts a where a.student_id = p.id) as attempts,
                            (select max(coalesce(a.submitted_at, a.started_at)) from attempts a where a.student_id = p.id) as last_at
                     from profiles p left join profiles t on t.id = p.teacher_id
                     where p.role = 'student'
                       and ($1 = '' or p.phone like $2 or p.full_name ilike $3)
                     order by p.created_at desc limit 100`,
                    [term, `%${term}%`, `%${term}%`],
                ),
            );
            return res.status(200).json({ students: rows });
        }

        if (action === 'resetStudentPassword') {
            const studentId = String(body.studentId || '');
            if (!studentId) return fail(res, 400, 'التلميذ مش محدد');
            const password = tempPassword();
            const rows = await withTx((run) =>
                run(
                    `update profiles set password_hash = $2
                     where id = $1 and role = 'student'
                     returning id, full_name, phone`,
                    [studentId, hashPassword(password)],
                ),
            );
            if (!rows[0]) return fail(res, 404, 'التلميذ مش موجود');
            // كل الجلسات القديمة بتتقفل، والباسورد المؤقت بيظهر مرة واحدة بس.
            await withTx((run) => run('delete from sessions where profile_id = $1', [studentId]));
            return res.status(200).json({ student: rows[0], password, once: true });
        }

        // حذف حساب تلميذ: المحاولات بتفضل في السجل، بس بتفصل عن الحساب.
        if (action === 'deleteStudent') {
            const studentId = String(body.studentId || '');
            if (!studentId) return fail(res, 400, 'التلميذ مش محدد');
            const rows = await withTx((run) =>
                run("delete from profiles where id = $1 and role = 'student' returning id, full_name, phone", [studentId]),
            );
            if (!rows[0]) return fail(res, 404, 'التلميذ مش موجود');
            return res.status(200).json({ deleted: rows[0] });
        }

        // بلاغات الطلبة عن الأسئلة: الأحدث الأول، والإدارة بتقفل البلاغ بعد ما تراجعه.
        if (action === 'reports' || action === 'reportStatus') {
            await ensureStudentSchema();
            if (action === 'reports') {
                const status = String(body.status || '');
                const rows = await q(
                    `select id, bank_id, question_id, kind, note, mode, page, status, created_at
                     from question_reports
                     where ($1 = '' or status = $1)
                     order by created_at desc limit 200`,
                    [status],
                );
                return res.status(200).json({ reports: rows });
            }
            const id = String(body.id || '');
            const status = String(body.status || '');
            if (!id) return fail(res, 400, 'البلاغ مش محدد');
            if (!['new', 'handled', 'ignored'].includes(status)) return fail(res, 400, 'حالة غير معروفة');
            const rows = await withTx((run) => run('update question_reports set status = $2 where id = $1 returning id, status', [id, status]));
            if (!rows[0]) return fail(res, 404, 'البلاغ مش موجود');
            return res.status(200).json({ report: rows[0] });
        }

        if (action === 'exams') {
            const teacherId = String(body.teacherId || '');
            const rows = await withTx((run) =>
                run(
                    `select e.id, e.title, e.subject, e.grade, e.minutes, e.status, e.created_at,
                            (select count(*)::int from questions q where q.exam_id = e.id) as questions,
                            (select count(*)::int from attempts a where a.exam_id = e.id) as attempts
                     from exams e
                     where ($1 = '' or e.teacher_id::text = $1)
                     order by e.created_at desc limit 200`,
                    [teacherId],
                ),
            );
            return res.status(200).json({ exams: rows });
        }

        if (action === 'closeExam' || action === 'deleteExam' || action === 'openExam') {
            const examId = String(body.examId || '');
            if (!examId) return fail(res, 400, 'الامتحان مش محدد');
            if (action === 'deleteExam') {
                const rows = await withTx((run) => run('delete from exams where id = $1 returning id, title', [examId]));
                if (!rows[0]) return fail(res, 404, 'الامتحان مش موجود');
                return res.status(200).json({ deleted: rows[0] });
            }
            const status = action === 'closeExam' ? 'closed' : 'published';
            const rows = await withTx((run) =>
                run('update exams set status = $2 where id = $1 returning id, title, status', [examId, status]),
            );
            if (!rows[0]) return fail(res, 404, 'الامتحان مش موجود');
            return res.status(200).json({ exam: rows[0] });
        }

        if (action === 'attempts') {
            const examId = String(body.examId || '');
            if (!examId) return fail(res, 400, 'الامتحان مش محدد');
            const rows = await withTx((run) =>
                run(
                    `select a.id, a.student_name, a.status, a.score::float8 as score, a.max_score::float8 as max_score, a.started_at, a.submitted_at
                     from attempts a where a.exam_id = $1
                     order by a.submitted_at desc nulls last, a.started_at desc limit 300`,
                    [examId],
                ),
            );
            return res.status(200).json({ attempts: rows });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
