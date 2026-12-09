// استبدال أسئلة بنك كامل بملف جديد مع الحفاظ على هيدر البنك.
// الاستخدام: node scripts/replace-bank.mjs <bankId> <file.json> [--write]
// الأسئلة بتتكتب في مصفوفات مقسومة (chunks) عشان tsc ما يقعش في union ضخم.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [bankId, file, ...rest] = process.argv.slice(2);
const write = rest.includes('--write');
const bankPath = path.join(root, 'src/data/banks', bankId + '.ts');
const src = fs.readFileSync(bankPath, 'utf8');

const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
const m = { exports: {} };
new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
const current = m.exports.bank;
const incomingRaw = JSON.parse(fs.readFileSync(file, 'utf8'));
const incoming = Array.isArray(incomingRaw) ? incomingRaw : incomingRaw.questions;

console.log('bank', bankId, 'current', current.questions.length, 'incoming', incoming.length);

const curById = new Map(current.questions.map((q) => [q.id, q]));
const incById = new Map();
let dupIds = 0;
for (const q of incoming) {
  if (incById.has(q.id)) dupIds++;
  incById.set(q.id, q);
}
const missing = [];
const changed = [];
for (const q of current.questions) {
  const n = incById.get(q.id);
  if (!n) { missing.push(q.id); continue; }
  const keys = ['text', 'options', 'answer', 'explain', 'unit', 'lesson', 'page', 'topic', 'level'];
  const d = keys.filter((k) => JSON.stringify(q[k]) !== JSON.stringify(n[k]));
  if (d.length) changed.push(q.id + ': ' + d.join(','));
}
const newIds = incoming.filter((q) => !curById.has(q.id)).map((q) => q.id);
console.log('duplicate ids', dupIds, '| old missing', missing.length, '| old changed', changed.length, '| new', newIds.length);
if (missing.length) console.log('MISSING', missing.slice(0, 10));
if (changed.length) console.log('CHANGED', changed.slice(0, 10));

// تطبيع مفاتيح الوحدة/الدرس على مفاتيح البنك الحي
const norm = (v) => String(v || '')
  .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
  .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
  .replace(/\s+/g, ' ').trim();
const curUnits = [...new Set(current.questions.map((q) => q.unit))];
const unitMap = new Map();
for (const u of [...new Set(incoming.map((q) => q.unit))]) {
  if (curUnits.includes(u)) { unitMap.set(u, u); continue; }
  const nu = norm(u);
  const hit = curUnits.find((c) => norm(c) === nu) || curUnits.find((c) => nu.startsWith(norm(c)) || norm(c).startsWith(nu));
  if (hit) unitMap.set(u, hit);
}
let lessonMapped = 0;
const lessonMap = new Map();
for (const u of [...new Set(incoming.map((q) => q.unit))]) {
  const target = unitMap.get(u) || u;
  const curLessons = [...new Set(current.questions.filter((q) => q.unit === target).map((q) => q.lesson))];
  for (const l of [...new Set(incoming.filter((q) => q.unit === u).map((q) => q.lesson))]) {
    if (curLessons.includes(l)) { lessonMap.set(u + '||' + l, l); continue; }
    const nl = norm(l);
    const hit = curLessons.find((c) => norm(c) === nl);
    if (hit) lessonMap.set(u + '||' + l, hit);
  }
}
const unitChanges = new Map();
let typeDropped = 0;
for (const q of incoming) {
  if (q.type === 'mcq') { delete q.type; typeDropped++; }
  const u2 = unitMap.get(q.unit);
  if (u2 && u2 !== q.unit) {
    const prev = unitChanges.get(q.unit) || [u2, 0];
    unitChanges.set(q.unit, [u2, prev[1] + 1]);
    q.unit = u2;
  }
  const l2 = lessonMap.get(q.unit + '||' + q.lesson);
  if (l2 && l2 !== q.lesson) { q.lesson = l2; lessonMapped++; }
}
for (const [from, [to, n]] of unitChanges) console.log('unit mapped:', from, '->', to, '(' + n + ')');
console.log('lesson names mapped:', lessonMapped, '| type:mcq removed:', typeDropped);

// فحوص المفاتيح
let bad = 0;
for (const q of incoming) {
  if (!q.id || !q.text || !q.unit || !q.lesson) { bad++; continue; }
  if (Array.isArray(q.options) && q.options.length >= 2) {
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) { console.log('BAD ANSWER', q.id, q.answer); bad++; }
    if (new Set(q.options).size !== q.options.length) console.log('DUP OPTIONS', q.id);
  }
}
console.log('bad questions', bad);

if (!write) { console.log('dry run'); process.exit(0); }

const marker = 'export const bank: Bank = {';
const at = src.indexOf(marker);
const headEnd = src.indexOf('"questions"', at);
const imports = src.slice(0, at).replace("import type { Bank } from '../types';", "import type { Bank, Question } from '../types';");
let fields = src.slice(at + marker.length, headEnd).replace(/\s+$/, '');
fields = fields + '\n    ';

const CHUNK = 200;
const chunks = [];
for (let i = 0; i < incoming.length; i += CHUNK) chunks.push(incoming.slice(i, i + CHUNK));
const names = chunks.map((_, i) => 'chunk' + (i + 1));
const decls = chunks.map((list, i) => {
  const body = list
    .map((q) => JSON.stringify(q, null, 4).split('\n').map((l, j) => (j === 0 ? '    ' + l : l)).join('\n'))
    .join(',\n');
  return 'const ' + names[i] + ': Question[] = [\n' + body + '\n];';
});
const out = imports + decls.join('\n\n') + '\n\nconst questions: Question[] = [' + names.map((n) => '...' + n).join(', ') + '];\n\n' + marker + fields + 'questions,\n};\n';
fs.writeFileSync(bankPath, out, 'utf8');
console.log('wrote', bankPath, '(' + chunks.length + ' chunks)');
