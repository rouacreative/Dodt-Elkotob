// فحص آلي لبنوك الأسئلة — بيكشف المخالفات وبيوقف البناء، ومصلحش أي سؤال.
// بيتشغّل يدويًا: npm run check:banks — ولسه مش مربوط بالبناء (prebuild) لحد ما المخالفات تتصفّر.
// بنك واحد بس: node scripts/check-banks.mjs --bank=christ3s-t1
// خرج JSON: node scripts/check-banks.mjs --json
//
// الفحوصات اللي بتوقف البناء:
// ١. كل سؤال ٤ اختيارات بالظبط، مفيش اختيار فاضي، ومفيش اختيارين متطابقين بالحرف.
// ٢. مؤشر الإجابة رقم صحيح من ٠ لـ ٣.
// ٣. الشرح موجود وأطول من ١٠ حروف.
// ٤. مفيش اختيار من نوع «كل ما سبق» / «لا شيء مما سبق».
// ٥. مفيش id مكرر جوه نفس البنك.
// ٦. مفيش نص سؤال + نفس الاختيارات الأربعة بالحرف متكرر مرتين في نفس البنك.
// ٧. لو البنك بيحط رقم صفحة الكتاب في الشرح، فكل الشروح لازم يكون فيها رقم صفحة.
// ٩. قيمة page (لو موجودة) رقم صافي أو مدى أرقام، من غير «ص» ولا «p.» ولا فاضية.
// ٨. ترتيب الاختيارات في المطبوع (نفس دالة الطباعة) ما يطلعش بأكتر من ٤٠٪ من الإجابات على خيار واحد.
//
// تحذيرات (بتتطبع وبتتعد، ومش بتوقف البناء):
// ١١ / تشكيل-وتطويل: اختيارين متطابقين بعد شيل التشكيل والتطويل بس. في بنوك النحو والصرف ده
//     مش خطأ: «مَفْعِل» و«مَفْعَل» و«حـ» و«ـح» اختيارات مختلفة فعلاً، والتشكيل هو الفرق نفسه.
// ١١ / امتداد-في-الـid: الـid فيه امتداد ملف جوه الاسم (زي «christ3s-t1-u1-u1-e577c319.json-29»).
//     مشكلة تجميلية: الـrename بيفصل مسودات الطلبة المحفوظة في المتصفح، فبتتحل في وقت هادي.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { printOrders, PRINT_CAP } from '../src/lib/print-order.mjs';

let ts;
try {
    ts = (await import('typescript')).default;
} catch {
    console.error('فحص البنوك محتاج حزمة typescript — شغّل npm install الأول.');
    process.exit(2);
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banksDir = path.join(root, 'src', 'data', 'banks');
const SKIP = new Set(['index.ts', 'meta.ts']);
const LIMIT_PER_BANK = 8;

// نسبة أسئلة البنك اللي لازم يكون فيها رقم صفحة عشان نعتبر إن البنك «بيحط رقم الصفحة».
// ٠.٩ = البنوك الملتزمة بالنمط تقريبًا. لو عايز الفحص ٧ أوسع، نزّلها لـ٠.٥.
const PAGE_PATTERN_SHARE = 0.9;
// لو خليتها true، الفرق في التشكيل/التطويل بس يبقى مخالفة بتوقف البناء (زي ما هي في بنوك النحو).
const MARKS_DIFF_IS_ERROR = false;

const CHECK_NAMES = {
    0: 'الملف/البنك',
    1: 'الاختيارات',
    2: 'مؤشر الإجابة',
    3: 'الشرح',
    4: 'كل ما سبق / لا شيء مما سبق',
    5: 'id مكرر',
    6: 'سؤال مكرر',
    7: 'رقم الصفحة',
    8: 'توزيع الإجابة في المطبوع',
    9: 'قيمة page مش رقم صافي',
    10: 'id مشترك بين بنكين',
    11: 'تحذير',
};
const WARNING_NAMES = {
    'marks-diff': 'اختيارين متطابقين بعد شيل التشكيل/التطويل بس',
    'id-extension': 'id فيه امتداد ملف جوه الاسم',
};

const args = process.argv.slice(2);
const onlyBank = (args.find((arg) => arg.startsWith('--bank=')) || '').split('=')[1] || '';
const asJson = args.includes('--json');

// التشكيل والتطويل بس — بيتشالوا للمقارنة التحذيرية.
const MARKS = /[\u0610-\u061A\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g;
const stripMarks = (value) => String(value ?? '').replace(MARKS, '').replace(/\s+/g, ' ').trim();
const clean = (value) => String(value ?? '').trim();
const sameText = (value) => clean(value).replace(/\s+/g, ' ');

// رقم صفحة في الشرح: «(ص٢٩).» أو «ص١٠٣» أو «(ص ٨-٩)» أو «(ص٨٥ و٨٧)» أو «(ص ٤، ٥)»
const PAGE_ANYWHERE = /ص\s*[٠-٩0-9]/;
// امتداد ملف جوه الـid — «.json» اللي جوه نص الاسم أو أي امتداد تاني
const FILE_EXTENSION = /\.(json|js|mjs|cjs|ts|tsx|jsx|pdf|docx?|xlsx?|pptx?|csv|txt|png|jpe?g|gif|svg|html?|zip|rar|mp4|mp3|heic)(?![a-z0-9])/i;
const PREVIOUS_PATTERNS = [
    /كل\s+ما\s+سبق/,
    /كل\s+مما\s+سبق/,
    /لا\s+شي\s*ء?\s+مما\s+سبق/,
    /لا\s+شئ\s+مما\s+سبق/,
];

function loadBank(file) {
    const source = fs.readFileSync(path.join(banksDir, file), 'utf8');
    const js = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
    }).outputText;
    const exports = {};
    new Function('exports', 'module', 'require', js)(exports, { exports }, () => ({}));
    return exports.bank;
}

