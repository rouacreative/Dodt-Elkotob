import fs from 'fs';
const SRC = process.argv[2];
const OUT = process.argv[3];
const w = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const by = new Map(w.questions.map(q => [q.id, q]));
const log = [];

// 969: "dans la journée" is also valid French, so the key was not unique.
// Add "toute" so only "pendant" fits, keeping all four distractors.
{
  const q = by.get('fr2seval-969');
  const before = q.text;
  q.text = q.text.replace('et ... la journée', 'et ... toute la journée');
  if (q.text === before) throw new Error('969 stem not patched');
  log.push('969 stem: ' + q.text);
}

// 976: "Au cas où" requires the conditionnel, but the stem had "vous décidez";
// with the present, "Même si" was the only grammatical choice. Fix the stem to
// the conditionnel and swap the "Quand bien même" distractor (also correct with
// the conditionnel) for "Bien que" + subjonctif, which is clearly wrong here.
{
  const q = by.get('fr2seval-976');
  q.text = q.text.replace('vous décidez de venir', 'vous décideriez de venir');
  if (!q.text.includes('décideriez')) throw new Error('976 stem not patched');
  if (q.options[3] !== 'Quand bien même') throw new Error('976 option 3 unexpected: ' + q.options[3]);
  q.options[3] = 'Bien que';
  q.explain = '« au cas où » تفيد الاحتياط لاحتمال قائم وتُتبع بالشرطية (vous décideriez)، أما « à supposer que » و« bien que » فتتبعهما صيغة subjonctif، و« même si » تُتبع بالمضارع لا بالشرطية.';
  log.push('976 stem: ' + q.text + ' | opt3: ' + q.options[3]);
}

// 977: "Puisque" is also correct at the head of a sentence, so the item had two
// right answers. Restore the usual distractor: "parce que" does not open a sentence.
{
  const q = by.get('fr2seval-977');
  if (q.options[0] !== 'Puisque') throw new Error('977 option 0 unexpected: ' + q.options[0]);
  q.options[0] = 'Parce que';
  q.explain = '« comme » تقدّم سببًا واضحًا وتُوضع في بداية الجملة قبل الجملة الرئيسية، أما « parce que » فلا تبدأ الجملة عادة، و« de façon à » تفيد الغرض، و« même si » تفيد التنازل.';
  log.push('977 opt0: ' + q.options[0]);
}

console.log(log.join('\n'));
fs.writeFileSync(OUT, JSON.stringify(w, null, 1));
console.log('wrote', OUT, w.questions.length);
