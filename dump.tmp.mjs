import fs from 'node:fs'; import ts from 'typescript';
const bank=process.argv[2];
const src=fs.readFileSync('src/data/training/'+bank+'.ts','utf8');
const js=ts.transpileModule(src,{compilerOptions:{module:'commonjs',target:'es2019'}}).outputText;
const m={exports:{}}; new Function('module','exports','require',js)(m,m.exports,()=>({}));
const qs=(m.exports.SETS||[]).flatMap(s=>s.questions).filter(q=>q.training&&q.training.type==='essay');
const by={};
for(const q of qs){const k=(q.unit||'')+'||'+q.lesson; (by[k]=by[k]||[]).push(q);}
for(const [k,list] of Object.entries(by)){
  console.log('\n### '+k+'  [p='+list[0].page+']');
  for(const q of list.slice(0,2)) console.log('Q: '+q.text+'\nA: '+q.training.modelAnswer.slice(0,380));
}
