import fs from 'fs';
const j = v => JSON.stringify(v);
const BANK = process.argv[2] || 'fr2s-t1';
const SRC = process.argv[3];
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
const live = load(BANK);
const w = JSON.parse(fs.readFileSync(SRC, 'utf8'));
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
const added = w.questions.filter(q => !liveMap.has(q.id));
const dropped = live.questions.filter(q => !inMap.has(q.id));
console.log('live', live.questions.length, 'incoming', w.questions.length);
console.log('deltas', deltas.length, JSON.stringify(deltas.slice(0, 8)));
console.log('added', added.length, JSON.stringify(added.map(q => [q.id, q.lesson.slice(0, 40)])));
console.log('dropped', dropped.length, JSON.stringify(dropped.map(q => q.id).slice(0, 8)));
const bad = [];
for (const q of w.questions) {
  if (!Array.isArray(q.options) || q.options.length !== 4) bad.push([q.id, 'opts']);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) bad.push([q.id, 'answer']);
  if (!q.explain || !q.explain.trim()) bad.push([q.id, 'noexplain']);
  if (q.options && new Set(q.options).size !== q.options.length) bad.push([q.id, 'dupopt']);
}
console.log('bad', JSON.stringify(bad));
// duplicate question text check among incoming-added
const seen = new Map();
const dupText = [];
for (const q of w.questions) { const k = q.text.trim(); if (seen.has(k)) dupText.push([seen.get(k), q.id]); else seen.set(k, q.id); }
console.log('dupText', dupText.length, JSON.stringify(dupText.slice(0, 6)));
const rowsOf = arr => { const r = {}; for (const q of arr) { const k = (q.unit || '') + ' || ' + q.lesson; r[k] = (r[k] || 0) + 1; } return r; };
const before = rowsOf(live.questions), after = rowsOf(w.questions);
console.log('rows before', Object.keys(before).length, 'under10', Object.values(before).filter(v => v < 10).length);
console.log('rows after', Object.keys(after).length, 'under10', Object.values(after).filter(v => v < 10).length);
console.log('under10 rows', JSON.stringify(Object.entries(after).filter(([k, v]) => v < 10).map(([k, v]) => [k.split(' || ')[1], v])));
// note handling: dedupe incoming, and report live-only segments that incoming lost
const wsegs = w.note.split(' | ');
const wdedup = [...new Set(wsegs)];
const lsegs = live.note.split(' | ');
const lost = lsegs.filter(s => !wdedup.includes(s));
console.log('note incoming segs', wsegs.length, '-> dedupe', wdedup.length);
console.log('live-only segs not in incoming', lost.length, JSON.stringify(lost.map(s => s.slice(0, 90))));
let note = wdedup.join(' | ');
// re-append any live-only segment that looks like our own convention line
for (const s of lost) if (/أرقام صفحات|ترقيم|PDF/.test(s)) { note = note + ' | ' + s; console.log('re-added live seg:', s.slice(0, 90)); }
const outNote = [...new Set(note.split(' | '))].join(' | ');
console.log('final note segs', outNote.split(' | ').length);
console.log('total', w.questions.length, 'unique', new Set(w.questions.map(q => q.id)).size);
if (process.argv[4] === '--write') {
  fs.writeFileSync('src/data/banks/' + BANK + '.ts', render({ ...live, note: outNote, questions: w.questions }));
  console.log('WROTE', BANK);
}
