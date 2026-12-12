// بيصدّر كل بنك كملف JSON ثابت على الموقع تحت /banks/<bankId>.json
// عشان أي حد (أو وكيل) يقدر يقرا أسئلة بنك معين من رابط ثابت من غير مرفقات.
// بيتشغّل تلقائيًا قبل البناء (شوف scripts في package.json).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'src/data/banks');
const outDir = path.join(root, 'public/banks');

let aliases = {};
try {
    aliases = JSON.parse(fs.readFileSync(path.join(root, 'src/data/lesson-aliases.json'), 'utf8'));
} catch {
    aliases = {};
}

const load = (file) => {
    const source = fs.readFileSync(path.join(srcDir, file), 'utf8');
    const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
    const exports = {};
    new Function('exports', 'module', 'require', js)(exports, { exports }, () => ({}));
    return exports.bank;
};

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const index = [];
let total = 0;
for (const file of fs.readdirSync(srcDir).filter((name) => name.endsWith('.ts') && name !== 'index.ts' && name !== 'meta.ts')) {
    let bank;
    try {
        bank = load(file);
    } catch {
        continue;
    }
    if (!bank || !bank.id) continue;
    const questions = (bank.questions || []).map((question, position) => ({
        bankId: bank.id,
        stage: bank.stage || '',
        grade: bank.grade,
        subject: bank.subject,
        unit: question.unit || bank.unit || '',
        lessonId: (question.id || '').split('-l').slice(0, 2).join('-l') || '',
        lesson: question.lesson || '',
        questionId: question.id || `${bank.id}-q${position + 1}`,
        text: question.text,
        options: question.options || [],
        answer: question.answer,
        answerText: question.answer >= 0 && question.options ? question.options[question.answer] : null,
        explain: question.explain || '',
        page: question.page || '',
        type: question.type || 'mcq',
        ...(question.image ? { image: question.image } : {}),
        // نص الاستماع وصفحته: بيتصدّروا لو موجودين، عشان أي وكيل بيقرا البنك يشوفهم
        ...(question.transcript ? { transcript: question.transcript } : {}),
        ...(question.transcriptPage ? { transcriptPage: question.transcriptPage } : {}),
    }));
    total += questions.length;
    fs.writeFileSync(
        path.join(outDir, `${bank.id}.json`),
        JSON.stringify({ bankId: bank.id, stage: bank.stage || '', grade: bank.grade, subject: bank.subject, term: bank.term || '', total: questions.length, lessonAliases: aliases[bank.id] || {}, questions }),
        'utf8',
    );
    // المانيفست: أسماء الدروس وعدد الأسئلة في كل درس وأعلى id في البنك
    // العدّاد باسم الدرس بس (مش وحدة+درس) عشان أرقام المانيفست تطابق اللي الوكلاء شايفينه
    const lessonMap = new Map();
    for (const q of bank.questions || []) {
        const name = q.lesson || '';
        if (!lessonMap.has(name)) lessonMap.set(name, { lesson: name, count: 0, units: [] });
        const row = lessonMap.get(name);
        row.count += 1;
        const u = q.unit || bank.unit || '';
        if (u && !row.units.includes(u)) row.units.push(u);
    }
    for (const row of bank.lessons || []) {
        const name = row.lesson;
        if (!lessonMap.has(name)) lessonMap.set(name, { lesson: name, count: 0, units: [row.unit] });
        const got = lessonMap.get(name);
        if (row.page) got.page = row.page;
        if (row.official) got.official = row.official;
    }
    const lessons = [...lessonMap.values()].sort((a, b) => a.count - b.count);
    let maxQuestionId = '';
    let maxNum = -1;
    for (const q of bank.questions || []) {
        const m = String(q.id || '').match(/(\d+)$/);
        if (m && parseInt(m[1], 10) > maxNum) {
            maxNum = parseInt(m[1], 10);
            maxQuestionId = q.id;
        }
    }
    index.push({
        bankId: bank.id,
        stage: bank.stage || '',
        grade: bank.grade,
        subject: bank.subject,
        term: bank.term || '',
        total: questions.length,
        lessons: lessons.length,
        lessonsUnder10: lessons.filter((l) => l.count < 10).length,
        maxQuestionId,
        aliases: Object.keys(aliases[bank.id] || {}).length,
        url: `/banks/${bank.id}.json`,
        lessonList: lessons,
    });
}

index.sort((a, b) => a.bankId.localeCompare(b.bankId));
// مانيفست خفيف + مانيفست لكل صف (الملف الكبير بيتقطع عند الوكلاء)
const gradeSlug = (grade) => {
    const stages = [['الابتدائي', 'prim'], ['الإعدادي', 'prep'], ['الثانوي', 'sec']];
    const ordinals = [['الأول', 1], ['الثاني', 2], ['الثالث', 3], ['الرابع', 4], ['الخامس', 5], ['السادس', 6]];
    let stage = null;
    for (const [word, slug] of stages) if (grade.includes(word)) stage = slug;
    let n = null;
    for (const [word, num] of ordinals) if (grade.includes(word)) n = num;
    if (!stage || !n) return 'other';
    return stage + n;
};
const byGrade = new Map();
for (const row of index) {
    const slug = gradeSlug(row.grade);
    if (!byGrade.has(slug)) byGrade.set(slug, []);
    byGrade.get(slug).push(row);
}
fs.mkdirSync(path.join(outDir, 'manifest'), { recursive: true });
for (const [slug, rows] of byGrade) {
    rows.sort((a, b) => a.bankId.localeCompare(b.bankId));
    fs.writeFileSync(
        path.join(outDir, 'manifest', slug + '.json'),
        JSON.stringify({ gradeSlug: slug, grade: rows[0].grade, banks: rows.length, questions: rows.reduce((s2, r) => s2 + r.total, 0), list: rows }, null, 1),
        'utf8',
    );
}
const light = index.map((row) => ({
    bankId: row.bankId,
    grade: row.grade,
    subject: row.subject,
    total: row.total,
    lessons: row.lessons,
    lessonsUnder10: row.lessonsUnder10,
    maxQuestionId: row.maxQuestionId,
    url: row.url,
    manifestUrl: `/banks/manifest/${gradeSlug(row.grade)}.json`,
}));
const gradeRollup = [...byGrade.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([slug, rows]) => ({
    gradeSlug: slug,
    grade: rows[0].grade,
    banks: rows.length,
    questions: rows.reduce((s2, r) => s2 + r.total, 0),
    url: `/banks/manifest/${slug}.json`,
}));
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify({ banks: index.length, questions: total, list: index.map(({ lessonList, ...rest }) => rest) }, null, 1), 'utf8');
fs.writeFileSync(path.join(outDir, 'manifest', 'all.json'), JSON.stringify({ banks: index.length, questions: total, list: light }, null, 1), 'utf8');
fs.writeFileSync(
    path.join(outDir, 'manifest.json'),
    JSON.stringify({ banks: index.length, questions: total, gradeRollup, generatedFor: 'دودة الكتب — الترم الأول ٢٠٢٦/٢٠٢٧', note: 'ده فهرس خفيف: أرقام بس من غير قائمة الدروس. تفاصيل دروس كل صف على /banks/manifest/<grade>.json', list: light }, null, 1),
    'utf8',
);
console.log(`اتصدّر ${index.length} بنك · ${total} سؤال إلى public/banks`);
