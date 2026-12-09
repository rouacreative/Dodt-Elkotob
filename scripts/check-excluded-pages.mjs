// بيمنع إن حد يرجع يبني سؤال من صفحة استُبعدت قبل كده في بنك معيّن.
// الصفحات المستبعدة وأسبابها في scripts/excluded-pages.json.
// الاستخدام: node scripts/check-excluded-pages.mjs   (بيرجع 1 لو لقى سؤال من صفحة مستبعدة)
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const excluded = JSON.parse(fs.readFileSync(path.join(root, 'scripts/excluded-pages.json'), 'utf8'));

const digits = (v) => String(v === undefined || v === null ? '' : v).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^0-9]/g, '');

function load(file) {
    const src = fs.readFileSync(file, 'utf8');
    const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
    const m = { exports: {} };
    new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
    return m.exports;
}

const hits = [];
const check = (bankId, questions, where) => {
    const pages = excluded[bankId];
    if (!pages) return;
    for (const q of questions) {
        const p = digits(q.page);
        if (p && pages[p]) hits.push({ bankId, where, id: q.id, page: p, reason: pages[p] });
    }
};

for (const dir of ['src/data/banks', 'src/data/training']) {
    const full = path.join(root, dir);
    for (const f of fs.readdirSync(full).filter((x) => x.endsWith('.ts') && !['index.ts', 'meta.ts'].includes(x))) {
        const bankId = f.replace('.ts', '').replace(/-pred$/, '');
        const exp = load(path.join(full, f));
        const qs = exp.bank ? exp.bank.questions : (exp.SETS || []).flatMap((s) => s.questions);
        check(bankId, qs, dir + '/' + f);
    }
}

if (hits.length) {
    console.log('✗ فيه ' + hits.length + ' سؤال من صفحة مستبعدة:');
    for (const h of hits) console.log('   · ' + h.id + ' — ص' + h.page + ' في ' + h.where + ' — ' + h.reason);
    process.exit(1);
}
console.log('تمام: مفيش سؤال مبني من صفحة مستبعدة (' + Object.keys(excluded).length + ' بنك في القائمة)');
