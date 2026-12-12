import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './load.mjs';

const quiz = loadTs('src/lib/quiz.ts', { '../data/lesson-aliases.json': {} });

const sample = (n) => Array.from({ length: n }, (_, i) => ({
    id: `q${i}`,
    unit: 'u',
    lesson: 'l',
    text: `سؤال ${i}`,
    options: ['أ', 'ب', 'ج', 'د'],
    answer: i % 4,
    explain: '',
}));

test('نفس البذرة بتطلع نفس الترتيب', () => {
    const a = quiz.prepare(sample(12), 8, quiz.seededRandom(1234));
    const b = quiz.prepare(sample(12), 8, quiz.seededRandom(1234));
    assert.deepEqual(a.map((q) => q.id), b.map((q) => q.id));
    assert.deepEqual(a.map((q) => q.options), b.map((q) => q.options));
});

test('بذرتين مختلفتين بتطلعوا ترتيب مختلف', () => {
    const a = quiz.prepare(sample(12), 8, quiz.seededRandom(1)).map((q) => q.id).join(',');
    const b = quiz.prepare(sample(12), 8, quiz.seededRandom(2)).map((q) => q.id).join(',');
    assert.notEqual(a, b);
});

test('بعد خلط الاختيارات، الإجابة الصح بتفضل هي نفس النص', () => {
    const list = sample(20);
    const prepared = quiz.prepare(list, 20, quiz.seededRandom(99));
    for (const q of prepared) {
        const original = list.filter((row) => row.id === q.id)[0];
        assert.equal(q.options[q.answer], original.options[original.answer], `السؤال ${q.id}`);
        assert.deepEqual([...q.options].sort(), [...original.options].sort());
    }
});

test('الحد الأقصى للأسئلة بيتحترم', () => {
    assert.equal(quiz.prepare(sample(30), 10, quiz.seededRandom(7)).length, 10);
    assert.equal(quiz.prepare(sample(4), 10, quiz.seededRandom(7)).length, 4);
});
