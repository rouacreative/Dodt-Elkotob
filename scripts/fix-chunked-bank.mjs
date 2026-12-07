// بنوك بتستخدم نمط q1..qN + `const questions` (زي history3s-t1) بتتكسر لما أي أداة
// بتعيد كتابة الملف بـJSON.stringify: الأسئلة بتتكرر inline وtsc بيرفض (union too complex).
// السكربت ده بيقرا البنك من الملف زي ما هو (بأي شكله) ويكتبه تاني بالنمط المجزّأ،
// فبتحافظ على أي تعديل اتعمل على الأسئلة (شرح/صفحة/اختيارات).
// الاستخدام: node scripts/fix-chunked-bank.mjs history3s-t1 [عدد الأجزاء]
import fs from 'fs';
import os from 'os';
import path from 'path';
import * as esbuild from 'esbuild';

const load = async (file) => {
    const src = fs.readFileSync(file, 'utf8');
    const tmp = path.join(os.tmpdir(), 'chunk-' + Math.random().toString(36).slice(2) + '.mjs');
    fs.writeFileSync(tmp, esbuild.transformSync(src, { loader: 'ts', format: 'esm' }).code);
    const mod = await import('file://' + tmp);
    fs.unlinkSync(tmp);
    return mod.bank;
};

const [bankId, partsArg] = process.argv.slice(2);
if (!bankId) { console.error('اكتب id البنك'); process.exit(2); }
const p = `src/data/banks/${bankId}.ts`;
const bank = await load(p);
const questions = bank.questions || [];
const parts = Number(partsArg || 8);
const size = Math.ceil(questions.length / parts);
const chunks = [];
for (let i = 0; i < questions.length; i += size) chunks.push(questions.slice(i, i + size));
const names = chunks.map((_, i) => `q${i + 1}`);
let out = `import type { Bank, Question } from '../types';\n\n`;
chunks.forEach((chunk, i) => {
    out += `const ${names[i]}: Question[] = ${JSON.stringify(chunk, null, 4)};\n\n`;
});
out += `const questions: Question[] = [${names.map((n) => `...${n}`).join(', ')}];\n\n`;
const { questions: _drop, ...meta } = bank;
out += `export const bank: Bank = ${JSON.stringify({ ...meta, questions: '__QUESTIONS__' }, null, 4).replace('"__QUESTIONS__"', 'questions')};\n`;
fs.writeFileSync(p, out);
console.log(`${bankId}: اتعادت كتابته مجزّأ على ${chunks.length} أجزاء · ${questions.length} سؤال`);
