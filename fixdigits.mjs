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
const AR = '٠١٢٣٤٥٦٧٨٩';
const ar = s => s.replace(/[0-9]/g, d => AR[+d]);
// protect substrings that are notation and must stay Latin
function arKeep(s, keep) {
  const marks = [];
  let t = s;
  const letters = ['a','b','c','d','e','f','g','h'];
  keep.forEach((k, i) => { const ph = '\u0001' + letters[i] + '\u0001'; if (t.includes(k)) { t = t.split(k).join(ph); marks.push([ph, k]); } });
  t = ar(t);
  for (const [ph, k] of marks) t = t.split(ph).join(k);
  return t;
}
const b = load('ict1s-t1');
const q = id => b.questions.find(x => x.id === id);
const log = [];

{ const x = q('ict1su6-974'); x.text = ar(x.text); x.explain = arKeep(x.explain, ['110']); log.push([x.id, x.text, x.explain]); }
{ const x = q('ict1su6-976'); x.text = ar(x.text); x.options = x.options.map(ar); x.explain = ar(x.explain); log.push([x.id, x.text, x.options.join(' / '), x.explain]); }
{ const x = q('ict1su6-986'); x.options = x.options.map(ar); x.explain = arKeep(x.explain, ['24-bit']); log.push([x.id, x.text, x.options.join(' / '), x.explain]); }
{ const x = q('ict1su8-939'); x.text = ar(x.text); x.explain = ar(x.explain); log.push([x.id, x.text, x.explain]); }
{ const x = q('ict1su8-940'); x.text = ar(x.text); x.options = x.options.map(ar); x.explain = arKeep(x.explain, ['MB']).replace('٠.٨', '٠٫٨'); log.push([x.id, x.text, x.options.join(' / '), x.explain]); }
for (const id of ['ict1su10-946', 'ict1su10-947', 'ict1su10-948']) { const x = q(id); x.text = ar(x.text); x.options = x.options.map(ar); x.explain = ar(x.explain); log.push([x.id, x.text, x.options.join(' / '), x.explain]); }

for (const row of log) console.log(row.join(' || '));
// remaining Latin digits in Arabic text
const left = b.questions.filter(x => /[\u0600-\u06FF]/.test(x.text) && /[0-9]/.test(x.text)).map(x => x.id);
console.log('\nstill Latin-digit texts:', JSON.stringify(left));
fs.writeFileSync('src/data/banks/ict1s-t1.ts', render(b));
console.log('wrote', b.questions.length);
