// تقرير تدقيق بنوك المنهج ضد كتاب الطالب — بيكتب docs/book-contradictions.md.
// الاستخدام: node scripts/book-contradictions-report.mjs
//
// القاعدة: الفحص الميكانيكي (اسم/عنوان/رقم في الإجابة الصح مش موجود في صفحة السؤال)
// ترياج بس، مش حكم. الحكم بيتكتب هنا بعد قراءة الصفحة نفسها.
// وكتاب متحمّل من الوزارة = دليل مبدئي، مش مرجع: التصحيح بيتم بس لو الكتاب اللي
// البنك اتبنى منه هو اللي بيأكد، والفرق بين النسختين بيتسجل كملاحظة لوحده.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function load(file) {
    const js = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
    const m = { exports: {} };
    new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
    return m.exports;
}

// حالات القراءة: كل درس اتقرأ لازم يبقى له سطر هنا، وإلا بيتحسب «لسه ما اتقراش».
// الحالة: { status: 'clean' | 'fixed' | 'open', items: [...] }
const VERDICTS = {
    'ar3s-t1': {
        'المسرحية||اتجاهات المسرحية المصرية الحديثة': {
            status: 'fixed',
            note: 'مع دفعة ٢١.',
            items: [
                {
                    id: 'ar3s-545',
                    text: 'أي المشكلات تناولها محمد تيمور في مسرحيتيه كما يذكر الدرس؟',
                    before: '«…الإدمان… في «الطاوية»» (الاختيار ١ + الشرح)',
                    after: '«…الإدمان… في «الهاوية»»',
                    book: 'ص١٣٣: «مشكلة الإدمان، وما يؤدى إليه من انحلال في الأسر وخراب البيوت في مسرحية «الهاوية»».',
                    verdict: 'مفتاح غلط',
                    training: 'بنك التدريب كان صح من الأول (سؤال «أكمل»: مسرحية «الهاوية») — يعني الموقع كان بيقول للطالب حاجتين مختلفين في نفس الدرس، وده اتقفل دلوقتي.',
                },
            ],
        },
        'المسرحية||تعريف المسرحية ووحدتها': { status: 'clean', note: 'ص١٣٠ اتقريت كاملة.', items: [] },
        'المسرحية||هيكل المسرحية وأسس بنائها': { status: 'clean', note: 'ص١٣٠–١٣٣ اتقريت كاملة.', items: [] },
        'الوحدة الأولى: النطق والإملاء||همزة الوصل وهمزة القطع': { status: 'fixed', note: 'ص١٤٥–١٤٨ اتقريت بالعين مع دفعة ٢٣: ar3s-803 وar3s-585 وar3s-812 اتصلحوا (answer-key-audit).', items: [] },
        'التجربة الشعرية والوحدة الفنية||مفهوم التجربة الشعرية وعناصرها': { status: 'clean', note: 'مع دفعة ٢٢.', items: [] },
        'التجربة الشعرية والوحدة الفنية||الوجدان والفكر والصورة التعبيرية': { status: 'clean', note: 'مع دفعة ٢٢.', items: [] },
        'التجربة الشعرية والوحدة الفنية||الموسيقى والوحدة الفنية': { status: 'clean', note: 'مع دفعة ٢٢.', items: [] },
        'الوحدة الثالثة: النواسخ||كان وأخواتها': { status: 'clean', note: 'ص١٦٤ اتقرت بالعين مع تمارين ص١٦٨: ١٥ سؤال كلهم متوافقين (المقاربة والرجاء والشروع، تقدّم الخبر، إعراب الأمثلة).', items: [] },
        'الوحدة الثالثة: النواسخ||إنّ وأخواتها وعملها': { status: 'clean', note: 'ص١٦٤–١٦٥ وتمارين ص١٦٨ وص١٧١ اتقروا بالعين: ١٥ سؤال سليمة.', items: [] },
        'الوحدة الثالثة: النواسخ||مواضع كسر همزة إنّ وفتحها': { status: 'clean', note: 'ص١٦٥ اتقرت بالعين: المواضع الستة كلها مطابقة، و١٥ سؤال سليمة.', items: [] },
        'الوحدة الثالثة: النواسخ||لا النافية للجنس': { status: 'clean', note: 'ص١٦٥ وتمارين ص١٧٠ اتقروا بالعين: ١٥ سؤال سليمة (الشروط، البناء، أسباب بطلان العمل).', items: [] },
        'الوحدة الأولى: النطق والإملاء||أل الشمسية والقمرية': { status: 'clean', note: 'ص١٤٨–١٤٩ اتقروا بالعين: ١٣ سؤال سليمة (النطق، التشديد، القمرية، نص الأمثال).', items: [] },
        'الوحدة الأولى: النطق والإملاء||رسم الهمزة في أول الكلمة': { status: 'clean', note: 'ص١٤٥–١٥١ اتقروا بالعين: ١٧ سؤال سليمة (ألّا وإلّا، عمرو وعمر، نص الجامعة في مصر).', items: [] },
        'الوحدة الرابعة: في إعراب الاسم||التقديم والتأخير وربط الإعراب بالمعنى': { status: 'clean', note: 'ص١٧٢–١٧٦ اتقروا بالعين: ١٥ سؤال سليمة (ربط الإعراب بالمعنى، النموذج، إعراب تعالوا وأتلُ).', items: [] },
        'الوحدة الرابعة: في إعراب الاسم||كلا وكلتا': { status: 'clean', note: 'ص١٧٢ وص١٧٦ اتقروا بالعين: ١٥ سؤال سليمة (الإضافة إلى الضمير والاسم الظاهر، والتوكيد).', items: [] },
        'الوحدة الخامسة: إعراب الفعل||نصب المضارع وجزمه': { status: 'clean', note: 'ص١٨٢–١٨٣ اتقروا بالعين: ١٥ سؤال سليمة (أدوات النصب والجزم، جواب الطلب، أدوات الشرط، علامات النصب والجزم).', items: [] },
        'الوحدة الخامسة: إعراب الفعل||الأفعال الخمسة وفعل الأمر': { status: 'clean', note: 'ص١٨٣ اتقرت بالعين: ١٥ سؤال سليمة (ثبوت النون وحذفها، بناء الأمر على ما يجزم به مضارعه).', items: [] },
        'الوحدة السادسة: الأدوات||كم الاستفهامية وكم الخبرية': { status: 'clean', note: 'ص١٩٠ اتقرت بالعين: ١٠ أسئلة سليمة (تمييز الاستفهامية منصوب والخبرية مجرور بمن).', items: [] },
        'الوحدة السادسة: الأدوات||حروف الجر الأصلية والزائدة': { status: 'clean', note: 'ص١٩٠–١٩١ اتقروا بالعين: ١٥ سؤال سليمة (الأصلية، الزائدة وشروطها، ربّ، واو ربّ، الباء في كفى).', items: [] },
        'الوحدة السادسة: الأدوات||المنادى وأنواعه': { status: 'clean', note: 'ص١٩١ وص١٩٥ اتقروا بالعين: ١٥ سؤال سليمة (المضاف والشبيه به، النكرة المقصودة، العلم، أل، حذف الأداة).', items: [] },
        'الوحدة الثانية: المشتقات||اسم الفاعل وصيغ المبالغة': { status: 'clean', note: 'ص١٥٢ اتقرت بالعين: ١٥ سؤال سليمة (اسم الفاعل من الثلاثي وغير الثلاثي، صيغ المبالغة، أفعل التفضيل).', items: [] },
        'الوحدة الثانية: المشتقات||اسم المفعول واسم الزمان والمكان والمصدر': { status: 'clean', note: 'ص١٥٢–١٥٣ اتقروا بالعين: ١٦ سؤال سليمة (المفعول من الثلاثي وغير الثلاثي والأجوف، الزمان والمكان، المصادر).', items: [] },
        'الوحدة الثانية: المشتقات||اسم المرة واسم الهيئة': { status: 'clean', note: 'ص١٥٤ اتقرت بالعين: ١٠ أسئلة سليمة. مثلا الكتاب أَكْلة وضَرْبة زي ما الأسئلة بتقول، ومفيش خَرْجة في الصفحة (ar3s-594 اتفحص واتساب سليم).', items: [] },
        'مدرسة الإحياء والبعث وجيل التطوير||أحمد شوقي وجيل التطوير': { status: 'clean', note: 'ص٣١–٣٢ اتقروا بالعين: ١٥ سؤال سليمة (الثقافة الفرنسية والتركية، المسرحيات، ١٨٩٣ و١٩٣٢ و١٩٣٣، الطائرة، لقب أمير الشعراء).', items: [] },
        'غربة وحنين إلى الوطن لأحمد شوقي||مناسبة النص وأفكاره': { status: 'clean', note: 'ص٣٥ وص٣٦ وص٣٨ اتقروا بالعين: ١٦ سؤال سليمة (المنفى بالأندلس، الأندلسيات، معارضة سينية البحتري ونونية ابن زيدون، الأفكار الثلاث).', items: [] },
        'مدرسة الديوان||خصائص مدرسة الديوان': { status: 'clean', note: 'ص٥٤–٥٥ اتقروا بالعين: ١٥ سؤال سليمة (القصيدة كائن حي، طغيان العقلانية، مسحة الحزن، لغة العصر، العنوان، بيت المازني، عابر سبيل).', items: [] },
        'الوحدة السابعة: الممنوع من الصرف||معنى الممنوع من الصرف وحكمه': { status: 'clean', note: 'ص١٩٨–١٩٩ اتقروا بالعين: ١٥ سؤال كلهم متوافقين مع الدرس (الجر بالفتحة، الإضافة وأل، الأمثلة).', items: [] },
        'الوحدة السابعة: الممنوع من الصرف||الأعلام الممنوعة من الصرف': { status: 'clean', note: 'ص١٩٨ اتقرت بالعين: ١٥ سؤال كلهم مطابقين لأمثلة الدرس (المؤنث، الأعجمي، ألف ونون، وزن الفعل، فُعَل، المركب المزجي).', items: [] },
        'الوحدة السابعة: الممنوع من الصرف||الصفات الممنوعة من الصرف وصيغة منتهى الجموع': { status: 'clean', note: 'ص١٩٨–١٩٩ اتقروا بالعين: ١٤ سؤال كلهم متوافقين (فعلان، أفعل، الكليات، صيغة منتهى الجموع، وحكم أل والإضافة).', items: [] },
        'قصة الكنيسة نورت لإبراهيم أصلان||مضمون القصة والوحدة الوطنية': {
            status: 'fixed',
            note: 'مع دفعة ٢٠.',
            items: [
                {
                    id: 'ar3s-1133',
                    text: 'أين وُلد إبراهيم أصلان كما يذكر التعريف؟',
                    before: '«بقرية بشير التابعة لمركز طلخا بمحافظة الغربية» (الاختيار ٢ + الشرح)',
                    after: '«بقرية شبشير الحصة التابعة لمركز طنطا»',
                    book: 'ص١٢٤: «قرية شبشير الحصة التابعة لمركز طنطا».',
                    verdict: 'مفتاح غلط',
                    training: 'دفعة ٢٠ نفسها هي اللي جابت الاسم الصح، فالبنك القديم كان هو الغلط لوحده.',
                },
            ],
        },
    },
};