function checkBank(bank) {
    const problems = [];
    const warnings = [];
    const questions = Array.isArray(bank?.questions) ? bank.questions : null;
    if (!questions) {
        problems.push({ code: 0, where: 'البنك', msg: 'مفيش مصفوفة questions' });
        return { problems, warnings, total: 0, usesPagePattern: false };
    }
    if (questions.length === 0) {
        problems.push({ code: 0, where: 'البنك', msg: 'البنك فاضي من الأسئلة' });
    }

    // الفحص ٧: هل البنك أصلاً بيحط رقم الصفحة في الشرح؟
    const withPage = questions.filter((question) => PAGE_ANYWHERE.test(clean(question?.explain))).length;
    const usesPagePattern = questions.length >= 4 && withPage / questions.length >= PAGE_PATTERN_SHARE;

    const seenIds = new Map();
    const seenQuestions = new Map();

    questions.forEach((question, index) => {
        const id = clean(question?.id);
        const label = 'سؤال ' + (index + 1) + ' (' + (id || 'بدون id') + ')';
        const options = Array.isArray(question?.options) ? question.options : [];

        // ١ — الاختيارات
        if (options.length !== 4) {
            problems.push({ code: 1, index: index + 1, id, where: label, msg: 'عدد الاختيارات ' + options.length + ' مش ٤' });
        }
        options.forEach((option, optionIndex) => {
            if (clean(option) === '') {
                problems.push({ code: 1, index: index + 1, id, where: label, msg: 'اختيار رقم ' + (optionIndex + 1) + ' فاضي' });
            }
        });
        for (let i = 0; i < options.length; i += 1) {
            for (let j = i + 1; j < options.length; j += 1) {
                const first = sameText(options[i]);
                const second = sameText(options[j]);
                if (first !== '' && first === second) {
                    problems.push({
                        code: 1,
                        where: label,
                        msg: 'اختيارين متطابقين (اختيار ' + (i + 1) + ' واختيار ' + (j + 1) + '): «' + clean(options[i]) + '»',
                    });
                    continue;
                }
                const marksFirst = stripMarks(options[i]);
                if (marksFirst !== '' && marksFirst === stripMarks(options[j])) {
                    const entry = {
                        code: 11,
                        sub: 'marks-diff',
                        index: index + 1,
                        id,
                        where: label,
                        msg: 'الاختيارين متطابقين بعد شيل التشكيل/التطويل (اختيار ' + (i + 1) + ' واختيار ' + (j + 1) + '): «' + clean(options[i]) + '» / «' + clean(options[j]) + '»',
                    };
                    if (MARKS_DIFF_IS_ERROR) problems.push(entry);
                    else warnings.push(entry);
                }
            }
        }

        // ٢ — مؤشر الإجابة
        const answer = question?.answer;
        if (!Number.isInteger(answer) || answer < 0 || answer > 3) {
            problems.push({ code: 2, index: index + 1, id, where: label, msg: 'مؤشر الإجابة ' + JSON.stringify(answer ?? null) + ' مش رقم صحيح من ٠ لـ ٣' });
        }

        // ٣ — الشرح
        const explain = clean(question?.explain);
        if (!explain) {
            problems.push({ code: 3, index: index + 1, id, where: label, msg: 'الشرح فاضي' });
        } else if (explain.length <= 10) {
            problems.push({ code: 3, index: index + 1, id, where: label, msg: 'الشرح أقصر من ١١ حرف: «' + explain + '»' });
        }

        // ٤ — «كل ما سبق» / «لا شيء مما سبق»
        options.forEach((option) => {
            const stripped = stripMarks(option);
            if (PREVIOUS_PATTERNS.some((pattern) => pattern.test(stripped))) {
                problems.push({ code: 4, index: index + 1, id, where: label, msg: 'اختيار من نوع «كل ما سبق / لا شيء مما سبق»: «' + clean(option) + '»' });
            }
        });

        // ٥ — id مكرر جوه البنك
        if (!id) {
            problems.push({ code: 5, index: index + 1, id, where: label, msg: 'مفيش id' });
        } else if (seenIds.has(id)) {
            problems.push({ code: 5, index: index + 1, id, where: label, msg: 'id مكرر جوه البنك (نفس id سؤال ' + seenIds.get(id) + ')' });
        } else {
            seenIds.set(id, index + 1);
        }

        // تحذير — id فيه امتداد ملف جوه الاسم
        const extension = id.match(FILE_EXTENSION);
        if (id && extension) {
            warnings.push({ code: 11, sub: 'id-extension', index: index + 1, id, where: label, msg: 'الـid فيه امتداد ملف جوه الاسم: «' + extension[0] + '»' });
        }

        // ٩ — قيمة page لازم تكون رقم صافي (٧ أو 7) أو مدى (٤٩-٥٠)، من غير «ص» ولا «p.» ولا فاضية.
        if (question?.page !== undefined && !/^[0-9\u0660-\u0669]+([-\u2013][0-9\u0660-\u0669]+)?$/.test(String(question.page).trim())) {
            problems.push({ code: 9, index: index + 1, id, where: label, msg: 'قيمة page مش رقم صافي: «' + String(question.page) + '»' });
        }

        // ٦ — نفس النص ونفس الاختيارات الأربعة بالحرف
        const text = sameText(question?.text);
        if (text) {
            const key = text + '\u0001' + options.map(sameText).join('\u0001');
            if (seenQuestions.has(key)) {
                problems.push({ code: 6, index: index + 1, id, where: label, msg: 'نفس نص السؤال ونفس الاختيارات الأربعة مكرر (زي سؤال ' + seenQuestions.get(key) + ')' });
            } else {
                seenQuestions.set(key, index + 1);
            }
        }

        // ٧ — رقم الصفحة في الشرح
        if (usesPagePattern && explain && !PAGE_ANYWHERE.test(explain)) {
            problems.push({ code: 7, index: index + 1, id, where: label, msg: 'البنك بيحط رقم صفحة الكتاب في الشرح، والشرح ده مفيهوش رقم صفحة' });
        }
    });

    // ٨ — توزيع الإجابة في المطبوع: بنعيد نفس الترتيب اللي شاشات الطباعة بتعمله
    const printed = printOrders(questions.map((question) => ({
        key: sameText(question?.text),
        options: Array.isArray(question?.options) ? question.options : [],
        answer: question?.answer,
    })));
    if (printed.length >= 5) {
        const tally = [0, 0, 0, 0];
        let counted = 0;
        printed.forEach((row) => {
            if (Number.isInteger(row.answer) && row.answer >= 0 && row.answer < 4) {
                tally[row.answer] += 1;
                counted += 1;
            }
        });
        const worst = Math.max(...tally);
        if (counted >= 5 && worst / counted > PRINT_CAP) {
            problems.push({
                code: 8,
                where: 'البنك',
                msg: 'المطبوع بيطلع فيه ' + Math.round((worst / counted) * 100) + '٪ من الإجابات على خيار واحد (التوزيع: ' + tally.join(' / ') + ')',
            });
        }
    }

    return { problems, warnings, total: questions.length, usesPagePattern };
}

