// A2: الدرجات المخفية متتسربش من أي مسار.
// الفحص هنا بيمشي على الرد كله (recursive) وبيدور على أي مفتاح فيه رقم
// معناه درجة: score / earned / autoMarks / percent / marks.

import test from 'node:test';
import assert from 'node:assert/strict';
import {
    setup, loadApi, call, createProfile, issueToken, createExam, addQuestion,
} from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const attemptHandler = loadApi('_attempt').default;
const analysisHandler = loadApi('_analysis').default;
const statementHandler = loadApi('_statement').default;

const SCORE_KEY = /(score|earned|automar|percent|marks)/i;

// كل المفاتيح اللي قيمتها رقم في أي مكان في الرد.
function numericKeys(value, path = '', found = []) {
    if (Array.isArray(value)) {
        value.forEach((item, index) => numericKeys(item, `${path}[${index}]`, found));
        return found;
    }
    if (value && typeof value === 'object') {
        for (const [key, item] of Object.entries(value)) {
            if (typeof item === 'number') found.push(`${path}.${key}`);
            numericKeys(item, `${path}.${key}`, found);
        }
    }
    return found;
}

function assertNoScores(payload, where) {
    const leaked = numericKeys(payload).filter((key) => SCORE_KEY.test(key));
    assert.deepEqual(leaked, [], `${where} سرّب أرقام درجات: ${leaked.join(', ')}`);
}

let ipCounter = 0;
const nextIp = () => `10.21.0.${(ipCounter += 1) % 250}`;

