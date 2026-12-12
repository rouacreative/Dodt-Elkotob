// A6: فاتورة واحدة pending لكل مدرس، والتأكيد + تجديد الاشتراك في معاملة واحدة.
// قبل كده: الشيك على الفاتورة المفتوحة كان select ثم insert من غير قيد، فتأكيد
// الفاتورة كان بيتسجل قبل تجديد الاشتراك، ولو التجديد فشل بيفضل «مدفوع» من غير اشتراك.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
    setup, loadApi, call, createProfile, issueToken, migrationsDir,
} from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const billingHandler = loadApi('_billing').default;

let ipCounter = 0;
const nextIp = () => `10.41.0.${(ipCounter += 1) % 250}`;

async function teacherAndAdmin() {
    const teacher = await createProfile(h, {
        role: 'teacher', email: `bill-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved',
    });
    const admin = await createProfile(h, {
        role: 'teacher', email: `billadmin-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved', admin: true,
    });
    return {
        teacher,
        teacherToken: await issueToken(h, teacher.id),
        adminToken: await issueToken(h, admin.id),
    };
}

const submitPayment = (token, body = { reference: 'REF-12345' }) =>
    call(billingHandler, { body: { action: 'submitPayment', ...body }, token, ip: nextIp() });

test('تسليم دفع تاني بيرجع 409 وفاتورة واحدة بس بتفضل pending', async () => {
    const { teacherToken, teacher } = await teacherAndAdmin();
    const first = await submitPayment(teacherToken);
    assert.equal(first.status, 200);
    const second = await submitPayment(teacherToken, { reference: 'REF-99999' });
    assert.equal(second.status, 409);
    const rows = await h.query("select id from invoices where teacher_id = $1 and status = 'pending'", [teacher.id]);
    assert.equal(rows.length, 1);
});

test('تسليمين دفع متوازيين: فاتورة واحدة بس', async (t) => {
    if (h.isPglite) {
        t.skip('التزامن الحقيقي بيتقاس على Postgres (TEST_DATABASE_URL)؛ PGlite محرك واحد');
        return;
    }
    const { teacherToken, teacher } = await teacherAndAdmin();
    const results = await Promise.all([submitPayment(teacherToken), submitPayment(teacherToken)]);
    assert.equal(results.filter((result) => result.status === 200).length, 1);
    assert.equal(results.filter((result) => result.status === 409).length, 1);
    const rows = await h.query("select id from invoices where teacher_id = $1 and status = 'pending'", [teacher.id]);
    assert.equal(rows.length, 1);
});

test('تأكيد الفاتورة بيفعّل الاشتراك مرة واحدة، وإعادة التأكيد 409', async () => {
    const { teacherToken, adminToken, teacher } = await teacherAndAdmin();
    const submitted = await submitPayment(teacherToken);
    const invoiceId = submitted.body.invoice.id;

    const confirm = await call(billingHandler, {
        body: { action: 'decide', id: invoiceId, confirmed: true }, token: adminToken, ip: nextIp(),
    });
    assert.equal(confirm.status, 200);
    const invoice = await h.query('select status from invoices where id = $1', [invoiceId]);
    assert.equal(invoice[0].status, 'confirmed');
    const sub = await h.query('select status, renews_at from subscriptions where teacher_id = $1', [teacher.id]);
    assert.equal(sub.length, 1);
    assert.equal(sub[0].status, 'active');
    const firstRenew = sub[0].renews_at;

    const again = await call(billingHandler, {
        body: { action: 'decide', id: invoiceId, confirmed: true }, token: adminToken, ip: nextIp(),
    });
    assert.equal(again.status, 409);
    const after = await h.query('select renews_at from subscriptions where teacher_id = $1', [teacher.id]);
    assert.deepEqual(after[0].renews_at, firstRenew, 'إعادة التأكيد جدّدت الاشتراك تاني');
});

test('لو تجديد الاشتراك فشل، تأكيد الفاتورة بيترجع كمان', async () => {
    const { teacherToken, adminToken, teacher } = await teacherAndAdmin();
    const submitted = await submitPayment(teacherToken);
    const invoiceId = submitted.body.invoice.id;

    // إفشال الكتابة التانية داخل نفس المعاملة.
    await h.query('alter table subscriptions rename to subscriptions_broken');
    let decide;
    try {
        decide = await call(billingHandler, {
            body: { action: 'decide', id: invoiceId, confirmed: true }, token: adminToken, ip: nextIp(),
        });
    } finally {
        await h.query('alter table subscriptions_broken rename to subscriptions');
    }

    assert.equal(decide.status, 500);
    // رسالة القاعدة الخام مش بتخرج للعميل.
    assert.equal(decide.body.error, 'حصل خطأ في السيرفر، جرّب تاني');

    const invoice = await h.query('select status from invoices where id = $1', [invoiceId]);
    assert.equal(invoice[0].status, 'pending', 'الفاتورة اتأكدت والاشتراك مافعلش');
    const sub = await h.query('select teacher_id from subscriptions where teacher_id = $1', [teacher.id]);
    assert.equal(sub.length, 0);

    // وبعد ما المشكلة اتحلّت، نفس الفاتورة بتتأكد عادي.
    const retry = await call(billingHandler, {
        body: { action: 'decide', id: invoiceId, confirmed: true }, token: adminToken, ip: nextIp(),
    });
    assert.equal(retry.status, 200);
});

test('حقول الدفع محدودة الطول', async () => {
    const { teacherToken } = await teacherAndAdmin();
    const longReference = await submitPayment(teacherToken, { reference: 'R'.repeat(81) });
    assert.equal(longReference.status, 400);
    const longNote = await submitPayment(teacherToken, { reference: 'REF-1', note: 'ن'.repeat(501) });
    assert.equal(longNote.status, 400);
    const ok = await submitPayment(teacherToken, { reference: 'REF-1', note: 'ملاحظة' });
    assert.equal(ok.status, 200);
});

test('ميجريشن 0011 بيعمل القيد وبيصلّح الفواتير المكرّرة القديمة', async () => {
    const { teacher } = await teacherAndAdmin();
    await h.query('drop index if exists invoices_pending_teacher_key');
    // بيانات قديمة من الثغرة: فاتورتين pending لنفس المدرس.
    await h.query("insert into invoices (teacher_id, reference) values ($1, 'OLD-1')", [teacher.id]);
    await h.query("insert into invoices (teacher_id, reference) values ($1, 'OLD-2')", [teacher.id]);

    const sql = fs.readFileSync(path.join(migrationsDir, '0011_pending_invoice_unique.sql'), 'utf8');
    await h.query(sql);

    const pending = await h.query("select reference from invoices where teacher_id = $1 and status = 'pending'", [teacher.id]);
    assert.equal(pending.length, 1, 'الميجريشن ماسابش فاتورة واحدة pending');
    assert.equal(pending[0].reference, 'OLD-2', 'المفروض الأحدث هو اللي يفضل');

    const index = await h.query("select indexname from pg_indexes where indexname = 'invoices_pending_teacher_key'");
    assert.equal(index.length, 1);
});
