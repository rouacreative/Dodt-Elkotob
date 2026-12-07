// دمج ملفات الأضافات في بنوك الأسئلة.
// الاستخدام: node scripts/merge-bank.mjs /downloads/add-1.json [/downloads/add-2.json ...]
// الملف لازم يحتوي bankId و questions[]. الإضافة بتتكرر فلترتها بمطابقة نص السؤال + الاختيارات.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const banksDir = path.join(root, 'src', 'data', 'banks');

function stripTs(src, file) {
    const out = esbuild.transformSync(src, { loader: 'ts', format: 'esm' });
    return out.code;
}

async function loadBank(bankId) {
    const file = path.join(banksDir, bankId + '.ts');
    if (!fs.existsSync(file)) throw new Error('مفيش ملف بنك بالاسم ده: ' + file);
    const tmp = path.join(os.tmpdir(), 'bank-' + bankId + '-' + Date.now() + '.mjs');
    fs.writeFileSync(tmp, stripTs(fs.readFileSync(file, 'utf8'), file));
    const mod = await import('file://' + tmp);
    fs.unlinkSync(tmp);
    if (!mod.bank) throw new Error('الملف مش بيصدّر bank: ' + file);
    return mod.bank;
}

const ALLOWED = ['id', 'unit', 'lesson', 'officialLesson', 'topic', 'level', 'text', 'options', 'answer', 'explain', 'page', 'image'];

// LEVEL_FIX: المستويات المسموحة بس «سهل/متوسط/صعب»، وأي كلمة تانية (زي «متقدم») بتتحول «صعب».
const LEVELS = ['سهل', 'متوسط', 'صعب'];
const fixLevel = (value) => {
    if (value === undefined || value === null) return undefined;
    const text = String(value).trim();
    if (!text) return undefined;
    if (LEVELS.includes(text)) return text;
    if (/متقدم|صعب|hard|advanced/i.test(text)) return 'صعب';
    if (/سهل|easy|beginner/i.test(text)) return 'سهل';
    return 'متوسط';
};

function normalize(q) {
    const out = {};
    for (const k of ALLOWED) if (q[k] !== undefined && q[k] !== null) out[k] = q[k];
    if (q.explanation !== undefined && out.explain === undefined) out.explain = q.explanation;
    if (out.level !== undefined) {
        const level = fixLevel(out.level);
        if (level) out.level = level; else delete out.level;
    }
    if (!Array.isArray(out.options)) out.options = [];
    out.options = out.options.map((o) => (o === null || o === undefined ? '' : String(o)));
    out.text = String(out.text ?? '').trim();
    if (typeof out.answer !== 'number') out.answer = Number(out.answer);
    if (!out.explain) out.explain = '';
    // مستوى الصعوبة لازم يكون بالعربي: سهل / متوسط / صعب
    if (out.level) {
        const lv = { easy: 'سهل', medium: 'متوسط', hard: 'صعب' };
        out.level = lv[String(out.level).trim().toLowerCase()] || out.level;
    }
    return out;
}

const key = (q) => q.text.trim() + '||' + q.options.map((o) => String(o).trim()).join('|');

function writeBank(bank) {
    const file = path.join(banksDir, bank.id + '.ts');
    const body = JSON.stringify(bank, null, 4);
    fs.writeFileSync(file, "import type { Bank } from '../types';\n\nexport const bank: Bank = " + body + ";\n");
}

function lessonStats(bank) {
    const map = new Map();
    for (const q of bank.questions) {
        const k = q.lesson || '(بدون درس)';
        map.set(k, (map.get(k) || 0) + 1);
    }
    const rows = [...map.entries()].sort((a, b) => a[1] - b[1]);
    return rows;
}

const argv = process.argv.slice(2);
// --fill N: مايتضافش سؤال لدرس وصل N أسئلة (سد النقص بس)
const fillIdx = argv.indexOf('--fill');
const fillCap = fillIdx >= 0 ? parseInt(argv[fillIdx + 1], 10) : null;
const runStrip = () => {
    const r = spawnSync(process.execPath, [path.join(root, 'scripts', 'strip-page-suffix.mjs'), '--apply'], { stdio: 'inherit' });
    if (r.status !== 0) console.log('تحذير: تنضيف أسماء الدروس فشل');
};

const runExport = () => {
    try {
        const r = spawnSync(process.execPath, [path.join(root, 'scripts', 'export-banks.mjs')], { stdio: 'inherit' });
        if (r.status !== 0) console.log('تحذير: تصدير البنوك فشل');
    } catch (e) {
        console.log('تحذير: تصدير البنوك فشل: ' + e.message);
    }
};

// --bank <id>: لملف فيه مصفوفة أسئلة بس من غير bankId
const bankIdx = argv.indexOf('--bank');
const bankOverride = bankIdx >= 0 ? argv[bankIdx + 1] : null;
const files = argv.filter((a, i) => {
    if (fillIdx >= 0 && (i === fillIdx || i === fillIdx + 1)) return false;
    if (bankIdx >= 0 && (i === bankIdx || i === bankIdx + 1)) return false;
    return true;
});
if (!files.length) {
    console.error('استخدام: node scripts/merge-bank.mjs <ملف-إضافات.json> [...]');
    process.exit(1);
}

