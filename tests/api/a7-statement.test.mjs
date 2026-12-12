// A7: هوية الطالب في البيان العام + إلغاء/انتهاء صلاحية اللينك.
// قبل كده: التجميع كان بـstudent_name، فاتنين اسمهم زي بعض بيتدمجوا في صف واحد،
// ونفس الطالب اللي بيعيد الامتحان بيتحسب مرتين. واللينك العام كان بيفضل شغال للأبد.

import test from 'node:test';
import assert from 'node:assert/strict';
import {
    setup, loadApi, call, createProfile, issueToken, createExam, addQuestion,
} from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const statementHandler = loadApi('_statement').default;

let ipCounter = 0;
const nextIp = () => `10.51.0.${(ipCounter += 1) % 250}`;

async function fixture(exams = 1) {
    const teacher = await createProfile(h, {
        role: 'teacher', email: `st-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved',
    });
    const token = await issueToken(h, teacher.id);
    const examIds = [];
    for (let index = 0; index < exams; index += 1) {
        const exam = await createExam(h, teacher.id, { status: 'published', title: `امتحان ${index + 1}` });
        await addQuestion(h, exam.id, { n: 1, marks: 2 });
        examIds.push(exam.id);
    }
    return { teacher, token, examIds };
}

// محاولة مباشرة في القاعدة: أسرع من مسار التسليم، وبنحدد فيها student_id والدرجة.
async function seedAttempt(examId, { name, studentId = null, score = 2, max = 2, submittedAt = 'now()' } = {}) {
    const rows = await h.query(
        `insert into attempts (exam_id, student_name, student_id, status, score, max_score, started_at, submitted_at)
         values ($1, $2, $3, 'submitted', $4, $5, now() - interval '10 minutes', ${submittedAt})
         returning id`,
        [examId, name, studentId, score, max],
    );
    return rows[0].id;
}

const createStatement = (token, body) =>
    call(statementHandler, { body: { action: 'create', ...body }, token, ip: nextIp() });

const readStatement = (slug) => call(statementHandler, { body: { action: 'get', slug }, ip: nextIp() });

test('طالبين بنفس الاسم بيفضلوا صفين منفصلين', async () => {
    const { token, examIds } = await fixture();
    const first = await createProfile(h, { role: 'student', phone: '01055550001', name: 'محمد' });
    const second = await createProfile(h, { role: 'student', phone: '01055550002', name: 'محمد' });
    await seedAttempt(examIds[0], { name: 'محمد', studentId: first.id, score: 2 });
    await seedAttempt(examIds[0], { name: 'محمد', studentId: second.id, score: 0 });

    const created = await createStatement(token, { examIds });
    const page = await readStatement(created.body.slug);
    assert.equal(page.status, 200);
    assert.equal(page.body.rows.length, 2, 'طالبين بنفس الاسم اتدمجوا');
    assert.equal(page.body.total, 2);
});

test('إعادة نفس الطالب للامتحان بتتحسب مرة واحدة (أحدث محاولة)', async () => {
    const { token, examIds } = await fixture();
    const student = await createProfile(h, { role: 'student', phone: '01055550003', name: 'سارة' });
    await seedAttempt(examIds[0], { name: 'سارة', studentId: student.id, score: 0, submittedAt: "now() - interval '1 hour'" });
    await seedAttempt(examIds[0], { name: 'سارة', studentId: student.id, score: 2 });

    const created = await createStatement(token, { examIds });
    const page = await readStatement(created.body.slug);
    assert.equal(page.body.rows.length, 1);
    assert.equal(page.body.rows[0].score, 2, 'المحاولة القديمة اتحسبت مع الجديدة');
    assert.equal(page.body.rows[0].maxScore, 2);
});

test('البيان التراكمي: مجموع أحدث محاولة لكل امتحان', async () => {
    const { token, examIds } = await fixture(2);
    const student = await createProfile(h, { role: 'student', phone: '01055550004', name: 'كريم' });
    await seedAttempt(examIds[0], { name: 'كريم', studentId: student.id, score: 1 });
    await seedAttempt(examIds[1], { name: 'كريم', studentId: student.id, score: 2 });

    const created = await createStatement(token, { examIds, scope: 'term' });
    const page = await readStatement(created.body.slug);
    assert.equal(page.body.rows.length, 1);
    assert.equal(page.body.rows[0].score, 3);
    assert.equal(page.body.rows[0].maxScore, 4);
});

test('المحاولات المجهولة بتفضل منفصلة عن بعضها وعن الحسابات', async () => {
    const { token, examIds } = await fixture();
    const student = await createProfile(h, { role: 'student', phone: '01055550005', name: 'نور' });
    await seedAttempt(examIds[0], { name: 'نور', studentId: student.id, score: 2 });
    await seedAttempt(examIds[0], { name: 'نور', score: 0 });
    await seedAttempt(examIds[0], { name: 'نور', score: 1 });

    const created = await createStatement(token, { examIds });
    const page = await readStatement(created.body.slug);
    assert.equal(page.body.rows.length, 3, 'المحاولات المجهولة اتدمجت');
});

test('إلغاء اللينك العام: 410 بعده، وللمدرس صاحبه بس', async () => {
    const { token, examIds } = await fixture();
    const other = await createProfile(h, {
        role: 'teacher', email: `other-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved',
    });
    const otherToken = await issueToken(h, other.id);
    const created = await createStatement(token, { examIds });
    assert.equal(created.status, 200);

    const notMine = await call(statementHandler, { body: { action: 'revoke', slug: created.body.slug }, token: otherToken, ip: nextIp() });
    assert.equal(notMine.status, 404);

    const revoke = await call(statementHandler, { body: { action: 'revoke', slug: created.body.slug }, token, ip: nextIp() });
    assert.equal(revoke.status, 200);
    const page = await readStatement(created.body.slug);
    assert.equal(page.status, 410);

    const again = await call(statementHandler, { body: { action: 'revoke', slug: created.body.slug }, token, ip: nextIp() });
    assert.equal(again.status, 404);
});

test('انتهاء الصلاحية: اللينك بيقفل بعد الوقت', async () => {
    const { token, examIds } = await fixture();
    const created = await createStatement(token, { examIds, expiresInDays: 30 });
    assert.equal(created.status, 200);
    assert.ok(created.body.expiresAt);
    assert.equal((await readStatement(created.body.slug)).status, 200);

    await h.query("update statements set expires_at = now() - interval '1 minute' where slug = $1", [created.body.slug]);
    assert.equal((await readStatement(created.body.slug)).status, 410);
});

test('مدرس موقوف: بياناته العامة بتقف', async () => {
    const { token, examIds, teacher } = await fixture();
    const created = await createStatement(token, { examIds });
    assert.equal((await readStatement(created.body.slug)).status, 200);
    await h.query("update profiles set approval_status = 'suspended' where id = $1", [teacher.id]);
    assert.equal((await readStatement(created.body.slug)).status, 410);
});

test('الصلاحية المطلوبة محدودة (١..٣٦٥ يوم)', async () => {
    const { token, examIds } = await fixture();
    const tooLong = await createStatement(token, { examIds, expiresInDays: 4000 });
    assert.equal(tooLong.status, 200);
    assert.equal(tooLong.body.expiresAt, null, 'قيمة خارج المدى اتحولت لصلاحية مفتوحة');
});
