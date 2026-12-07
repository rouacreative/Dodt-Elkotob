import fs from 'fs'; import path from 'path';
const dir='src/data/banks';
const STAGE={prep:'المرحلة الإعدادية',primary:'المرحلة الابتدائية',secondary:'المرحلة الثانوية'};
const ORD={'1':'الأول','2':'الثاني','3':'الثالث','4':'الرابع','5':'الخامس','6':'السادس'};
const SUF={prep:'الإعدادي',primary:'الابتدائي',secondary:'الثانوي'};
const SUBS={'english-second-language':'اللغة الإنجليزية (لغة ثانية)'};
let changed=[];
for (const f of fs.readdirSync(dir)) {
  if (!/\.ts$/.test(f) || ['meta.ts','index.ts'].includes(f)) continue;
  const p=path.join(dir,f); let s=fs.readFileSync(p,'utf8');
  const before=s;
  const sm=s.match(/"stage":\s*"([^"]*)"/); const gm=s.match(/"grade":\s*"([^"]*)"/);
  if (!sm||!gm) continue;
  const stage=sm[1], grade=gm[1];
  if (STAGE[stage] && ORD[grade]) {
    s=s.replace(/"stage":\s*"[^"]*"/, '"stage": "'+STAGE[stage]+'"');
    s=s.replace(/"grade":\s*"[^"]*"/, '"grade": "الصف '+ORD[grade]+' '+SUF[stage]+'"');
  }
  const subm=s.match(/"subject":\s*"([^"]*)"/);
  if (subm && SUBS[subm[1]]) s=s.replace(/"subject":\s*"[^"]*"/, '"subject": "'+SUBS[subm[1]]+'"');
  if (s!==before){ fs.writeFileSync(p,s); changed.push(f.replace(/\.ts$/,'')); }
}
console.log('fixed', changed.length, changed.join(', '));
