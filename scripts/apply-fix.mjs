import fs from 'fs';
import * as esbuild from 'esbuild';
import os from 'os'; import path from 'path';
const [fixFile, bankId] = process.argv.slice(2);
const fix = JSON.parse(fs.readFileSync(fixFile,'utf8'));
const p = 'src/data/banks/' + bankId + '.ts';
const src = fs.readFileSync(p,'utf8');
const tmp = path.join(os.tmpdir(), 'bank-'+bankId+'-'+Date.now()+'.mjs');
fs.writeFileSync(tmp, esbuild.transformSync(src,{loader:'ts',format:'esm'}).code);
const mod = await import('file://'+tmp); fs.unlinkSync(tmp);
const bank = mod.bank;
const before = bank.questions.length;
const removeList = [
    ...(fix.delete||[]),
    ...(fix.remove||[]).map((item) => (item && typeof item === 'object' ? item.id : item)),
    // fix-dups / duplicate-fix: الحذف جوه updates[].action = 'delete'
    ...(['fix-dups','dups-fix','duplicate-fix'].includes(fix.kind) && Array.isArray(fix.updates)
        ? fix.updates.filter((u) => u && String(u.action||'').toLowerCase() === 'delete').map((u) => u.id)
        : []),
];
const del = new Set(removeList.map(String));

