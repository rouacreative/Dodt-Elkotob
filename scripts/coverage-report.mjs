import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const load = (p) => {
  const js = ts.transpileModule(fs.readFileSync(p, 'utf8'), { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
  const ex = m.exports;
  return ex.bank || { questions: (ex.SETS || []).flatMap((s) => s.questions || []) };
};

// بنوك المنهج والتوقعات
const banks = [];
const dir = path.join(root, 'src/data/banks');
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts') && x !== 'index.ts' && x !== 'meta.ts')) {
  const b = load(path.join(dir, f));
  if (!b || !b.id) continue;
  banks.push({ id: b.id, kind: b.kind || 'curriculum', sourceBank: b.sourceBank || null, grade: b.grade || '', subject: b.subject || '', n: (b.questions || []).length });
}
const preds = new Map(banks.filter((b) => b.kind === 'predictions').map((b) => [b.sourceBank, b]));
const curriculum = banks.filter((b) => b.kind !== 'predictions');
const missing = curriculum.filter((b) => !preds.has(b.id));
const byGrade = new Map();
for (const b of curriculum) {
  if (!byGrade.has(b.grade)) byGrade.set(b.grade, { total: 0, withPred: 0, missing: [], qs: 0 });
  const g = byGrade.get(b.grade);
  g.total++;
  g.qs += b.n;
  if (preds.has(b.id)) g.withPred++;
  else g.missing.push(b.subject + ' (' + b.id + ', ' + b.n + ')');
}
console.log('=== بنوك المنهج: ' + curriculum.length + ' · فيها توقعات: ' + (curriculum.length - missing.length) + ' · ناقصة: ' + missing.length);
for (const [grade, g] of [...byGrade.entries()].sort((a, b) => b[1].missing.length - a[1].missing.length)) {
  console.log(grade + ': ' + g.withPred + '/' + g.total + ' عندها توقعات · ' + g.qs + ' سؤال');
  if (g.missing.length) console.log('   ناقص: ' + g.missing.join(' | '));
}

// تغطية ar3s: دروس المنهج اللي مالها أسئلة تدريب
const cur = load(path.join(dir, 'ar3s-t1.ts'));
const tr = load(path.join(root, 'src/data/training/ar3s-t1.ts'));
const trLessons = new Set(tr.questions.map((q) => q.lesson));
const curLessons = [...new Set(cur.questions.map((q) => q.lesson))];
const noTraining = curLessons.filter((l) => !trLessons.has(l));
const trCount = {};
for (const q of tr.questions) trCount[q.lesson] = (trCount[q.lesson] || 0) + 1;
console.log('\n=== ar3s-t1: دروس المنهج ' + curLessons.length + ' · دروس عندها تدريب ' + (curLessons.length - noTraining.length) + ' · من غير تدريب ' + noTraining.length);
for (const l of noTraining) console.log('   بدون تدريب: ' + l);
const thin = Object.entries(trCount).filter(([, n]) => n < 15).sort((a, b) => a[1] - b[1]);
console.log('دروس تدريب أقل من ١٥ سؤال: ' + thin.length + (thin.length ? ' → ' + thin.slice(0, 12).map(([l, n]) => l + ': ' + n).join(' | ') : ''));
