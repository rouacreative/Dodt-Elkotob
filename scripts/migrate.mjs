// تشغيل ميجريشنز supabase/migrations على قاعدة البيانات اللي في DATABASE_URL.
//
// بعد A3 كل سكيما التطبيق جاية من الميجريشنز، ومفيش أي DDL في الـrequest handlers.
// يعني النشر لازم يكون بالترتيب: الميجريشنز الأول، وبعدها الكود.
//
// السكربت بيحفظ اللي اتطبّق في جدول schema_migrations، فكل ملف بيتنفّذ مرة واحدة.
// ده مهم لأن ميجريشنز 0001–0008 القديمة مش idempotent (بتعمل types وجداول من
// غير if not exists)، فإعادة تشغيلها على قاعدة موجودة بتفشل.
//
// على قاعدة موجودة أصلاً (زي الإنتاج قبل A3) لازم تحدد آخر ملف قديم اتطبّق فعلاً:
//   node scripts/migrate.mjs --baseline=0009_security_hardening.sql
// بيسجّل الملفات لحد الملف ده بس (شامل) من غير ما ينفّذها، وبعدها التشغيل العادي
// بينفّذ الجديد بس:
//   node scripts/migrate.mjs
// الـ--baseline من غير قيمة بيترفض: تسجيل كل حاجة كمتطبّقة من غير تنفيذ كان
// بيسيب القاعدة في حالة غلط من غير ما حد ياخد باله.
//
// الملفات الجديدة (0010+) idempotent، فلو حصل شك في حالة القاعدة ينفع تتشغّل
// لوحدها بالتكرار بأمان.

import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';
import { databaseSsl, tlsHint } from './db-ssl.mjs';

const dir = path.resolve(import.meta.dirname, '..', 'supabase', 'migrations');
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    console.error('DATABASE_URL مش متظبط');
    process.exit(1);
}

const files = fs.readdirSync(dir).filter((name) => name.endsWith('.sql')).sort();

// --baseline=<آخر ملف قديم مطبّق>: بيسجّل لحد الملف ده بس. مفيش وضع "سجّل كل حاجة".
const baselineArg = process.argv.find((arg) => arg === '--baseline' || arg.startsWith('--baseline='));
let baselineUntil = null;
if (baselineArg) {
    baselineUntil = baselineArg.includes('=') ? baselineArg.slice(baselineArg.indexOf('=') + 1).trim() : '';
    if (!baselineUntil || !files.includes(baselineUntil)) {
        console.error('--baseline محتاج اسم آخر ملف قديم مطبّق فعلاً، مثال:');
        console.error('  node scripts/migrate.mjs --baseline=0009_security_hardening.sql');
        console.error('الملفات المتاحة:');
        for (const name of files) console.error('  ' + name);
        process.exit(1);
    }
}
const client = new pg.Client({ connectionString, ssl: databaseSsl(connectionString) });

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

    if (baselineUntil) {
        const baselineFiles = pending.filter((name) => name <= baselineUntil);
        const after = files.filter((name) => name > baselineUntil);
        for (const name of baselineFiles) {
            await client.query('insert into schema_migrations (filename) values ($1)', [name]);
            console.log('baselined', name);
        }
        await client.query('commit');
        console.log(`${baselineFiles.length} file(s) recorded as already applied up to ${baselineUntil}`);
        if (after.length) {
            console.log('الملفات دي لسه هتتنفّذ في التشغيل العادي: ' + after.join(', '));
        }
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
    console.error('migration failed:', tlsHint(error));
    process.exitCode = 1;
} finally {
    await client.end().catch(() => undefined);
}
