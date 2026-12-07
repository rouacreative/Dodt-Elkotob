// استبدال وحدة كاملة في بنك: node scripts/replace-unit.mjs <bankId> <file.json>... [--note-file PATH]
// أي ملف بيحمل وحدة كاملة بيشيل أسئلة نفس الوحدة من البنك ويحط أسئلته مكانها.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banksDir = path.join(root, 'src', 'data', 'banks');
const argv = process.argv.slice(2);
const noteIdx = argv.indexOf('--note-file');
const noteFile = noteIdx >= 0 ? argv[noteIdx + 1] : null;
const rest = noteFile ? argv.filter((a, i) => i !== noteIdx && i !== noteIdx + 1) : argv;
const [bankId, ...files] = rest;

const ALLOWED = ['id', 'unit', 'lesson', 'officialLesson', 'topic', 'level', 'text', 'options', 'answer', 'explain', 'page', 'image'];
function normalize(q) {
    const o = {};
    for (const k of ALLOWED) if (q[k] !== undefined && q[k] !== null) o[k] = q[k];
    if (q.explanation !== undefined && o.explain === undefined) o.explain = q.explanation;
    if (!Array.isArray(o.options)) o.options = [];
    o.options = o.options.map((x) => (x === null || x === undefined ? '' : String(x)));
    o.text = String(o.text ?? '').trim();
    if (typeof o.answer !== 'number') o.answer = Number(o.answer);
    if (!o.explain) o.explain = '';
    if (o.level) {
        const lv = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' };
        o.level = lv[String(o.level).trim().toLowerCase()] || o.level;
    }
    return o;
}
const file = path.join(banksDir, bankId + '.ts');
const code = esbuild.transformSync(fs.readFileSync(file, 'utf8'), { loader: 'ts', format: 'esm' }).code;
const tmp = path.join(os.tmpdir(), 'bank-' + bankId + '-' + Date.now() + '.mjs');
fs.writeFileSync(tmp, code);
const { bank } = await import('file://' + tmp);
fs.unlinkSync(tmp);

let removed = 0, added = 0;
for (const f of files) {
    const raw = JSON.parse(fs.readFileSync(f, 'utf8'));
    const qs = Array.isArray(raw) ? raw : (raw.questions || []);
    const units = [...new Set(qs.map((q) => q.unit).filter(Boolean))];
    const before = bank.questions.length;
    bank.questions = bank.questions.filter((q) => !units.includes(q.unit));
    const r = before - bank.questions.length;
    removed += r;
    for (const q of qs) bank.questions.push(normalize(q));
    added += qs.length;
    console.log(path.basename(f), '| وحدة:', units.join(' / ') || '(بدون)', '| اتشال:', r, '| اتضاف:', qs.length);
}
if (noteFile) {
    const note = fs.readFileSync(noteFile, 'utf8').trim();
    if (note && !bank.note.includes(note.slice(0, 40))) bank.note = bank.note ? bank.note + ' ' + note : note;
    console.log('note: اتضافت');
}
fs.writeFileSync(file, "import type { Bank } from '../types';\n\nexport const bank: Bank = " + JSON.stringify(bank, null, 4) + ";\n");
const byUnit = {};
bank.questions.forEach((q) => { byUnit[q.unit] = (byUnit[q.unit] || 0) + 1; });
console.log(bankId, '| إجمالي:', bank.questions.length, '| اتشال', removed, '| اتضاف', added, '| وحدات:', Object.keys(byUnit).length);
