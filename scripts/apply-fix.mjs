import fs from 'fs';
import * as esbuild from 'esbuild';
import os from 'os'; import path from 'path';
const [fixFile, bankId] = process.argv.slice(2);
const fix = JSON.parse(fs.readFileSync(fixFile,'utf8'));
const p = 'src/data/banks/' + bankId + '.ts';
const src = fs.readFileSync(p,'utf8');
const tmp = path.join(os.tmpdir(), 'bank-'+bankId+'-'+Date.now()+'.mjs');
fs.writeFileSync(tmp, esbuild.transformSync(src,{loader:'ts',format:'esm'}).code);
const mod = await import('file://'+tmp); fs.unlinkSync(tmp);
const bank = mod.bank;
const before = bank.questions.length;
const del = new Set((fix.delete||[]).map(String));
bank.questions = bank.questions.filter(q => !del.has(String(q.id)));
let patched = 0;
for (const pt of (fix.patch||[])) {
  const q = bank.questions.find(q => String(q.id) === String(pt.id));
  if (!q) { console.log('PATCH MISS', pt.id); continue; }
  for (const [k,v] of Object.entries(pt)) { if (k==='id'||k==='reason') continue; q[k]=v; }
  patched++;
}
const head = src.slice(0, src.indexOf('export const bank'));
fs.writeFileSync(p, head + 'export const bank: Bank = ' + JSON.stringify(bank,null,4) + ';\n');
console.log('deleted', before-bank.questions.length, 'patched', patched, 'total', bank.questions.length);
