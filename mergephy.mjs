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
const w = JSON.parse(fs.readFileSync('/downloads/phy2s-t1-u1-a47cef81.json', 'utf8'));
console.log('file keys', Object.keys(w), '| counts', JSON.stringify(w.counts));
const U = w.unitField || (w.questions[0] && w.questions[0].unit);
console.log('unit field:', U, '| incoming', w.questions.length, '| all same unit', w.questions.every(q => q.unit === U));
const live = load('phy2s-t1');
console.log('live total', live.questions.length);
const units = {};
live.questions.forEach(q => { units[q.unit] = (units[q.unit] || 0) + 1; });
console.log('live units', JSON.stringify(units));
const idx = live.questions.map((q, i) => q.unit === U ? i : -1).filter(i => i >= 0);
console.log('unit block idx', idx[0], idx[idx.length - 1], 'count', idx.length, 'contiguous', idx[idx.length - 1] - idx[0] + 1 === idx.length);
const liveIds = new Set(idx.map(i => live.questions[i].id));
const newIds = w.questions.map(q => q.id);
console.log('shared', newIds.filter(i => liveIds.has(i)).length, '| added', newIds.filter(i => !liveIds.has(i)), '| dropped', [...liveIds].filter(i => !newIds.includes(i)));
const lmap = new Map(idx.map(i => [live.questions[i].id, live.questions[i]]));
const deltas = [];
for (const q of w.questions) {
  const o = lmap.get(q.id); if (!o) continue;
  const d = [];
  if (o.text !== q.text) d.push('text');
  if (JSON.stringify(o.options) !== JSON.stringify(q.options)) d.push('options');
  if (o.answer !== q.answer) d.push('answer');
  if (o.explain !== q.explain) d.push('explain');
  if (o.lesson !== q.lesson) d.push('lesson');
  if (d.length) deltas.push([q.id, d.join(',')]);
}
console.log('non-explain deltas', JSON.stringify(deltas.filter(d => d[1] !== 'explain')));
console.log('explain-only', deltas.filter(d => d[1] === 'explain').length);
const bad = [];
for (const q of w.questions) {
  if (!q.options || q.options.length !== 4) bad.push([q.id, 'opts']);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) bad.push([q.id, 'answer']);
  if (!q.explain || !q.explain.trim()) bad.push([q.id, 'noexplain']);
  if (new Set(q.options).size !== 4) bad.push([q.id, 'dupopt']);
  if (/[0-9]/.test(q.text + q.options.join(''))) bad.push([q.id, 'latin']);
}
console.log('bad', JSON.stringify(bad));
const segs = w.note.split(' | ');
console.log('note segs', segs.length, 'dupes', segs.length - new Set(segs).size);
const qs = [...live.questions.slice(0, idx[0]), ...w.questions, ...live.questions.slice(idx[idx.length - 1] + 1)];
console.log('new total', qs.length, 'unique', new Set(qs.map(q => q.id)).size);
const rows = {};
for (const q of w.questions) { const k = (q.unit || '') + ' || ' + q.lesson; rows[k] = (rows[k] || 0) + 1; }
console.log('unit lesson rows', Object.keys(rows).length);
Object.entries(rows).forEach(([k, v]) => console.log('   ', v, k.split(' || ')[1]));
fs.writeFileSync('src/data/banks/phy2s-t1.ts', render({ ...live, note: w.note, questions: qs }));
console.log('wrote', qs.length);
