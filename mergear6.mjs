import fs from 'fs';
const j = v => JSON.stringify(v);
function load(f) { let s = fs.readFileSync('src/data/banks/' + f + '.ts', 'utf8');
  s = s.split('\n').filter(l => !l.startsWith('import')).join('\n').replace('export const bank: Bank =', 'const bank =');
  return new Function(s + '\nreturn bank;')(); }
function render(bank) {
  const out = [];
  out.push("import type { Bank } from '../types';");
  out.push('');
  out.push('export const bank: Bank = {');
  for (const k of ['id', 'stage', 'grade', 'subject', 'term', 'unit', 'note']) out.push('    ' + k + ': ' + j(bank[k]) + ',');
  out.push('    questions: [');
  bank.questions.forEach((q, i) => {
    out.push('        {');
    out.push('            id: ' + j(q.id) + ',');
    for (const k of ['unit', 'lesson', 'topic', 'level']) if (q[k] !== undefined) out.push('            ' + k + ': ' + j(q[k]) + ',');
    out.push('            text: ' + j(q.text) + ',');
    out.push('            options: [');
    q.options.forEach((o, k) => out.push('                ' + j(o) + (k < q.options.length - 1 ? ',' : '')));
    out.push('            ],');
    out.push('            answer: ' + q.answer + ',');
    out.push('            explain: ' + j(q.explain));
    out.push('        }' + (i < bank.questions.length - 1 ? ',' : ''));
  });
  out.push('    ]');
  out.push('};');
  out.push('');
  return out.join('\n');
}
const MOVED = ['ar3s-657', 'ar3s-658', 'ar3s-584'];
const live = load('ar3s-t1');
const w = JSON.parse(fs.readFileSync('/downloads/ar3s-t1-bd56160a.json', 'utf8'));
const liveMap = new Map(live.questions.map(q => [q.id, q]));
const inMap = new Map(w.questions.map(q => [q.id, q]));
const deltas = [];
for (const q of live.questions) {
  const o = inMap.get(q.id); if (!o) continue;
  const d = [];
  for (const k of ['text', 'options', 'answer', 'explain', 'lesson', 'unit', 'topic', 'level'])
    if (JSON.stringify(o[k]) !== JSON.stringify(q[k])) d.push(k);
  if (d.length) deltas.push([q.id, d.join(',')]);
}
console.log('live', live.questions.length, 'incoming', w.questions.length);
console.log('deltas', deltas.length, JSON.stringify(deltas));
console.log('added', JSON.stringify(w.questions.filter(q => !liveMap.has(q.id)).map(q => [q.id, q.lesson])));
console.log('dropped', JSON.stringify(live.questions.filter(q => !inMap.has(q.id)).map(q => q.id)));
// re-pin the three re-filed questions to their live lesson
for (const id of MOVED) {
  const o = inMap.get(id), l = liveMap.get(id);
  if (!o || !l) continue;
  if (o.lesson !== l.lesson || o.unit !== l.unit) console.log('re-pin ' + id + ': ' + o.lesson + ' -> ' + l.lesson);
  o.unit = l.unit; o.lesson = l.lesson;
}
// keep my note line (worker file predates it)
const LINE = 'الأسئلة الجديدة بتذكر صفحات الكتاب المطبوع، وأرقامها أقل من أرقام PDF اللي في أول الملاحظة بخمس صفحات (مثال: ص١٥٢ المطبوعة = PDF ١٥٧)';
let segs = w.note.split(' | ');
if (!segs.includes(LINE)) { segs.push(LINE); console.log('note line re-added'); }
segs = [...new Set(segs)];
console.log('note segs', w.note.split(' | ').length, '-> after dedupe', segs.length);
const bad = [];
for (const q of w.questions) {
  if (!Array.isArray(q.options) || q.options.length !== 4) bad.push([q.id, 'opts']);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) bad.push([q.id, 'answer']);
  if (!q.explain || !q.explain.trim()) bad.push([q.id, 'noexplain']);
  if (q.options && new Set(q.options).size !== q.options.length) bad.push([q.id, 'dupopt']);
}
console.log('bad', JSON.stringify(bad));
const latin = w.questions.filter(q => /[\u0600-\u06FF]/.test(q.text) && /[0-9]/.test(q.text)).map(q => q.id);
console.log('latin digits in Arabic text:', JSON.stringify(latin));
const rowsOf = arr => { const r = {}; for (const q of arr) { const k = (q.unit || '') + ' || ' + q.lesson; r[k] = (r[k] || 0) + 1; } return r; };
const before = rowsOf(live.questions), after = rowsOf(w.questions);
console.log('rows before', Object.keys(before).length, 'under10', Object.values(before).filter(v => v < 10).length);
console.log('rows after', Object.keys(after).length, 'under10', Object.values(after).filter(v => v < 10).length);
console.log('total', w.questions.length, 'unique', new Set(w.questions.map(q => q.id)).size);
fs.writeFileSync('src/data/banks/ar3s-t1.ts', render({ ...live, note: segs.join(' | '), questions: w.questions }));
