// إضافة أسئلة لبنك مع إعادة ترقيم آمنة: node scripts/append-questions.mjs <bankId> <file.json>...
// بيقبل ملفات فيها id أو questionId، وبيتخطى المكرر (نص + اختيارات)، ولو الرقم محجوز بيدّي رقم جديد.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banksDir = path.join(root, 'src', 'data', 'banks');
const [bankId, ...files] = process.argv.slice(2);
const ALLOWED = ['id', 'unit', 'lesson', 'officialLesson', 'topic', 'level', 'text', 'options', 'answer', 'explain', 'page', 'image'];
const file = path.join(banksDir, bankId + '.ts');
const code = esbuild.transformSync(fs.readFileSync(file, 'utf8'), { loader: 'ts', format: 'esm' }).code;
const tmp = path.join(os.tmpdir(), 'bank-' + bankId + '-' + Date.now() + '.mjs');
fs.writeFileSync(tmp, code);
const { bank } = await import('file://' + tmp);
fs.unlinkSync(tmp);

const keyOf = (q) => String(q.text || '').trim() + '||' + (q.options || []).map((o) => String(o).trim()).join('|');
let max = Math.max(...bank.questions.map((q) => { const m = /(\d+)$/.exec(q.id || ''); return m ? +m[1] : 0; }));
const prefix = (bank.questions.find((q) => q.id) || { id: bankId + '-0' }).id.replace(/\d+$/, '');
for (const f of files) {
    const raw = JSON.parse(fs.readFileSync(f, 'utf8'));
    const qs = Array.isArray(raw) ? raw : (raw.questions || []);
    const taken = new Set(bank.questions.map((q) => q.id));
    let added = 0, skipped = 0, renumbered = 0;
    for (const q of qs) {
        if (bank.questions.some((x) => keyOf(x) === keyOf(q))) { skipped += 1; continue; }
        let id = q.id || q.questionId;
        if (!id || taken.has(id)) { max += 1; id = prefix + max; renumbered += 1; }
        const o = {};
        for (const k of ALLOWED) if (q[k] !== undefined && q[k] !== null) o[k] = q[k];
        o.id = id;
        if (!Array.isArray(o.options)) o.options = [];
        o.text = String(q.text ?? '').trim();
        o.answer = Number(q.answer);
        if (!o.explain) o.explain = q.explanation || '';
        bank.questions.push(o);
        taken.add(id);
        added += 1;
    }
    console.log(path.basename(f), '| اتضاف:', added, '| مكرر:', skipped, '| اترقّم من جديد:', renumbered);
}
fs.writeFileSync(file, "import type { Bank } from '../types';\n\nexport const bank: Bank = " + JSON.stringify(bank, null, 4) + ";\n");
console.log(bankId, '| الإجمالي:', bank.questions.length);
