// توحيد اسم الوحدة للسؤال الواحد: بعض ملفات الأضافات بتيجي باسم وحدة مختصر
// («The Five Senses») والبنك بيستخدم الشكل الكامل («Unit 1: The Five Senses»)،
// فالسؤال بيتحسب في مجموعة درس تانية على الموقع. السكربت بيوحّد الشكل المختصر
// على الشكل الكامل اللي نفس الدرس متسجل بيه، ومابيمسّش الدروس اللي وحداتها مختلفة فعلاً.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src', 'data', 'banks');
const apply = process.argv.includes('--apply');

const norm = (s) => s.replace(/^Unit\s*\d+\s*[:.\-]\s*/i, '').trim().toLowerCase();

let changedTotal = 0;
const report = [];
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts')) {
    const src = fs.readFileSync(path.join(dir, file), 'utf8');
    const tmp = path.join(os.tmpdir(), 'nu-' + file.replace('.ts', '') + '.mjs');
    fs.writeFileSync(tmp, esbuild.transformSync(src, { loader: 'ts', format: 'esm' }).code);
    let bank;
    try {
        ({ bank } = await import('file://' + tmp + '?x=' + Math.random()));
    } catch {
        continue;
    }
    if (!bank || !bank.questions) continue;
    const byLesson = new Map();
    for (const q of bank.questions) {
        const k = q.lesson || '';
        if (!byLesson.has(k)) byLesson.set(k, new Map());
        const u = q.unit || '';
        byLesson.get(k).set(u, (byLesson.get(k).get(u) || 0) + 1);
    }
    let changed = 0;
    for (const [lesson, units] of byLesson) {
        if (units.size < 2) continue;
        const list = [...units.entries()];
        for (const [shortUnit, count] of list) {
            const long = list.find(([other]) => other !== shortUnit && norm(other) === norm(shortUnit) && other.length > shortUnit.length);
            if (!long) continue;
            for (const q of bank.questions) {
                if ((q.lesson || '') === lesson && (q.unit || '') === shortUnit) {
                    q.unit = long[0];
                    changed += 1;
                }
            }
        }
    }
    if (changed) {
        report.push({ bank: bank.id, changed });
        changedTotal += changed;
        if (apply) {
            fs.writeFileSync(path.join(dir, file), "import type { Bank } from '../types';\n\nexport const bank: Bank = " + JSON.stringify(bank, null, 4) + ';\n');
        }
    }
}
for (const r of report) console.log((apply ? '✓ ' : '· ') + r.bank + ': ' + r.changed + ' سؤال');
console.log('إجمالي: ' + changedTotal + (apply ? ' (اتكتب)' : ' (معاينة فقط — شغّل بـ--apply)'));
