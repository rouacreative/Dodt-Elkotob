// بلاغ عن خطأ في سؤال: الطالب بيقول إن السؤال أو الإجابة فيها مشكلة، والبلاغ بيتخزن
// في القاعدة عشان الإدارة تراجعه. مفيش أي بيانات شخصية غير نص البلاغ نفسه.
import { clientIp, fail, readBody, recordFailure, recentFailures, serverError, q, ensureStudentSchema, type Req, type Res } from './_lib.js';

const KINDS = new Set(['answer', 'text', 'page', 'options', 'other']);
// سقف بسيط لكل IP: ٢٠ بلاغ في الساعة. كفاية لطالب بيلاحظ أخطاء، وقليل على حد بيسبم.
const MAX_PER_HOUR = 20;

export default async function handler(req: Req, res: Res) {
    if (req.method !== 'POST') return fail(res, 405, 'POST بس');
    const body = await readBody(req);
    const ip = clientIp(req);
    const bankId = String(body.bankId || '').slice(0, 80);
    const questionId = String(body.questionId || '').slice(0, 200);
    const kind = String(body.kind || 'other');
    const note = String(body.note || '').trim().slice(0, 800);

    if (!bankId || !questionId) return fail(res, 400, 'البلاغ محتاج السؤال');
    if (!KINDS.has(kind)) return fail(res, 400, 'نوع البلاغ مش معروف');
    if (note.length < 3) return fail(res, 400, 'اكتب وصف قصير للمشكلة');

    try {
        await ensureStudentSchema();
        const bucket = `report:${ip}`;
        if (await recentFailures(bucket, 3600) >= MAX_PER_HOUR) {
            return fail(res, 429, 'وصلت لحد البلاغات في الساعة. جرّب بعد شوية.');
        }
        // نفس البلاغ من نفس الجهاز على نفس السؤال في ٦ ساعات = تكرار، مش بلاغ جديد.
        const dup = await q<{ id: string }>(
            `select id from question_reports
             where ip = $1 and bank_id = $2 and question_id = $3 and created_at > now() - interval '6 hours'
             limit 1`,
            [ip, bankId, questionId],
        );
        if (dup.length) return res.status(200).json({ ok: true, duplicate: true });
        await q(
            `insert into question_reports (bank_id, question_id, kind, note, mode, page, ip)
             values ($1, $2, $3, $4, $5, $6, $7)`,
            [bankId, questionId, kind, note, String(body.mode || '').slice(0, 20), String(body.page || '').slice(0, 20), ip],
        );
        await recordFailure(bucket, 3600);
        return res.status(200).json({ ok: true });
    } catch (err) {
        return serverError(res, err);
    }
}
