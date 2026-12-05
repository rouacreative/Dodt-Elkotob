import fs from 'fs';
// Idempotent re-application of every edit I have made to fr2s-t1.
// Worker files are built on older copies of the bank, so each wave can undo them.
const SRC = process.argv[2], OUT = process.argv[3];
const w = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const by = new Map(w.questions.map(q => [q.id, q]));
const log = [];
const set = (id, field, fn) => {
  const q = by.get(id);
  if (!q) { log.push('MISSING ' + id); return; }
  const before = q[field];
  fn(q);
  log.push(id + '.' + field + (JSON.stringify(before) === JSON.stringify(q[field]) ? ' already' : ' patched'));
};

set('fr2seval-969', 'text', q => { q.text = q.text.replace('et ... la journée', 'et ... toute la journée'); });
set('fr2seval-976', 'text', q => { q.text = q.text.replace('vous décidez de venir', 'vous décideriez de venir'); });
set('fr2seval-976', 'options', q => {
  q.options = q.options.map(o => o === 'Quand bien même' ? 'Bien que' : o);
  q.explain = '« au cas où » تفيد الاحتياط لاحتمال قائم وتُتبع بالشرطية (vous décideriez)، أما « à supposer que » و« bien que » فتتبعهما صيغة subjonctif، و« même si » تُتبع بالمضارع لا بالشرطية.';
});
set('fr2seval-977', 'options', q => {
  q.options = q.options.map(o => o === 'Puisque' ? 'Parce que' : o);
  q.explain = '« comme » تقدّم سببًا واضحًا وتُوضع في بداية الجملة قبل الجملة الرئيسية، أما « parce que » فلا تبدأ الجملة عادة، و« de façon à » تفيد الغرض، و« même si » تفيد التنازل.';
});
set('fr2seval-989', 'explain', q => {
  q.explain = q.explain.replace('ص٤٢٤', 'ص١٢٤');
});
const fixEx = (id) => set(id, 'explain', q => {
  const ord = { '1': 'الأول', '3': 'الثالث' };
  const let_ = { c: 'ج', e: 'هـ', g: 'ز' };
  q.explain = q.explain.replace(/(تمرين\s*)?ص١٢٤\s*ex\.(\d)([a-z])?/g, (m, pre, n, l) =>
    'التمرين ' + (ord[n] || n) + (l ? ' (' + (let_[l] || l) + ')' : '') + ' في ص١٢٤');
});
['fr2seval-988','fr2seval-989','fr2seval-991','fr2seval-993','fr2seval-994','fr2seval-995','fr2seval-996'].forEach(fixEx);
set('fr2su1-970', 'explain', q => {
  q.explain = q.explain.replace('أما الطبخ اليومي والغسيل والتنظيف فعلى الزوجة.',
    'أما الطبخ اليومي والغسيل فمن عمل الزوجة، والتنظيف العام (« le ménage ») عليها أيضًا، لكن المكنسة الكهربائية على الزوج (« c\'est Michel qui passe l\'aspirateur »).');
});
set('fr2seval-1036', 'options', q => {
  q.options = q.options.map(o => o.replace(/^à la /, 'la ').replace(/^à /, '').replace(/^au /, 'le ').replace(/^aux /, 'les '));
});
set('fr2su3-986', 'text', q => { q.text = q.text.replace(' (ص٤٠)', ''); });
set('fr2su3-987', 'text', q => { q.text = q.text.replace(' (ص٤٠)', ''); });
set('fr2seval-1028', 'explain', q => {
  if (!q.explain.includes('liste d')) q.explain = q.explain + ' والنص نفسه يقول « liste d\'attente »، والتمرين في ص١١٧ يصوغها « file d\'attente »، والمقصود واحد.';
});
set('fr2seval-1003', 'options', q => {
  q.options = q.options.map(o => o === 'il ne restera pas longtemps dans cette prison' ? 'il ne recevra plus aucune visite dans sa cellule' : o);
  q.explain = 'تعبير « ne pas faire de vieux os » يعني أن الشخص سيموت قريبًا، وهو ما يفهمه السجّان في الحكاية من الحكم الصادر ضد van Baerle. والمعنى في قرب الموت لا في الزيارات ولا في الطعام ولا في مكان الإقامة.';
});
set('fr2su2-962', 'options', q => {
  q.options = q.options.map(o => o === 'il a dû recevoir' ? 'il devait la recevoir' : o);
});
set('fr2su2-949', 'text', q => { q.text = 'Que demande Mme Lemercier à ses enfants ?'; });
// retired by the user's decision: a rule question belongs in the précis grammatical
const before = w.questions.length;
w.questions = w.questions.filter(q => q.id !== 'fr2su5-932');
log.push('fr2su5-932 removed: ' + (before !== w.questions.length));
console.log(log.join('\n'));
fs.writeFileSync(OUT, JSON.stringify(w, null, 1));
console.log('wrote', OUT, w.questions.length);
