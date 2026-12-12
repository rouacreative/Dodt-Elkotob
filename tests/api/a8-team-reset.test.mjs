// A8: إعادة تعيين باسورد عضو فريق لازم تلغي جلساته في نفس المعاملة.
// قبل كده الباسورد كان بيتغيّر والجلسات بتفضل شغالة، فالتوكن القديم بيفضل يدخل.

import test from 'node:test';
import assert from 'node:assert/strict';
import { setup, loadApi, call, createProfile, issueToken, hashPassword } from './harness.mjs';

const h = await setup();
test.after(async () => { await h.stop(); });

const authHandler = loadApi('auth').default;

let ipCounter = 0;
const nextIp = () => `10.11.0.${(ipCounter += 1) % 250}`;

async function teamFixture() {
    const owner = await createProfile(h, { role: 'teacher', email: `owner-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved' });
    const member = await createProfile(h, {
        role: 'teacher', email: `member-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved', ownerId: owner.id,
    });
    const ownerToken = await issueToken(h, owner.id);
    const memberToken = await issueToken(h, member.id);
    return { owner, member, ownerToken, memberToken };
}

test('إعادة تعيين باسورد عضو الفريق بتلغي جلسته القديمة فوراً', async () => {
    const { ownerToken, member, memberToken } = await teamFixture();

    const before = await call(authHandler, { body: { action: 'me' }, token: memberToken, ip: nextIp() });
    assert.equal(before.status, 200);

    const reset = await call(authHandler, {
        body: { action: 'team_reset', id: member.id }, token: ownerToken, ip: nextIp(),
    });
    assert.equal(reset.status, 200);
    assert.ok(reset.body.password);

    const sessions = await h.query('select id from sessions where profile_id = $1', [member.id]);
    assert.equal(sessions.length, 0, 'جلسة عضو الفريق فضلت شغالة بعد إعادة التعيين');

    const after = await call(authHandler, { body: { action: 'me' }, token: memberToken, ip: nextIp() });
    assert.equal(after.status, 401);

    // الباسورد الجديد بيشتغل.
    const login = await call(authHandler, {
        body: { action: 'login', email: member.email, password: reset.body.password }, ip: nextIp(),
    });
    assert.equal(login.status, 200);
    assert.ok(login.body.token);
});

test('إعادة تعيين باسورد مدرس مش في فريقك مابتغيّرش حاجة', async () => {
    const { ownerToken } = await teamFixture();
    const stranger = await createProfile(h, {
        role: 'teacher', email: `stranger-${Math.random().toString(16).slice(2)}@test.eg`, status: 'approved',
    });
    const strangerToken = await issueToken(h, stranger.id);
    const oldHash = hashPassword('password123');
    await h.query('update profiles set password_hash = $2 where id = $1', [stranger.id, oldHash]);

    const reset = await call(authHandler, {
        body: { action: 'team_reset', id: stranger.id }, token: ownerToken, ip: nextIp(),
    });
    assert.equal(reset.status, 404);

    const still = await call(authHandler, { body: { action: 'me' }, token: strangerToken, ip: nextIp() });
    assert.equal(still.status, 200, 'جلسة مدرس مش في الفريق اتلغت');
});

test('إعادة تعيين باسورد عضو فريق موقوف مش بتفتحله جلسة ولا بتفكّ الحالة', async () => {
    const { ownerToken, member } = await teamFixture();
    await h.query("update profiles set approval_status = 'suspended' where id = $1", [member.id]);
    const reset = await call(authHandler, {
        body: { action: 'team_reset', id: member.id }, token: ownerToken, ip: nextIp(),
    });
    assert.equal(reset.status, 200);
    const login = await call(authHandler, {
        body: { action: 'login', email: member.email, password: reset.body.password }, ip: nextIp(),
    });
    // الحساب لسه موقوف: الدخول بيرجّع حالة الانتظار من غير توكن.
    assert.equal(login.body.token, undefined);
});
