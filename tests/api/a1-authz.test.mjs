// A1: الصلاحيات المركزية.
// القاعدة: توكن صالح لحساب مش معتمد (pending / rejected / suspended) مايفتحش أي
// مسار محمي، وكل مسار بيتشيك على دوره بنفسه من الـhelpers المركزية.
// الاختبارات هنا بتضرب الـhandlers مباشرة (مش من الواجهة)، لأن الثغرة كانت إن
// الواجهة بتخفي الزرار لكن الـendpoint بيقبل.

import test from 'node:test';
import assert from 'node:assert/strict';
import {
    setup, loadApi, call, createProfile, issueToken, createExam, addQuestion,
} from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const handlers = {
    auth: loadApi('auth').default,
    settings: loadApi('_settings').default,
    billing: loadApi('_billing').default,
    exams: loadApi('_exams').default,
    grade: loadApi('_gradeHandler').default,
    reports: loadApi('_reports').default,
    analysis: loadApi('_analysis').default,
    statement: loadApi('_statement').default,
    students: loadApi('students').default,
    books: loadApi('_books').default,
    booklets: loadApi('_booklets').default,
    generate: loadApi('_generate').default,
    admin: loadApi('_admin').default,
    attempt: loadApi('_attempt').default,
};

// كل المسارات المحمية اللي المفروض ترفض حساب مش معتمد.
const protectedCalls = (ctx) => ([
    ['settings.get', () => call(handlers.settings, { body: { action: 'get' }, token: ctx.token, ip: ctx.ip })],
    ['settings.saveProfile', () => call(handlers.settings, { body: { action: 'saveProfile', name: 'اسم جديد' }, token: ctx.token, ip: ctx.ip })],
    ['settings.newCode', () => call(handlers.settings, { body: { action: 'newCode' }, token: ctx.token, ip: ctx.ip })],
    ['billing.status', () => call(handlers.billing, { body: { action: 'status' }, token: ctx.token, ip: ctx.ip })],
    ['billing.submitPayment', () => call(handlers.billing, { body: { action: 'submitPayment', reference: 'REF-1' }, token: ctx.token, ip: ctx.ip })],
    ['exams.list', () => call(handlers.exams, { body: { action: 'list' }, token: ctx.token, ip: ctx.ip })],
    ['grade.attempts', () => call(handlers.grade, { body: { action: 'attempts', examId: ctx.examId }, token: ctx.token, ip: ctx.ip })],
    ['reports.summary', () => call(handlers.reports, { body: { action: 'summary' }, token: ctx.token, ip: ctx.ip })],
    ['analysis.attempt', () => call(handlers.analysis, { body: { action: 'attempt', attemptId: ctx.attemptId }, token: ctx.token, ip: ctx.ip })],
    ['statement.create', () => call(handlers.statement, { body: { action: 'create', examIds: [ctx.examId] }, token: ctx.token, ip: ctx.ip })],
    ['statement.list', () => call(handlers.statement, { body: { action: 'list' }, token: ctx.token, ip: ctx.ip })],
    ['students.list', () => call(handlers.students, { body: { action: 'list' }, token: ctx.token, ip: ctx.ip })],
    ['students.createGroup', () => call(handlers.students, { body: { action: 'createGroup', name: 'مجموعة' }, token: ctx.token, ip: ctx.ip })],
    ['books.list', () => call(handlers.books, { body: { action: 'list' }, token: ctx.token, ip: ctx.ip })],
    ['booklets.list', () => call(handlers.booklets, { body: { action: 'list' }, token: ctx.token, ip: ctx.ip })],
    ['generate.status', () => call(handlers.generate, { body: { action: 'status' }, token: ctx.token, ip: ctx.ip })],
]);

let ipCounter = 0;
const nextIp = () => `10.9.${Math.floor(ipCounter / 250)}.${(ipCounter += 1) % 250}`;

// مدرس معتمد عنده امتحان ومحاولة، عشان مسارات التحليل والتصحيح تبقى قابلة للاختبار.
async function teacherFixture(status, { admin = false } = {}) {
    const teacher = await createProfile(h, {
        role: 'teacher', email: `t-${status}-${admin ? 'admin' : 'user'}-${Math.random().toString(16).slice(2)}@test.eg`,
        status, admin,
    });
    const token = await issueToken(h, teacher.id);
    const exam = await createExam(h, teacher.id, { status: 'published' });
    await addQuestion(h, exam.id, { n: 1, marks: 2 });
    const attempt = await h.query(
        `insert into attempts (exam_id, student_name, status, score, max_score, submitted_at)
         values ($1, 'تلميذ', 'submitted', 1, 2, now()) returning id`,
        [exam.id],
    );
    await h.query(
        `insert into answers (attempt_id, question_id, chosen, auto_marks, awarded_marks)
         select $1, q.id, array[0], 1, 1 from questions q where q.exam_id = $2`,
        [attempt[0].id, exam.id],
    );
    return { token, id: teacher.id, examId: exam.id, attemptId: attempt[0].id, ip: nextIp() };
}

