// فحص آلي لأسئلة الاستماع في أوراق الامتحانات اللي عندها نص مخزّن (teacherScript).
// الفحص ترياج مش حكم: بيقارن كلمات الإجابة المعلّمة بنص الاستماع، وبيعلّم كل سؤال
// إجابته مش مسنودة بالنص، أو إجابة الخيارات التانية موجودة في النص بدل المعلّمة
// (زي حالة «يوم جميل»: المعلّم «نسيت طعامها» والنص بيقول «نسيت قلمي»).
// الاستخدام: node scripts/listening-audit.mjs   → docs/listening-audit.md + docs/listening-audit.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const papersDir = path.join(root, 'src/data/papers');

const strip = (s) => String(s)
    .replace(/[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g, '') // تشكيل وتطويل
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)))
    .replace(/[^\p{L}\p{N} ]/gu, ' ')
    .replace(/\s+/g, ' ').trim();

const STOP = new Set(('في من على عن الي الى مع او التي الذي هو هي ما لا ان كان كانت يكون هذا هذه ذلك كما بين بعد قبل كل بعض غير حيث عند منذ ايضا'
    + ' the and for with from that this those these they them their was were are is be been has have had not you your our we us it its of to in on at as by or if but').split(' '));

// تجريد خفيف: بيشيل «ال» وحروف الجر والضمائر واللواحق عشان «رموزه» تتقابل مع «رموز»
// و«ينشئوا» مع «انشاء». الفحص ترياج، فالتبسيط هنا مقصود.
const stem = (w) => {
    let x = w.replace(/^[وفبكل]?ال/, '').replace(/^[وفبكلس]/, '');
    x = x.replace(/(ها|هم|هما|هن|نا|كم|كن|ون|ين|ات|ان|يه|ية|ة|ه|ي|ا|و)$/, '');
    return x.length >= 3 ? x.slice(0, 4) : x;
};
const tokens = (s) => strip(s).split(' ').filter((w) => w.length >= 3 && !STOP.has(w)).map(stem).filter(Boolean);

function evalTs(file) {
    const { code } = esbuild.transformSync(fs.readFileSync(file, 'utf8'), { loader: 'ts', format: 'cjs', target: 'node18' });
    const mod = { exports: {} };
    const req = (id) => { if (/\.(png|jpg|jpeg|svg|webp)$/.test(id)) return id; throw new Error(id); };
    new Function('exports', 'module', 'require', code)(mod.exports, mod, req);
    return mod.exports;
}

// حالات اتفحصت بعين بشرية واتأكد إنها سليمة (إعادة صياغة أو اشتقاق أو عدّ ضمني).
// الفحص الميكانيكي بيكرّر تعليمها كل مرة، فبنكتب الحكم هنا عشان التقرير يفضل مفيد.
const REVIEWED = {
    'prep-2--arabic--spec-paper-1|كم صندوقًا': 'سليم: النص بيقول «صندوق… صندوق آخر… صندوق ثالث» فالعدد ثلاثة',
    'primary-2--arabic--spec-paper-2|لِمَاذَا قَالَ أَبُوهَا': 'سليم: النص «فساعدتها. قال أبوها: أنت بنت مهذبة»',
    'primary-2--arabic--spec-paper-3|لِمَاذَا قَالَ الْمُعَلِّمُ': 'سليم: النص «سقط قلم صديقه، فأخذه سامي وأعطاه له. فقال المعلم: سامي طفل مهذب»',
    'primary-3--arabic--spec-paper-2|مَاذَا غَرَسَ عُمَرُ': 'سليم: النص «ومعه نبات صغير… وغرس النبات»',
    'primary-4--arabic--spec-paper-2|مَا الْفِكْرَةُ الرَّئِيسَةُ': 'سليم: إعادة صياغة لفكرة «لكل هدف طريق وخطوات»',
    'primary-6--arabic--spec-paper-1|مَاذَا كَانَتْ تَفْعَلُ سَمَرُ': 'سليم: النص «وفي نهاية كل يوم تجلس مع نفسها وتقيّم ما أنجزته… ماذا يمكنني أن أفعل أفضل غدًا؟»',
};
const reviewedNote = (row) => {
    const key = Object.keys(REVIEWED).find((k) => row.paper === k.split('|')[0] && row.question.startsWith(k.split('|')[1]));
    return key ? REVIEWED[key] : '';
};

