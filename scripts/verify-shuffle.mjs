import fs from 'node:fs';
import { execSync } from 'node:child_process';
import ts from 'typescript';

function load(src) {
  const js = ts.transpileModule(src, { compilerOptions: { module: 'commonjs', target: 'es2019' } }).outputText;
  const m = { exports: {} };
  new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
  const ex = m.exports;
  return (ex.bank ? ex.bank.questions : (ex.SETS || []).flatMap((s) => s.questions || []));
}
const files = execSync('git diff --name-only', { encoding: 'utf8' }).trim().split('\n').filter((f) => f.startsWith('src/data/') && f.endsWith('.ts'));
let bad = 0, checked = 0, moved = 0, totalMcq = 0, newIds = 0;
const dist = [0, 0, 0, 0];
for (const f of files) {
  const before = load(execSync(`git show HEAD:${f}`, { encoding: 'utf8', maxBuffer: 1 << 28 }));
  const after = load(fs.readFileSync(f, 'utf8'));
  if (before.length !== after.length) console.log('COUNT CHANGED (merge)', f, before.length, '->', after.length);
  const bm = new Map(before.map((q) => [q.id, q]));
  for (const q of after) {
    const b = bm.get(q.id);
    if (!b) { newIds++; continue; }
    checked++;
    if (JSON.stringify(b.text) !== JSON.stringify(q.text)) { console.log('TEXT CHANGED', f, q.id); bad++; }
    const bopts = Array.isArray(b.options) ? b.options : [];
    const aopts = Array.isArray(q.options) ? q.options : [];
    if (bopts.length !== aopts.length) { console.log('OPTIONS COUNT', f, q.id, bopts.length, aopts.length); bad++; continue; }
    const bs = JSON.stringify([...bopts].sort());
    const as = JSON.stringify([...aopts].sort());
    if (bs !== as) { console.log('OPTIONS SET CHANGED', f, q.id); bad++; continue; }
    if (typeof b.answer === 'number' && b.answer >= 0 && b.answer < bopts.length) {
      totalMcq++;
      if (bopts[b.answer] !== aopts[q.answer]) { console.log('CORRECT TEXT CHANGED', f, q.id, JSON.stringify(bopts[b.answer]), JSON.stringify(aopts[q.answer])); bad++; }
      if (b.answer !== q.answer) moved++;
      if (q.answer < 4) dist[q.answer]++;
    } else if (JSON.stringify(b.training) !== JSON.stringify(q.training)) { console.log('TRAINING BLOCK CHANGED', f, q.id); bad++; }
    if (JSON.stringify(b.bank) !== JSON.stringify(q.bank)) { console.log('BANK FIELD CHANGED', f, q.id); bad++; }
    if (JSON.stringify(b.fix) !== JSON.stringify(q.fix)) { console.log('FIX FIELD CHANGED', f, q.id); bad++; }
    if (b.unit !== q.unit || b.lesson !== q.lesson || b.page !== q.page) { console.log('META CHANGED', f, q.id); bad++; }
  }
}
console.log('new questions (merge additions)', newIds);
console.log('files', files.length, 'questions checked', checked, '| mcq', totalMcq, '| answer index moved', moved, '| problems', bad);
console.log('new mcq distribution', dist.join('/'), '(' + dist.map((d) => Math.round(100 * d / Math.max(1, totalMcq)) + '%').join('/') + ')');
