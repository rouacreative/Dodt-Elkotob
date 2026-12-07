// كشف وحذف الأسئلة المكررة جوّه نفس البنك (نفس نص السؤال + نفس الاختيارات).
// الاستخدام: node scripts/dedupe-banks.mjs [--apply] [--bank id]
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src', 'data', 'banks');
const apply = process.argv.includes('--apply');
const onlyIdx = process.argv.indexOf('--bank');
const only = onlyIdx >= 0 ? process.argv[onlyIdx + 1] : null;

const key = (q) => String(q.text || '').trim().replace(/\s+/g, ' ') + '||' + (q.options || []).map((o) => String(o).trim()).join('|');

let totalRemoved = 0;
const report = [];
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts')) {
    const tmp = path.join(os.tmpdir(), 'dd-' + file.replace('.ts', '') + '.mjs');
    fs.writeFileSync(tmp, esbuild.transformSync(fs.readFileSync(path.join(dir, file), 'utf8'), { loader: 'ts', format: 'esm' }).code);
    let bank;
    try {
        ({ bank } = await import('file://' + tmp + '?x=' + Math.random()));
    } catch {
        continue;
    }
    if (!bank || !bank.questions) continue;
    if (only && bank.id !== only) continue;
    const seen = new Map();
    const keep = [];
    const dups = [];
    for (const q of bank.questions) {
        const k = key(q);
        if (seen.has(k)) {
            dups.push({ kept: seen.get(k), removed: q.id });
            continue;
        }
        seen.set(k, q.id);
        keep.push(q);
    }
    if (!dups.length) continue;
    report.push({ bank: bank.id, removed: dups.length, dups: dups.slice(0, 10) });
    totalRemoved += dups.length;
    if (apply) {
        bank.questions = keep;
        fs.writeFileSync(path.join(dir, file), "import type { Bank } from '../types';\n\nexport const bank: Bank = " + JSON.stringify(bank, null, 4) + ';\n');
    }
}
report.sort((a, b) => b.removed - a.removed);
for (const r of report) console.log((apply ? '✓ ' : '· ') + r.bank + ': ' + r.removed + ' مكرر — مثال: ' + r.dups.map((d) => d.removed + '=' + d.kept).join(', '));
console.log('إجمالي المكرر: ' + totalRemoved + (apply ? ' (اتشال)' : ' (معاينة — شغّل بـ--apply)'));
