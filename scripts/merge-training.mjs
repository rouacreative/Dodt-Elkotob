// دمج ملفات بنك التدريب: يتحقق من كل ملف مقابل البنك الحي، وبعدين يكتب ملف TS لكل بنك.
// الاستخدام:
//   node scripts/merge-training.mjs file1.json file2.json            # فحص بس
//   node scripts/merge-training.mjs --write file1.json file2.json    # فحص + كتابة
//
// سؤال التدريب بياخد `type`: mcq | tf | fill | match | order | essay (الغياب = mcq).
//   mcq:   options[] + answer رقم
//   tf:    answer boolean + fix اختياري (نص التصحيح)
//   fill:  answer نص + bank[] اختياري (إجابات بديلة)
//   match: pairs [[أ,ب], ...]
//   order: items[] + answer[] ترتيب المؤشرات
// الفحص: source=training · id جديد · اسم الدرس والصفحة مطابقين للبنك الحي · قواعد كل نوع.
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

const TYPES = new Set(['mcq', 'tf', 'fill', 'match', 'order', 'essay']);
// مفيش أسماء بديلة: الأنواع الخمسة الرسمية بس (mcq, tf, fill, match, order).
// أي اسم تاني بيترفض بدل ما يتطبّع بصمت.
const TYPE_ALIASES = {};
const normalizeType = (t) => { const v = String(t || 'mcq').trim().toLowerCase().replace(/[ -]/g, '_'); return TYPE_ALIASES[v] || v; };
const isFilled = (v) => typeof v === 'string' && v.trim() !== '';
// مقارنة أرقام الصفحات بغض النظر عن شكل الأرقام (٤٧ = 47)
const digitsOf = (v) => String(v === undefined || v === null ? '' : v).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^0-9]/g, '');

// قواعد كل نوع. بترجع رسالة المشكلة أو null.
function typeProblem(q) {
    const type = normalizeType(q.type);
    if (!TYPES.has(type)) return 'نوع غير معروف: ' + type;
    if (!isFilled(q.text)) return 'نص السؤال فاضي';
    if (type === 'mcq') {
        if (!Array.isArray(q.options) || q.options.length < 2) return 'اختيارات ناقصة';
        if (q.options.some((o) => !isFilled(o))) return 'اختيار فاضي';
        if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= q.options.length) return 'رقم الإجابة غلط';
        return null;
    }
    if (type === 'tf') {
        if (typeof q.answer !== 'boolean') return 'إجابة صح/خطأ لازم true/false';
        if (q.fix !== undefined && q.fix !== null && !isFilled(q.fix) && q.answer === false) return 'جملة غلط من غير تصحيح (fix)';
        return null;
    }
    if (type === 'fill') {
        if (!isFilled(q.answer)) return 'إجابة «أكمل» لازم نص';
        if (q.bank !== undefined && (!Array.isArray(q.bank) || q.bank.some((b) => !isFilled(b)))) return 'bank فيه عناصر فاضية';
        return null;
    }
    if (type === 'match') {
        if (!Array.isArray(q.pairs) || q.pairs.length < 2) return 'المطابقة محتاجة أزواج (٢ على الأقل)';
        for (const pair of q.pairs) {
            if (!Array.isArray(pair) || pair.length !== 2 || !isFilled(pair[0]) || !isFilled(pair[1])) return 'زوج مش سليم';
            // الطرفين ممكن يتكرروا: الكتاب فيه أكتر من عبارة لنفس المتحدث (customer مرتين)
            // وأكتر من وصف لنفس التصنيف (الإلحاد القديم مرتين). الواجهة بتفتح صف لكل زوج
            // وبتخزّن اختيار الطالب بترتيب الزوج، فالتكرار مش بيكسر حاجة.
        }
        return null;
    }
    if (type === 'essay') {
        if (!isFilled(q.modelAnswer) || q.modelAnswer.trim().length < 30) return 'المقالي محتاج نموذج إجابة (modelAnswer) كامل';
        return null;
    }
    // order
    if (!Array.isArray(q.items) || q.items.length < 2) return 'الترتيب محتاج عنصرين على الأقل';
    if (q.items.some((i) => !isFilled(i))) return 'عنصر فاضي في الترتيب';
    if (!Array.isArray(q.answer) || q.answer.length !== q.items.length) return 'answer لازم يكون ترتيب كل العناصر';
    const seen = new Set(q.answer);
    if (seen.size !== q.items.length || q.answer.some((i) => typeof i !== 'number' || i < 0 || i >= q.items.length)) return 'answer مش ترتيب صحيح للمؤشرات';
    return null;
}