const files = fs
    .readdirSync(banksDir)
    .filter((name) => name.endsWith('.ts') && !SKIP.has(name))
    .sort();
const targets = onlyBank ? files.filter((name) => path.basename(name, '.ts') === onlyBank) : files;

if (onlyBank && targets.length === 0) {
    console.error('مفيش بنك بالاسم ده: ' + onlyBank);
    process.exit(2);
}

const banks = [];
const bankTotals = new Map();
const idOwner = new Map();
const byCode = {};
const warningsByCode = {};
const warningsBySub = {};
let totalQuestions = 0;
let totalProblems = 0;
let totalWarnings = 0;

for (const file of targets) {
    const bankId = path.basename(file, '.ts');
    let loaded;
    try {
        loaded = loadBank(file);
    } catch (error) {
        totalProblems += 1;
        byCode[0] = (byCode[0] || 0) + 1;
        banks.push({
            bankId,
            total: 0,
            usesPagePattern: false,
            problems: [{ code: 0, where: 'الملف', msg: 'الملف مش بيتقرأ: ' + (error && error.message ? error.message : String(error)) }],
            warnings: [],
        });
        continue;
    }
    const result = checkBank(loaded);
    bankTotals.set(bankId, result.total);
    for (const question of loaded.questions) {
        const key = clean(question.id);
        if (!key) continue;
        if (!idOwner.has(key)) idOwner.set(key, []);
        idOwner.get(key).push(bankId);
    }
    totalQuestions += result.total;
    totalProblems += result.problems.length;
    totalWarnings += result.warnings.length;
    for (const problem of result.problems) {
        byCode[problem.code] = (byCode[problem.code] || 0) + 1;
    }
    for (const warning of result.warnings) {
        warningsByCode[warning.code] = (warningsByCode[warning.code] || 0) + 1;
        warningsBySub[warning.sub] = (warningsBySub[warning.sub] || 0) + 1;
    }
    if (result.problems.length > 0 || result.warnings.length > 0) {
        banks.push({ bankId, ...result });
    }
}

