// بيولّد src/data/banks/meta.ts: بيانات كل بنك من غير الأسئلة + خريطة تحميل كسول.
// الأسئلة نفسها بتتحمّل وقت الحاجة من ملف البنك (import كسول)، فالملف الرئيسي للموقع
// مبقاش شايل الـ ٣٨ ألف سؤال.
// بيتشغّل تلقائيًا قبل البناء وبعد كل دمج.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banksDir = path.join(root, 'src', 'data', 'banks');
const outFile = path.join(banksDir, 'meta.ts');

const SKIP = new Set(['index.ts', 'meta.ts']);

async function loadBank(file) {
    const full = path.join(banksDir, file);
    const code = esbuild.transformSync(fs.readFileSync(full, 'utf8'), { loader: 'ts', format: 'esm' }).code;
    const tmp = path.join(os.tmpdir(), 'genmeta-' + path.basename(file, '.ts') + '-' + process.pid + '.mjs');
    fs.writeFileSync(tmp, code);
    try {
        const mod = await import('file://' + tmp);
        return mod.bank;
    } finally {
        fs.rmSync(tmp, { force: true });
    }
}

const files = fs.readdirSync(banksDir).filter((name) => name.endsWith('.ts') && !SKIP.has(name)).sort();
const metas = [];
const loaders = [];
let total = 0;
for (const file of files) {
    let bank;
    try {
        bank = await loadBank(file);
    } catch {
        console.error('تخطي ملف مش بيتقرأ: ' + file);
        continue;
    }
    if (!bank || !bank.id) continue;
    const questions = bank.questions || [];
    total += questions.length;
    metas.push({
        id: bank.id,
        ...(bank.kind ? { kind: bank.kind } : {}),
        ...(bank.label ? { label: bank.label } : {}),
        ...(bank.kind === 'predictions' && bank.videos && bank.videos[0] && bank.videos[0].channel ? { channel: bank.videos[0].channel } : {}),
        stage: bank.stage || '',
        grade: bank.grade,
        subject: bank.subject,
        term: bank.term || '',
        total: questions.length,
    });
    loaders.push(`    '${bank.id}': () => import('./${bank.id}'),`);
}

const body = `// ملف مولّد — متعدّلوش بإيدك. المصدر: scripts/gen-bank-meta.mjs
import type { Bank, BankMeta } from '../types';

export const banks: BankMeta[] = ${JSON.stringify(metas, null, 0)};

export const bankLoaders: Record<string, () => Promise<{ bank: Bank }>> = {
${loaders.join('\n')}
};
`;
fs.writeFileSync(outFile, body);
console.log('meta: ' + metas.length + ' بنك · ' + total + ' سؤال · ' + (body.length / 1024).toFixed(0) + ' كيلوبايت');
