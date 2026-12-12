// بيان أوائل: المدرس بيحفظ إعداداته مرة واحدة، والبيان بيتفتح بلينك عام من غير حساب.
// الترتيب: النسبة الأعلى الأول، وبعدها الأسرع في الحل.

import { randomBytes } from 'node:crypto';
import { fail, readBody, requireApprovedTeacher, serverError, withTx, type Req, type Res } from './_lib.js';
import { statementRows } from './_serializers.js';

type AttemptRow = {
    student_name: string;
    score: string | null;
    max_score: string | null;
    started_at: string | null;
    submitted_at: string | null;
    grade: string;
    subject: string;
    title: string;
    hide_score: boolean;
};

type StatementRow = {
    id: string; teacher_id: string; slug: string; exam_ids: string[]; scope: string; top_n: number | null;
    show_score: boolean; show_percent: boolean; show_class: boolean; school: string; logo: string | null;
    signature: string; issued_on: string; teacher_name: string;
};

const secondsOf = (row: AttemptRow) => {
    if (!row.started_at || !row.submitted_at) return 0;
    const diff = (new Date(row.submitted_at).getTime() - new Date(row.started_at).getTime()) / 1000;
    return diff > 0 ? diff : 0;
};

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const action = String(body.action || '');

    try {
        // البيان نفسه: عام، بيتفتح بالسلَج.
        if (action === 'get') {
            const slug = String(body.slug || '').trim();
            if (!slug) return fail(res, 400, 'البيان مش محدد');
            const out = await withTx(async (run) => {
                const found = await run<StatementRow>(
                    `select s.id, s.teacher_id, s.slug, s.exam_ids, s.scope, s.top_n, s.show_score, s.show_percent,
                            s.show_class, s.school, s.logo, s.signature, s.issued_on, p.full_name as teacher_name
                     from statements s join profiles p on p.id = s.teacher_id
                     where s.slug = $1`,
                    [slug],
                );
                const statement = found[0];
                if (!statement) return { error: 'البيان مش موجود', code: 404 };

                const attempts = await run<AttemptRow>(
                    `select a.student_name, a.score, a.max_score, a.started_at, a.submitted_at,
                            e.grade, e.subject, e.title, e.hide_score
                     from attempts a join exams e on e.id = a.exam_id
                     where a.exam_id = any($1::uuid[]) and a.status <> 'in_progress'`,
                    [statement.exam_ids],
                );

                // لو أي امتحان في البيان درجته مخفية، البيان العام بيتحوّل لأسماء بس:
                // الترتيب نفسه مبني على الدرجات، فإظهار الترتيب بيسرّب الدرجة المخفية
                // حتى لو الأرقام مش معروضة (A2). الحالة دي بتحصل لو المدرس قفل
                // الدرجة بعد ما نشر البيان.
                const hideScores = attempts.some((row) => row.hide_score === true);

                // تجميع لكل طالب: في الامتحان الواحد صف واحد، وفي التراكمي مجموع الامتحانات.
                const byStudent = new Map<string, { name: string; score: number; max: number; seconds: number; grade: string }>();
                for (const row of attempts) {
                    const name = row.student_name.trim();
                    if (!name) continue;
                    const current = byStudent.get(name) || { name, score: 0, max: 0, seconds: 0, grade: row.grade || '' };
                    current.score += Number(row.score || 0);
                    current.max += Number(row.max_score || 0);
                    current.seconds += secondsOf(row);
                    if (!current.grade) current.grade = row.grade || '';
                    byStudent.set(name, current);
                }

                const ranked = Array.from(byStudent.values())
                    .map((item) => ({
                        ...item,
                        percent: item.max > 0 ? Math.round((item.score / item.max) * 1000) / 10 : null,
                    }))
                    .sort((a, b) => {
                        const pa = a.percent ?? -1;
                        const pb = b.percent ?? -1;
                        if (pb !== pa) return pb - pa;
                        if (b.score !== a.score) return b.score - a.score;
                        return a.seconds - b.seconds;
                    })
                    .map((item, index) => ({ ...item, rank: index + 1 }));

                const limited = statement.top_n && statement.top_n > 0 ? ranked.slice(0, statement.top_n) : ranked;
                const sample = attempts[0];
                // الفلاجز بتتشيك على السيرفر: قبل كده الأرقام كانت بترجع كاملة
                // والواجهة بس هي اللي بتخفيها (A2).
                const flags = {
                    showScore: statement.show_score === true && !hideScores,
                    showPercent: statement.show_percent === true && !hideScores,
                    showClass: statement.show_class === true,
                };

                return {
                    statement: {
                        slug: statement.slug,
                        scope: statement.scope,
                        topN: statement.top_n,
                        showScore: statement.show_score,
                        showPercent: statement.show_percent,
                        showClass: statement.show_class,
                        school: statement.school,
                        logo: statement.logo,
                        signature: statement.signature,
                        issuedOn: statement.issued_on,
                        teacherName: statement.teacher_name,
                        subject: sample ? sample.subject : '',
                        grade: sample ? sample.grade : '',
                        examTitle: statement.scope === 'term' ? '' : sample ? sample.title : '',
                        exams: statement.exam_ids.length,
                    },
                    rows: statementRows(limited, flags),
                    total: ranked.length,
                };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json(out);
        }

        // البيان نفسه عام (capability بالسلَج)، لكن إنشاؤه وعرض قايمة بياناته للمدرس المعتمد بس.
        const user = await requireApprovedTeacher(req, res);
        if (!user) return;

        if (action === 'create') {
            const examIds = (Array.isArray(body.examIds) ? body.examIds : []).map((id: unknown) => String(id)).filter(Boolean);
            if (!examIds.length) return fail(res, 400, 'اختار امتحان الأول');
            const topRaw = Number(body.topN);
            const topN = Number.isInteger(topRaw) && topRaw > 0 ? topRaw : null;

            const out = await withTx(async (run) => {
                const owned = await run<{ id: string; hide_score: boolean }>(
                    'select id, hide_score from exams where id = any($1::uuid[]) and teacher_id = $2',
                    [examIds, user.id],
                );
                if (owned.length !== examIds.length) return { error: 'في امتحان مش بتاعك', code: 403 };
                // امتحان درجته مخفية مايتحطش في بيان عام: البيان بينشر الدرجات والترتيب،
                // وده بيلفّ على قرار إخفاء الدرجة (A2).
                if (owned.some((exam) => exam.hide_score === true)) {
                    return { error: 'في امتحان درجته مخفية — افتح الدرجة الأول لو عايزه في بيان عام', code: 409 };
                }
                // سلَج أطول: البيان عام وفيه أسماء ودرجات، فـ٣٢ بت مش كفاية.
                const slug = randomBytes(10).toString('hex');
                const rows = await run<{ slug: string }>(
                    `insert into statements
                        (teacher_id, slug, exam_ids, scope, top_n, show_score, show_percent, show_class, school, logo, signature, issued_on)
                     values ($1, $2, $3::uuid[], $4, $5, $6, $7, $8, $9, $10, $11, coalesce($12::date, current_date))
                     returning slug`,
                    [
                        user.id, slug, examIds,
                        body.scope === 'term' ? 'term' : 'single',
                        topN,
                        body.showScore !== false,
                        body.showPercent !== false,
                        body.showClass !== false,
                        String(body.school || '').trim(),
                        // اللوجو: لينك http(s) أو مسار على الموقع بس.
                        body.logo && /^(https?:\/\/|\/)[^\s"'<>]+$/i.test(String(body.logo).trim())
                            ? String(body.logo).trim()
                            : null,
                        String(body.signature || '').trim(),
                        body.issuedOn ? String(body.issuedOn) : null,
                    ],
                );
                return { slug: rows[0].slug, link: `/h/${rows[0].slug}` };
            });
            if ('error' in out) return fail(res, out.code || 500, out.error || 'خطأ في السيرفر');
            return res.status(200).json({ ok: true, slug: out.slug, link: out.link });
        }

        if (action === 'list') {
            const rows = await withTx((run) =>
                run(
                    `select s.slug, s.scope, s.top_n, s.school, s.issued_on, s.created_at,
                            (select count(*)::int from attempts a where a.exam_id = any(s.exam_ids) and a.status <> 'in_progress') as attempts
                     from statements s where s.teacher_id = $1 order by s.created_at desc limit 50`,
                    [user.id],
                ),
            );
            return res.status(200).json({ statements: rows });
        }

        return fail(res, 400, 'إجراء غير معروف');
    } catch (error) {
        return serverError(res, error);
    }
}
