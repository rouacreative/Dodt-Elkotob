// تقرير التغطية: بنوك التوقعات لكل صف + تغطية التدريب لكل بنك.
// الاستخدام:
//   node scripts/coverage-report.mjs            # طباعة
//   node scripts/coverage-report.mjs --write    # يكتب src/data/coverage.json (بيقراه الموقع)
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const write = process.argv.includes('--write');
const load = (p) => {
  const js = ts.transpileModule(fs.readFileSync(p, 'utf8'), { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
  const ex = m.exports;
  return ex.bank || { questions: (ex.SETS || []).flatMap((s) => s.questions || []) };
};

const dir = path.join(root, 'src/data/banks');
const banks = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts') && x !== 'index.ts' && x !== 'meta.ts')) {
  const b = load(path.join(dir, f));
  if (!b || !b.id) continue;
  banks.push({ id: b.id, kind: b.kind || 'curriculum', sourceBank: b.sourceBank || null, grade: b.grade || '', subject: b.subject || '', n: (b.questions || []).length });
}
const preds = new Map(banks.filter((b) => b.kind === 'predictions').map((b) => [b.sourceBank, b]));
const curriculum = banks.filter((b) => b.kind !== 'predictions');
const byGrade = new Map();
for (const b of curriculum) {
  if (!byGrade.has(b.grade)) byGrade.set(b.grade, { grade: b.grade, banks: 0, withPredictions: 0, questions: 0, missing: [] });
  const g = byGrade.get(b.grade);
  g.banks++;
  g.questions += b.n;
  if (preds.has(b.id)) g.withPredictions++;
  else g.missing.push({ subject: b.subject, bankId: b.id, questions: b.n });
}
const grades = [...byGrade.values()].map((g) => ({ ...g, missingCount: g.missing.length })).sort((a, b) => a.missingCount - b.missingCount || b.banks - a.banks);

// تغطية التدريب لكل بنك تدريب
const tdir = path.join(root, 'src/data/training');
const training = [];
for (const f of fs.readdirSync(tdir).filter((x) => x.endsWith('.ts') && x !== 'index.ts')) {
  const bankId = f.replace('.ts', '');
  const t = load(path.join(tdir, f));
  const tq = t.questions || [];
  const curFile = path.join(dir, bankId + '.ts');
  const curLessons = fs.existsSync(curFile) ? [...new Set((load(curFile).questions || []).map((q) => q.lesson))] : [];
  const withTraining = new Set(tq.map((q) => q.lesson));
  const missingLessons = curLessons.filter((l) => !withTraining.has(l));
  training.push({
    bankId,
    questions: tq.length,
    lessonsInBank: curLessons.length,
    lessonsWithTraining: curLessons.length - missingLessons.length,
    missingLessons,
  });
}

const out = {
  generatedAt: new Date().toISOString(),
  totals: {
    curriculumBanks: curriculum.length,
    curriculumQuestions: curriculum.reduce((n, b) => n + b.n, 0),
    predictionBanks: banks.length - curriculum.length,
    trainingBanks: training.length,
    trainingQuestions: training.reduce((n, t) => n + t.questions, 0),
  },
  grades,
  training,
};

console.log('=== بنوك المنهج: ' + out.totals.curriculumBanks + ' · فيها توقعات: ' + (out.totals.curriculumBanks - grades.reduce((n, g) => n + g.missingCount, 0)) + ' · ناقصة: ' + grades.reduce((n, g) => n + g.missingCount, 0));
for (const g of grades) {
  console.log(g.grade + ': ' + g.withPredictions + '/' + g.banks + ' عندها توقعات · ' + g.questions + ' سؤال · ناقص ' + g.missingCount);
  if (g.missingCount) console.log('   ' + g.missing.map((m) => m.subject + ' (' + m.bankId + ', ' + m.questions + ')').join(' | '));
}
for (const t of training) {
  console.log('تدريب ' + t.bankId + ': ' + t.questions + ' سؤال · دروس ' + t.lessonsWithTraining + '/' + t.lessonsInBank);
  if (t.missingLessons.length) console.log('   بدون تدريب: ' + t.missingLessons.join(' | '));
}
if (write) {
  const target = path.join(root, 'src/data/coverage.json');
  fs.writeFileSync(target, JSON.stringify(out, null, 2) + '\n', 'utf8');
  console.log('wrote ' + target);
}
