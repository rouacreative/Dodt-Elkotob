import fs from 'fs';
const j = v => JSON.stringify(v);
const BANK = process.env.BANK || 'pm2s-t1';
const SRC = process.argv[2];
const PREFIX = process.argv[3] || 'pm2s-1';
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
// contiguity check: the target unit block must be one run in the live bank
const idx = live.questions.map((q, i) => q.id.startsWith(PREFIX) ? i : -1).filter(i => i >= 0);
const first = idx[0], last = idx[idx.length - 1];
console.log('live block', first, '..', last, 'count', idx.length, 'contiguous:', last - first + 1 === idx.length);
if (last - first + 1 !== idx.length) throw new Error('block is not contiguous');
const head = live.questions.slice(0, first), tail = live.questions.slice(last + 1);
console.log('head', head.length, 'tail', tail.length, 'incoming', w.questions.length);
const merged = [...head, ...w.questions, ...tail];
console.log('merged total', merged.length, 'unique', new Set(merged.map(q => q.id)).size);
// validation on the incoming block
const bad = [];
for (const q of w.questions) {
  if (!Array.isArray(q.options) || q.options.length !== 4) bad.push([q.id, 'opts']);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) bad.push([q.id, 'answer']);
  if (!q.explain || !q.explain.trim()) bad.push([q.id, 'noexplain']);
  if (q.options && new Set(q.options).size !== q.options.length) bad.push([q.id, 'dupopt']);
  if (!q.lesson || !q.unit) bad.push([q.id, 'nounit']);
}
console.log('bad', JSON.stringify(bad));
const dup = new Map(); const dups = [];
for (const q of merged) { const k = q.text.trim(); if (dup.has(k)) dups.push([dup.get(k), q.id]); else dup.set(k, q.id); }
console.log('duplicate texts', dups.length, JSON.stringify(dups.slice(0, 5)));
// note: keep live segments, append incoming-only ones
const L = live.note.split(' | '), I = w.note.split(' | ');
// NOTE_FROM=incoming takes the incoming note wholesale (it carries every unit's paragraph);
// the default keeps the live note and appends only what the incoming file adds.
const note = process.env.NOTE_FROM === 'incoming'
  ? w.note
  : [...L, ...I.filter(s => !L.includes(s))].join(' | ');
console.log('note segs', L.length, '+', I.filter(s => !L.includes(s)).length, '=', note.split(' | ').length);
const rows = {};
for (const q of merged) { const k = (q.unit || '') + ' || ' + (q.lesson || ''); rows[k] = (rows[k] || 0) + 1; }
const u1 = Object.entries(rows).filter(([k]) => k.startsWith('الوحدة الأولى'));
console.log('unit1 rows:', u1.map(([k, v]) => v + ' ' + k.split(' || ')[1].slice(0, 30)).join(' | '));
console.log('bank rows total', Object.keys(rows).length, 'under10', Object.values(rows).filter(v => v < 10).length);
if (process.argv[4] === '--write') {
  fs.writeFileSync('src/data/banks/' + BANK + '.ts', render({ ...live, note, questions: merged }));
  console.log('WROTE', BANK);
}
