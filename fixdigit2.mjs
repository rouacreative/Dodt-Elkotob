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
const b = load('ict1s-t1');
const q = id => b.questions.find(x => x.id === id);
const q955 = q('ict1su10-955');
q955.text = q955.text.replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[+d]);
console.log(q955.text);
const e951 = q('ict1su10-951');
e951.explain = 'بالتعويض عن x = 10: y = −0.9337 × 10 + 12.94 = −9.337 + 12.94 = 3.603، وبالتقريب لأقرب عدد صحيح يكون وقت التمرين المقدر ٤ ساعات.';
const e952 = q('ict1su10-952');
e952.explain = 'بالتعويض عن x = 173: y = 0.5511 × 173 − 32.958 = 95.34 − 32.958 = 62.38، وبالتقريب لأقرب عدد صحيح يكون الوزن ٦٢ كجم.';
console.log(e951.explain);
console.log(e952.explain);
fs.writeFileSync('src/data/banks/ict1s-t1.ts', render(b));
console.log('wrote', b.questions.length);