// ١٠) نفس الـid في أكتر من بنك: الصور والتقدم والملفات بتتمسك بالـid، فالتكرار بيلخبطهم.
for (const [sharedId, owners] of [...idOwner].filter(([, list]) => list.length > 1)) {
    for (const ownerBank of owners) {
        let entry = banks.find((bank) => bank.bankId === ownerBank);
        if (!entry) {
            entry = { bankId: ownerBank, total: bankTotals.get(ownerBank) || 0, usesPagePattern: false, problems: [], warnings: [] };
            banks.push(entry);
        }
        entry.problems.push({
            code: 10,
            where: sharedId,
            msg: 'الـid ده موجود كمان في: ' + owners.filter((name) => name !== ownerBank).join('، '),
        });
        totalProblems += 1;
        byCode[10] = (byCode[10] || 0) + 1;
    }
}

const failedBanks = banks.filter((bank) => bank.problems.length > 0).length;
const totals = {
    banks: targets.length,
    questions: totalQuestions,
    problems: totalProblems,
    banksWithProblems: failedBanks,
    warnings: totalWarnings,
    byCode,
    warningsByCode,
    warningsBySub,
};

if (asJson) {
    console.log(JSON.stringify({ banks, totals }, null, 2));
    process.exit(totalProblems > 0 ? 1 : 0);
}

const warningBreakdown = () =>
    Object.keys(warningsBySub)
        .sort((a, b) => warningsBySub[b] - warningsBySub[a])
        .map((sub) => (WARNING_NAMES[sub] || sub) + ' = ' + warningsBySub[sub])
        .join(' · ');

const breakdown = Object.keys(byCode)
    .map(Number)
    .sort((a, b) => a - b)
    .map((code) => (CHECK_NAMES[code] || code) + ' = ' + byCode[code])
    .join(' · ');

if (totalProblems === 0) {
    console.log('فحص البنوك: تمام — ' + targets.length + ' بنك و' + totalQuestions + ' سؤال، مفيش أي مخالفة.');
    if (totalWarnings > 0) {
        console.log('وفيه كمان ' + totalWarnings + ' تحذير مش بيوقف البناء: ' + warningBreakdown() + ' (تفاصيله في --json).');
    }
    process.exit(0);
}

console.log('فحص البنوك: ' + totalProblems + ' مخالفة في ' + failedBanks + ' بنك (من ' + targets.length + ' بنك و' + totalQuestions + ' سؤال).');
console.log('التوزيع: ' + breakdown);
if (totalWarnings > 0) {
    console.log('وفيه كمان ' + totalWarnings + ' تحذير مش بيوقف البناء: ' + warningBreakdown() + ' (تفاصيله في --json).');
}
console.log('');
for (const bank of banks) {
    if (bank.problems.length === 0) continue;
    console.log('✗ ' + bank.bankId + ' — ' + bank.problems.length + ' مخالفة من ' + bank.total + ' سؤال');
    const shown = bank.problems.slice(0, LIMIT_PER_BANK);
    for (const problem of shown) {
        console.log('   · ' + problem.where + ': ' + problem.msg);
    }
    if (bank.problems.length > shown.length) {
        console.log('   · ... و' + (bank.problems.length - shown.length) + ' مخالفة كمان في نفس البنك');
    }
    console.log('');
}
console.log('البناء وقف: صلّح المخالفات اللي فوق (أو راجعها) قبل ما تعمل build.');
process.exit(1);
