// يولّد فهارس التحميل للتدريب والأوراق، عشان بياناتهم ماتتحمّلش مع أول صفحة.
// بيقرا كل ملف لوحده ويطلع:
//   src/data/training/meta.ts — وصف خفيف لكل بنك + loader لملفه
//   src/data/papers/meta.ts   — وصف خفيف لكل ورقة + loader لملفها
// الاستخدام: node scripts/gen-data-meta.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rel = (p) => `./${p.replace(/\\/g, '/').replace(/^\.\//, '')}`;

function evalTs(file, stubs = {}) {
  const source = fs.readFileSync(file, 'utf8');
  const { code } = esbuild.transformSync(source, { loader: 'ts', format: 'cjs', target: 'node18' });
  const mod = { exports: {} };
  const req = (id) => {
    if (stubs[id] !== undefined) return stubs[id];
    if (/\.(png|jpg|jpeg|svg|webp)$/.test(id)) return id;
    throw new Error(`import غير متوقع في ${path.basename(file)}: ${id}`);
  };
  new Function('exports', 'module', 'require', code)(mod.exports, mod, req);
  return mod.exports;
}

// ===== التدريب =====
const trainingDir = path.join(root, 'src/data/training');
const trainingFiles = fs.readdirSync(trainingDir).filter((f) => f.endsWith('.ts') && f !== 'index.ts' && f !== 'meta.ts');
const banks = new Map();
// بنك واحد ممكن يكون موزّع على أكتر من ملف، فبنجمعهم تحت نفس المعرّف.
const trainingFilesByBank = new Map();
for (const file of trainingFiles) {
  const mod = evalTs(path.join(trainingDir, file));
  const sets = mod.SETS;
  if (!Array.isArray(sets) || !sets.length) throw new Error(`ملف تدريب بلا SETS: ${file}`);
  const ids = new Set(sets.map((s) => s.bankId));
  if (ids.size !== 1) throw new Error(`ملف تدريب فيه أكتر من بنك (${[...ids].join(', ')}): ${file}`);
  const bankId = [...ids][0];
  const row = banks.get(bankId) || { bankId, unit: sets[0].unit || '', count: 0, predictions: 0, lessons: new Map(), hasPredictions: false, hasBook: false };
  for (const set of sets) {
    for (const q of set.questions || []) {
      const key = `${q.unit || ''}||${q.lesson || ''}`;
      const lesson = row.lessons.get(key) || { key, unit: q.unit || set.unit || '', lesson: q.lesson || '', count: 0 };
      lesson.count += 1;
      row.lessons.set(key, lesson);
      row.count += 1;
      if (q.source === 'predictions') { row.hasPredictions = true; row.predictions += 1; } else row.hasBook = true;
    }
  }
  banks.set(bankId, row);
  const list = trainingFilesByBank.get(bankId) || [];
  list.push(rel(`./${file.replace(/\.ts$/, '')}`));
  trainingFilesByBank.set(bankId, list);
}
const trainingMetaSrc = `// مولّد من scripts/gen-data-meta.mjs — متعدّلش بإيدك.
// وصف خفيف لكل بنك تدريب (بيتحمّل مع الموقع) + loader لملف البنك (بيتحمّل وقت الحاجة).
import type { TrainingSet } from './index';

export type TrainingLessonMeta = { key: string; unit: string; lesson: string; count: number };
export type TrainingBankMeta = {
    bankId: string;
    unit: string;
    count: number;
    predictions: number;
    hasPredictions: boolean;
    hasBook: boolean;
    lessons: TrainingLessonMeta[];
};

export const TRAINING_META: Record<string, TrainingBankMeta> = {
${[...banks.values()].map((row) => `    ${JSON.stringify(row.bankId)}: ${JSON.stringify({ bankId: row.bankId, unit: row.unit, count: row.count, hasPredictions: row.hasPredictions, hasBook: row.hasBook, predictions: row.predictions, lessons: [...row.lessons.values()] })},`).join('\n')}
};

export const trainingLoaders: Record<string, () => Promise<TrainingSet[]>> = {
${[...trainingFilesByBank.entries()].map(([id, files]) => files.length === 1
    ? `    ${JSON.stringify(id)}: () => import('${files[0]}').then((m) => m.SETS),`
    : `    ${JSON.stringify(id)}: () => Promise.all([${files.map((f) => `import('${f}')`).join(', ')}]).then((mods) => mods.flatMap((m) => m.SETS)),`).join('\n')}
};
`;
fs.writeFileSync(path.join(trainingDir, 'meta.ts'), trainingMetaSrc);