async function studentFixture(status) {
    const phone = `010${Math.floor(10000000 + Math.random() * 89999999)}`;
    const student = await createProfile(h, {
        role: 'student', name: 'تلميذ', phone, status,
    });
    const token = await issueToken(h, student.id);
    return { token, id: student.id, phone, ip: nextIp() };
}

test('حساب مش معتمد (pending/rejected/suspended) مايفتحش أي مسار محمي حتى بتوكن قديم', async () => {
    for (const status of ['pending', 'rejected', 'suspended']) {
        // أول نداء بيرجّع 403 وبيلغي الجلسة، فالنداءات اللي بعده بترجع 401.
        // الاتنين معناهم "مرفوض"، والمهم إن مفيش ولا واحد بيرجّع 200.
        const ctx = await teacherFixture(status);
        let first = true;
        for (const [name, run] of protectedCalls(ctx)) {
            const result = await run();
            assert.ok([401, 403].includes(result.status), `${name} عدّى لحساب ${status} (${result.status})`);
            if (first) {
                assert.equal(result.status, 403, `${name} رجّع ${result.status} بدل 403 لأول نداء لحساب ${status}`);
                first = false;
            }
        }
    }
});

test('المدرس المعتمد بيعدّي على مساراته', async () => {
    const ctx = await teacherFixture('approved');
    for (const [name, run] of protectedCalls(ctx)) {
        const result = await run();
        assert.notEqual(result.status, 401, `${name} رجّع 401 لمدرس معتمد`);
        assert.notEqual(result.status, 403, `${name} رجّع 403 لمدرس معتمد`);
    }
});

test('حساب الإدارة بيوصل لمسارات الإدارة والمدرس', async () => {
    const admin = await teacherFixture('approved', { admin: true });
    const teachers = await call(handlers.admin, { body: { action: 'teachers' }, token: admin.token, ip: nextIp() });
    assert.equal(teachers.status, 200);
    const settings = await call(handlers.settings, { body: { action: 'get' }, token: admin.token, ip: nextIp() });
    assert.equal(settings.status, 200);
    const pending = await call(handlers.billing, { body: { action: 'pending' }, token: admin.token, ip: nextIp() });
    assert.equal(pending.status, 200);
});

test('مدرس معتمد مابيوصلش لمسارات الإدارة', async () => {
    const ctx = await teacherFixture('approved');
    for (const action of ['teachers', 'pending']) {
        const handler = action === 'pending' ? handlers.billing : handlers.admin;
        const result = await call(handler, { body: { action }, token: ctx.token, ip: nextIp() });
        assert.equal(result.status, 403, `مدرس معتمد وصل لـ${action}`);
    }
    const decide = await call(handlers.billing, { body: { action: 'decide', id: 'x', confirmed: true }, token: ctx.token, ip: nextIp() });
    assert.equal(decide.status, 403);
    const saveInstapay = await call(handlers.settings, { body: { action: 'saveInstapay', number: '01000000000' }, token: ctx.token, ip: nextIp() });
    assert.equal(saveInstapay.status, 403);
});

test('تلميذ معتمد بيوصل لمساراته ومابيوصلش لمسارات المدرس', async () => {
    const student = await studentFixture('approved');
    const me = await call(handlers.students, { body: { action: 'me' }, token: student.token, ip: nextIp() });
    assert.equal(me.status, 200);
    const mine = await call(handlers.attempt, { body: { action: 'mine' }, token: student.token, ip: nextIp() });
    assert.equal(mine.status, 200);

    const list = await call(handlers.students, { body: { action: 'list' }, token: student.token, ip: nextIp() });
    assert.equal(list.status, 403);
    const settings = await call(handlers.settings, { body: { action: 'get' }, token: student.token, ip: nextIp() });
    assert.equal(settings.status, 403);
});