// تحويل سؤال JSON لشكل السؤال الداخلي (mcq بيفضل على الحقول العادية، والباقي في training)
function toInternal(q, bankPage) {
    const type = normalizeType(q.type);
    const base = {
        id: q.id,
        unit: q.unit,
        lesson: q.lesson,
        page: bankPage !== null && bankPage !== undefined ? bankPage : q.page,
        level: q.level,
        topic: q.topic,
        text: q.text,
        explain: q.explain || '',
        source: 'training',
    };
    if (type === 'mcq') return { ...base, options: q.options, answer: q.answer };
    const noOptions = { ...base, options: [], answer: -1 };
    if (type === 'tf') return { ...noOptions, training: { type: 'tf', answer: q.answer, ...(isFilled(q.fix) ? { fix: q.fix } : {}) } };
    if (type === 'fill') return { ...noOptions, training: { type: 'fill', answer: q.answer, ...(Array.isArray(q.bank) && q.bank.length ? { bank: q.bank } : {}) } };
    if (type === 'match') return { ...noOptions, training: { type: 'match', pairs: q.pairs } };
    if (type === 'essay') return { ...noOptions, training: { type: 'essay', modelAnswer: String(q.modelAnswer).trim() } };
    return { ...noOptions, training: { type: 'order', items: q.items, answer: q.answer } };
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
        const byType = { mcq: 0, tf: 0, fill: 0, match: 0, order: 0, essay: 0 };
        const good = [];
        for (const q of questions) {
            const key = (q.unit || '') + '||' + (q.lesson || '');
            const problem = typeProblem(q);
            if (problem) { bad.push((q.id || 'بدون id') + ': ' + problem); continue; }
            if (!lessons.has(key)) { bad.push(q.id + ': اسم درس مش مطابق'); continue; }
            if (q.source !== 'training') { bad.push(q.id + ': source مش training'); continue; }
            if (bankIds.has(q.id)) { bad.push(q.id + ': id موجود في بنك المنهج'); continue; }
            if (trainingIds.has(q.id)) { bad.push(q.id + ': id مكرر في بنك التدريب'); continue; }
            const bankPage = lessons.get(key);
            if (bankPage !== null && q.page !== undefined && digitsOf(q.page) !== digitsOf(bankPage)) { bad.push(q.id + ': صفحة ' + q.page + ' بدل ' + bankPage); continue; }
            trainingIds.add(q.id);
            byType[normalizeType(q.type)]++;
            good.push(q);
            ok++;
        }
        // ملف فيه أي مشكلة مبيتدمجش خالص — مفيش كتابة نصّية
        if (bad.length) { problems += bad.length; console.log('✗ ' + file + ' — ' + bankId + ': ' + bad.length + ' مشكلة (الملف اترفض)\n  ' + bad.slice(0, 12).join('\n  ')); continue; }
        if (!perBank.has(bankId)) perBank.set(bankId, []);
        perBank.get(bankId).push({ bankId, unit: set.unit || '', questions: good.map((q) => toInternal(q, lessons.get((q.unit || '') + '||' + (q.lesson || '')))) });
        console.log('• ' + bankId + ' / ' + (set.unit || '—') + ': ' + ok + ' سؤال سليم من ' + questions.length
            + ' (mcq ' + byType.mcq + ' · tf ' + byType.tf + ' · fill ' + byType.fill + ' · match ' + byType.match + ' · order ' + byType.order + ' · essay ' + byType.essay + ')');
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
        // حماية: لو الملف موجود قبل كده، أسئلته القديمة بتفضل مكانها ومبتتمسحش.
        // وكل سؤال بيرجع لوحدته هو، مش بيتكرر في كل وحدات البنك.
        const target = path.join(trainingDir, bankId + '.ts');
        const keptByUnit = new Map();
        let keptTotal = 0;
        if (fs.existsSync(target)) {
            const oldSrc = fs.readFileSync(target, 'utf8');
            const newIds = new Set(sets.flatMap((s) => s.questions.map((q) => q.id)));
            for (const m of oldSrc.matchAll(/^\s*(\{"id":.*\}),?$/gm)) {
                let parsed = null;
                try { parsed = JSON.parse(m[1]); } catch { continue; }
                if (!parsed || !parsed.id || newIds.has(parsed.id)) continue;
                const unit = parsed.unit || '';
                if (!keptByUnit.has(unit)) keptByUnit.set(unit, []);
                keptByUnit.get(unit).push(m[1]);
                keptTotal += 1;
            }
        }
        // أي وحدة قديمة مالهاش مجموعة في التوليد الجديد: بنحط أسئلتها في أول مجموعة عشان مفيش سؤال يضيع.
        const placedUnits = new Set(sets.map((s) => s.unit || ''));
        const orphans = [];
        for (const [unit, rows] of keptByUnit) if (!placedUnits.has(unit)) orphans.push(...rows);
        const lines = [];
        lines.push('// بنك تدريب ' + bankId + ' — مولّد من كتاب الطالب ومتحقق منه. متعدّلش بإيدك.');
        lines.push("import type { TrainingSet } from './index';");
        lines.push('');
        const chunkSize = 400;
        let chunkIndex = 0;
        const emitChunks = (qs) => {
            const names = [];
            for (let i = 0; i < qs.length; i += chunkSize) {
                const name = 'Q' + (++chunkIndex);
                lines.push('const ' + name + ": TrainingSet['questions'] = [");
                for (const q of qs.slice(i, i + chunkSize)) lines.push('    ' + q + ',');
                lines.push('];');
                lines.push('');
                names.push(name);
            }
            return names;
        };
        // كل سؤال قديم بيرجع لوحدته هو (مش بيتكرر في كل وحدات البنك)، والتقسيم لـchunks بيفضل زي ما هو.
        const setChunks = sets.map((set) => emitChunks((keptByUnit.get(set.unit || '') || []).concat(set.questions.map((q) => JSON.stringify(q)))));
        const orphanUnit = orphans.length ? (Array.from(keptByUnit.keys()).filter((u) => !placedUnits.has(u))[0] || '') : '';
        const orphanChunks = orphans.length ? emitChunks(orphans) : [];
        const exprOf = (names) => names.length === 0 ? '[]' : names.length === 1 ? names[0] : '[' + names.map((n) => '...' + n).join(', ') + ']';
        lines.push('export const SETS: TrainingSet[] = [');
        sets.forEach((set, i) => {
            lines.push('    {');
            lines.push('        bankId: ' + JSON.stringify(set.bankId) + ',');
            lines.push('        unit: ' + JSON.stringify(set.unit) + ',');
            lines.push('        questions: ' + exprOf(setChunks[i]) + ',');
            lines.push('    },');
        });
        if (orphans.length) {
            // وحدة قديمة مالهاش مجموعة في التوليد الجديد: بنحفظها في مجموعة لوحدها بدل ما نرميها.
            lines.push('    {');
            lines.push('        bankId: ' + JSON.stringify(bankId) + ',');
            lines.push('        unit: ' + JSON.stringify(orphanUnit) + ',');
            lines.push('        questions: ' + exprOf(orphanChunks) + ',');
            lines.push('    },');
            console.log('تحذير: ' + bankId + ' — ' + orphans.length + ' سؤال في وحدة مش موجودة في التوليد الجديد (' + orphanUnit + ')، اتحفظوا في مجموعة لوحدهم');
        }
        lines.push('];');
        lines.push('');
        fs.mkdirSync(trainingDir, { recursive: true });
        fs.writeFileSync(target, lines.join('\n'), 'utf8');
        console.log('كتبت src/data/training/' + bankId + '.ts' + (keptTotal ? ' (+' + keptTotal + ' سؤال قديم محفوظ)' : ''));
    }
    writeIndex();
}
console.log('\n' + (problems ? problems + ' مشكلة محتاجة تصليح' : 'مفيش مشاكل في الملفات'));
process.exit(problems ? 1 : 0);
