// A5: تسلسل التسليم والتصحيح اليدوي.
// ترانزاكشن لوحده مش بيسلسل قراءة-قبل-كتابة: تسليمين متوازيين كانوا بيعدّوا
// الاتنين من الشيك على الحالة ويكتبوا الإجابات فوق بعض. الحل: SELECT ... FOR UPDATE
// على صف المحاولة في أول التسليم وكل كتابة تصحيح، وإعادة فحص الحالة بعد القفل.

import test from 'node:test';
import assert from 'node:assert/strict';
import {
    setup, loadApi, call, createProfile, issueToken, createExam, addQuestion,
} from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const attemptHandler = loadApi('_attempt').default;
const gradeHandler = loadApi('_gradeHandler').default;

let ipCounter = 0;
const nextIp = () => `10.31.0.${(ipCounter += 1) % 250}`;

async function fixture({ minutes = null, open = false } = {}) {
    const teacher = await createProfile(h, {
        role: 'teacher', email: `lock-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved',
    });
    const token = await issueToken(h, teacher.id);
    const exam = await createExam(h, teacher.id, { status: 'published', minutes });
    const questionId = await addQuestion(h, exam.id, { n: 1, marks: 2, options: ['صح', 'غلط'], answer: 0 });
    if (open) await addQuestion(h, exam.id, { n: 2, type: 'open', marks: 3, text: 'اشرح' });
    const start = await call(attemptHandler, { body: { action: 'start', examId: exam.id, name: 'تلميذ' }, ip: nextIp() });
    assert.equal(start.status, 200);
    return { teacher, token, exam, questionId, attemptToken: start.body.attempt.token, questions: start.body.questions };
}

test('تسليم تاني لنفس المحاولة بيرجع 409 ومابيكتبش فوق الإجابات', async () => {
    const { attemptToken, questionId } = await fixture();
    const first = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [{ questionId, chosen: 0 }] }, ip: nextIp(),
    });
    assert.equal(first.status, 200);
    assert.equal(first.body.score, 2);

    const second = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [{ questionId, chosen: 1 }] }, ip: nextIp(),
    });
    assert.equal(second.status, 409);

    const answers = await h.query(
        `select an.chosen, an.auto_marks from answers an join attempts a on a.id = an.attempt_id where a.token = $1`,
        [attemptToken],
    );
    assert.equal(answers.length, 1);
    assert.deepEqual(answers[0].chosen, [0], 'الإجابة اتكتبت فوق القديمة');
    assert.equal(Number(answers[0].auto_marks), 2);
});

test('تسليمين متوازيين: واحد بس بيكتب، والتاني 409', async (t) => {
    if (h.isPglite) {
        t.skip('التزامن الحقيقي بيتقاس على Postgres (TEST_DATABASE_URL)؛ PGlite محرك واحد');
        return;
    }
    const { attemptToken, questionId } = await fixture();
    const submit = () => call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [{ questionId, chosen: 0 }] }, ip: nextIp(),
    });
    const results = await Promise.all([submit(), submit()]);
    const ok = results.filter((result) => result.status === 200);
    const conflict = results.filter((result) => result.status === 409);
    assert.equal(ok.length, 1, `المتوقع تسليم واحد ناجح، حصل ${ok.length}`);
    assert.equal(conflict.length, 1, `المتوقع 409 للتاني، حصل ${results.map((r) => r.status).join(',')}`);

    const attempt = await h.query('select score, max_score, status from attempts where token = $1', [attemptToken]);
    assert.equal(attempt[0].status, 'submitted');
    assert.equal(Number(attempt[0].score), 2);
});

test('التصحيح اليدوي على محاولة لسه متسلّمتش بيرجع 409', async () => {
    const { token, exam } = await fixture();
    const start = await call(attemptHandler, { body: { action: 'start', examId: exam.id, name: 'تاني' }, ip: nextIp() });
    const attemptId = (await h.query('select id from attempts where token = $1', [start.body.attempt.token]))[0].id;
    const grade = await call(gradeHandler, {
        body: { action: 'grade', attemptId, questionId: start.body.questions[0].id, marks: 1 }, token, ip: nextIp(),
    });
    assert.equal(grade.status, 409);
});

test('التصحيح اليدوي بيعيد حساب المجموع من الدرجات المعتمدة', async () => {
    const { token, attemptToken, questions } = await fixture({ open: true });
    await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [{ questionId: questions[0].id, chosen: 0 }, { questionId: questions[1].id, text: 'إجابة' }] },
        ip: nextIp(),
    });
    const attemptId = (await h.query('select id from attempts where token = $1', [attemptToken]))[0].id;
    const grade = await call(gradeHandler, {
        body: { action: 'grade', attemptId, questionId: questions[1].id, marks: 3 }, token, ip: nextIp(),
    });
    assert.equal(grade.status, 200);
    assert.equal(grade.body.score, 5);
    assert.equal(grade.body.status, 'graded');

    const tooMuch = await call(gradeHandler, {
        body: { action: 'grade', attemptId, questionId: questions[1].id, marks: 99 }, token, ip: nextIp(),
    });
    assert.equal(tooMuch.status, 400);
});

test('شكل الإجابات وأحجامها محدودة', async () => {
    const { attemptToken, questionId } = await fixture();
    const notArray = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: { questionId, chosen: 0 } }, ip: nextIp(),
    });
    assert.equal(notArray.status, 400);

    const tooMany = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: Array.from({ length: 501 }, () => ({ questionId, chosen: 0 })) }, ip: nextIp(),
    });
    assert.equal(tooMany.status, 400);

    const longText = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [{ questionId, chosen: 0, text: 'x'.repeat(5001) }] }, ip: nextIp(),
    });
    assert.equal(longText.status, 400);

    const fine = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [{ questionId, chosen: 0 }] }, ip: nextIp(),
    });
    assert.equal(fine.status, 200);
});

test('التسليم بعد الوقت بيفضل late في التسليم والنتيجة', async () => {
    const { attemptToken } = await fixture({ minutes: 1 });
    await h.query("update attempts set started_at = now() - interval '2 hours' where token = $1", [attemptToken]);
    const submit = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [] }, ip: nextIp(),
    });
    assert.equal(submit.status, 200);
    assert.equal(submit.body.late, true);
    const result = await call(attemptHandler, { body: { action: 'result', token: attemptToken }, ip: nextIp() });
    assert.equal(result.body.attempt.late, true);
});
