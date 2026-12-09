// يبني ملف دمج كامل لكل بنك من الملفات الجديدة + اللي متدمج بالفعل.
// الاستخدام: node scripts/combine-training.mjs '{"ar3s-t1":["/downloads/new.json"]}'
// النتيجة: /tmp/combined-<bankId>.json — بعدين node scripts/merge-training.mjs --write /tmp/combined-*.json
// بيظبط ميكانيكيًا: صفحة السؤال على صفحة الدرس في البنك الحي، واسم الدرس المختصر/المختلف في الهمزات
// على مفتاح البنك لو المطابقة وحيدة. مش بيلمس نص ولا إجابات.
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const tdir = path.join(root, 'src/data/training');
const bdir = path.join(root, 'src/data/banks');
function transpile(f) {
    const src = fs.readFileSync(f, 'utf8');
    const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
    const m = { exports: {} };
    new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
    return m.exports;
}
function loadSets(b) {
    const f = path.join(tdir, b + '.ts');
    if (!fs.existsSync(f)) return [];
    return (transpile(f).SETS || []).flatMap((s) => s.questions || []);
}
function toInput(q) {
    const base = { id: q.id, unit: q.unit, lesson: q.lesson, page: q.page, level: q.level, topic: q.topic, text: q.text, explain: q.explain || '', source: q.source || 'training' };
    const t = q.training;
    if (!t) return { ...base, type: 'mcq', options: q.options, answer: q.answer };
    if (t.type === 'tf') return { ...base, type: 'tf', answer: t.answer, ...(t.fix !== undefined ? { fix: t.fix } : {}) };
    if (t.type === 'fill') return { ...base, type: 'fill', answer: t.answer, ...(t.bank ? { bank: t.bank } : {}) };
    if (t.type === 'match') return { ...base, type: 'match', pairs: t.pairs };
    return { ...base, type: 'order', items: t.items, answer: t.answer };
}
// توحيد أسماء الأنواع القديمة على الخمسة الرسمية قبل ما الـvalidator يشوفها.
// (الـvalidator نفسه بيرفض أي اسم غير رسمي — ده بيوصل البيانات لشكل رسمي وبيبلّغ بالعدد.)
const TYPE_FIX = { true_false: 'tf', truefalse: 'tf', boolean: 'tf', fill_blank: 'fill', fillblank: 'fill', blank: 'fill', matching: 'match', pairs: 'match', ordering: 'order', sort: 'order' };
const digitsOf = (v) => String(v ?? '').replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^0-9]/g, '');
const jobs = JSON.parse(process.argv[2]);
for (const [bankId, files] of Object.entries(jobs)) {
    const bank = transpile(path.join(bdir, bankId + '.ts')).bank;
    const lessons = new Map();
    for (const q of bank.questions) {
        const k = (q.unit || '') + '||' + (q.lesson || '');
        if (!lessons.has(k)) lessons.set(k, q.page === undefined ? null : String(q.page));
    }
    const map = new Map();
    for (const q of loadSets(bankId)) map.set(q.id, toInput(q));
    const oldCount = map.size;
    let added = 0, replaced = 0, pageFixed = 0, noLesson = 0, renamed = 0, typeFixed = 0;
    const missing = new Set();
    for (const f of files) {
        const raw = JSON.parse(fs.readFileSync(f, 'utf8'));
        const qs = Array.isArray(raw) ? raw : (raw.sets || [raw]).flatMap((s) => s.questions || []);
        for (const q of qs) {
            const t0 = String(q.type || 'mcq').trim().toLowerCase().replace(/[ -]/g, '_');
            if (TYPE_FIX[t0]) { q.type = TYPE_FIX[t0]; typeFixed++; }
            if (map.has(q.id)) replaced++; else added++;
            let k = (q.unit || '') + '||' + (q.lesson || '');
            if (!lessons.has(k)) {
                const unit = q.unit || '';
                const fold = (t) => String(t || '').replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, '');
                let cand = [...lessons.keys()].filter((kk) => { const [u, l] = kk.split('||'); return u === unit && l.startsWith(q.lesson || '\u0000'); });
                if (cand.length !== 1) { const want = fold(q.lesson); cand = [...lessons.keys()].filter((kk) => { const [u, l] = kk.split('||'); return u === unit && fold(l) === want; }); }
                // آخر محاولة: اسم الدرس فريد في البنك كله → ناخد وحدته ودرسه من البنك
                if (cand.length !== 1) { const want = fold(q.lesson); cand = [...lessons.keys()].filter((kk) => { const l = kk.split('||')[1]; return fold(l) === want; }); }
                if (cand.length === 1) { const [cu, cl] = cand[0].split('||'); q.unit = cu; q.lesson = cl; k = cand[0]; renamed++; }
            }
            if (!lessons.has(k)) { noLesson++; missing.add(k); }
            else { const bp = lessons.get(k); if (bp !== null && q.page !== undefined && digitsOf(q.page) !== digitsOf(bp)) { pageFixed++; q.page = bp; } }
            map.set(q.id, q);
        }
    }
    const questions = [...map.values()];
    const byType = {};
    for (const q of questions) { const t = q.type || 'mcq'; byType[t] = (byType[t] || 0) + 1; }
    console.log(bankId + ': موجود ' + oldCount + ' · جديد ' + added + ' · محدَّث ' + replaced + ' · إجمالي ' + questions.length + ' · صفحة ' + pageFixed + ' · درس مش موجود ' + noLesson + ' · اسم درس ' + renamed + ' · أسماء أنواع اتوحدت ' + typeFixed + ' · ' + JSON.stringify(byType));
    if (missing.size) console.log('  ناقص: ' + [...missing].join(' ; '));
    fs.writeFileSync('/tmp/combined-' + bankId + '.json', JSON.stringify({ bankId, sets: [{ unit: '', questions }] }, null, 1));
}
