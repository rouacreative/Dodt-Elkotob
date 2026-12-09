// إعادة توزيع موضع الإجابة الصحيحة في أسئلة الاختيار من متعدد.
// الاستخدام:
//   node scripts/balance-answers.mjs            # فحص بس (تقارير قبل/بعد)
//   node scripts/balance-answers.mjs --write    # كتابة
//   node scripts/balance-answers.mjs --write --min 0.40
//
// القواعد:
// - بيدخل كل بنك نسبة إجاباته على الاختيار الأول > الحد (افتراضي ٤٠٪).
// - بيخلط الاختيارات ببذرة ثابتة من id السؤال (نفس النتيجة كل مرة).
// - موضع الإجابة المستهدف بيتوزع ٠/١/٢/٣ بالدور (+ إزاحة من اسم البنك) عشان التوزيع يبقى متساوي.
// - النص والـid وعدد الأسئلة زي ما هم. مبيلمسش fill.bank ولا tf.fix.
// - بيستثني أي سؤال اختياراته بتشير لبعضها (كل ما سبق / الإجابتان / أ و ب ...).
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dirs = [path.join(root, 'src/data/banks'), path.join(root, 'src/data/banks-term2'), path.join(root, 'src/data/training')];
const args = process.argv.slice(2);
const write = args.includes('--write');
const minArg = args.indexOf('--min');
const MIN = minArg >= 0 ? Number(args[minArg + 1]) : 0.4;
const SELFREF = /كل\s*ما\s*سبق|جميع\s*ما\s*سبق|كلاهما|الإجابتان|الاجابتان|لا\s*شيء\s*مما\s*سبق|أ\s*و\s*ب|أ،\s*ب|كل\s*ما\s*ذكر/i;

function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
}
function mulberry(seed) {
    let a = seed >>> 0;
    return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// بيرجع مواضع كل الأسئلة (بداية القوس) في نص الملف
function objects(src) {
    const out = [];
    const re = /(?:[{,]\s*)"?id"?\s*:\s*"/g;
    let m;
    while ((m = re.exec(src))) {
        const at = m.index;
        const start = src.lastIndexOf('{', at);
        if (start < 0) continue;
        let d = 0, j = start, inStr = false, esc = false;
        for (; j < src.length; j++) {
            const c = src[j];
            if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; }
            else { if (c === '"') inStr = true; else if (c === '{') d++; else if (c === '}') { d--; if (d === 0) { j++; break; } } }
        }
        out.push([start, j]);
        re.lastIndex = m.index + m[0].length;
    }
    return out;
}
function span(src, from, to, key) {
    const i = src.indexOf(key, from);
    if (i < 0 || i > to) return null;
    let j = src.indexOf('[', i);
    if (j < 0 || j > to) return null;
    let d = 0, k = j, inStr = false, esc = false;
    for (; k < to; k++) {
        const c = src[k];
        if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') inStr = false; }
        else { if (c === '"') inStr = true; else if (c === '[') d++; else if (c === ']') { d--; if (d === 0) { k++; break; } } }
    }
    return [j, k];
}
const results = [];
for (const dir of dirs) {
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts') && x !== 'index.ts')) {
        const file = path.join(dir, f);
        const bankId = f.replace('.ts', '');
        let src = fs.readFileSync(file, 'utf8');
        const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
        const m = { exports: {} };
        new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
        const qs = (m.exports.bank ? m.exports.bank.questions : (m.exports.SETS || []).flatMap((s) => s.questions || [])) || [];
        const mcq = qs.filter((q) => !q.training && Array.isArray(q.options) && q.options.length >= 2 && typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length);
        if (!mcq.length) continue;
        const before = [0, 0, 0, 0];
        for (const q of mcq) if (q.answer < 4) before[q.answer]++;
        const p0 = before[0] / mcq.length;
        if (p0 <= MIN) continue;
        // شغل التوزيع
        const spans = objects(src);
        const byId = new Map();
        for (const [s, e] of spans) {
            const sl = src.slice(s, e);
            const idm = sl.match(/"?id"?\s*:\s*"((?:[^"\\]|\\.)*)"/);
            if (idm) byId.set(idm[1], [s, e]);
        }
        const offset = hash(bankId) % 4;
        const after = [0, 0, 0, 0];
        let shuffled = 0, skipped = 0, touched = 0;
        const edits = [];
        mcq.forEach((q, i) => {
            if (q.options.some((o) => SELFREF.test(String(o)))) { skipped++; after[q.answer < 4 ? q.answer : 0]++; return; }
            const sp = byId.get(q.id);
            if (!sp) { after[q.answer < 4 ? q.answer : 0]++; return; }
            const [s, e] = sp;
            const objText = src.slice(s, e);
            const optSpan = span(src, s, e, 'options') || span(src, s, e, '"options"');
            const ansMatch = /"?answer"?\s*:\s*(\d+)/.exec(objText);
            if (!optSpan || !ansMatch) { after[q.answer < 4 ? q.answer : 0]++; return; }
            let opts;
            try { opts = JSON.parse(src.slice(optSpan[0], optSpan[1])); } catch { after[q.answer < 4 ? q.answer : 0]++; return; }
            if (!Array.isArray(opts) || opts.length !== q.options.length) { after[q.answer < 4 ? q.answer : 0]++; return; }
            const correct = opts[q.answer];
            const rest = opts.filter((_, k) => k !== q.answer);
            const rnd = mulberry(hash(q.id));
            for (let k = rest.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [rest[k], rest[j]] = [rest[j], rest[k]]; }
            const target = (i + offset) % opts.length;
            const out = rest.slice();
            out.splice(target, 0, correct);
            after[target < 4 ? target : 0]++;
            edits.push({ s: s + ansMatch.index, e: s + ansMatch.index + ansMatch[0].length, text: ansMatch[0].replace(/\d+$/, String(target)) });
            edits.push({ s: optSpan[0], e: optSpan[1], text: JSON.stringify(out) });
            shuffled++;
        });
        if (!shuffled) continue;
        edits.sort((a, b) => b.s - a.s);
        for (const ed of edits) src = src.slice(0, ed.s) + ed.text + src.slice(ed.e);
        if (write) fs.writeFileSync(file, src, 'utf8');
        touched++;
        results.push({ bankId, mcq: mcq.length, before, after, p0, shuffled, skipped });
    }
}
results.sort((a, b) => b.p0 - a.p0);
const pct = (d, n) => d.map((x) => Math.round(100 * x / Math.max(1, n)) + '%').join('/');
console.log('بنوك اتعالجت: ' + results.length + (write ? ' (اتكتبت)' : ' (فحص بس)'));
for (const r of results) console.log('  ' + r.bankId + ': mcq ' + r.mcq + ' · قبل ' + r.before.join('/') + ' (' + pct(r.before, r.mcq) + ') · بعد ' + r.after.join('/') + ' (' + pct(r.after, r.mcq) + ') · اتخلط ' + r.shuffled + ' · اتخطى (بيشير لبعضه) ' + r.skipped);
