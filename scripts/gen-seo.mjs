// توليد ملفات السيو: sitemap.xml و robots.txt و llms.txt
// كل الروابط بتتبني من بيانات المنهج والبنوك نفسها، فالسايت ماب بيتحدّث مع كل نشر.
// الاستخدام: node scripts/gen-seo.mjs

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = (process.env.SITE_URL || 'https://dodt-elkotob.vercel.app').replace(/\/+$/, '');

async function importTs(relPath) {
    const file = path.join(root, relPath);
    const tmp = path.join(os.tmpdir(), `seo-${path.basename(relPath).replace(/\W/g, '-')}-${Date.now()}.mjs`);
    // بنعمل bundle لأن ملفات زي papers/index.ts بتستورد ملفات تانية.
    await esbuild.build({
        entryPoints: [file],
        bundle: true,
        format: 'esm',
        platform: 'node',
        write: true,
        outfile: tmp,
        logLevel: 'silent',
        loader: { '.png': 'dataurl', '.jpg': 'dataurl', '.jpeg': 'dataurl', '.webp': 'dataurl', '.svg': 'dataurl', '.woff2': 'dataurl' },
    });
    const mod = await import('file://' + tmp);
    fs.unlinkSync(tmp);
    return mod;
}

const enc = (part) => encodeURIComponent(part);
const lessonSlug = (key) => {
    let hash = 5381;
    for (let i = 0; i < key.length; i += 1) hash = ((hash * 33) ^ key.charCodeAt(i)) >>> 0;
    return `k${hash.toString(36)}`;
};

const { STAGES } = await importTs('src/data/curriculum.ts');
const { PAPERS } = await importTs('src/data/papers/index.ts');
const { subjectSlug } = await importTs('src/lib/slugs.ts');
const { TRAINING_SETS } = await importTs('src/data/training/index.ts');

const banksDir = path.join(root, 'public', 'banks');
const bankFiles = fs.readdirSync(banksDir).filter((name) => name.endsWith('.json') && !['index.json', 'manifest.json'].includes(name));
const banks = bankFiles.map((name) => JSON.parse(fs.readFileSync(path.join(banksDir, name), 'utf8')));
const bankById = new Map(banks.map((bank) => [bank.bankId, bank]));

const urls = [];
const add = (loc, { priority = 0.6, changefreq = 'weekly', lastmod } = {}) => {
    if (urls.some((item) => item.loc === loc)) return;
    urls.push({ loc, priority, changefreq, lastmod });
};

const today = new Date().toISOString().slice(0, 10);

// الرئيسية
add('/', { priority: 1.0, changefreq: 'daily', lastmod: today });
add('/books', { priority: 0.7, changefreq: 'weekly', lastmod: today });
add('/teacher', { priority: 0.5, changefreq: 'monthly', lastmod: today });
add('/teacher/register', { priority: 0.4, changefreq: 'monthly', lastmod: today });
add('/student/login', { priority: 0.4, changefreq: 'monthly', lastmod: today });
add('/student/register', { priority: 0.4, changefreq: 'monthly', lastmod: today });

for (const stage of STAGES) {
    add(`/stages/${enc(stage.id)}`, { priority: 0.8, changefreq: 'weekly', lastmod: today });
    for (const year of stage.years) {
        add(`/years/${enc(year.id)}`, { priority: 0.8, changefreq: 'weekly', lastmod: today });
        add(`/books/${enc(year.id)}`, { priority: 0.5, changefreq: 'weekly', lastmod: today });
        for (const subject of year.subjects) {
            if (!subject.bankId || !bankById.has(subject.bankId)) continue;
            const slug = subjectSlug(subject.name);
            const base = `/years/${enc(year.id)}/${enc(slug)}`;
            add(base, { priority: 0.9, changefreq: 'weekly', lastmod: today });
            add(`${base}/exams`, { priority: 0.7, changefreq: 'weekly', lastmod: today });
            add(`${base}/books`, { priority: 0.5, changefreq: 'weekly', lastmod: today });
            // تاب التدريب: صفحات بتتجمع من بنوك التدريب والتوقعات، ولازم تتفهرس زي الدروس.
            const trainingCount = TRAINING_SETS.filter((set) => set.bankId === subject.bankId)
                .reduce((n, set) => n + (set.questions || []).length, 0);
            if (trainingCount) add(`${base}/training`, { priority: 0.7, changefreq: 'weekly', lastmod: today });
            add(`/study/${enc(year.id)}/${enc(slug)}`, { priority: 0.7, changefreq: 'weekly', lastmod: today });
            add(`/exam/${enc(year.id)}/${enc(slug)}`, { priority: 0.6, changefreq: 'weekly', lastmod: today });

            const bank = bankById.get(subject.bankId);
            const seen = new Set();
            for (const question of bank.questions || []) {
                const key = `${question.unit || bank.unit}||${question.lesson}`;
                if (!key || seen.has(key)) continue;
                seen.add(key);
                add(`/lessons/${enc(year.id)}/${enc(slug)}/${lessonSlug(key)}`, { priority: 0.7, changefreq: 'weekly', lastmod: today });
            }
            for (const row of bank.lessons || []) {
                const key = `${row.unit}||${row.lesson}`;
                if (seen.has(key)) continue;
                seen.add(key);
                add(`/lessons/${enc(year.id)}/${enc(slug)}/${lessonSlug(key)}`, { priority: 0.7, changefreq: 'weekly', lastmod: today });
            }
        }
    }
}

