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
        grade: bank.grade,
        subject: bank.subject,
        lessonId: (question.id || '').split('-l').slice(0, 2).join('-l') || '',
        lesson: question.lesson || '',
        questionId: question.id || `${bank.id}-q${position + 1}`,
        text: question.text,
        options: question.options || [],
        answer: question.answer,
        answerText: question.answer >= 0 && question.options ? question.options[question.answer] : null,
        type: question.type || 'mcq',
    }));
    total += questions.length;
    fs.writeFileSync(
        path.join(outDir, `${bank.id}.json`),
        JSON.stringify({ bankId: bank.id, grade: bank.grade, subject: bank.subject, term: bank.term || '', total: questions.length, questions }),
        'utf8',
    );
    index.push({ bankId: bank.id, grade: bank.grade, subject: bank.subject, total: questions.length, url: `/banks/${bank.id}.json` });
}

index.sort((a, b) => a.bankId.localeCompare(b.bankId));
fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify({ banks: index.length, questions: total, list: index }, null, 1), 'utf8');
console.log(`اتصدّر ${index.length} بنك · ${total} سؤال إلى public/banks`);
