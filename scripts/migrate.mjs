// تشغيل ميجريشنز supabase/migrations على قاعدة البيانات اللي في DATABASE_URL.
//
// بعد A3 كل سكيما التطبيق جاية من الميجريشنز، ومفيش أي DDL في الـrequest handlers.
// يعني النشر لازم يكون بالترتيب: الميجريشنز الأول، وبعدها الكود.
//
// السكربت بيحفظ اللي اتطبّق في جدول schema_migrations، فكل ملف بيتنفّذ مرة واحدة.
// ده مهم لأن ميجريشنز 0001–0008 القديمة مش idempotent (بتعمل types وجداول من
// غير if not exists)، فإعادة تشغيلها على قاعدة موجودة بتفشل.
//
// على قاعدة موجودة أصلاً (زي الإنتاج قبل A3):
//   node scripts/migrate.mjs --baseline
// بيسجّل الملفات القديمة كمتطبّقة من غير ما ينفّذها (لأن الـensureSchema القديم
// كان بيعملها وقت الطلب)، وبعدها التشغيل العادي بينفّذ الجديد بس:
//   node scripts/migrate.mjs
//
// الملفات الجديدة (0010+) idempotent، فلو حصل شك في حالة القاعدة ينفع تتشغّل
// لوحدها بالتكرار بأمان.

import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const dir = path.resolve(import.meta.dirname, '..', 'supabase', 'migrations');
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    console.error('DATABASE_URL مش متظبط');
    process.exit(1);
}

const baseline = process.argv.includes('--baseline');
const files = fs.readdirSync(dir).filter((name) => name.endsWith('.sql')).sort();
const client = new pg.Client({
    connectionString,
    ssl: connectionString.includes('sslmode=disable') ? undefined : true,
});

try {
    await client.connect();
    await client.query('begin');
    await client.query(`create table if not exists schema_migrations (
        filename text primary key,
        applied_at timestamptz not null default now()
    )`);
    const applied = new Set(
        (await client.query('select filename from schema_migrations')).rows.map((row) => row.filename),
    );
    const pending = files.filter((name) => !applied.has(name));

    if (baseline) {
        for (const name of pending) {
            await client.query('insert into schema_migrations (filename) values ($1)', [name]);
            console.log('baselined', name);
        }
        await client.query('commit');
        console.log(`${pending.length} file(s) recorded as already applied`);
        process.exit(0);
    }

    for (const name of pending) {
        const sql = fs.readFileSync(path.join(dir, name), 'utf8');
        await client.query(sql);
        await client.query('insert into schema_migrations (filename) values ($1)', [name]);
        console.log('applied', name);
    }
    await client.query('commit');
    console.log(`${pending.length} migration(s) applied, ${applied.size} already applied`);
} catch (error) {
    await client.query('rollback').catch(() => undefined);
    console.error('migration failed:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
} finally {
    await client.end().catch(() => undefined);
}