for (const paper of PAPERS) {
    add(`/papers/${enc(paper.id)}`, { priority: 0.6, changefreq: 'monthly', lastmod: today });
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
    .map(
        (item) => `  <url>
    <loc>${SITE}${item.loc}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority.toFixed(1)}</priority>
  </url>`,
    )
    .join('\n')}
</urlset>
`;

const robots = `# دودة الكتب — robots
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/
Disallow: /join
Disallow: /e/
Disallow: /r/
Disallow: /h/
Disallow: /booklets/
Disallow: /*/print
Disallow: /prototype/

Sitemap: ${SITE}/sitemap.xml
`;

const totalQuestions = banks.reduce((sum, bank) => sum + (bank.questions || []).length, 0);
const trainingQuestions = TRAINING_SETS.reduce((n, set) => n + (set.questions || []).length, 0);
const predictionQuestions = TRAINING_SETS.reduce((n, set) => n + (set.questions || []).filter((q) => q.source === 'predictions').length, 0);
const llms = `# دودة الكتب (Dodt El-Kotob)

> منصة مصرية لأسئلة الاختيار من متعدد على مناهج وزارة التربية والتعليم، مرتبة بالمرحلة والصف والمادة والدرس، بوضع «دراسة» (إجابة وشروح فورًا) و«امتحان» (درجة في الآخر). المحتوى مجاني للطلبة، ولوحة المدرس بتخلي المدرس يعمل امتحانات أونلاين وملازم وكتب PDF.

- عدد البنوك: ${banks.length} بنك أسئلة
- عدد الأسئلة: ${totalQuestions} سؤال
- أسئلة التدريب والتوقعات: ${trainingQuestions} سؤال (منها ${predictionQuestions} سؤال توقعات من فيديوهات مراجعة، مش امتحانات وزارية)
- اللغة: العربية (المحتوى)، مع مواد لغات أجنبية
- الدولة: مصر

## الأقسام الأساسية
- [الرئيسية](${SITE}/): اختيار المرحلة والصف
- [المراحل](${SITE}/stages/primary): المرحلة الابتدائية (وبعدها الإعدادية والثانوية)
- [كتب المنهج](${SITE}/books): ملازم ومراجعات بصيغة PDF
- [للمدرسين](${SITE}/teacher): لوحة المدرس والاشتراك
- [دخول الطلبة](${SITE}/student/login): متابعة المحاولات والدرجات

## ملاحظات
- كل صفحة مادة فيها قايمة دروس البنك وعدد الأسئلة، وكل درس فيه وضع دراسة وامتحان.
- تاب التدريب (/years/<الصف>/<المادة>/training) فيه أسئلة إضافية على كتاب الطالب، وأسئلة «توقعات» مستخرجة من فيديوهات مراجعة وموسومة بشارة توقعات.
- صفحات الإدارة (/admin) والنتائج الخاصة (/r/, /h/, /e/) مش للفهرسة.
- الملف الكامل للروابط: ${SITE}/sitemap.xml
`;

fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(root, 'public', 'robots.txt'), robots);
fs.writeFileSync(path.join(root, 'public', 'llms.txt'), llms);
console.log(`sitemap: ${urls.length} رابط · robots · llms · ${banks.length} بنك · ${totalQuestions} سؤال`);