const ARABIC_DIGITS = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);
const STATUS_LABEL = { clean: 'اتقرأ — سليم', fixed: 'اتقرأ — تعارض اتصحح', open: 'اتقرأ — تعارض مفتوح', unread: 'لسه ما اتقراش' };

// نتيجة الفحص الميكانيكي (scripts/mechanical-quote-check.mjs) — بتفصل «عدّى الفحص
// الرخيص بس» عن «اتقرأ بالعين»، ومينفعش درس يبان سليم بالفحص الرخيص لوحده.
const MECH_PATH = path.join(root, 'docs/mechanical-check.json');
const MECH = fs.existsSync(MECH_PATH) ? JSON.parse(fs.readFileSync(MECH_PATH, 'utf8')) : null;

function mechRow(bankId, key) {
    if (!MECH || MECH.bankId !== bankId) return null;
    return MECH.lessons[key] || null;
}

function mechLabel(row) {
    if (!row) return STATUS_LABEL.unread;
    if (row.pagesMissing.length) return 'فحص ميكانيكي جزئي (' + ARABIC_DIGITS(row.checked) + ' من ' + ARABIC_DIGITS(row.questions) + '، صفحة من غير OCR) — لسه ما اتقراش بالعين';
    if (row.candidates) return 'فحص ميكانيكي: ' + ARABIC_DIGITS(row.candidates) + ' مرشح للمراجعة — لسه ما اتقراش بالعين';
    return 'عدّى الفحص الميكانيكي بس (' + ARABIC_DIGITS(row.checked) + ' سؤال) — لسه ما اتقراش بالعين';
}