async function examFixture({ hideScore }) {
    const teacher = await createProfile(h, {
        role: 'teacher', email: `ser-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved',
    });
    const token = await issueToken(h, teacher.id);
    const exam = await createExam(h, teacher.id, { status: 'published', hideScore });
    const questionId = await addQuestion(h, exam.id, { n: 1, marks: 2, options: ['صح', 'غلط'], answer: 0 });
    return { teacher, token, exam, questionId };
}

const startAndSubmit = async (examId, name = 'تلميذ') => {
    const start = await call(attemptHandler, { body: { action: 'start', examId, name }, ip: nextIp() });
    assert.equal(start.status, 200, 'بدء المحاولة فشل');
    const attemptToken = start.body.attempt.token;
    const questionId = start.body.questions[0].id;
    const submit = await call(attemptHandler, {
        body: { action: 'submit', token: attemptToken, answers: [{ questionId, chosen: 0 }] }, ip: nextIp(),
    });
    assert.equal(submit.status, 200, 'التسليم فشل');
    return { attemptToken, submit: submit.body, questionId };
};

test('امتحان بدرجة مخفية: التسليم مابيرجّعش أي رقم درجة', async () => {
    const { exam } = await examFixture({ hideScore: true });
    const { submit } = await startAndSubmit(exam.id);
    assertNoScores(submit, 'submit');
    assert.equal(submit.hideScore, true);
    assert.equal(submit.hasOpen, false);
});

test('امتحان بدرجة ظاهرة: التسليم بيرجّع الدرجة (الفلاج مقلوبش السلوك)', async () => {
    const { exam } = await examFixture({ hideScore: false });
    const { submit } = await startAndSubmit(exam.id);
    assert.equal(submit.score, 2);
    assert.equal(submit.maxScore, 2);
    assert.equal(submit.perQuestion.length, 1);
});

test('نتيجة المحاولة ومحاولاتي مابيسرّبوش الدرجة المخفية', async () => {
    const { exam } = await examFixture({ hideScore: true });
    const { attemptToken } = await startAndSubmit(exam.id);

    const result = await call(attemptHandler, { body: { action: 'result', token: attemptToken }, ip: nextIp() });
    assert.equal(result.status, 200);
    assertNoScores(result.body, 'result');

    const student = await createProfile(h, { role: 'student', phone: '01011112222', status: 'approved' });
    await h.query('update attempts set student_id = $1 where token = $2', [student.id, attemptToken]);
    const studentToken = await issueToken(h, student.id);
    const mine = await call(attemptHandler, { body: { action: 'mine' }, token: studentToken, ip: nextIp() });
    assert.equal(mine.status, 200);
    assertNoScores(mine.body, 'mine');
});

test('تحليل امتحان مخفي: بالتوكن مرفوض، وفي التجميع بيتشال مش بيتحسب', async () => {
    const hidden = await examFixture({ hideScore: true });
    const hiddenAttempt = await startAndSubmit(hidden.exam.id);

    const single = await call(analysisHandler, { body: { action: 'attempt', token: hiddenAttempt.attemptToken }, ip: nextIp() });
    assert.equal(single.status, 403);

    const onlyHidden = await call(analysisHandler, { body: { action: 'multi', tokens: [hiddenAttempt.attemptToken] }, ip: nextIp() });
    assert.equal(onlyHidden.status, 403);
    assertNoScores(onlyHidden.body, 'multi (مخفي بس)');

    const visible = await examFixture({ hideScore: false });
    const visibleAttempt = await startAndSubmit(visible.exam.id);
    const mixed = await call(analysisHandler, {
        body: { action: 'multi', tokens: [hiddenAttempt.attemptToken, visibleAttempt.attemptToken] }, ip: nextIp(),
    });
    assert.equal(mixed.status, 200);
    assert.equal(mixed.body.hiddenExcluded, 1, 'المحاولة المخفية ماتشالتش من التجميع');
    assert.equal(mixed.body.attempts, 1);
    // التجميع بيغطي محاولة واحدة بس (الظاهرة): سؤال واحد، درجة ٢ من ٢.
    assert.equal(mixed.body.overall.total, 2);
    assert.equal(mixed.body.overall.earned, 2);
});

test('البيان العام: الفلاجز بتتشيك على السيرفر مش في الواجهة', async () => {
    const { token, exam } = await examFixture({ hideScore: false });
    await startAndSubmit(exam.id, 'أحمد');

    const allOff = await call(statementHandler, {
        body: { action: 'create', examIds: [exam.id], showScore: false, showPercent: false, showClass: false },
        token, ip: nextIp(),
    });
    assert.equal(allOff.status, 200);
    const page = await call(statementHandler, { body: { action: 'get', slug: allOff.body.slug }, ip: nextIp() });
    assert.equal(page.status, 200);
    const row = page.body.rows[0];
    assert.equal(row.score, undefined, 'score رجع والفلاج مقفول');
    assert.equal(row.maxScore, undefined, 'maxScore رجع والفلاج مقفول');
    assert.equal(row.percent, undefined, 'percent رجع والفلاج مقفول');
    assert.equal(row.grade, undefined, 'grade رجع والفلاج مقفول');
    assert.equal(row.rank, undefined, 'rank رجع والترتيب كله درجات');
    assertNoScores(page.body.rows, 'statement (كل الفلاجز مقفولة)');
    assert.equal(row.name, 'أحمد');

    const allOn = await call(statementHandler, {
        body: { action: 'create', examIds: [exam.id], showScore: true, showPercent: true, showClass: true },
        token, ip: nextIp(),
    });
    const visiblePage = await call(statementHandler, { body: { action: 'get', slug: allOn.body.slug }, ip: nextIp() });
    const visibleRow = visiblePage.body.rows[0];
    assert.equal(visibleRow.score, 2);
    assert.equal(visibleRow.percent, 100);
    assert.equal(visibleRow.rank, 1);
    assert.ok(visibleRow.grade);

    const mixed = await call(statementHandler, {
        body: { action: 'create', examIds: [exam.id], showScore: true, showPercent: false, showClass: false },
        token, ip: nextIp(),
    });
    const mixedPage = await call(statementHandler, { body: { action: 'get', slug: mixed.body.slug }, ip: nextIp() });
    const mixedRow = mixedPage.body.rows[0];
    assert.equal(mixedRow.score, 2);
    assert.equal(mixedRow.percent, undefined);
    assert.equal(mixedRow.grade, undefined);
});

test('البيان العام بيرفض امتحان درجته مخفية، ولو الفلاج اتقفل بعد النشر الأرقام بتختفي', async () => {
    const { token, exam } = await examFixture({ hideScore: false });
    await startAndSubmit(exam.id, 'منى');

    const created = await call(statementHandler, {
        body: { action: 'create', examIds: [exam.id], showScore: true, showPercent: true, showClass: true },
        token, ip: nextIp(),
    });
    assert.equal(created.status, 200);

    // المدرس قفل الدرجة بعد ما البيان اتنشر: البيان العام مابيفضلش ينشر أرقام.
    await h.query('update exams set hide_score = true where id = $1', [exam.id]);
    const page = await call(statementHandler, { body: { action: 'get', slug: created.body.slug }, ip: nextIp() });
    assert.equal(page.status, 200);
    assertNoScores(page.body.rows, 'statement بعد إخفاء الدرجة');
    assert.equal(page.body.rows[0].name, 'منى');

    // ومش هينفع يعمل بيان جديد على امتحان درجته مخفية.
    const rejected = await call(statementHandler, {
        body: { action: 'create', examIds: [exam.id], showScore: true, showPercent: true, showClass: true },
        token, ip: nextIp(),
    });
    assert.equal(rejected.status, 409);
});
