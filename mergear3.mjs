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
function diff(a, b, label) {
  const am = new Map(a.map(q => [q.id, q])), bm = new Map(b.map(q => [q.id, q]));
  const deltas = [];
  for (const q of a) {
    const o = bm.get(q.id); if (!o) continue;
    const d = [];
    for (const k of ['text', 'options', 'answer', 'explain', 'lesson', 'unit', 'topic', 'level'])
      if (JSON.stringify(o[k]) !== JSON.stringify(q[k])) d.push(k);
    if (d.length) deltas.push([q.id, d.join(',')]);
  }
  const added = b.filter(q => !am.has(q.id)).map(q => [q.id, q.lesson]);
  const dropped = a.filter(q => !bm.has(q.id)).map(q => q.id);
  console.log(label + ': ' + a.length + ' -> ' + b.length + ' | deltas ' + deltas.length + ' ' + JSON.stringify(deltas.slice(0, 6)) + ' | added ' + added.length + ' | dropped ' + dropped.length + ' ' + JSON.stringify(dropped.slice(0, 5)));
  if (added.length) console.log('  added: ' + JSON.stringify(added));
  return { deltas, added, dropped };
}
const live = load('ar3s-t1');
const files = ['/downloads/ar3s-t1-3cdf3b79.json', '/downloads/ar3s-t1-a1a269d1.json', '/downloads/ar3s-t1-e7f50131.json'];
const waves = files.map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
diff(live.questions, waves[0].questions, 'wave1');
diff(waves[0].questions, waves[1].questions, 'wave2');
diff(waves[1].questions, waves[2].questions, 'wave3');
const final = waves[2];
const qs = final.questions;
const get = id => qs.find(q => q.id === id);
// three lesson re-filings the parent asked for: assignment only, no content edit
const moves = [
  ['ar3s-657', 'الوحدة الرابعة: في إعراب الاسم', 'المنصوبات وتركيب الاستفهام'],
  ['ar3s-658', 'الوحدة الرابعة: في إعراب الاسم', 'المنصوبات وتركيب الاستفهام'],
  ['ar3s-584', 'الوحدة الأولى: النطق والإملاء', 'همزة الوصل وهمزة القطع']
];
for (const [id, unit, lesson] of moves) {
  const q = get(id);
  if (!q) { console.log('MISSING ' + id); continue; }
  console.log('move ' + id + ': ' + q.lesson + '  ->  ' + lesson + ' | topic ' + (q.topic || '-'));
  q.unit = unit; q.lesson = lesson;
}
const bad = [];
for (const q of qs) {
  if (!Array.isArray(q.options) || q.options.length !== 4) bad.push([q.id, 'opts']);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) bad.push([q.id, 'answer']);
  if (!q.explain || !q.explain.trim()) bad.push([q.id, 'noexplain']);
  if (q.options && new Set(q.options).size !== q.options.length) bad.push([q.id, 'dupopt']);
  if (!q.lesson) bad.push([q.id, 'nolesson']);
}
console.log('bad', JSON.stringify(bad));
const latin = qs.filter(q => /[\u0600-\u06FF]/.test(q.text) && /[0-9]/.test(q.text)).map(q => q.id);
console.log('latin digits in Arabic text:', JSON.stringify(latin));
const rowsOf = arr => { const r = {}; for (const q of arr) { const k = (q.unit || '') + ' || ' + q.lesson; r[k] = (r[k] || 0) + 1; } return r; };
const before = rowsOf(live.questions), after = rowsOf(qs);
console.log('rows before', Object.keys(before).length, 'under10', Object.values(before).filter(v => v < 10).length);
console.log('rows after', Object.keys(after).length, 'under10', Object.values(after).filter(v => v < 10).length);
const segs = final.note.split(' | ');
console.log('note segs', segs.length, 'dupes', segs.length - new Set(segs).size);
console.log('total', qs.length, 'unique', new Set(qs.map(q => q.id)).size);
fs.writeFileSync('src/data/banks/ar3s-t1.ts', render({ ...live, note: final.note, questions: qs }));
