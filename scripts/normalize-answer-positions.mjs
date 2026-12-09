// توزيع مواضع الإجابة الصحيحة — عشوائي مزروع (seeded)، deterministic:
// نفس الملف بيدّي نفس النتيجة، وإعادة التشغيل مبتغيّرش حاجة.
// بيشتغل على بنوك المنهج (src/data/banks) وبنوك التدريب (src/data/training).
//
// القاعدة: بنقرا الملف، بنلاقي كل سؤال بالـid، وبنعدّل مصفوفة الاختيارات ورقم
// الإجابة الاتنين مع بعض. لو مصفوفة الاختيارات مش موجودة أو مش ٤ عناصر، السؤال
// بيترفض وبيتكتب في التقرير — ممنوع نغيّر الرقم لوحده.
//
// الاستخدام: node scripts/normalize-answer-positions.mjs            (قياس بس)
//            node scripts/normalize-answer-positions.mjs --write     (كتابة)
// البوابة بعد الكتابة: node scripts/verify-normalize.mjs (لازم صفر مشاكل)
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const write = process.argv.includes('--write');
const SKIP = new Set(['index.ts', 'meta.ts']);
const DIRS = ['src/data/training', 'src/data/banks'];

const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const seedOf = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

const POSITIONAL = /(كل\s*ما\s*سبق|لا\s*شيء\s*مما\s*سبق|جميع\s*ما\s*سبق|لا\s*شي\s*مما\s*سبق|كلاهما|لا\s*أحد\s*مما\s*سبق)/;
const REFERENTIAL = /(أعلاه|أدناه|السابق|التالي|المذكور|كلٌّ منهما|كل منهما)/;
const ORDINAL = /^(الأول|الثاني|الثالث|الرابع|أولا|ثانيا|ثالثا|رابعا|الخطوة\s*الأولى|الخطوة\s*الثانية)/;
const num = (s) => { const v = String(s).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^\d.\-]/g, ''); return v === '' ? null : Number(v); };

function excludeReason(q) {
    const opts = q.options || [];
    if (q.training) return 'نوع مش اختيار من متعدد (' + q.training.type + ')';
    if (opts.length !== 4) return 'مش أربع اختيارات';
    if (opts.some((o) => POSITIONAL.test(String(o)))) return 'اختيار موضعي (كل ما سبق / لا شيء مما سبق)';
    if (opts.some((o) => REFERENTIAL.test(String(o)))) return 'اختيار بيشاور على اختيار تاني';
    if (opts.some((o) => ORDINAL.test(String(o).trim()))) return 'اختيارات ترتيبية (الأول/الثاني)';
    const nums = opts.map(num);
    if (nums.every((n) => n !== null)) {
        const asc = nums.every((n, i) => i === 0 || n > nums[i - 1]);
        const desc = nums.every((n, i) => i === 0 || n < nums[i - 1]);
        if (asc || desc) return 'أرقام مرتبة تصاعدي/تنازلي';
    }
    return null;
}

// بيرجع {start,end} لمصفوفة الاختيارات جوه نص السؤال، أو null
function findArray(src, from, to) {
    const k = src.indexOf('"options"', from);
    if (k < 0 || k > to) return null;
    let i = src.indexOf('[', k);
    if (i < 0 || i > to) return null;
    let depth = 0, inStr = false, esc = false;
    for (let j = i; j < to; j++) {
        const c = src[j];
        if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; continue; }
        if (c === '"') { inStr = true; continue; }
        if (c === '[') depth++;
        else if (c === ']') { depth--; if (depth === 0) return { start: i, end: j + 1 }; }
    }
    return null;
}

const reemit = (original, arr) => {
    const multi = original.includes('\n');
    if (!multi) {
        const spaced = /,\s/.test(original);
        return '[' + arr.map((x) => JSON.stringify(x)).join(spaced ? ', ' : ',') + ']';
    }
    const lines = original.split('\n');
    const indent = (lines[1] || '').match(/^\s*/)[0] || '    ';
    return '[\n' + arr.map((x) => indent + JSON.stringify(x)).join(',\n') + '\n' + (lines[lines.length - 1].match(/^\s*/)[0] || '') + ']';
};

