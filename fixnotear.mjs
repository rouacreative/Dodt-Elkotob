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
const OLD = 'أسماء بعض المسرحيات وتواريخها جاءت مشوشة في المسح فلم أبن أسئلة على التواريخ';
const NEW = 'أسماء بعض المسرحيات وتواريخها جاءت مشوشة في المسح، فاتبنى على السنوات المطبوعة الواضحة بس: كليوباترا ١٩٢٧م، والضيف الثقيل ١٩١٨م، وأهل الكهف ١٩٣٣م';
const segs = b.note.split(' | ');
const idx = segs.indexOf(OLD);
console.log('old line at', idx, '| present', idx >= 0);
if (idx >= 0) segs[idx] = NEW;
console.log('segs', segs.length, 'dupes', segs.length - new Set(segs).size);
b.note = segs.join(' | ');
// show the theatre date items
for (const q of b.questions) {
  if (/١٩٢٧|١٩١٨|١٩٣٣/.test(q.text) && /مسرح|كليوباترا|الكهف|الثقيل/.test(q.text)) {
    console.log('\n' + q.id + ' | ' + q.lesson + ' | ' + q.topic);
    console.log('  ' + q.text);
    q.options.forEach((o, i) => console.log('   ' + (i === q.answer ? '*' : ' ') + o));
    console.log('  E: ' + q.explain.slice(0, 160));
  }
}
const rows = {};
for (const q of b.questions) { const k = (q.unit || '') + ' || ' + q.lesson; rows[k] = (rows[k] || 0) + 1; }
for (const k of ['اتجاهات المسرحية المصرية الحديثة', 'تعريف المسرحية ووحدتها', 'مضمون القصة والوحدة الوطنية', 'مشاهد إمبابة والمدفع والكنيسة', 'المفارقة بين الماضي والحاضر']) {
  const e = Object.entries(rows).find(([kk]) => kk.endsWith(' || ' + k));
  console.log((e ? e[1] : '?') + ' ' + k);
}
console.log('total', b.questions.length, 'rows', Object.keys(rows).length, 'under10', Object.values(rows).filter(v => v < 10).length);
fs.writeFileSync('src/data/banks/ar3s-t1.ts', render(b));