// ===== الأوراق =====
const papersDir = path.join(root, 'src/data/papers');
// ترتيب الأوراق في القوايم محفوظ في order.json (اتولّد من ترتيب الاستيراد الأصلي)،
// عشان المولّد مايعتمدش على index.ts اللي هو نفسه بيولّده.
const order = JSON.parse(fs.readFileSync(path.join(papersDir, 'order.json'), 'utf8'));
const known = new Set(order);
const extra = fs.readdirSync(papersDir)
    .filter((f) => f.endsWith('.ts') && !['index.ts', 'meta.ts', 'examInfo.ts', 'order.json'].includes(f))
    .map((f) => f.replace(/\.ts$/, ''))
    .filter((f) => !known.has(f));
if (extra.length) console.warn(`أوراق مش في order.json وهتتضاف في الآخر: ${extra.join(', ')}`);
const importRows = [...order, ...extra].map((slug) => ({ from: `./${slug}` }));
const { PAPER_HEADERS } = evalTs(path.join(papersDir, 'examInfo.ts'));
const paperMeta = [];
const paperLoaders = [];
const seenIds = new Set();
const dupes = [];
for (const row of importRows) {
  const mod = evalTs(path.join(papersDir, `${row.from.replace(/^\.\//, '')}.ts`));
  const paper = mod.paper;
  if (!paper || !paper.id) throw new Error(`ورقة بلا id: ${row.from}`);
  // ملفين بنفس معرّف الورقة: الأول بس هو اللي بيتحمّل، والباقي بنبلّغ عنه.
  if (seenIds.has(paper.id)) { dupes.push(`${paper.id} (${row.from})`); continue; }
  seenIds.add(paper.id);
  const header = PAPER_HEADERS[paper.id] || {};
  const merged = { ...paper, ...header };
  paperMeta.push({
    id: merged.id,
    title: merged.title,
    subject: merged.subject,
    year: merged.year,
    kind: merged.kind || 'ministry',
    minutes: merged.minutes ?? null,
    sourceUrl: merged.sourceUrl || null,
    skipped: merged.skipped || null,
    note: merged.note || null,
    sections: (merged.sections || []).map((sec) => ({ title: sec.title, marks: sec.marks ?? null })),
    totalMarks: merged.totalMarks ?? null,
    document: merged.document ? true : false,
    questionCount: (merged.questions || []).length,
    // نفس حساب paperMarks وpaperEstimateMinutes في lib/quiz.ts، محسوب هنا مرة واحدة
    marks: (merged.questions || []).reduce((sum, q) => sum + (q.scored === false ? 0 : (q.marks === undefined ? 1 : q.marks)), 0),
    estimateMinutes: (() => {
        const list = merged.questions || [];
        const open = list.filter((q) => (q.options || []).length === 0).length;
        const mcq = list.length - open;
        return Math.min(180, Math.max(15, Math.round((mcq * 1.5 + open * 10) / 5) * 5));
    })(),
  });
  paperLoaders.push([merged.id, rel(row.from)]);
}
const papersMetaSrc = `// مولّد من scripts/gen-data-meta.mjs — متعدّلش بإيدك.
// وصف خفيف لكل ورقة امتحان (بيتحمّل مع الموقع) + loader لملف الورقة بأسئلتها وصورها.
import type { ModelPaper } from '../types';

export type PaperSectionMeta = { title: string; marks: number | null };
export type PaperMeta = {
    id: string;
    title: string;
    subject: string;
    year: string;
    kind: 'ministry' | 'ours';
    minutes: number | null;
    sourceUrl: string | null;
    skipped: string | null;
    note: string | null;
    sections: PaperSectionMeta[];
    totalMarks: number | null;
    document: boolean;
    questionCount: number;
    marks: number;
    estimateMinutes: number;
};

export const PAPER_META: PaperMeta[] = ${JSON.stringify(paperMeta, null, 4)};

export const paperLoaders: Record<string, () => Promise<{ paper: ModelPaper; images: Record<string, string> }>> = {
${paperLoaders.map(([id, from]) => `    ${JSON.stringify(id)}: () => import('${from}').then((m) => ({ paper: m.paper, images: (m as { images?: Record<string, string> }).images || {} })),`).join('\n')}
};
`;
fs.writeFileSync(path.join(papersDir, 'meta.ts'), papersMetaSrc);
console.log(`training banks: ${banks.size}, files: ${trainingFiles.length}`);
console.log(`papers: ${paperMeta.length}, loaders: ${paperLoaders.length}`);
if (dupes.length) console.warn(`أوراق مكرّرة المعرّف اتخطّت: ${dupes.length}\n  ${dupes.join('\n  ')}`);
