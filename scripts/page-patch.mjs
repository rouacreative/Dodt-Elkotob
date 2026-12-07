import fs from 'fs'; import path from 'path'; import * as esbuild from 'esbuild'; import os from 'os';
const [srcFile, bankId] = process.argv.slice(2);
const fix = JSON.parse(fs.readFileSync(srcFile,'utf8'));
const p='src/data/banks/'+bankId+'.ts';
const src=fs.readFileSync(p,'utf8');
const tmp=path.join(os.tmpdir(),'pp-'+bankId+'-'+Date.now()+'.mjs');
fs.writeFileSync(tmp, esbuild.transformSync(src,{loader:'ts',format:'esm'}).code);
const bank=(await import('file://'+tmp)).bank; fs.unlinkSync(tmp);
const norm=(t)=>String(t||'').replace(/\s+/g,' ').trim();
let hit=0, miss=0;
for (const q of fix.questions||[]) {
  const target=bank.questions.find(b=>norm(b.text)===norm(q.text));
  if(!target){ miss++; console.log('MISS', norm(q.text).slice(0,50)); continue; }
  if(q.page) target.page=q.page;
  hit++;
}
const head=src.slice(0, src.indexOf('export const bank'));
fs.writeFileSync(p, head+'export const bank: Bank = '+JSON.stringify(bank,null,4)+';\n');
console.log('patched',hit,'missed',miss);
