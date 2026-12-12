// A10: تحقق شهادة TLS وفصل البيئات (اللي بيتأكد في الكود).
// التأكيد التشغيلي على إعدادات فيرسل نفسه مش هنا — ده لسه محتاج حد يبص عليه
// من لوحة المنصة.

import test from 'node:test';
import assert from 'node:assert/strict';
import { setup, loadApi } from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const lib = loadApi('_lib');

test('TLS بيتحقق من الشهادة، وsslmode=disable بيتحترم', () => {
    const secure = lib.sslOptions('postgresql://u:p@db.example.com:5432/dodt');
    assert.equal(secure.rejectUnauthorized, true, 'التحقق من الشهادة مش مفعّل');
    assert.equal(lib.sslOptions('postgresql://u:p@127.0.0.1:5432/dodt?sslmode=disable'), undefined);
});

test('شهادة الـCA بتتقرأ من البيئة لو موجودة', () => {
    process.env.DATABASE_CA_CERT = '-----BEGIN CERTIFICATE-----test-----END CERTIFICATE-----';
    try {
        const options = lib.sslOptions('postgresql://u:p@db.example.com:5432/dodt');
        assert.equal(options.rejectUnauthorized, true);
        assert.ok(options.ca);
    } finally {
        delete process.env.DATABASE_CA_CERT;
    }
});

test('هوية القاعدة من غير أي سر', () => {
    assert.equal(
        lib.databaseIdentity('postgresql://user:secret@db.example.com:5432/dodt?sslmode=require'),
        'db.example.com/dodt',
    );
    assert.equal(lib.databaseIdentity('not a url'), 'unknown');
});

test('preview من غير إعلان قاعدة بيترفض (fail-closed)', () => {
    const saved = { ...process.env };
    try {
        process.env.VERCEL_ENV = 'preview';
        process.env.DATABASE_URL = 'postgresql://u:p@db.example.com:5432/dodt';
        delete process.env.DATABASE_ENV;
        delete process.env.PRODUCTION_DATABASE_URL;
        assert.throws(() => lib.assertEnvironmentSeparated(), /DATABASE_ENV/);

        process.env.DATABASE_ENV = 'production';
        assert.throws(() => lib.assertEnvironmentSeparated(), /production/);

        process.env.DATABASE_ENV = 'preview';
        assert.doesNotThrow(() => lib.assertEnvironmentSeparated());

        process.env.PRODUCTION_DATABASE_URL = 'postgresql://u:p@db.example.com:5432/dodt';
        assert.throws(() => lib.assertEnvironmentSeparated(), /مش منفصلة/);

        process.env.VERCEL_ENV = 'production';
        delete process.env.DATABASE_ENV;
        assert.doesNotThrow(() => lib.assertEnvironmentSeparated());
    } finally {
        process.env = saved;
    }
});