// page-fix: تحديث حقل الصفحة لأسئلة موجودة بس، من غير إضافة أو حذف.
// بنحترم نوع الحقل في البنك (نص أو رقم)، ولو صفحات البنك مكتوبة بـ«ص» بنضيفها.
const pages = bank.questions.map((q) => q.page).filter((v) => v !== undefined && v !== null && String(v).trim() !== '');
const pageIsNumber = pages.length > 0 && pages.every((v) => typeof v === 'number');
const pageHasSad = pages.length > 0 && pages.every((v) => typeof v === 'string' && String(v).trim().startsWith('ص'));
const coercePage = (value) => {
    const raw = String(value ?? '').trim();
    if (!raw) return pageIsNumber ? undefined : '';
    const withSad = pageHasSad && !raw.startsWith('ص') ? 'ص' + raw : raw;
    return pageIsNumber ? Number(withSad.replace(/[^\d٠-٩]/g, '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))) : withSad;
};
bank.questions = bank.questions.filter(q => !del.has(String(q.id)));
let patched = 0;
const updates = fix.kind === 'page-fix' && Array.isArray(fix.updates) ? fix.updates : [];
let pagePatched = 0;
const pageMiss = [];
for (const update of updates) {
    const q = bank.questions.find((item) => String(item.id) === String(update.id));
    if (!q) { pageMiss.push(update.id); continue; }
    const value = coercePage(update.page);
    if (value === undefined) { pageMiss.push(update.id); continue; }
    if (String(q.page ?? '') === String(value)) continue;
    q.page = value;
    pagePatched += 1;
}
// options-fix: بيغيّر الاختيارات ومؤشر الإجابة مع بعض (لما يكون المطلوب اختيار مش موجود أصلاً).
// لو أي تحديث غلط (اختيارات مش ٤ أو مؤشر بره النطاق أو id مش موجود) بنفشل بصوت عالي قبل أي كتابة.
let optionsPatched = 0;
const optionsUpdates = Array.isArray(fix.updates) && fix.kind === 'options-fix' ? fix.updates : [];
if (fix.kind === 'options-fix') {
    const problems = [];
    for (const update of optionsUpdates) {
        const q = bank.questions.find((item) => String(item.id) === String(update.id));
        const options = Array.isArray(update.options) ? update.options : [];
        const answer = Number(update.answer);
        if (!q) problems.push(`${update.id}: id مش موجود`);
        else if (options.length !== 4 || options.some((option) => String(option ?? '').trim() === '')) problems.push(`${update.id}: الاختيارات لازم ٤ ومش فاضية (${options.length})`);
        else if (!Number.isInteger(answer) || answer < 0 || answer > 3) problems.push(`${update.id}: مؤشر الإجابة ${update.answer} بره النطاق 0..3`);
    }
    if (problems.length) {
        console.error('OPTIONS-FIX REJECTED — مفيش أي كتابة:');
        for (const problem of problems) console.error('  - ' + problem);
        process.exit(1);
    }
}
for (const update of optionsUpdates) {
    const q = bank.questions.find((item) => String(item.id) === String(update.id));
    const options = update.options.map((option) => String(option));
    const answer = Number(update.answer);
    const sameOptions = JSON.stringify(q.options || []) === JSON.stringify(options);
    if (sameOptions && Number(q.answer) === answer) continue;
    q.options = options;
    q.answer = answer;
    optionsPatched += 1;
}
// unit-fix: بيغيّر اسم الوحدة/الفصل بس لسؤال موجود.
let unitPatched = 0;
const unitMiss = [];
for (const update of (Array.isArray(fix.updates) && fix.kind === 'unit-fix' ? fix.updates : [])) {
    const q = bank.questions.find((item) => String(item.id) === String(update.id));
    if (!q) { unitMiss.push(update.id); continue; }
    const name = String(update.unit ?? '').trim();
    if (!name) { unitMiss.push(update.id); continue; }
    if (String(q.unit ?? '') === name) continue;
    q.unit = name;
    unitPatched += 1;
}
// answer-fix: بيغيّر مؤشر الإجابة بس (رقم صحيح جوه نطاق الاختيارات)، وبيبلّغ باللي اتغير واللي اترفض.
let answerPatched = 0;
const answerMiss = [];
const answerBad = [];
for (const update of (Array.isArray(fix.updates) && fix.kind === 'answer-fix' ? fix.updates : [])) {
    const q = bank.questions.find((item) => String(item.id) === String(update.id));
    if (!q) { answerMiss.push(update.id); continue; }
    const options = Array.isArray(q.options) ? q.options : [];
    const value = Number(update.answer);
    if (!Number.isInteger(value) || value < 0 || value >= options.length) { answerBad.push(update.id); continue; }
    if (Number(q.answer) === value) continue;
    q.answer = value;
    answerPatched += 1;
}
// lesson-fix: بيغيّر اسم الدرس بس لسؤال موجود.
let lessonPatched = 0;
const lessonMiss = [];
for (const update of (Array.isArray(fix.updates) && fix.kind === 'lesson-fix' ? fix.updates : [])) {
    const q = bank.questions.find((item) => String(item.id) === String(update.id));
    if (!q) { lessonMiss.push(update.id); continue; }
    const name = String(update.lesson ?? '').trim();
    if (!name) { lessonMiss.push(update.id); continue; }
    if (String(q.lesson ?? '') === name) continue;
    q.lesson = name;
    lessonPatched += 1;
}
// explain-fix: بيستبدل نص الشرح بس لسؤال موجود — النص والاختيارات والإجابة مايتلمسوش.
let explainPatched = 0;
const explainMiss = [];
for (const update of (Array.isArray(fix.updates) && fix.kind === 'explain-fix' ? fix.updates : [])) {
    const q = bank.questions.find((item) => String(item.id) === String(update.id));
    if (!q) { explainMiss.push(update.id); continue; }
    const text = String(update.explain ?? '').trim();
    if (!text) { explainMiss.push(update.id); continue; }
    if (String(q.explain ?? '') === text) continue;
    q.explain = text;
    explainPatched += 1;
}
for (const pt of (fix.patch||[])) {
  const q = bank.questions.find(q => String(q.id) === String(pt.id));
  if (!q) { console.log('PATCH MISS', pt.id); continue; }
  for (const [k,v] of Object.entries(pt)) { if (k==='id'||k==='reason') continue; q[k]=v; }
  patched++;
}
const anyChange = (before - bank.questions.length) + patched + pagePatched + optionsPatched + unitPatched + answerPatched + lessonPatched + explainPatched > 0;
if (!anyChange) {
    console.log('\u26a0\ufe0f \u0645\u0641\u064a\u0634 \u0623\u064a \u062a\u063a\u064a\u064a\u0631 \u2014 \u0646\u0648\u0639 \u0627\u0644\u0645\u0644\u0641 \u0627\u0644\u0645\u0631\u0633\u0644:', fix.kind, '| \u0645\u0641\u064a\u0634 \u0643\u062a\u0627\u0628\u0629. \u0631\u0627\u062c\u0639 \u0634\u0643\u0644 \u0627\u0644\u0645\u0644\u0641.');
    process.exit(1);
}
const head = src.slice(0, src.indexOf('export const bank'));
fs.writeFileSync(p, head + 'export const bank: Bank = ' + JSON.stringify(bank,null,4) + ';\n');
console.log('deleted', before-bank.questions.length, 'patched', patched, 'page-patched', pagePatched,
    'page-miss', pageMiss.length ? pageMiss.join(',') : '0',
    'options-patched', optionsPatched,
    'unit-patched', unitPatched, 'unit-miss', unitMiss.length ? unitMiss.join(',') : '0',
    'answer-patched', answerPatched, 'answer-miss', answerMiss.length ? answerMiss.join(',') : '0',
    'answer-bad', answerBad.length ? answerBad.join(',') : '0',
    'lesson-patched', lessonPatched, 'lesson-miss', lessonMiss.length ? lessonMiss.join(',') : '0',
    'explain-patched', explainPatched, 'explain-miss', explainMiss.length ? explainMiss.join(',') : '0',
    'total', bank.questions.length);
