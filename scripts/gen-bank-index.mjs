// بيولّد api/_bankIndex.ts: قايمة معرّفات البنوك والأسئلة اللي موجودة فعلاً.
// الاستخدام: api/report.ts بيرفض أي بلاغ على سؤال مش في القايمة (A4)، عشان
// جدول البلاغات مايتلوّنش بمعرّفات وهمية من طلبات مجهولة.
// الملف ده معرّفات بس — مفيش أي نص سؤال فيه.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banksDir = path.join(root, 'src', 'data', 'banks');
const outFile = path.join(root, 'api', '_bankIndex.ts');
const SKIP = new Set(['index.ts', 'meta.ts']);

async function loadBank(file) {
    const full = path.join(banksDir, file);
    const code = esbuild.transformSync(fs.readFileSync(full, 'utf8'), { loader: 'ts', format: 'esm' }).code;
    const tmp = path.join(os.tmpdir(), 'genindex-' + path.basename(file, '.ts') + '-' + process.pid + '.mjs');
    fs.writeFileSync(tmp, code);
    try {
        const mod = await import('file://' + tmp);
        return mod.bank;
    } finally {
        fs.rmSync(tmp, { force: true });
    }
}

const files = fs.readdirSync(banksDir).filter((name) => name.endsWith('.ts') && !SKIP.has(name)).sort();
const pairs = [];
const banks = [];
for (const file of files) {
    let bank;
    try {
        bank = await loadBank(file);
    } catch {
        console.error('تخطي ملف مش بيتقرأ: ' + file);
        continue;
    }
    if (!bank || !bank.id) continue;
    banks.push(bank.id);
    for (const question of bank.questions || []) {
        if (question && question.id) pairs.push(`${bank.id} ${question.id}`);
    }
}

const lines = [
    '// ملف مولّد — متعدّلوش بإيدك. المصدر: scripts/gen-bank-index.mjs',
    '// معرّفات البنوك والأسئلة الموجودة فعلاً في src/data/banks. مفيش أي نص سؤال هنا.',
    '',
    `const BANK_IDS = ${JSON.stringify(banks.sort())};`,
    '',
    `const QUESTION_PAIRS = ${JSON.stringify(pairs.sort())};`,
    '',
    'const bankSet = new Set(BANK_IDS);',
    'const pairSet = new Set(QUESTION_PAIRS);',
    '',
    'export const isKnownBank = (bankId: string): boolean => bankSet.has(bankId);',
    '',
    '// السؤال لازم يكون موجود جوه البنك اللي البلاغ بيقول عليه.',
    'export const isKnownQuestion = (bankId: string, questionId: string): boolean => pairSet.has(`${bankId} ${questionId}`);',
    '',
];

fs.writeFileSync(outFile, lines.join('\n'));
console.log(`bank index: ${banks.length} banks, ${pairs.length} questions`);
