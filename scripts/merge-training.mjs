// دمج ملفات بنك التدريب: يتحقق من كل ملف مقابل البنك الحي، وبعدين يكتب ملف TS لكل بنك.
// الاستخدام:
//   node scripts/merge-training.mjs file1.json file2.json            # فحص بس
//   node scripts/merge-training.mjs --write file1.json file2.json    # فحص + كتابة
// الفحص: source=training · id جديد · اسم الدرس والصفحة مطابقين للبنك الحي · إجابة صح جوه الاختيارات.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const banksDir = path.join(root, 'src/data/banks');
const trainingDir = path.join(root, 'src/data/training');

const args = process.argv.slice(2);
const write = args.includes('--write');
const files = args.filter((a) => !a.startsWith('--'));

function loadBank(id) {
    const file = path.join(banksDir, id + '.ts');
    if (!fs.existsSync(file)) return null;
    const src = fs.readFileSync(file, 'utf8');
    const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
    const m = { exports: {} };
    new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
    return m.exports.bank || null;
}

function loadTrainingIds(skipBankIds) {
    const ids = new Set();
    if (!fs.existsSync(trainingDir)) return ids;
    for (const f of fs.readdirSync(trainingDir).filter((f) => f.endsWith('.ts') && f !== 'index.ts')) {
        // بنك بنعيد كتابته دلوقتي: نسخته القديمة مش بتتحسب كتكرار
        if (skipBankIds.has(f.replace('.ts', ''))) continue;
        const src = fs.readFileSync(path.join(trainingDir, f), 'utf8');
        for (const m of src.matchAll(/"id":\s*"((?:[^"\\]|\\.)*)"/g)) ids.add(m[1]);
    }
    return ids;
}

// أسماء الدروس المقبولة لكل بنك: المفتاح = unit||lesson، والقيمة = صفحة الدرس
function lessonIndex(bank) {
    const map = new Map();
    for (const q of bank.questions) {
        const key = (q.unit || '') + '||' + (q.lesson || '');
        if (!map.has(key)) map.set(key, q.page === undefined ? null : String(q.page));
    }
    return map;
}

// البنوك اللي جاية في الملفات: بنستبعد نسخها القديمة من فحص التكرار
const incomingBanks = new Set();
for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    const sets = Array.isArray(raw) ? raw : (raw.sets || [raw]);
    for (const set of sets) {
        const id = set.bankId || raw.bankId;
        if (id) incomingBanks.add(id);
    }
}
const trainingIds = loadTrainingIds(incomingBanks);
const perBank = new Map();
let problems = 0;

for (const file of files) {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    const sets = Array.isArray(raw) ? raw : (raw.sets || [raw]);
    for (const set of sets) {
        const bankId = set.bankId || raw.bankId;
        const bank = bankId ? loadBank(bankId) : null;
        if (!bank) { console.log('✗ ' + file + ': بنك غير موجود — ' + bankId); problems++; continue; }
        const lessons = lessonIndex(bank);
        const bankIds = new Set(bank.questions.map((q) => q.id));
        const questions = (set.questions || []).slice();
        let ok = 0;
        const bad = [];
        for (const q of questions) {
            const key = (q.unit || '') + '||' + (q.lesson || '');
            if (!lessons.has(key)) { bad.push(q.id + ': اسم درس مش مطابق'); continue; }
            if (q.source !== 'training') { bad.push(q.id + ': source مش training'); continue; }
            if (!Array.isArray(q.options) || q.options.length < 2) { bad.push(q.id + ': اختيارات ناقصة'); continue; }
            if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) { bad.push(q.id + ': رقم الإجابة غلط'); continue; }
            if (bankIds.has(q.id)) { bad.push(q.id + ': id موجود في بنك المنهج'); continue; }
            if (trainingIds.has(q.id)) { bad.push(q.id + ': id مكرر في بنك التدريب'); continue; }
            const bankPage = lessons.get(key);
            if (bankPage !== null && q.page !== undefined && String(q.page) !== bankPage) { bad.push(q.id + ': صفحة ' + q.page + ' بدل ' + bankPage); continue; }
            trainingIds.add(q.id);
            ok++;
        }
        if (bad.length) { problems += bad.length; console.log('✗ ' + file + ' — ' + bankId + ': ' + bad.length + ' مشكلة\n  ' + bad.slice(0, 12).join('\n  ')); }
        if (!perBank.has(bankId)) perBank.set(bankId, []);
        perBank.get(bankId).push({ bankId, unit: set.unit || '', questions });
        console.log('• ' + bankId + ' / ' + (set.unit || '—') + ': ' + ok + ' سؤال سليم من ' + questions.length);
    }
}

function writeIndex() {
    const names = fs.readdirSync(trainingDir).filter((f) => f.endsWith('.ts') && f !== 'index.ts').map((f) => f.replace('.ts', '')).sort();
    const imports = names.map((n, i) => "import { SETS as sets" + i + " } from './" + n + "';").join('\n');
    const spread = names.map((n, i) => '...sets' + i).join(', ');
    const body = [
        '// بنك التدريب: أسئلة مولّدة من كتاب الطالب، منفصلة تمامًا عن بنوك المنهج.',
        '// ملف لكل بنك، وده الفهرس اللي بيجمعهم. متعدّلش بإيدك — استخدم scripts/merge-training.mjs.',
        "import type { Question } from '../types';",
        imports,
        '',
        'export type TrainingSet = { bankId: string; unit: string; questions: Question[] };',
        '',
        'export const TRAINING_SETS: TrainingSet[] = [' + spread + '];',
        '',
        'export function trainingFor(bankId: string): TrainingSet[] {',
        '    return TRAINING_SETS.filter((set) => set.bankId === bankId);',
        '}',
        '',
        '// أسئلة التدريب لدرس واحد بعينه',
        'export function trainingQuestions(bankId: string, lessonKey: string | null): Question[] {',
        '    const all = trainingFor(bankId).flatMap((set) => set.questions);',
        '    if (!lessonKey) return all;',
        "    return all.filter((q) => `${q.unit || ''}||${q.lesson}` === lessonKey);",
        '}',
        '',
    ].join('\n');
    fs.writeFileSync(path.join(trainingDir, 'index.ts'), body, 'utf8');
    console.log('كتبت src/data/training/index.ts (' + names.length + ' بنك)');
}

if (!write) {
    console.log('\nفحص بس. للكتابة: --write');
} else {
    for (const [bankId, sets] of perBank) {
        const lines = [];
        lines.push('// بنك تدريب ' + bankId + ' — مولّد من كتاب الطالب ومتحقق منه. متعدّلش بإيدك.');
        lines.push("import type { TrainingSet } from './index';");
        lines.push('');
        lines.push('export const SETS: TrainingSet[] = [');
        for (const set of sets) {
            lines.push('    {');
            lines.push('        bankId: ' + JSON.stringify(set.bankId) + ',');
            lines.push('        unit: ' + JSON.stringify(set.unit) + ',');
            lines.push('        questions: [');
            for (const q of set.questions) lines.push('            ' + JSON.stringify(q) + ',');
            lines.push('        ],');
            lines.push('    },');
        }
        lines.push('];');
        lines.push('');
        fs.mkdirSync(trainingDir, { recursive: true });
        fs.writeFileSync(path.join(trainingDir, bankId + '.ts'), lines.join('\n'), 'utf8');
        console.log('كتبت src/data/training/' + bankId + '.ts');
    }
    writeIndex();
}
console.log('\n' + (problems ? problems + ' مشكلة محتاجة تصليح' : 'مفيش مشاكل في الملفات'));
process.exit(problems ? 1 : 0);