const cache = new Map();
const report = [];

for (const f of files) {
    const p = path.resolve(f);
    if (!fs.existsSync(p)) {
        report.push({ file: p, error: 'الملف مش موجود' });
        continue;
    }
    let data;
    try {
        data = JSON.parse(fs.readFileSync(p, 'utf8'));
    } catch (e) {
        report.push({ file: p, error: 'JSON غير صالح: ' + e.message });
        continue;
    }
    const bankId = (data && !Array.isArray(data) ? data.bankId : null) || bankOverride;
    const incoming = Array.isArray(data) ? data : Array.isArray(data.questions) ? data.questions : null;
    if (!bankId || !incoming) {
        report.push({ file: p, error: 'محتاج bankId و questions[]' });
        continue;
    }
    let bank = cache.get(bankId);
    if (!bank) {
        try {
            bank = await loadBank(bankId);
        } catch (e) {
            report.push({ file: p, bankId, error: e.message });
            continue;
        }
    }
    const before = bank.questions.length;
    const seen = new Set(bank.questions.map(key));
    const ids = new Set(bank.questions.map((q) => q.id));
    let maxNum = 0;
    for (const id of ids) {
        const m = String(id).match(/(\d+)$/);
        if (m) maxNum = Math.max(maxNum, parseInt(m[1], 10));
    }
    const lessonCount = new Map();
    for (const q of bank.questions) {
        const k = q.lesson || '';
        lessonCount.set(k, (lessonCount.get(k) || 0) + 1);
    }
    let added = 0;
    let renumbered = 0;
    const dup = [];
    const bad = [];
    for (const raw of incoming) {
        const q = normalize(raw);
        if (!q.text || q.options.length < 2 || Number.isNaN(q.answer)) {
            bad.push(raw.id || q.text.slice(0, 40));
            continue;
        }
        if (fillCap !== null) {
            const cur = lessonCount.get(q.lesson || '') || 0;
            if (cur >= fillCap) continue;
        }
        const k = key(q);
        if (seen.has(k)) {
            dup.push(raw.id || q.text.slice(0, 40));
            continue;
        }
        if (!q.id || ids.has(q.id)) {
            maxNum += 1;
            q.id = bankId + '-' + maxNum;
            renumbered += 1;
        }
        ids.add(q.id);
        seen.add(k);
        bank.questions.push(q);
        lessonCount.set(q.lesson || '', (lessonCount.get(q.lesson || '') || 0) + 1);
        added += 1;
    }
    cache.set(bankId, bank);
    report.push({ file: p, bankId, before, added, after: bank.questions.length, duplicates: dup, rejected: bad, incoming: incoming.length, renumbered });
}

for (const [id, bank] of cache) writeBank(bank);
if (cache.size) {
    runStrip();
    runExport();
    // بيانات البنوك المولّدة لازم تتحدّث مع كل دمج، وإلا عدّادات الموقع تفضل قديمة
    const meta = spawnSync('node', [path.join(root, 'scripts', 'gen-bank-meta.mjs')], { stdio: 'inherit' });
    if (meta.status !== 0) console.error('تحذير: توليد meta فشل');
}

// سطر إجمالي واضح لكل بنك: قبل/بعد، دخل، اتخطى وليه، واترقّم جديد
const byBank = new Map();
for (const r of report) {
    if (r.error) continue;
    const cur = byBank.get(r.bankId) || { files: 0, before: r.before, after: r.after, incoming: 0, added: 0, dup: 0, rejected: 0, renumbered: 0 };
    cur.files += 1;
    cur.after = r.after;
    cur.incoming += r.incoming || 0;
    cur.added += r.added;
    cur.dup += r.duplicates.length;
    cur.rejected += r.rejected.length;
    cur.renumbered += r.renumbered || 0;
    byBank.set(r.bankId, cur);
}
for (const [bankId, t] of byBank) {
    console.log('📊 إجمالي ' + bankId + ': البنك قبل ' + t.before + ' ← بعد ' + t.after + ' | وصل ' + t.incoming + ' من ' + t.files + ' ملف | دخل ' + t.added + ' | اتخطى ' + t.dup + ' (تكرار محتوى) | اترقّم جديد ' + t.renumbered + ' | مرفوض ' + t.rejected);
}

for (const r of report) {
    if (r.error) {
        console.log('✗ ' + r.file + ' — ' + r.error);
        continue;
    }
    console.log('✓ ' + r.bankId + ': ' + r.before + ' ← ' + r.after + ' (اتضاف ' + r.added + ')');
    if (r.duplicates.length) console.log('   مكرر واتخطى: ' + r.duplicates.length + ' — ' + r.duplicates.slice(0, 10).join(', '));
    if (r.rejected.length) console.log('   مرفوض (ناقص بيانات): ' + r.rejected.length + ' — ' + r.rejected.slice(0, 10).join(', '));
    const bank = cache.get(r.bankId);
    const rows = lessonStats(bank);
    const under = rows.filter((x) => x[1] < 10);
    console.log('   دروس: ' + rows.length + ' — تحت ١٠: ' + under.length + (under.length ? ' (' + under.map((x) => x[0] + '=' + x[1]).join(' / ') + ')' : ''));
}
