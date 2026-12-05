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
  out.push('    id: ' + j(bank.id) + ',');
  out.push('    stage: ' + j(bank.stage) + ',');
  out.push('    grade: ' + j(bank.grade) + ',');
  out.push('    subject: ' + j(bank.subject) + ',');
  out.push('    term: ' + j(bank.term) + ',');
  out.push('    unit: ' + j(bank.unit) + ',');
  out.push('    note: ' + j(bank.note) + ',');
  out.push('    questions: [');
  bank.questions.forEach((q, i) => {
    out.push('        {');
    out.push('            id: ' + j(q.id) + ',');
    if (q.unit !== undefined) out.push('            unit: ' + j(q.unit) + ',');
    out.push('            lesson: ' + j(q.lesson) + ',');
    if (q.topic !== undefined) out.push('            topic: ' + j(q.topic) + ',');
    if (q.level !== undefined) out.push('            level: ' + j(q.level) + ',');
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
const live = load('chem3s-t1');
const w = JSON.parse(fs.readFileSync('/downloads/sec-3--chemistry--t1-b954e2a0.json', 'utf8'));
const liveMap = new Map(live.questions.map(q => [q.id, q]));
const inMap = new Map(w.questions.map(q => [q.id, q]));
const deltas = [];
for (const q of live.questions) {
  const o = inMap.get(q.id); if (!o) continue;
  const d = [];
  if (o.text !== q.text) d.push('text');
  if (JSON.stringify(o.options) !== JSON.stringify(q.options)) d.push('options');
  if (o.answer !== q.answer) d.push('answer');
  if (o.explain !== q.explain) d.push('explain');
  if (o.lesson !== q.lesson) d.push('lesson');
  if (o.unit !== q.unit) d.push('unit');
  if (d.length) deltas.push([q.id, d.join(',')]);
}
console.log('live', live.questions.length, 'incoming', w.questions.length, 'shared deltas', deltas.length, JSON.stringify(deltas));
console.log('added', JSON.stringify(w.questions.filter(q => !liveMap.has(q.id)).map(q => q.id)));
console.log('dropped', live.questions.filter(q => !inMap.has(q.id)).length);
// the worker's file predates the content move: re-pin the moved ids to their live unit/lesson
const movedIds = deltas.filter(d => d[1] === 'unit' || d[1] === 'lesson' || d[1] === 'lesson,unit' || d[1] === 'unit,lesson').map(d => d[0]);
for (const id of movedIds) {
  const q = inMap.get(id); const l = liveMap.get(id);
  q.unit = l.unit; q.lesson = l.lesson;
  console.log('re-pinned', id, '->', q.unit, '||', q.lesson);
}
const rows = {};
for (const q of w.questions) { const k = (q.unit || '') + ' || ' + q.lesson; rows[k] = (rows[k] || 0) + 1; }
const under = Object.entries(rows).filter(([k, v]) => v < 10);
console.log('\nrows', Object.keys(rows).length, '| under 10:', JSON.stringify(under));
console.log('total', w.questions.length, 'unique', new Set(w.questions.map(q => q.id)).size);
fs.writeFileSync('src/data/banks/chem3s-t1.ts', render({ ...live, questions: w.questions }));
