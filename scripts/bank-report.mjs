// تقرير حالة البنوك: الإجمالي، وعدد الدروس، والدروس اللي تحت ١٠ أسئلة.
// الاستخدام: node scripts/bank-report.mjs [--json] [--bank id]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(os.tmpdir(), 'banks-bundle-' + Date.now() + '.mjs');
await esbuild.build({
    entryPoints: [path.join(root, 'src', 'data', 'banks', 'index.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: out,
    logLevel: 'error',
});
const { banks } = await import('file://' + out);
fs.unlinkSync(out);

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const only = args.includes('--bank') ? args[args.indexOf('--bank') + 1] : null;

const rows = [];
for (const b of banks) {
    if (only && b.id !== only) continue;
    const map = new Map();
    for (const q of b.questions) {
        const k = q.lesson || '(بدون درس)';
        map.set(k, (map.get(k) || 0) + 1);
    }
    const lessons = [...map.entries()].map(([lesson, count]) => ({ lesson, count })).sort((a, b2) => a.count - b2.count);
    const under = lessons.filter((l) => l.count < 10);
    rows.push({
        bankId: b.id,
        stage: b.stage,
        grade: b.grade,
        subject: b.subject,
        questions: b.questions.length,
        lessons: lessons.length,
        under10: under.length,
        weakest: under.slice(0, 5).map((l) => l.lesson + '=' + l.count),
    });
}

const total = rows.reduce((s, r) => s + r.questions, 0);
const totalUnder = rows.reduce((s, r) => s + r.under10, 0);
const totalLessons = rows.reduce((s, r) => s + r.lessons, 0);

if (args.includes('--csv')) {
    rows.sort((a, b) => b.under10 - a.under10 || a.questions - b.questions);
    console.log('bankId,stage,grade,subject,questions,lessons,under10');
    for (const r of rows) {
        const cell = (x) => '"' + String(x).replace(/"/g, '""') + '"';
        console.log([r.bankId, r.stage, r.grade, r.subject, r.questions, r.lessons, r.under10].map(cell).join(','));
    }
    process.exit(0);
}

if (asJson) {
    console.log(JSON.stringify({ banks: rows.length, total, lessons: totalLessons, under10: totalUnder, rows }, null, 2));
} else {
    rows.sort((a, b) => b.under10 - a.under10 || a.questions - b.questions);
    console.log('البنوك: ' + rows.length + ' | الأسئلة: ' + total + ' | الدروس: ' + totalLessons + ' | دروس تحت ١٠: ' + totalUnder);
    for (const r of rows) {
        console.log([r.bankId, r.grade, r.subject, r.questions, r.lessons, r.under10].join(' | '));
    }
}
