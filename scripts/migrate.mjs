// تشغيل ميجريشنز supabase/migrations على قاعدة البيانات اللي في DATABASE_URL.
//
// بعد A3 كل سكيما التطبيق جاية من الميجريشنز، ومفيش أي DDL في الـrequest handlers.
// يعني النشر لازم يكون بالترتيب: الميجريشنز الأول، وبعدها الكود.
//
// كل الملفات لازم تفضل idempotent (if not exists)، لأن السكربت بيعيد تنفيذها كلها
// في معاملة واحدة؛ لو ملف فشل، مفيش حاجة بتتسجل.
//
// الاستخدام: DATABASE_URL=... node scripts/migrate.mjs

import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const dir = path.resolve(import.meta.dirname, '..', 'supabase', 'migrations');
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    console.error('DATABASE_URL مش متظبط');
    process.exit(1);
}

const files = fs.readdirSync(dir).filter((name) => name.endsWith('.sql')).sort();
const client = new pg.Client({
    connectionString,
    ssl: connectionString.includes('sslmode=disable') ? undefined : true,
});

try {
    await client.connect();
    await client.query('begin');
    for (const name of files) {
        const sql = fs.readFileSync(path.join(dir, name), 'utf8');
        await client.query(sql);
        console.log('applied', name);
    }
    await client.query('commit');
    console.log(`${files.length} migration(s) applied`);
} catch (error) {
    await client.query('rollback').catch(() => undefined);
    console.error('migration failed:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
} finally {
    await client.end().catch(() => undefined);
}
