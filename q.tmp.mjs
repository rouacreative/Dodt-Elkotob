import fs from 'node:fs';import path from 'node:path';import ts from 'typescript';
const src=fs.readFileSync('/downloads/dodt-elkotob-app/src/data/banks/ar3s-t1.ts','utf8');
const js=ts.transpileModule(src,{compilerOptions:{module:'commonjs',target:'es2019'}}).outputText;
const m={exports:{}};new Function('module','exports','require',js)(m,m.exports,()=>({}));
const bank=m.exports.bank;
const hits=bank.questions.filter(q=>JSON.stringify(q).includes('غلب'));
for(const q of hits) console.log(JSON.stringify({id:q.id,unit:q.unit,lesson:q.lesson,page:q.page,text:q.text,options:q.options,answer:q.answer,explain:q.explain}));
console.log('total hits '+hits.length);