function lessonsOf(bankId) {
    const bank = load(path.join(root, 'src/data/banks', bankId + '.ts')).bank;
    const trainingPath = path.join(root, 'src/data/training', bankId + '.ts');
    const training = fs.existsSync(trainingPath) ? load(trainingPath).SETS.flatMap((s) => s.questions) : [];
    const map = new Map();
    for (const q of bank.questions) {
        const key = (q.unit || '') + '||' + (q.lesson || '');
        const row = map.get(key) || { unit: q.unit || '', lesson: q.lesson || '', page: q.page, old: 0, training: 0 };
        row.old += 1;
        if (row.page === undefined) row.page = q.page;
        map.set(key, row);
    }
    for (const q of training) {
        const key = (q.unit || '') + '||' + (q.lesson || '');
        const row = map.get(key) || { unit: q.unit || '', lesson: q.lesson || '', page: q.page, old: 0, training: 0 };
        row.training += 1;
        if (row.page === undefined) row.page = q.page;
        map.set(key, row);
    }
    return map;
}

const out = [];
out.push('# تدقيق بنوك المنهج ضد كتاب الطالب');
out.push('');
out.push('الملف ده هو سجل التدقيق: كل درس إما اتقرأ ضد صفحته في الكتاب وله حكم، أو لسه ما اتقراش.');
out.push('');
out.push('## القواعد');
out.push('');
out.push('1. الفحص الميكانيكي (اسم علم، عنوان بين علامات تنصيص، أو رقم في الإجابة الصح مش موجود في الصفحة اللي السؤال بيستشهد بيها) **ترياج مش حكم**. مفيش مفتاح بيتغيّر بسبب غياب ميكانيكي.');
out.push('2. الحكم بيتكتب بعد قراءة الصفحة نفسها، وبيتسجل في `docs/answer-key-audit.md` لو اتصحح حاجة.');
out.push('3. الكتاب اللي البنك اتبنى منه هو المرجع. أي نسخة متحمّلة من الوزارة دليل مبدئي بس؛ لو اختلفت مع نسخة الريبو، ده تسجيل لوحده بيتقال لصاحب المشروع، مش تصحيح.');
out.push('4. لكل تعارض: هل بنك التدريب الجديد فيه النسخة الصح أصلاً؟ لو آه، فالموقع كان بيقول للطالب حاجتين مختلفين في نفس الدرس.');
out.push('5. حالات الدروس ثلاث درجات: «اتقرأ بالعين» (وفيها الحكم)، و«عدّى الفحص الميكانيكي بس» (الفحص الرخيص، مش حكم)، و«لسه ما اتقراش». درس مالوش حكم ومالوش فحص ميكانيكي بيتكتب «لسه ما اتقراش»، ومفيش درس بيتقال عليه سليم بالفحص الرخيص لوحده.');
out.push('');

