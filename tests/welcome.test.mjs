import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './load.mjs';

const { welcomeMessage, whatsappShareLink, normalizeWhatsapp, STAGE_OPTIONS, LOGIN_URL } = loadTs('src/exams/welcome.ts');

test('رسالة الترحيب فيها الاسم ولينك الدخول والإيميل', () => {
    const msg = welcomeMessage('سارة', 'sara@example.com');
    assert.match(msg, /سارة/);
    assert.match(msg, /sara@example.com/);
    assert.ok(msg.includes(LOGIN_URL));
});

test('رسالة الترحيب من غير اسم مش بتطلع فاضية', () => {
    const msg = welcomeMessage('   ');
    assert.match(msg, /أستاذنا/);
});

test('رقم واتساب مصري بيتحوّل لصيغة wa.me', () => {
    assert.equal(normalizeWhatsapp('01550130114'), '201550130114');
    assert.equal(normalizeWhatsapp('0100 123 4567'), '201001234567');
    assert.equal(normalizeWhatsapp('+20 155 013 0114'), '201550130114');
    assert.equal(normalizeWhatsapp('12345'), '');
});

test('لينك واتساب بيرجع لينك اختيار جهة اتصال لو الرقم مش صح', () => {
    assert.match(whatsappShareLink('01550130114', 'أهلاً'), /^https:\/\/wa\.me\/201550130114\?text=/);
    assert.match(whatsappShareLink('', 'أهلاً'), /^https:\/\/wa\.me\/\?text=/);
});

test('قايمة المراحل فيها ١٢ مرحلة', () => {
    assert.equal(STAGE_OPTIONS.length, 12);
    assert.ok(STAGE_OPTIONS.includes('الصف الثالث الثانوي'));
});