test('تلميذ موقوف: جلسته القديمة بتتقفل ومابيدخلش تاني', async () => {
    const student = await studentFixture('suspended');
    const me = await call(handlers.students, { body: { action: 'me' }, token: student.token, ip: nextIp() });
    assert.equal(me.status, 403);
    const mine = await call(handlers.attempt, { body: { action: 'mine' }, token: student.token, ip: nextIp() });
    assert.equal(mine.status, 401, 'الجلسة فضلت شغالة بعد أول رفض');
    const sessions = await h.query('select id from sessions where profile_id = $1', [student.id]);
    assert.equal(sessions.length, 0);

    const login = await call(handlers.auth, {
        body: { action: 'student_login', phone: student.phone, password: 'password123' }, ip: nextIp(),
    });
    assert.equal(login.status, 403, 'تلميذ موقوف قدر يفتح جلسة جديدة');
});

test('التوكن اللي اتفتح وهو معتمد بيموت أول ما الحالة تتغير', async () => {
    const ctx = await teacherFixture('approved');
    const before = await call(handlers.settings, { body: { action: 'get' }, token: ctx.token, ip: nextIp() });
    assert.equal(before.status, 200);

    await h.query("update profiles set approval_status = 'suspended' where id = $1", [ctx.id]);

    const after = await call(handlers.settings, { body: { action: 'get' }, token: ctx.token, ip: nextIp() });
    assert.equal(after.status, 403);

    // الجلسة نفسها اتشالت، فأي نداء تاني بيرجع 401 مش 403.
    const sessions = await h.query('select id from sessions where profile_id = $1', [ctx.id]);
    assert.equal(sessions.length, 0, 'الجلسة فضلت في القاعدة بعد الرفض');
    const again = await call(handlers.settings, { body: { action: 'get' }, token: ctx.token, ip: nextIp() });
    assert.equal(again.status, 401);
});

test('الإيقاف من الإدارة: الحالة + إلغاء الجلسات + قفل الامتحانات في معاملة واحدة', async () => {
    const admin = await teacherFixture('approved', { admin: true });
    const target = await teacherFixture('approved');
    const published = await h.query("select id, status from exams where teacher_id = $1", [target.id]);
    assert.equal(published[0].status, 'published');

    const suspend = await call(handlers.admin, {
        body: { action: 'suspend', teacherId: target.id }, token: admin.token, ip: nextIp(),
    });
    assert.equal(suspend.status, 200);
    assert.equal(suspend.body.teacher.approval_status, 'suspended');

    const sessions = await h.query('select id from sessions where profile_id = $1', [target.id]);
    assert.equal(sessions.length, 0, 'جلسات المدرس الموقوف فضلت شغالة');
    const exams = await h.query('select status from exams where teacher_id = $1', [target.id]);
    assert.equal(exams[0].status, 'closed', 'امتحان المدرس الموقوف فضل منشور');

    // الطالب مايبدأش امتحان لمدرس موقوف.
    const start = await call(handlers.attempt, {
        body: { action: 'start', examId: target.examId, name: 'تلميذ' }, ip: nextIp(),
    });
    assert.equal(start.status, 403);
});

test('الرفض من الإدارة بيقفل الجلسات كمان، والموافقة مابتفكّش الجلسات القديمة', async () => {
    const admin = await teacherFixture('approved', { admin: true });
    const target = await teacherFixture('pending');
    const approve = await call(handlers.admin, {
        body: { action: 'approve', teacherId: target.id }, token: admin.token, ip: nextIp(),
    });
    assert.equal(approve.status, 200);
    assert.equal(approve.body.teacher.approval_status, 'approved');

    const reject = await call(handlers.admin, {
        body: { action: 'reject', teacherId: target.id }, token: admin.token, ip: nextIp(),
    });
    assert.equal(reject.status, 200);
    const sessions = await h.query('select id from sessions where profile_id = $1', [target.id]);
    assert.equal(sessions.length, 0);
});

test('الحساب الإداري نفسه مابيتوقفش من مسار الإدارة', async () => {
    const admin = await teacherFixture('approved', { admin: true });
    const other = await teacherFixture('approved', { admin: true });
    const result = await call(handlers.admin, {
        body: { action: 'suspend', teacherId: other.id }, token: admin.token, ip: nextIp(),
    });
    assert.equal(result.status, 404);
});

test('me بيرجّع حالة الحساب من غير ما يفتح أي صلاحية', async () => {
    const ctx = await teacherFixture('approved');
    await h.query("update profiles set approval_status = 'suspended' where id = $1", [ctx.id]);
    const me = await call(handlers.auth, { body: { action: 'me' }, token: ctx.token, ip: nextIp() });
    // me مش مسار محمي بصلاحية: بيرجّع الحالة للواجهة، وبعدها الجلسة بتتقفل.
    assert.equal(me.status, 200);
    assert.equal(me.body.user.status, 'suspended');
});