for (const bankId of Object.keys(VERDICTS)) {
    const lessons = lessonsOf(bankId);
    const verdicts = VERDICTS[bankId];
    const read = [...lessons.entries()].filter(([key]) => verdicts[key]);
    const oldTotal = [...lessons.values()].reduce((a, r) => a + r.old, 0);
    const readOld = read.reduce((a, [, r]) => a + r.old, 0);
    out.push('## ' + bankId);
    out.push('');
    const mechLessons = MECH && MECH.bankId === bankId ? Object.values(MECH.lessons) : [];
    const mechFull = mechLessons.filter((r) => !r.pagesMissing.length);
    const mechClean = mechFull.filter((r) => !r.candidates);
    out.push('دروس في البنك: ' + ARABIC_DIGITS(lessons.size) + ' · أسئلة المنهج القديمة: ' + ARABIC_DIGITS(oldTotal)
        + ' · اتقرأ بالعين: ' + ARABIC_DIGITS(read.length) + ' درس (' + ARABIC_DIGITS(readOld) + ' سؤال قديم)');
    if (MECH && MECH.bankId === bankId) {
        out.push('');
        out.push('الفحص الميكانيكي (كلمات منصوصة بس، مفيش أرقام): اتفحص ' + ARABIC_DIGITS(MECH.totals.checked) + ' من ' + ARABIC_DIGITS(MECH.totals.questions)
            + ' سؤال · ' + ARABIC_DIGITS(mechFull.length) + ' درس اتفحص كامل · ' + ARABIC_DIGITS(mechClean.length) + ' منهم من غير أي مرشح · '
            + ARABIC_DIGITS(MECH.totals.candidates) + ' مرشح للمراجعة. الحالة دي **مش** قراءة بالعين.');
    }
    out.push('');
    const items = read.flatMap(([key, r]) => (verdicts[key].items || []).map((it) => ({ ...it, lesson: r.lesson, page: r.page })));
    if (items.length) {
        out.push('### التعارضات اللي اتلقت');
        out.push('');
        out.push('| السؤال | الدرس | اللي السؤال بيقوله | اللي الكتاب بيقوله | الحكم | بنك التدريب |');
        out.push('|---|---|---|---|---|---|');
        for (const it of items) {
            out.push('| ' + it.id + ' | ' + it.lesson + ' (ص' + ARABIC_DIGITS(it.page) + ') | ' + it.before + ' | ' + it.book + ' | ' + it.verdict + ' | ' + it.training + ' |');
        }
        out.push('');
    }
    out.push('### حالة الدروس');
    out.push('');
    out.push('| الدرس | الصفحة | أسئلة قديمة | تدريب | الحالة |');
    out.push('|---|---|---|---|---|');
    const rows = [...lessons.entries()].sort((a, b) => String(a[1].page).localeCompare(String(b[1].page), 'ar', { numeric: true }));
    for (const [key, r] of rows) {
        if (!r.old && !r.training) continue;
        const v = verdicts[key];
        const status = v ? STATUS_LABEL[v.status] + (v.note ? ' — ' + v.note : '') : mechLabel(mechRow(bankId, key));
        out.push('| ' + r.lesson + ' | ' + (r.page === undefined ? '—' : ARABIC_DIGITS(r.page)) + ' | ' + ARABIC_DIGITS(r.old) + ' | ' + ARABIC_DIGITS(r.training) + ' | ' + status + ' |');
    }
    out.push('');
    if (MECH && MECH.bankId === bankId && MECH.candidates.length) {
        out.push('### مرشحين الفحص الميكانيكي (ترياج — مش حكم)');
        out.push('');
        out.push('كلمة أو اسم بين «» في نص السؤال أو في الإجابة الصح مش موجود في صفحة السؤال. أغلب المرشحين بيطلع غلط OCR، والباقي بيتقرأ بالعين قبل أي حكم.');
        out.push('');
        out.push('| السؤال | الدرس | الصفحة | المنصوص في السؤال | ناقص من الصفحة |');
        out.push('|---|---|---|---|---|');
        for (const c of MECH.candidates) {
            out.push('| ' + c.id + ' | ' + c.lesson + ' | ' + ARABIC_DIGITS(c.page) + ' | «' + c.quote + '» | ' + c.missing.join('، ') + ' |');
        }
        out.push('');
    }
}

const file = path.join(root, 'docs/book-contradictions.md');
fs.writeFileSync(file, out.join('\n'), 'utf8');
console.log('كتبت docs/book-contradictions.md — ' + out.length + ' سطر');
