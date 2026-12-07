// يشيل رقم الصفحة من آخر اسم الدرس («الدرس الأول: رعاية نباتات الزينة — ص٧» ← «الدرس الأول: رعاية نباتات الزينة»)
// عشان السؤال مايتحسبش على مفتاح درس تاني. الاستخدام: node scripts/strip-page-suffix.mjs [--apply] [--bank id]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src', 'data', 'banks');
const apply = process.argv.includes('--apply');
const only = process.argv.includes('--bank') ? process.argv[process.argv.indexOf('--bank') + 1] : null;
const RE = /\s*[—–\-]+\s*ص\s*[\u0660-\u0669\d]+\s*$/;

let total = 0;
const report = [];
const aliases = {};
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts')) {
    const tmp = path.join(os.tmpdir(), 'ps-' + file.replace('.ts', '') + '.mjs');
    fs.writeFileSync(tmp, esbuild.transformSync(fs.readFileSync(path.join(dir, file), 'utf8'), { loader: 'ts', format: 'esm' }).code);
    let bank;
    try {
        ({ bank } = await import('file://' + tmp + '?x=' + Math.random()));
    } catch {
        continue;
    }
    if (!bank || !bank.questions || (only && bank.id !== only)) continue;
    let n = 0;
    for (const q of bank.questions) {
        const clean = String(q.lesson || '').replace(RE, '').trim();
        if (clean && clean !== q.lesson) {
            aliases[bank.id] = aliases[bank.id] || {};
            aliases[bank.id][q.lesson] = clean;
            q.lesson = clean;
            n += 1;
        }
    }
    if (!n) continue;
    const keys = new Set(bank.questions.map((q) => q.lesson));
    report.push({ bank: bank.id, n, keys: keys.size });
    total += n;
    if (apply) {
        fs.writeFileSync(path.join(dir, file), "import type { Bank } from '../types';\n\nexport const bank: Bank = " + JSON.stringify(bank, null, 4) + ';\n');
    }
}
for (const r of report.sort((a, b) => b.n - a.n)) console.log((apply ? '✓ ' : '· ') + r.bank + ': ' + r.n + ' سؤال — المفاتيح بقت ' + r.keys);
if (apply && Object.keys(aliases).length) {
    const out = path.join(root, 'src', 'data', 'lesson-aliases.json');
    let existing = {};
    try {
        existing = JSON.parse(fs.readFileSync(out, 'utf8'));
    } catch {}
    for (const [bankId, map] of Object.entries(aliases)) existing[bankId] = { ...(existing[bankId] || {}), ...map };
    fs.writeFileSync(out, JSON.stringify(existing, null, 1), 'utf8');
    console.log('aliases: ' + Object.keys(aliases).length + ' بنك');
}
console.log('إجمالي: ' + total + (apply ? ' (اتكتب)' : ' (معاينة — شغّل بـ--apply)'));