const files = fs.readdirSync(papersDir).filter((f) => f.endsWith('.ts') && !['index.ts', 'meta.ts', 'examInfo.ts'].includes(f));
const report = { papers: 0, listeningQuestions: 0, supported: 0, unsupported: 0, contradicted: 0, fillerDistractors: 0, rows: [] };

for (const file of files) {
    let paper;
    try { paper = evalTs(path.join(papersDir, file)).paper; } catch { continue; }
    const script = paper && paper.teacherScript ? String(paper.teacherScript) : '';
    if (!script) continue;
    report.papers += 1;
    const scriptSet = new Set(tokens(script));
    const scriptText = ' ' + strip(script) + ' ';
    const listening = (paper.questions || []).filter((q) => /(استماع|Listening)/i.test(`${q.section || ''} ${q.lesson || ''} ${q.text || ''}`));
    for (const q of listening) {
        const options = q.options || [];
        if (!options.length || typeof q.answer !== 'number' || q.answer < 0) continue;
        report.listeningQuestions += 1;
        const correct = tokens(options[q.answer] || '');
        const covered = correct.filter((t) => scriptSet.has(t));
        const supported = correct.length === 0 ? false : covered.length / correct.length >= 0.6;
        // هل فيه خيار تاني إجابته موجودة في النص أكتر من المعلّمة؟
        const scored = options.map((opt, i) => {
            const t = tokens(opt || '');
            const hit = t.filter((x) => scriptSet.has(x)).length;
            return { i, hit, ratio: t.length ? hit / t.length : 0, opt };
        });
        const best = scored.slice().sort((a, b) => b.ratio - a.ratio)[0];
        const contradicted = !supported && best.i !== q.answer && best.ratio >= 0.6;
        // المشتّتات اللي مالهاش أي كلمة في النص = حشو محتمل
        const filler = scored.filter((s) => s.i !== q.answer && s.ratio === 0).length;
        report.fillerDistractors += filler;
        if (supported) report.supported += 1; else report.unsupported += 1;
        if (contradicted) report.contradicted += 1;
        if (!supported) {
            report.rows.push({
                reviewed: '',
                paper: paper.id,
                title: paper.title,
                question: (q.text || '').slice(0, 90),
                marked: options[q.answer],
                covered: `${covered.length}/${correct.length}`,
                contradicted,
                betterOption: contradicted ? best.opt : null,
                fillerDistractors: filler,
            });
        }
    }
}

const md = [
    '# فحص أسئلة الاستماع ضد النصوص المخزّنة',
    '',
    `الفحص بيقارن كلمات الإجابة المعلّمة بنص الاستماع المخزّن في نفس الورقة. ترياج آلي مش حكم: أي سؤال بيطلع هنا محتاج عين بشرية.`,
    '',
    `- أوراق عندها نص استماع مخزّن: **${report.papers}**`,
    `- أسئلة استماع اتفحصت: **${report.listeningQuestions}**`,
    `- إجابتها مسنودة بالنص: **${report.supported}**`,
    `- إجابتها مش مسنودة بالنص: **${report.unsupported}**`,
    `- منها إجابة خيار تاني موجودة في النص بدل المعلّمة (زي حالة «يوم جميل»): **${report.contradicted}**`,
    `- اختيارات غلط مالهاش أي كلمة في النص (حشو محتمل): **${report.fillerDistractors}**`,
    '',
    '| الورقة | السؤال | المعلّم | تغطية النص | الحكم |',
    '| --- | --- | --- | --- | --- |',
    ...report.rows.map((r) => {
        const note = reviewedNote(r);
        return `| ${r.paper} | ${r.question.replace(/\|/g, '/')} | ${String(r.marked).replace(/\|/g, '/')} | ${r.covered} | ${note || (r.contradicted ? 'محتاج مراجعة: إجابة خيار تاني أقرب للنص' : 'محتاج مراجعة')} |`;
    }),
    '',
].join('\n');

fs.writeFileSync(path.join(root, 'docs/listening-audit.md'), md);
fs.writeFileSync(path.join(root, 'docs/listening-audit.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify({ papers: report.papers, listeningQuestions: report.listeningQuestions, supported: report.supported, unsupported: report.unsupported, contradicted: report.contradicted, fillerDistractors: report.fillerDistractors }));
