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
const b = load('ar3s-t1');
const LINE = 'الأسئلة الجديدة بتذكر صفحات الكتاب المطبوع، وأرقامها أقل من أرقام PDF اللي في أول الملاحظة بخمس صفحات (مثال: ص١٥٢ المطبوعة = PDF ١٥٧)';
const segs = b.note.split(' | ');
console.log('segs before', segs.length, 'dupes', segs.length - new Set(segs).size);
console.log('has line already:', segs.includes(LINE));
const next = [...segs, LINE];
console.log('segs after', next.length, 'dupes', next.length - new Set(next).size);
b.note = next.join(' | ');
console.log('note tail:', b.note.slice(-260));
fs.writeFileSync('src/data/banks/ar3s-t1.ts', render(b));
console.log('q', b.questions.length);
