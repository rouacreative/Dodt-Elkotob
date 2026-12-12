import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './load.mjs';

const { listeningScriptOf, isListeningSection } = loadTs('src/lib/listening.ts');

const script = `نص الاستماع (يُقرأ للتلاميذ مرتين):
فِي صَبَاحٍ مُشْمِسٍ خَرَجَ التَّلَامِيذُ إِلَى الْمُتْحَفِ.

نص الإملاء (يُملى على التلاميذ):
الْأُمَمُ لَا تَرْتَقِي إِلَّا بِالْعِلْمِ.`;

test('جزء الاستماع بس اللي بيتعرض، ونص الإملاء بيتقطع', () => {
    const out = listeningScriptOf(script);
    assert.match(out, /الْمُتْحَفِ/);
    assert.doesNotMatch(out, /الْأُمَمُ/);
    assert.doesNotMatch(out, /يُقرأ للتلاميذ/);
});

test('ورقة نصها استماع بس بتفضل زي ما هي', () => {
    const only = 'ذَهَبَ سَامِي إِلَى الْمَدْرَسَةِ.';
    assert.equal(listeningScriptOf(only), only);
});

test('نص فاضي أو مش موجود بيرجع فاضي', () => {
    assert.equal(listeningScriptOf(null), '');
    assert.equal(listeningScriptOf(undefined), '');
    assert.equal(listeningScriptOf(''), '');
});

test('تمييز قسم الاستماع', () => {
    assert.equal(isListeningSection('الاستماع'), true);
    assert.equal(isListeningSection('Listening'), true);
    assert.equal(isListeningSection('النحو'), false);
    assert.equal(isListeningSection(undefined), false);
});
