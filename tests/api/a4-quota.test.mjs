// A4: استهلاك الكوتة قبل الشغل، ذرّي، وبيرفض لما العدّاد نفسه واقع.
// قبل كده: التسجيل كان بيعدّ الفشل بس (حسابات ناجحة بلا حد)، بدء المحاولة بكود
// صح مكانش بيتحسب، العدّاد كان بيقرأ ثم يكتب (سباق)، وأي خطأ في العدّاد كان
// بيعدّي الطلب (fail-open).

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { setup, loadApi, call, createProfile, migrationsDir } from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const reportHandler = loadApi('report').default;
const attemptHandler = loadApi('_attempt').default;
const authHandler = loadApi('auth').default;

const KNOWN = { bankId: 'am3s-t1-pred', questionId: 'am3s-t1-pred-1' };

const withHeaders = (headers, body) => ({ body, headers, ip: '127.0.0.1' });

test('تسجيل التلاميذ: الناجح بيتحسب برضه (٥ في الساعة لكل IP)', async () => {
    const ip = '10.61.0.1';
    for (let index = 0; index < 5; index += 1) {
        const result = await call(authHandler, {
            body: { action: 'student_register', name: `تلميذ ${index}`, phone: `0107777000${index}`, password: 'password123' },
            ip,
        });
        assert.equal(result.status, 200, `تسجيل رقم ${index} فشل: ${JSON.stringify(result.body)}`);
    }
    const sixth = await call(authHandler, {
        body: { action: 'student_register', name: 'تلميذ زيادة', phone: '01077770099', password: 'password123' }, ip,
    });
    assert.equal(sixth.status, 429);
});

test('تسجيل المدرسين ليه حد كمان', async () => {
    const ip = '10.61.0.2';
    for (let index = 0; index < 5; index += 1) {
        const result = await call(authHandler, {
            body: {
                action: 'register', email: `teacher${index}@test.eg`, name: 'مدرس', password: 'password123',
                school: 'مدرسة', subject: 'رياضيات', stage: 'ثانوي', whatsapp: '01000000001',
            },
            ip,
        });
        assert.equal(result.status, 200, `تسجيل مدرس رقم ${index} فشل`);
    }
    const sixth = await call(authHandler, {
        body: {
            action: 'register', email: 'teacher6@test.eg', name: 'مدرس', password: 'password123',
            school: 'مدرسة', subject: 'رياضيات', stage: 'ثانوي', whatsapp: '01000000001',
        },
        ip,
    });
    assert.equal(sixth.status, 429);
});

test('بدء المحاولة الناجح بيتحسب في الكوتة', async () => {
    const teacher = await createProfile(h, { role: 'teacher', email: 'quota@test.eg', status: 'approved' });
    const exam = await h.query(
        `insert into exams (teacher_id, title, status) values ($1, 'امتحان', 'published') returning id`,
        [teacher.id],
    );
    await h.query(
        `insert into questions (exam_id, n, type, text, options, marks) values ($1, 1, 'mcq', 'سؤال', '["أ","ب"]'::jsonb, 1)`,
        [exam[0].id],
    );
    const ip = '10.61.0.3';
    const start = await call(attemptHandler, { body: { action: 'start', examId: exam[0].id, name: 'تلميذ' }, ip });
    assert.equal(start.status, 200);

    const counter = await h.query("select count from rate_limits where key = $1", [`attempt-start:${ip}`]);
    assert.equal(counter.length, 1, 'بدء المحاولة الناجح ماتحسبش');
    assert.equal(Number(counter[0].count), 1);
});

test('البلاغات: معرّف سؤال مش موجود بيترفض من غير ما يتسجل', async () => {
    const unknown = await call(reportHandler, {
        body: { bankId: 'no-such-bank', questionId: 'q1', kind: 'answer', note: 'بلاغ' }, ip: '10.61.0.4',
    });
    assert.equal(unknown.status, 400);
    const wrongPair = await call(reportHandler, {
        body: { bankId: KNOWN.bankId, questionId: 'no-such-question', kind: 'answer', note: 'بلاغ' }, ip: '10.61.0.5',
    });
    assert.equal(wrongPair.status, 400);
    const rows = await h.query('select id from question_reports');
    assert.equal(rows.length, 0);

    const ok = await call(reportHandler, { body: { ...KNOWN, kind: 'answer', note: 'الإجابة غلط' }, ip: '10.61.0.6' });
    assert.equal(ok.status, 200);
});

test('البلاغات: ٢٠ في الساعة لكل IP وبعدها 429', async () => {
    const ip = '10.61.0.7';
    for (let index = 0; index < 20; index += 1) {
        const result = await call(reportHandler, { body: { ...KNOWN, kind: 'text', note: `بلاغ ${index}` }, ip });
        assert.equal(result.status, 200, `بلاغ ${index} فشل: ${JSON.stringify(result.body)}`);
    }
    const over = await call(reportHandler, { body: { ...KNOWN, kind: 'text', note: 'بلاغ زيادة' }, ip });
    assert.equal(over.status, 429);
});

test('IP بيتاخد من x-real-ip مش من x-forwarded-for اللي العميل بيبعته', async () => {
    const ip = '10.61.0.8';
    const result = await call(reportHandler, {
        body: { ...KNOWN, kind: 'page', note: 'بلاغ' },
        headers: { 'x-forwarded-for': '1.2.3.4, 5.6.7.8', 'x-real-ip': ip },
    });
    assert.equal(result.status, 200);
    const keys = await h.query("select key from rate_limits where key like 'report:%'");
    assert.ok(keys.some((row) => row.key === `report:${ip}`), 'الكوتة ماتحسبتش على x-real-ip');
    assert.ok(!keys.some((row) => row.key === 'report:1.2.3.4'), 'الكوتة اتحسبت على هيدر العميل');
});

test('لو العدّاد واقع: 503 مش تعدية', async () => {
    const ip = '10.61.0.9';
    await h.query('drop table rate_limits');
    const result = await call(reportHandler, { body: { ...KNOWN, kind: 'other', note: 'بلاغ' }, ip });
    assert.equal(result.status, 503);
    // الجدول بيتعمل تاني من الميجريشنز.
    await h.query(fs.readFileSync(path.join(migrationsDir, '0010_runtime_schema.sql'), 'utf8'));
    const again = await call(reportHandler, { body: { ...KNOWN, kind: 'other', note: 'بلاغ' }, ip });
    assert.equal(again.status, 200);
});
