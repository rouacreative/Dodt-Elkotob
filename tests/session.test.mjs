import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './load.mjs';

// localStorage وهمي بسيط: الجلسة بتتخزن على الجهاز، فبنختبر الواجهة نفسها.
function fakeWindow() {
    const store = new Map();
    const localStorage = {
        getItem: (k) => (store.has(k) ? store.get(k) : null),
        setItem: (k, v) => { store.set(k, String(v)); },
        removeItem: (k) => { store.delete(k); },
    };
    return { store, localStorage, location: { search: '', href: 'https://example.test/lessons/a/b/c' }, history: { state: null, replaceState() {} } };
}

const session = loadTs('src/lib/session.ts');
globalThis.window = fakeWindow();

const state = (id) => ({
    v: 1,
    id,
    kind: 'study',
    bankId: 'history3s-t1',
    lessonKey: 'u||l',
    paperId: null,
    trainingMode: false,
    queue: [{ id: 'q1', text: 'س', options: ['أ', 'ب'], answer: 1 }],
    answers: { q1: 1 },
    trainingAnswers: {},
    pos: 0,
    deadlineAt: null,
    spanMin: 10,
    timedOut: false,
    startedAt: 1,
});

test('الحفظ والاسترجاع بيرجّعوا نفس الحالة', () => {
    session.saveSession(state('abc123'));
    const back = session.loadSession('abc123');
    assert.equal(back.bankId, 'history3s-t1');
    assert.deepEqual(back.answers, { q1: 1 });
    assert.equal(back.queue.length, 1);
});

test('مسح الجلسة بيشيلها من الجهاز', () => {
    session.saveSession(state('gone01'));
    session.clearSession('gone01');
    assert.equal(session.loadSession('gone01'), null);
    assert.equal(session.lastSessionId(), null);
});

test('حالة تالفة أو فاضية بترجع null بدل ما تكسر الصفحة', () => {
    window.localStorage.setItem('dodt:session:bad001', '{ليس JSON');
    assert.equal(session.loadSession('bad001'), null);
    window.localStorage.setItem('dodt:session:empty1', JSON.stringify({ v: 1, id: 'empty1', queue: [] }));
    assert.equal(session.loadSession('empty1'), null);
});

test('معرّف الجلسة بيتقري من الرابط ويتحط فيه', () => {
    window.location.search = '?s=abc123';
    assert.equal(session.sessionIdFromUrl(), 'abc123');
    window.location.search = '?s=<script>';
    assert.equal(session.sessionIdFromUrl(), null);
    assert.match(session.newSessionId(), /^[a-z0-9]{6,24}$/);
});
