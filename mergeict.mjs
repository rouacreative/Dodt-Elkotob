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
  const added = b.filter(q => !am.has(q.id)).map(q => q.id);
  const dropped = a.filter(q => !bm.has(q.id)).map(q => q.id);
  console.log(label + ': before ' + a.length + ' after ' + b.length + ' | deltas ' + deltas.length + ' ' + JSON.stringify(deltas.slice(0, 8)) + ' | added ' + added.length + ' | dropped ' + dropped.length + ' ' + JSON.stringify(dropped.slice(0, 5)));
  return { deltas, added, dropped };
}
const live = load('ict1s-t1');
const w1 = JSON.parse(fs.readFileSync('/downloads/ict1s-t1-a80e0039.json', 'utf8'));
const w2 = JSON.parse(fs.readFileSync('/downloads/ict1s-t1-ca22e60b.json', 'utf8'));
const w3 = JSON.parse(fs.readFileSync('/downloads/ict1s-t1-55150096.json', 'utf8'));
const w4 = JSON.parse(fs.readFileSync('/downloads/ict1s-t1-2ea0059b.json', 'utf8'));
const w5 = JSON.parse(fs.readFileSync('/downloads/ict1s-t1-28f266e2.json', 'utf8'));
diff(live.questions, w1.questions, 'wave1');
diff(w1.questions, w2.questions, 'wave2');
diff(w2.questions, w3.questions, 'wave3');
diff(w3.questions, w4.questions, 'wave4');
const d5 = diff(w4.questions, w5.questions, 'wave5');
console.log('added ids', JSON.stringify(d5.added));
const liveMap5 = new Map(w4.questions.map(q => [q.id, q]));
for (const id of d5.added) { const q = w5.questions.find(x => x.id === id); console.log('  + ' + id + ' | ' + q.unit + ' | ' + q.lesson + ' | ' + q.topic); }
// structural checks on the final set
const bad = [];
const latinInArabic = [];
for (const q of w5.questions) {
  if (!Array.isArray(q.options) || q.options.length !== 4) bad.push([q.id, 'opts']);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) bad.push([q.id, 'answer']);
  if (!q.explain || !q.explain.trim()) bad.push([q.id, 'noexplain']);
  if (q.options && new Set(q.options).size !== q.options.length) bad.push([q.id, 'dupopt']);
  const blob = q.text + ' ' + q.options.join(' ') + ' ' + q.explain;
  const arabic = /[\u0600-\u06FF]/.test(blob);
  if (arabic && /[0-9]/.test(q.text)) latinInArabic.push([q.id, 'text', (q.text.match(/[0-9]+/g) || []).join(',')]);
}
console.log('bad', JSON.stringify(bad));
console.log('latin digits in Arabic text', JSON.stringify(latinInArabic.slice(0, 12)), 'count', latinInArabic.length);
const rowsOf = qs => { const r = {}; for (const q of qs) { const k = (q.unit || '') + ' || ' + q.lesson; r[k] = (r[k] || 0) + 1; } return r; };
const before = rowsOf(live.questions), after = rowsOf(w5.questions);
console.log('rows before', Object.keys(before).length, 'under10', Object.values(before).filter(v => v < 10).length);
console.log('rows after', Object.keys(after).length, 'under10', Object.values(after).filter(v => v < 10).length);
const under = Object.entries(after).filter(([k, v]) => v < 10);
console.log('under10 detail', JSON.stringify(under));
const u13 = Object.entries(after).filter(([k]) => k.includes('الثالثة عشر'));
console.log('unit13 rows', u13.length, JSON.stringify(u13.map(([k, v]) => [k.split(' || ')[1], v])));
console.log('total', w5.questions.length, 'unique', new Set(w3.questions.map(q => q.id)).size);
const segs = w5.note.split(' | ');
const dedup = [...new Set(segs)];
console.log('note segs', segs.length, 'dupes', segs.length - dedup.length, '-> after dedupe', dedup.length);
fs.writeFileSync('src/data/banks/ict1s-t1.ts', render({ ...live, note: dedup.join(' | '), questions: w5.questions }));
