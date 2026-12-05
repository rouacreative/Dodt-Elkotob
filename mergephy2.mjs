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
const UNIT2 = 'الوحدة الثانية: الحركة الخطية';
const live = load('phy2s-t1');
const w = JSON.parse(fs.readFileSync('/downloads/phy2s-t1-u2-41991d90.json', 'utf8'));
const liveU2 = live.questions.filter(q => q.unit === UNIT2);
const idxs = live.questions.map((q, i) => [q, i]).filter(([q]) => q.unit === UNIT2).map(([, i]) => i);
console.log('live total', live.questions.length, '| unit2 live', liveU2.length, '| block', idxs[0], '..', idxs[idxs.length - 1], 'contiguous', idxs[idxs.length - 1] - idxs[0] + 1 === idxs.length);
console.log('incoming', w.questions.length, '| units in file', JSON.stringify([...new Set(w.questions.map(q => q.unit))]));
const liveMap = new Map(liveU2.map(q => [q.id, q]));
const inMap = new Map(w.questions.map(q => [q.id, q]));
const deltas = [];
for (const q of liveU2) {
  const o = inMap.get(q.id); if (!o) { deltas.push([q.id, 'MISSING']); continue; }
  const d = [];
  for (const k of ['text', 'options', 'answer', 'explain', 'lesson', 'unit', 'topic', 'level'])
    if (JSON.stringify(o[k]) !== JSON.stringify(q[k])) d.push(k);
  if (d.length) deltas.push([q.id, d.join(',')]);
}
const added = w.questions.filter(q => !liveMap.has(q.id));
console.log('shared', liveU2.length - deltas.filter(d => d[1] === 'MISSING').length, '| deltas', deltas.length, JSON.stringify(deltas.filter(d => d[1] !== 'explain').slice(0, 8)));
console.log('explain-only deltas', deltas.filter(d => d[1] === 'explain').length);
console.log('added', JSON.stringify(added.map(q => [q.id, q.lesson, q.topic])));
const bad = [];
for (const q of w.questions) {
  if (!Array.isArray(q.options) || q.options.length !== 4) bad.push([q.id, 'opts']);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) bad.push([q.id, 'answer']);
  if (!q.explain || !q.explain.trim()) bad.push([q.id, 'noexplain']);
  if (q.options && new Set(q.options).size !== q.options.length) bad.push([q.id, 'dupopt']);
  if (q.unit !== UNIT2) bad.push([q.id, 'wrong unit']);
}
console.log('bad', JSON.stringify(bad));
for (const q of added) {
  console.log('\n' + q.id + ' | ' + q.lesson + ' | ' + q.topic);
  console.log('  ' + q.text);
  q.options.forEach((t, i) => console.log('   ' + (i === q.answer ? '*' : ' ') + t));
  console.log('  why: ' + q.explain);
}
// splice: replace the unit-2 block with the incoming questions, keep other units
const before = live.questions.slice(0, idxs[0]);
const after = live.questions.slice(idxs[idxs.length - 1] + 1);
const merged = [...before, ...w.questions, ...after];
const rows = {};
for (const q of merged) { const k = (q.unit || '') + ' || ' + q.lesson; rows[k] = (rows[k] || 0) + 1; }
const u2rows = Object.entries(rows).filter(([k]) => k.startsWith(UNIT2));
console.log('\nunit2 rows', JSON.stringify(u2rows.map(([k, v]) => [k.split(' || ')[1], v])));
console.log('total after', merged.length, 'unique', new Set(merged.map(q => q.id)).size);
const fileSegs = w.note.split(' | ');
console.log('note segs incoming', fileSegs.length, 'dupes', fileSegs.length - new Set(fileSegs).size);
console.log('note grew by', fileSegs.length - live.note.split(' | ').length);
fs.writeFileSync('src/data/banks/phy2s-t1.ts', render({ ...live, note: w.note, questions: merged }));
