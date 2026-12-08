// التقارير والتحليلات: أداء كل طالب، الدروس الأكثر أخطاءً، وتقرير أسبوعي لولي الأمر.
// كل رقم هنا محسوب من القاعدة وقت الطلب — مفيش أي أرقام ثابتة.

import { bearer, ensureStudentSchema, fail, q, readBody, serverError, teacherStudents, userFromToken, type Req, type Res } from './_lib.js';

type TopicRow = { topic: string; asked: number; wrong: number };
type WeekRow = { attempts: number; students: number; avg: string | null };
type DayRow = { day: string; attempts: number; avg: string | null };
type StudentWeekRow = { name: string; attempts: number; avg: string | null; last_at: string | null };

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        await ensureStudentSchema();
        const user = await userFromToken(bearer(req));
        if (!user) return fail(res, 401, 'الجلسة باطلة');
        if (user.role !== 'teacher') return fail(res, 403, 'ده مش حساب مدرس');
        // حساب موقوف أو مرفوض مايشوفش بيانات طلبته ولا تقاريره.
        if (user.status !== 'approved') return fail(res, 403, 'حسابك مش معتمد — كلّم الإدارة');

        if (action !== 'summary') return fail(res, 400, 'طلب غير معروف');

        // ١) أداء كل طالب: عدد المحاولات والمتوسط وآخر نشاط، من حسابات التلاميذ المربوطة بالمدرس.
        const students = await teacherStudents(user.id);

        // ٢) الدروس الأكثر أخطاءً: نسبة الإجابات الغلط على أسئلة المدرس، الأكثر أخطاءً الأول.
        const topics = await q<TopicRow>(
            `select coalesce(nullif(trim(qq.topic), ''), 'أسئلة عامة') as topic,
                    count(*)::int as asked,
                    count(*) filter (where coalesce(an.awarded_marks, an.auto_marks, 0) < qq.marks)::int as wrong
             from answers an
             join attempts a on a.id = an.attempt_id
             join exams e on e.id = a.exam_id
             join questions qq on qq.id = an.question_id
             where e.teacher_id = $1 and a.status <> 'in_progress'
             group by 1
             having count(*) >= 3
             order by (count(*) filter (where coalesce(an.awarded_marks, an.auto_marks, 0) < qq.marks))::float / count(*) desc, count(*) desc
             limit 12`,
            [user.id],
        );

        // ٣) التقرير الأسبوعي: آخر ٧ أيام مقابل الـ٧ اللي قبلهم، وأرقام كل يوم على حدة.
        const week = await q<WeekRow>(
            `select count(*)::int as attempts,
                    count(distinct a.student_id)::int as students,
                    round(avg(case when a.max_score > 0 then a.score / a.max_score * 100 end))::text as avg
             from attempts a join exams e on e.id = a.exam_id
             where e.teacher_id = $1 and a.status <> 'in_progress'
               and coalesce(a.submitted_at, a.started_at) >= now() - interval '7 days'`,
            [user.id],
        );
        const before = await q<WeekRow>(
            `select count(*)::int as attempts,
                    count(distinct a.student_id)::int as students,
                    round(avg(case when a.max_score > 0 then a.score / a.max_score * 100 end))::text as avg
             from attempts a join exams e on e.id = a.exam_id
             where e.teacher_id = $1 and a.status <> 'in_progress'
               and coalesce(a.submitted_at, a.started_at) >= now() - interval '14 days'
               and coalesce(a.submitted_at, a.started_at) < now() - interval '7 days'`,
            [user.id],
        );
        const days = await q<DayRow>(
            `select to_char(d.day, 'YYYY-MM-DD') as day,
                    count(a.id)::int as attempts,
                    round(avg(case when a.max_score > 0 then a.score / a.max_score * 100 end))::text as avg
             from generate_series(current_date - interval '6 days', current_date, interval '1 day') d(day)
             left join attempts a on a.status <> 'in_progress'
                  and coalesce(a.submitted_at, a.started_at) >= d.day
                  and coalesce(a.submitted_at, a.started_at) < d.day + interval '1 day'
                  and a.exam_id in (select id from exams where teacher_id = $1)
             group by d.day order by d.day asc`,
            [user.id],
        );
        const studentWeek = await q<StudentWeekRow>(
            `select a.student_name as name,
                    count(*)::int as attempts,
                    round(avg(case when a.max_score > 0 then a.score / a.max_score * 100 end))::text as avg,
                    max(coalesce(a.submitted_at, a.started_at)) as last_at
             from attempts a join exams e on e.id = a.exam_id
             where e.teacher_id = $1 and a.status <> 'in_progress'
               and coalesce(a.submitted_at, a.started_at) >= now() - interval '7 days'
             group by a.student_name
             order by max(coalesce(a.submitted_at, a.started_at)) desc
             limit 50`,
            [user.id],
        );

        return res.status(200).json({
            students,
            topics: topics.map((row) => ({
                topic: row.topic,
                asked: row.asked,
                wrong: row.wrong,
                wrongPct: row.asked > 0 ? Math.round((row.wrong / row.asked) * 1000) / 10 : 0,
            })),
            week: week[0] || { attempts: 0, students: 0, avg: null },
            before: before[0] || { attempts: 0, students: 0, avg: null },
            days,
            studentWeek,
            generatedAt: new Date().toISOString(),
        });
    } catch (err) {
        return serverError(res, err);
    }
}
