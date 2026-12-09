// بناء بنك توقعات جديد من ملف الوكيل بنفس شكل geo3s-t1-pred.
// الاستخدام: node scripts/new-pred-bank.mjs <bankId> <file.json>
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const banksDir = path.join(root, 'src/data/banks');
const [bankId, file] = process.argv.slice(2);
const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
const list = Array.isArray(raw) ? raw : (raw.questions || []);

const toQ = (q) => {
  const out = { id: q.questionId || q.id };
  const digits = String(q.page === undefined ? '' : q.page)
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[^0-9]/g, '');
  if (digits) out.page = digits;
  if (q.unit !== undefined) out.unit = q.unit;
  if (q.lesson !== undefined) out.lesson = q.lesson;
  if (q.topic !== undefined) out.topic = q.topic;
  if (q.level !== undefined) out.level = q.level;
  out.text = q.text;
  out.options = q.options;
  out.answer = q.answer;
  out.explain = q.explain || '';
  return out;
};

const qs = list.map(toQ);
const bad = qs.filter((q) => !q.id || !q.text || !Array.isArray(q.options) || q.options.length !== 4 || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3);
if (bad.length) {
  console.log('BAD', bad.length, bad.slice(0, 3).map((q) => q.id + ' opts=' + (q.options || []).length + ' ans=' + q.answer));
  process.exit(1);
}

const first = list[0];
// لو الملف جاي بقائمة فيديوهات في الهيدر، هي المرجع (فيديو ممكن يغطي أكتر من درس
// وأسئلته بتتحط على الفيديو الأول). غير كده بنستخرج الفيديوهات من الأسئلة نفسها.
const sources = [];
const seen = new Set();
if (Array.isArray(raw.videos) && raw.videos.length) {
  for (const v of raw.videos) {
    if (!v || !v.url || seen.has(v.url)) continue;
    seen.add(v.url);
    sources.push({ url: v.url, title: v.title || '', channel: v.channel || '', duration: v.duration || '', scope: v.scope || '' });
  }
} else {
  for (const q of list) {
    const s = q.source;
    if (!s || !s.url || seen.has(s.url)) continue;
    seen.add(s.url);
    sources.push({ url: s.url, title: s.title || '', channel: s.channel || '', duration: s.videoDuration || '', scope: s.examScope || '' });
  }
}

const fields = [
  'export const bank: Bank = {',
  '    "id": ' + JSON.stringify(bankId) + ',',
  '    "kind": "predictions",',
  '    "label": "توقعات",',
  '    "sourceBank": ' + JSON.stringify(bankId.replace('-pred', '')) + ',',
  '    "stage": ' + JSON.stringify(first.stage || '') + ',',
  '    "grade": ' + JSON.stringify(first.grade || '') + ',',
  '    "subject": ' + JSON.stringify(first.subject || '') + ',',
  '    "term": ' + JSON.stringify(first.term || '') + ',',
  '    "unit": ' + JSON.stringify(first.unit || '') + ',',
  '    "note": ' + JSON.stringify('أسئلة توقعات مستخرجة من فيديو على يوتيوب. ليست أسئلة امتحانات وزارية، والإجابات والشروح من إعداد دودة الكتب.') + ',',
  '    "videos": ' + JSON.stringify(sources, null, 4).replace(/\n/g, '\n    ') + ',',
  '    ',
].join('\n');

const CHUNK = 200;
const chunks = [];
for (let i = 0; i < qs.length; i += CHUNK) chunks.push(qs.slice(i, i + CHUNK));
const names = chunks.map((_, i) => 'chunk' + (i + 1));
const decls = chunks.map((list2, i) => {
  const body = list2.map((q) => JSON.stringify(q, null, 4).split('\n').map((l, j) => (j === 0 ? '    ' + l : l)).join('\n')).join(',\n');
  return 'const ' + names[i] + ': Question[] = [\n' + body + '\n];';
});
const out = "import type { Bank, Question } from '../types';\n\n// توقعات مستخرجة من فيديوهات يوتيوب — مش أسئلة وزارية.\n\n" + decls.join('\n\n') + '\n\nconst questions: Question[] = [' + names.map((n) => '...' + n).join(', ') + '];\n\n' + fields + '    questions,\n};\n';
fs.writeFileSync(path.join(banksDir, bankId + '.ts'), out, 'utf8');

const lessons = [...new Set(qs.map((q) => q.lesson))];
const ans = [0, 0, 0, 0];
for (const q of qs) ans[q.answer]++;
console.log(bankId, '| questions', qs.length, '| answers', ans.join('/'), '| videos', sources.length, '| lessons', lessons.length);
console.log('  lessons: ' + lessons.join(' | '));
