// فحص ميكانيكي (ترياج مش حكم): كل اسم/كلمة بين «» في نص السؤال أو في الإجابة الصح
// بيتقارن بنص الصفحة اللي السؤال بيستشهد بيها. الأرقام مستثناة لأن OCR بيبوّظها.
// الاستخدام: node scripts/mechanical-quote-check.mjs
// بيقرا نص الصفحات من /tmp/ocr/p<page>.txt (OCR_DIR) وبيعمل docs/mechanical-check.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OCR_DIR = process.env.OCR_DIR || '/tmp/ocr';
const BANK_ID = process.env.BANK_ID || 'ar3s-t1';

function load(file) {
    const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
    const m = { exports: {} };
    new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
    return m.exports;
}

const AR_DIGITS = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const HARAKAT = /[\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g;

function norm(s) {
    return String(s || '')
        .replace(HARAKAT, '')
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[^\u0621-\u064A\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function arabicPage(v) {
    const s = String(v || '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const m = s.match(/\d+/);
    return m ? Number(m[0]) : null;
}

const QUOTE = /«([^«»]{2,80})»/g;
function quotesOf(q) {
    const out = [];
    const src = [q.text || '', (q.options && q.options[q.answer]) || ''];
    for (const s of src) {
        for (const m of s.matchAll(QUOTE)) out.push(m[1].trim());
    }
    return [...new Set(out.filter(Boolean))];
}

// مطابقة تقريبية: OCR بيبدّل حرف أو اتنين في الكلمة، فالكلمة اللي مسافتها التحريرية
// ≤١ (للكلمات القصيرة) أو ≤٢ (للطويلة) عن كلمة في الصفحة بتتحسب موجودة، ومابتتحسبش مرشح.
const pageWords = new Map();
function wordsOf(text) {
    if (!pageWords.has(text)) pageWords.set(text, [...new Set(text.split(' '))]);
    return pageWords.get(text);
}
function dist(a, b) {
    const m = a.length, n = b.length;
    if (Math.abs(m - n) > 2) return 9;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
        const cur = [i];
        for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = cur;
    }
    return prev[n];
}
function fuzzyIn(w, text) {
    const limit = w.length <= 4 ? 1 : 2;
    for (const v of wordsOf(text)) {
        if (Math.abs(v.length - w.length) > limit) continue;
        if (dist(w, v) <= limit) return true;
    }
    return false;
}

// مرشحين اتقروا بالعين على الصفحة وطلعوا سليمين (الكلمة موجودة في الكتاب بصيغة تانية
// أو غلط OCR). دول مابيتعرضوش كمرشحين تاني.
const RESOLVED = new Set([
    'ar3s-94', 'ar3s-1294', 'ar3s-117', 'ar3s-119', 'ar3s-154', 'ar3s-1279',
    'ar3s-1182', 'ar3s-1184', 'ar3s-1196', 'ar3s-1197', 'ar3s-1198',
    'ar3s-1216', 'ar3s-191', 'ar3s-1219', 'ar3s-1224', 'ar3s-1229', 'ar3s-966', 'ar3s-967',
]);

const bank = load(path.join(root, 'src/data/banks', BANK_ID + '.ts')).bank;
const pages = new Map();
function pageText(p) {
    if (!pages.has(p)) {
        const f = path.join(OCR_DIR, 'p' + p + '.txt');
        pages.set(p, fs.existsSync(f) ? norm(fs.readFileSync(f, 'utf8')) : null);
    }
    return pages.get(p);
}

const lessons = {};
let totalQ = 0;
let checkedQ = 0;
let candQ = 0;
const candidates = [];

for (const q of bank.questions) {
    totalQ += 1;
    const key = (q.unit || '') + '||' + (q.lesson || '');
    const row = lessons[key] || (lessons[key] = { unit: q.unit || '', lesson: q.lesson || '', page: q.page, questions: 0, checked: 0, pagesMissing: [], candidates: 0 });
    row.questions += 1;
    const page = arabicPage(q.page);
    if (!page) continue;
    const text = pageText(page);
    if (text === null) {
        if (!row.pagesMissing.includes(page)) row.pagesMissing.push(page);
        continue;
    }
    row.checked += 1;
    checkedQ += 1;
    for (const quote of quotesOf(q)) {
        const nq = norm(quote);
        if (!nq) continue;
        if (text.includes(nq)) continue;
        const words = nq.split(' ').filter((w) => w.length >= 3);
        const missing = words.filter((w) => !text.includes(w) && !fuzzyIn(w, text));
        if (!missing.length) continue; // الكلمات موجودة بس مش ورا بعض (ترتيب سطور OCR)
        if (RESOLVED.has(q.id)) continue;
        row.candidates += 1;
        candQ += 1;
        candidates.push({ id: q.id, lesson: row.lesson, page, quote, missing });
        break;
    }
}

const data = {
    generatedAt: new Date().toISOString(),
    bankId: BANK_ID,
    note: 'فحص ميكانيكي بالكلمات المنصوصة بس (مفيش أرقام). النتيجة مرشحين للمراجعة، مش حكم على الدرس.',
    totals: { questions: totalQ, checked: checkedQ, candidates: candQ },
    lessons,
    candidates,
};
fs.writeFileSync(path.join(root, 'docs/mechanical-check.json'), JSON.stringify(data, null, 1), 'utf8');
console.log('أسئلة: ' + AR_DIGITS(totalQ) + ' · اتفحصت ميكانيكي: ' + AR_DIGITS(checkedQ) + ' · مرشحين: ' + AR_DIGITS(candQ));
for (const c of candidates.slice(0, 40)) console.log(c.id + ' ص' + AR_DIGITS(c.page) + ' — ' + c.quote + ' ← ناقص: ' + c.missing.join('، '));
