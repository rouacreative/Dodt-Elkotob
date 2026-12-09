// توزيع مواضع الإجابة الصحيحة في بنوك الاختيار من متعدد — عشوائي مزروع (seeded)،
// فإعادة التشغيل على نفس الملف بتطلع نفس النتيجة بالظبط ومبتغيّرش حاجة.
// الاستخدام: node scripts/normalize-answer-positions.mjs           (قياس بس)
//            node scripts/normalize-answer-positions.mjs --write    (كتابة)
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const banksDir = path.join(root, 'src/data/banks');
const write = process.argv.includes('--write');
const SKIP = new Set(['index.ts', 'meta.ts']);

const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const seedOf = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

const POSITIONAL = /(كل\s*ما\s*سبق|لا\s*شيء\s*مما\s*سبق|جميع\s*ما\s*سبق|لا\s*شي\s*مما\s*سبق|كلاهما|لا\s*أحد\s*مما\s*سبق)/;
const REFERENTIAL = /(أعلاه|أدناه|السابق|التالي|المذكور|كلٌّ منهما|كل منهما)/;
const ORDINAL = /^(الأول|الثاني|الثالث|الرابع|أولا|ثانيا|ثالثا|رابعا|الخطوة\s*الأولى|الخطوة\s*الثانية)/;
const num = (s) => { const v = String(s).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^\d.\-]/g, ''); return v === '' ? null : Number(v); };

// سبب الاستبعاد، أو null لو السؤال يتحرك
function excludeReason(q) {
  const opts = q.options || [];
  if (q.training) return 'نوع مش اختيار من متعدد (' + q.training.type + ')';
  if (opts.length !== 4) return 'مش أربع اختيارات';
  if (opts.some((o) => POSITIONAL.test(String(o)))) return 'اختيار موضعي (كل ما سبق / لا شيء مما سبق)';
  if (opts.some((o) => REFERENTIAL.test(String(o)))) return 'اختيار بيشاور على اختيار تاني (أعلاه/السابق)';
  if (opts.some((o) => ORDINAL.test(String(o).trim()))) return 'اختيارات ترتيبية (الأول/الثاني)';
  const nums = opts.map(num);
  if (nums.every((n) => n !== null)) {
    const asc = nums.every((n, i) => i === 0 || n > nums[i - 1]);
    const desc = nums.every((n, i) => i === 0 || n < nums[i - 1]);
    if (asc || desc) return 'أرقام مرتبة تصاعدي/تنازلي (تسلسل له معنى)';
  }
  return null;
}

const stats = { banks: 0, mcq: 0, moved: 0, skipped: 0, reasons: {}, perBank: [] };
for (const f of fs.readdirSync(banksDir).filter((x) => x.endsWith('.ts') && !SKIP.has(x))) {
  const file = path.join(banksDir, f);
  let src = fs.readFileSync(file, 'utf8');
  const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
  const bank = m.exports.bank;
  if (!bank || !Array.isArray(bank.questions)) continue;
  stats.banks++;
  const before = [0, 0, 0, 0];
  let movedHere = 0;
  const edits = [];
  for (const q of bank.questions) {
    if (!Array.isArray(q.options) || q.options.length !== 4 || typeof q.answer !== 'number') continue;
    stats.mcq++;
    before[q.answer]++;
    const why = excludeReason(q);
    if (why) { stats.skipped++; stats.reasons[why] = (stats.reasons[why] || 0) + 1; continue; }
    const rnd = mulberry32(seedOf(String(q.id)));
    const order = [0, 1, 2, 3];
    for (let i = 3; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const newOptions = order.map((i) => q.options[i]);
    const newAnswer = order.indexOf(q.answer);
    if (newAnswer === q.answer && newOptions.every((o, i) => o === q.options[i])) continue;
    edits.push({ id: q.id, options: newOptions, answer: newAnswer, correct: q.options[q.answer] });
    movedHere++;
  }
  const after = [0, 0, 0, 0];
  for (const e of edits) after[e.answer]++;
  for (const q of bank.questions) if (Array.isArray(q.options) && q.options.length === 4 && typeof q.answer === 'number' && excludeReason(q)) after[q.answer]++;
  stats.moved += movedHere;
  stats.perBank.push({ id: bank.id, n: before.reduce((a, b) => a + b, 0), before: before.join('/'), after: after.join('/'), moved: movedHere });
  if (write && edits.length) {
    for (const e of edits) {
      const start = src.indexOf('"id": "' + e.id + '"');
      if (start < 0) throw new Error('مش لاقي السؤال ' + e.id + ' في ' + f);
      const next = src.indexOf('"id": "', start + 10);
      const end = next < 0 ? src.length : next;
      let seg = src.slice(start, end);
      const optJson = JSON.stringify(e.options, null, 4).split('\n').join('\n            ');
      seg = seg.replace(/"options":\s*\[[\s\S]*?\n\s*\]/, '"options": ' + optJson);
      seg = seg.replace(/"answer":\s*\d+/, '"answer": ' + e.answer);
      src = src.slice(0, start) + seg + src.slice(end);
    }
    fs.writeFileSync(file, src, 'utf8');
  }
}
const top = stats.perBank.map((b) => ({ id: b.id, top: Math.max(...b.before.split('/').map(Number)) / b.n })).sort((a, b) => b.top - a.top);
console.log('بنوك', stats.banks, '| أسئلة اختيار', stats.mcq, '| اتحرك', stats.moved, '| مستبعد', stats.skipped);
console.log('أسباب الاستبعاد:'); for (const k of Object.keys(stats.reasons)) console.log('   ', stats.reasons[k], '—', k);
console.log('أعلى ٨ بنوك في تكدس موضع واحد (قبل):'); for (const t of top.slice(0, 8)) console.log('   ', t.id, (t.top * 100).toFixed(0) + '%');
console.log(write ? 'اتكتبت الملفات' : 'قياس بس — للكتابة: --write');