const report = { banks: 0, mcq: 0, moved: 0, skipped: 0, refused: [], reasons: {}, perBank: [] };

for (const dir of DIRS) {
    const full = path.join(root, dir);
    if (!fs.existsSync(full)) continue;
    for (const f of fs.readdirSync(full).filter((x) => x.endsWith('.ts') && !SKIP.has(x))) {
        const file = path.join(full, f);
        let src = fs.readFileSync(file, 'utf8');
        const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
        const m = { exports: {} };
        new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
        const questions = m.exports.bank ? m.exports.bank.questions : (m.exports.SETS || []).flatMap((s) => s.questions);
        if (!Array.isArray(questions)) continue;
        report.banks++;
        const before = [0, 0, 0, 0];
        const edits = [];
        let movedHere = 0, skippedHere = 0;
        for (const q of questions) {
            if (!Array.isArray(q.options) || q.options.length !== 4 || typeof q.answer !== 'number') continue;
            report.mcq++;
            before[q.answer]++;
            const why = excludeReason(q);
            if (why) { report.skipped++; skippedHere++; report.reasons[why] = (report.reasons[why] || 0) + 1; continue; }
            const rnd = mulberry32(seedOf(String(q.id)));
            const order = [0, 1, 2, 3];
            for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
            const newOptions = order.map((i) => q.options[i]);
            const newAnswer = order.indexOf(q.answer);
            if (newAnswer === q.answer && newOptions.every((o, i) => o === q.options[i])) continue;
            edits.push({ id: q.id, options: newOptions, answer: newAnswer });
            movedHere++;
        }
        const after = [...before];
        for (const e of edits) { /* يتحدث بعد التنفيذ */ }
        report.moved += movedHere;
        report.perBank.push({ file: dir + '/' + f, n: before.reduce((a, b) => a + b, 0), before: before.join('/'), moved: movedHere, skipped: skippedHere });
        if (!write || !edits.length) continue;
        for (const e of edits) {
            const start = src.indexOf('"id": "' + e.id + '"');
            if (start < 0) { report.refused.push(e.id + ': مفيش id في الملف'); continue; }
            const nextIdx = src.indexOf('"id": "', start + 10);
            const end = nextIdx < 0 ? src.length : nextIdx;
            const arr = findArray(src, start, end);
            if (!arr) { report.refused.push(e.id + ': مفيش مصفوفة اختيارات'); continue; }
            let seg = src.slice(start, end);
            const localArr = findArray(seg, 0, seg.length);
            const oldText = seg.slice(localArr.start, localArr.end);
            seg = seg.slice(0, localArr.start) + reemit(oldText, e.options) + seg.slice(localArr.end);
            const ansRe = /"answer":\s*-?\d+/;
            if (!ansRe.test(seg)) { report.refused.push(e.id + ': مفيش رقم إجابة'); continue; }
            seg = seg.replace(ansRe, '"answer": ' + e.answer);
            src = src.slice(0, start) + seg + src.slice(end);
        }
        fs.writeFileSync(file, src, 'utf8');
    }
}
console.log('ملفات', report.banks, '| أسئلة اختيار', report.mcq, '| اتحرك', report.moved, '| مستبعد', report.skipped);
console.log('أسباب الاستبعاد:'); for (const k of Object.keys(report.reasons)) console.log('   ', report.reasons[k], '—', k);
if (report.refused.length) { console.log('مرفوض', report.refused.length + ':'); for (const r of report.refused.slice(0, 20)) console.log('   ', r); }
const top = report.perBank.filter((b) => b.n).map((b) => ({ f: b.file, top: Math.max(...b.before.split('/').map(Number)) / b.n })).sort((a, b) => b.top - a.top);
console.log('أعلى ٦ تكدسًا:'); for (const t of top.slice(0, 6)) console.log('   ', t.f, (t.top * 100).toFixed(0) + '%');
console.log(write ? 'اتكتبت الملفات' : 'قياس بس — للكتابة: --write');
