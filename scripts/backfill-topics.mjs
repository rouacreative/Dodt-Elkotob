// تعبئة محور/درس الأسئلة القديمة من بنك الأسئلة بمطابقة النص.
// الاستخدام: DATABASE_URL=... node scripts/backfill-topics.mjs [--apply]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import pg from 'pg';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const apply = process.argv.includes('--apply');
const url = process.env.DATABASE_URL;
if (!url) {
    console.error('محتاج DATABASE_URL');
    process.exit(1);
}

const norm = (value) => String(value || '')
    .normalize('NFKC')
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
    .toLowerCase();

// كل بنوك الأسئلة: نص السؤال ← اسم الدرس.
const banksDir = path.join(root, 'src/data/banks');
const files = fs.readdirSync(banksDir).filter((file) => file.endsWith('.ts') && file !== 'index.ts');
const index = new Map();
for (const file of files) {
    const source = fs.readFileSync(path.join(banksDir, file), 'utf8');
    const code = esbuild.transformSync(source, { loader: 'ts', format: 'esm' }).code;
    const tmp = path.join(os.tmpdir(), 'topic-' + file + '-' + Date.now() + '.mjs');
    fs.writeFileSync(tmp, code);
    const mod = await import('file://' + tmp);
    fs.unlinkSync(tmp);
    for (const question of mod.bank?.questions || []) {
        const key = norm(question.text);
        if (key && question.lesson && !index.has(key)) index.set(key, question.lesson);
    }
}
console.log(`فهرس البنوك: ${index.size} نص سؤال`);

// التحقق من شهادة القاعدة شغال (A10): نفس قاعدة api/_lib.ts.
// الشهادة من DATABASE_CA_CERT لو المزوّد مش في مخزن النظام.
const ssl = url.includes('sslmode=disable')
    ? undefined
    : (process.env.DATABASE_CA_CERT
        ? { rejectUnauthorized: true, ca: process.env.DATABASE_CA_CERT }
        : { rejectUnauthorized: true });
const client = new pg.Client({ connectionString: url, ssl });
await client.connect();
const rows = await client.query("select id, text from questions where topic is null or topic = ''");
let matched = 0;
for (const row of rows.rows) {
    const topic = index.get(norm(row.text));
    if (!topic) continue;
    matched += 1;
    if (apply) await client.query('update questions set topic = $2 where id = $1', [row.id, topic]);
}
console.log(`أسئلة من غير محور: ${rows.rowCount} · اتطابق منها: ${matched}${apply ? ' (اتكتبت)' : ' (تجربة بس، استخدم --apply)'}`);
await client.end();
