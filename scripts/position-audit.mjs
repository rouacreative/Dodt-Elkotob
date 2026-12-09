import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dirs = ['src/data/banks', 'src/data/banks-term2', 'src/data/training'];

function load(src) {
  const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
  const ex = m.exports;
  return (ex.bank ? ex.bank.questions : (ex.SETS || []).flatMap((s) => s.questions || []));
}
function counts(qs) {
  const c = [0, 0, 0, 0];
  let n = 0;
  for (const q of qs) {
    if (!Array.isArray(q.options) || q.options.length < 2) continue;
    if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) continue;
    if (q.answer < 4) c[q.answer]++;
    n++;
  }
  return { c, n };
}
const rows = [];
const total = { before: [0, 0, 0, 0], after: [0, 0, 0, 0], n: 0 };
for (const d of dirs) {
  const dir = path.join(root, d);
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts') && x !== 'index.ts')) {
    const rel = path.join(d, f);
    const bankId = f.replace('.ts', '');
    let beforeSrc = null;
    try { beforeSrc = execSync(`git show HEAD:${rel}`, { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch { beforeSrc = null; }
    const afterQs = load(fs.readFileSync(path.join(root, rel), 'utf8'));
    const after = counts(afterQs);
    const before = beforeSrc ? counts(load(beforeSrc)) : after;
    for (let i = 0; i < 4; i++) { total.before[i] += before.c[i]; total.after[i] += after.c[i]; }
    total.n += after.n;
    rows.push({ bankId, dir: d, before, after, touched: JSON.stringify(before.c) !== JSON.stringify(after.c) });
  }
}
const pct = (c, n) => (n ? Math.round((100 * c[0]) / n) : 0);
rows.sort((a, b) => pct(b.before.c, b.before.n) - pct(a.before.c, a.before.n));
const touched = rows.filter((r) => r.touched);
const flagged = rows.filter((r) => !r.touched && pct(r.after.c, r.after.n) > 40);
const line = (r) => `| ${r.bankId} | ${r.before.n} | ${r.before.c.join('/')} (${pct(r.before.c, r.before.n)}%) | ${r.after.c.join('/')} (${pct(r.after.c, r.after.n)}%) |`;
const md = [];
md.push('# تدقيق انحياز موضع الإجابة الصحيحة');
md.push('');
md.push('البنوك اللي نسبة إجابتها على الاختيار الأول > ٤٠٪ اتخلطت اختياراتها ببذرة ثابتة من id السؤال، وموضع الإجابة المستهدف بيتوزع بالدور على ٠/١/٢/٣. النصوص والـids وعدد الأسئلة ما اتغيروش، والأسئلة اللي اختياراتها بتشير لبعضها (كل ما سبق/الإجابتان/أ و ب) اتسابت زي ما هي، وfill.bank وtf.fix ما اتلمسوش.');
md.push('');
md.push(`- إجمالي أسئلة الاختيار من متعدد: ${total.n} قبل وبعد.`);
md.push(`- التوزيع الكلي قبل: ${total.before.join('/')} (${total.before.map((x) => Math.round(100 * x / total.n) + '%').join('/')})`);
md.push(`- التوزيع الكلي بعد: ${total.after.join('/')} (${total.after.map((x) => Math.round(100 * x / total.n) + '%').join('/')})`);
md.push(`- بنوك اتعالجت: ${touched.length} · بنوك لسه فوق ٤٠٪ (كلها ≤ ٤٠٪ أصلاً أو مش قابلة للخلط): ${flagged.length}`);
md.push('');
md.push('## البنوك اللي اتعالجت (قبل → بعد)');
md.push('');
md.push('| البنك | mcq | قبل (٠/١/٢/٣) | بعد (٠/١/٢/٣) |');
md.push('| --- | --- | --- | --- |');
for (const r of touched) md.push(line(r));
if (flagged.length) {
  md.push('');
  md.push('## بنوك لسه فوق ٤٠٪');
  md.push('');
  md.push('| البنك | mcq | قبل (٠/١/٢/٣) | بعد (٠/١/٢/٣) |');
  md.push('| --- | --- | --- | --- |');
  for (const r of flagged) md.push(line(r));
}
md.push('');
md.push('## كل البنوك بعد المعالجة');
md.push('');
md.push('| البنك | mcq | قبل (٠/١/٢/٣) | بعد (٠/١/٢/٣) |');
md.push('| --- | --- | --- | --- |');
for (const r of rows) md.push(line(r));
md.push('');
fs.writeFileSync(path.join(root, 'docs/position-bias-audit.md'), md.join('\n'), 'utf8');
console.log('total mcq', total.n, '| before', total.before.join('/'), '| after', total.after.join('/'));
console.log('touched', touched.length, '| still >40% untouched', flagged.length);
console.log('untouched still >40%:', flagged.map((r) => r.bankId + ' ' + pct(r.after.c, r.after.n) + '%').join(', ') || 'none');
const after40 = rows.filter((r) => pct(r.after.c, r.after.n) > 40);
console.log('all banks still >40% after:', after40.map((r) => r.bankId + ' ' + pct(r.after.c, r.after.n) + '% (' + r.after.n + ')').join(', ') || 'none');
