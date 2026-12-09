import fs from 'node:fs';
import { execSync } from 'node:child_process';
import ts from 'typescript';
const load = (src) => { const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText; const m = { exports: {} }; new Function('module', 'exports', 'require', js)(m, m.exports, () => ({})); return m.exports; };
const DIRS = ['src/data/banks', 'src/data/training'];
let checked = 0, bad = 0, changed = 0;
for (const dir of DIRS) for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ts') && !['index.ts', 'meta.ts'].includes(x))) {
  const cur = fs.readFileSync(dir + '/' + f, 'utf8');
  let old;
  try { old = execSync('git show HEAD:' + dir + '/' + f, { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch { continue; }
  const qs = (x) => (x && x.bank ? x.bank.questions : (x && x.SETS ? x.SETS.flatMap((s) => s.questions) : null));
  const qa = qs(load(old)), qb = qs(load(cur));
  if (!qa || !qb) continue;
  const map = new Map(qb.map((q) => [q.id, q]));
  for (const q of qa) {
    const n = map.get(q.id);
    if (!n) { console.log('MISSING', q.id); bad++; continue; }
    checked++;
    const ta = Array.isArray(q.options) && typeof q.answer === 'number' ? q.options[q.answer] : null;
    const tb = Array.isArray(n.options) && typeof n.answer === 'number' ? n.options[n.answer] : null;
    if (ta !== tb) { console.log('CORRECT-TEXT CHANGED', q.id, JSON.stringify(ta), '->', JSON.stringify(tb)); bad++; }
    if (JSON.stringify(q.options) !== JSON.stringify(n.options)) changed++;
    const sa = [...(q.options || [])].sort().join('\u0001'), sb = [...(n.options || [])].sort().join('\u0001');
    if (sa !== sb) { console.log('OPTION SET CHANGED', q.id); bad++; }
  }
}
console.log('اتفحص', checked, 'سؤال | اتغير ترتيبهم', changed, '| مشاكل', bad);
process.exit(bad ? 1 : 0);
