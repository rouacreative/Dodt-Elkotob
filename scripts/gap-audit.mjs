import fs from 'fs'; import path from 'path'; import * as esbuild from 'esbuild'; import os from 'os';
const dir='src/data/banks';
const out=[];
for (const f of fs.readdirSync(dir)) {
  if (!/\.ts$/.test(f) || ['meta.ts','index.ts'].includes(f)) continue;
  const id=f.replace(/\.ts$/,'');
  let bank; try {
    const tmp=path.join(os.tmpdir(),'g-'+id+'-'+Date.now()+'.mjs');
    fs.writeFileSync(tmp, esbuild.transformSync(fs.readFileSync(path.join(dir,f),'utf8'),{loader:'ts',format:'esm'}).code);
    bank=(await import('file://'+tmp)).bank; fs.unlinkSync(tmp);
  } catch(e){ continue; }
  if(!bank) continue;
  const nums=[];
  for (const q of bank.questions||[]) {
    const m=String(q.id||'').match(/^(.*?)-(\d+)$/);
    if (m && m[1]===id) nums.push(+m[2]);
  }
  if (nums.length<20) continue;
  nums.sort((a,b)=>a-b);
  const gaps=[];
  for (let i=1;i<nums.length;i++){ const d=nums[i]-nums[i-1]; if (d>4) gaps.push([nums[i-1]+1,nums[i]-1,d-1]); }
  if (gaps.length) out.push({id,count:bank.questions.length,gaps:gaps.sort((a,b)=>b[2]-a[2]).slice(0,3)});
}
out.sort((a,b)=>b.gaps[0][2]-a.gaps[0][2]);
for (const r of out.slice(0,15)) console.log(r.id, '| q='+r.count, '| gaps:', r.gaps.map(g=>g[0]+'-'+g[1]+' ('+g[2]+')').join(', '));
console.log('banks with gaps:', out.length);
