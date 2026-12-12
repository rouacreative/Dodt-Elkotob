// A3: السكيما بتيجي من الميجريشنز بس.
// - كل جدول/عمود/اندكس كان بيتعمل وقت الطلب موجود في supabase/migrations.
// - RLS مفعّل بعد الـcreate، وصلاحيات anon/authenticated مسحوبة.
// - الـrequest handlers مابتعملش أي DDL.

import test from 'node:test';
import assert from 'node:assert/strict';
import { setup, loadApi, call, createProfile, issueToken, tableNames, applyMigrations } from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const EXPECTED_TABLES = [
    'answers', 'app_settings', 'attempts', 'booklets', 'books', 'exams', 'invitations',
    'invoices', 'profiles', 'question_keys', 'question_reports', 'questions', 'rate_limits',
    'sessions', 'statements', 'student_group_members', 'student_groups', 'subscriptions',
];

const schemaSnapshot = async () => {
    const columns = await h.query(
        `select table_name, column_name, data_type, is_nullable, column_default
         from information_schema.columns where table_schema = 'public'
         order by table_name, column_name`,
    );
    const indexes = await h.query(
        `select schemaname, tablename, indexname, indexdef from pg_indexes
         where schemaname = 'public' order by indexname`,
    );
    return JSON.stringify({ columns: columns, indexes: indexes });
};

test('الميجريشنز بتعمل كل جداول التطبيق على سكيما فاضية', async () => {
    const tables = await tableNames(h);
    for (const name of EXPECTED_TABLES) {
        assert.ok(tables.includes(name), `جدول ${name} مش موجود بعد الميجريشنز`);
    }
});

test('RLS مفعّل على كل جدول في public بعد الـcreate', async () => {
    const rows = await h.query(
        `select c.relname, c.relrowsecurity
         from pg_class c join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = 'public' and c.relkind = 'r'
         order by c.relname`,
    );
    assert.ok(rows.length > 0);
    for (const row of rows) {
        assert.equal(row.relrowsecurity, true, `RLS مش مفعّل على ${row.relname}`);
    }
});

test('question_reports عليها RLS وصلاحيات anon مسحوبة', async () => {
    const rls = await h.query(
        `select relrowsecurity from pg_class c join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = 'public' and c.relname = 'question_reports'`,
    );
    assert.equal(rls[0]?.relrowsecurity, true, 'question_reports من غير RLS');
    const grants = await h.query(
        `select has_table_privilege('anon', 'question_reports', 'select') as can_select,
                has_table_privilege('anon', 'question_reports', 'insert') as can_insert`,
    );
    assert.equal(grants[0].can_select, false);
    assert.equal(grants[0].can_insert, false);
});

test('مفيش أي صلاحية لـanon أو authenticated على جداول التطبيق', async () => {
    const rows = await h.query(
        `select c.relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = 'public' and c.relkind = 'r' order by c.relname`,
    );
    for (const { relname } of rows) {
        for (const role of ['anon', 'authenticated']) {
            const check = await h.query(
                `select has_table_privilege($1, $2, 'select') as s, has_table_privilege($1, $2, 'insert') as i,
                        has_table_privilege($1, $2, 'update') as u, has_table_privilege($1, $2, 'delete') as d`,
                [role, `public.${relname}`],
            );
            const row = check[0];
            assert.equal(row.s || row.i || row.u || row.d, false, `${role} عنده صلاحية على ${relname}`);
        }
    }
});

test('الـrequest handlers مابتعملش DDL ومابتغيّرش السكيما', async () => {
    const before = await schemaSnapshot();

    const teacher = await createProfile(h, { email: 'schema@test.eg', status: 'approved' });
    const token = await issueToken(h, teacher.id);

    const authHandler = loadApi('auth').default;
    const reportHandler = loadApi('report').default;
    const studentsHandler = loadApi('students').default;
    const booksHandler = loadApi('_books').default;

    await call(authHandler, { body: { action: 'login', email: 'schema@test.eg', password: 'password123' }, ip: '10.1.0.1' });
    await call(authHandler, { body: { action: 'me' }, token, ip: '10.1.0.2' });
    await call(reportHandler, { body: { bankId: 'am3s-t1-pred', questionId: 'am3s-t1-pred-1', kind: 'answer', note: 'الإجابة غلط' }, ip: '10.1.0.3' });
    await call(studentsHandler, { body: { action: 'list' }, token, ip: '10.1.0.4' });
    await call(booksHandler, { body: { action: 'list' }, token, ip: '10.1.0.5' });

    const after = await schemaSnapshot();
    assert.equal(after, before, 'في DDL اتexecuted من request handler');
});

test('auth وreport وstudents وbooks شغالين على السكيما اللي جاية من الميجريشنز', async () => {
    const teacher = await createProfile(h, { email: 'live@test.eg', name: 'مدرس حي', status: 'approved' });
    const authHandler = loadApi('auth').default;

    const login = await call(authHandler, { body: { action: 'login', email: 'live@test.eg', password: 'password123' }, ip: '10.2.0.1' });
    assert.equal(login.status, 200);
    assert.ok(login.body.token);

    const me = await call(authHandler, { body: { action: 'me' }, token: login.body.token, ip: '10.2.0.2' });
    assert.equal(me.status, 200);
    assert.equal(me.body.user.id, teacher.id);

    const report = await call(loadApi('report').default, {
        body: { bankId: 'am3s-t1-pred', questionId: 'am3s-t1-pred-1', kind: 'answer', note: 'في خطأ في الإجابة' }, ip: '10.2.0.3',
    });
    assert.equal(report.status, 200);
    const stored = await h.query(
        "select bank_id, question_id from question_reports where bank_id = 'am3s-t1-pred' and question_id = 'am3s-t1-pred-1'",
    );
    assert.ok(stored.length >= 1, 'البلاغ ماتسجلش في question_reports');

    const students = await call(loadApi('students').default, { body: { action: 'list' }, token: login.body.token, ip: '10.2.0.4' });
    assert.equal(students.status, 200);
    assert.ok(Array.isArray(students.body.students));

    const books = await call(loadApi('_books').default, { body: { action: 'list' }, token: login.body.token, ip: '10.2.0.5' });
    assert.equal(books.status, 200);
});

test('سكيما فاضية تماماً: الميجريشنز بتتطبق من الصفر من غير ترتيب مقلوب', async () => {
    // الحالة اللي كانت بتفشل قبل A3: alter table student_group_members enable row level security
    // كان بيتنفّذ قبل create table، فأول تشغيل على سكيما فاضية كان بيفشل.
    await h.query('drop schema public cascade');
    await h.query('create schema public');

    await applyMigrations(h);

    const tables = await tableNames(h);
    assert.ok(tables.includes('student_group_members'), 'student_group_members ماتعملش');
    assert.ok(tables.includes('question_reports'), 'question_reports ماتعملش');

    const rls = await h.query(
        `select c.relrowsecurity from pg_class c join pg_namespace n on n.oid = c.relnamespace
         where n.nspname = 'public' and c.relname = 'student_group_members'`,
    );
    assert.equal(rls[0].relrowsecurity, true, 'RLS مش مفعّل على student_group_members');
});
