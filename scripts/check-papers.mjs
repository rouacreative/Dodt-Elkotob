// فحص الأوراق قبل النشر: كل سؤال اختيار من متعدد لازم تكون له إجابة صح محددة.
// الأسئلة اللي مصدرها مش محدد إجابة (الأوراق القديمة) مسجّلة في baseline،
// وأي ورقة جديدة فيها سؤال من غير إجابة بتوقف الفحص.
//   node scripts/check-papers.mjs          فحص
//   node scripts/check-papers.mjs --update يحدّث الـbaseline (بعد مراجعة بشرية بس)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src/data/papers');
const baselinePath = path.join(root, 'scripts/papers-unscored-baseline.json');
const update = process.argv.includes('--update');

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.ts') && f !== 'index.ts' && f !== 'examInfo.ts');

const load = (file) => {
    const source = fs.readFileSync(path.join(dir, file), 'utf8');
    const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
    const exports = {};
    new Function('exports', 'module', 'require', js)(exports, { exports }, () => ({}));
    return exports.paper;
};

const unscoredByPaper = {};
const problems = [];
let papers = 0;
let questions = 0;

for (const file of files) {
    let paper;
    try {
        paper = load(file);
    } catch (error) {
        problems.push(`${file}: الملف مش بيتقرأ (${error.message})`);
        continue;
    }
    if (!paper) continue;
    papers += 1;
    let unscored = 0;
    for (const question of paper.questions || []) {
        questions += 1;
        if (question.type === 'open') {
            if (!String(question.modelAnswer || '').trim()) {
                problems.push(`${file} س${question.n}: سؤال مقالي بلا إجابة نموذجية`);
            }
            continue;
        }
        const options = question.options || [];
        const answer = question.answer;
        const hasAnswer = typeof answer === 'number' && Number.isInteger(answer) && answer >= 0 && answer < options.length && options.length >= 2;
        if (hasAnswer) continue;
        unscored += 1;
        if (!String(question.why || '').trim()) problems.push(`${file} س${question.n}: اختيار من متعدد بلا إجابة ومن غير سبب مكتوب`);
    }
    if (unscored) unscoredByPaper[paper.id || file] = unscored;
}

const baseline = fs.existsSync(baselinePath) ? JSON.parse(fs.readFileSync(baselinePath, 'utf8')) : {};

if (update) {
    fs.writeFileSync(baselinePath, JSON.stringify(unscoredByPaper, null, 2) + '\n', 'utf8');
    console.log(`اتحدّث الـbaseline: ${Object.keys(unscoredByPaper).length} ورقة فيها أسئلة مش محسوبة.`);
    process.exit(0);
}

for (const [id, count] of Object.entries(unscoredByPaper)) {
    const allowed = baseline[id];
    if (allowed === undefined) {
        problems.push(`${id}: فيها ${count} سؤال اختيار من متعدد بلا إجابة صح، والورقة دي مش في قائمة الأوراق القديمة — لازم تتشال أو تتحدد إجابتها قبل النشر`);
    } else if (count > allowed) {
        problems.push(`${id}: عدد الأسئلة اللي بلا إجابة زاد من ${allowed} لـ${count}`);
    }
}

console.log(`أوراق: ${papers} · أسئلة: ${questions} · أوراق فيها أسئلة مش محسوبة (قديمة): ${Object.keys(unscoredByPaper).length}`);
if (problems.length) {
    console.error('مشاكل:');
    for (const problem of problems) console.error(' - ' + problem);
    process.exit(1);
}
console.log('كل ورقة سليمة: كل سؤال اختيار من متعدد له إجابة صح، أو مسجّل في قائمة القديم بسبب مكتوب.');
