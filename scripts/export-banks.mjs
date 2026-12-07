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
for (const file of fs.readdirSync(srcDir).filter((name) => name.endsWith('.ts') && name !== 'index.ts')) {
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
    }));
    total += questions.length;
    fs.writeFileSync(
        path.join(outDir, `${bank.id}.json`),
        JSON.stringify({ bankId: bank.id, stage: bank.stage || '', grade: bank.grade, subject: bank.subject, term: bank.term || '', total: questions.length, questions }),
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
        url: `/banks/${bank.id}.json`,
        lessonList: lessons,
    });
}

index.sort((a, b) => a.bankId.localeCompare(b.bankId));
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify({ banks: index.length, questions: total, list: index.map(({ lessonList, ...rest }) => rest) }, null, 1), 'utf8');
fs.writeFileSync(
    path.join(outDir, 'manifest.json'),
    JSON.stringify({ banks: index.length, questions: total, generatedFor: 'دودة الكتب — الترم الأول ٢٠٢٦/٢٠٢٧', list: index }, null, 1),
    'utf8',
);
console.log(`اتصدّر ${index.length} بنك · ${total} سؤال إلى public/banks`);
