// قسم «فريقي»: صاحب الحساب بيضيف مدرسين بإيميل وباسورد مؤقتة،
// وكل مدرس بيدخل بحسابه ويشوف مادته ومراجعاته وطلابه بس.
import React from 'react';
import { ar } from '../lib/text';
import { teamApi, type TeamTeacher } from '../exams/api';

export function TeamPanel() {
    const [rows, setRows] = React.useState<TeamTeacher[] | null>(null);
    const [error, setError] = React.useState('');
    const [notice, setNotice] = React.useState('');
    const [busy, setBusy] = React.useState('');
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [shown, setShown] = React.useState<{ email: string; password: string } | null>(null);

    const load = React.useCallback(() => {
        void teamApi.list()
            .then((data) => setRows(data.teachers))
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب فريقك'));
    }, []);

    React.useEffect(() => { load(); }, [load]);

    const add = async () => {
        setBusy('add');
        setError('');
        setNotice('');
        setShown(null);
        try {
            const data = await teamApi.add({ name, email, password: password.trim() || undefined });
            setShown({ email: data.teacher.email || email, password: data.password });
            setNotice(`اتعمل حساب «${data.teacher.full_name || email}» وبيتدخل بيه على طول.`);
            setName('');
            setEmail('');
            setPassword('');
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نعمل الحساب');
        } finally {
            setBusy('');
        }
    };

    const reset = async (row: TeamTeacher) => {
        setBusy(`reset-${row.id}`);
        setError('');
        setNotice('');
        try {
            const data = await teamApi.reset(row.id);
            setShown({ email: row.email || '', password: data.password });
            setNotice(`باسورد جديد لـ«${row.full_name || row.email}».`);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نغيّر الباسورد');
        } finally {
            setBusy('');
        }
    };

    const remove = async (row: TeamTeacher) => {
        setBusy(`del-${row.id}`);
        setError('');
        setNotice('');
        try {
            await teamApi.remove(row.id);
            setNotice(`اتشال «${row.full_name || row.email}» من الفريق.`);
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نشيل المدرس');
        } finally {
            setBusy('');
        }
    };

    const day = (value: string) => {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
    };

    return (
        <>
            <section className="tsh-block">
                <h2 className="tsh-block-title">مدرس جديد في فريقك</h2>
                <p className="tsh-soon-text">
                    اكتب اسمه وإيميله، ولو سيبت الباسورد فاضي هنعمل واحد مؤقت. المدرس بيدخل على طول بحسابه،
                    وبيشوف مادته ومراجعاته وطلابه هو بس — مش شغل باقي الفريق.
                </p>

                <div className="tsh-form">
                    <label className="tsh-field">
                        <span className="tsh-label">اسم المدرس</span>
                        <input className="tsh-input" value={name} onChange={(event) => setName(event.target.value)} placeholder="مثال: أ. محمد سعيد" />
                    </label>

                    <label className="tsh-field">
                        <span className="tsh-label">الإيميل</span>
                        <input className="tsh-input" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="teacher@example.com" dir="ltr" />
                    </label>

                    <label className="tsh-field">
                        <span className="tsh-label">باسورد مؤقت (اختياري)</span>
                        <input className="tsh-input" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="٨ حروف أو أكتر، أو سيبها فاضية" dir="ltr" />
                    </label>

                    <button
                        type="button"
                        className="tsh-btn is-primary"
                        disabled={busy === 'add' || !name.trim() || !email.trim()}
                        onClick={() => { void add(); }}
                    >
                        {busy === 'add' ? 'بنعمل الحساب…' : 'ضيف المدرس'}
                    </button>
                </div>

                {notice ? <p className="tsh-note is-ok">{notice}</p> : null}
                {error ? <p className="tsh-note is-err">{error}</p> : null}
                {shown ? (
                    <p className="tsh-note is-ok">
                        بيانات الدخول: <b dir="ltr">{shown.email}</b> · الباسورد <b dir="ltr">{shown.password}</b> — ابعتهم للمدرس، ويقدر يغيّرهم من الإعدادات.
                    </p>
                ) : null}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">فريقي</h2>
                <p className="tsh-soon-text">
                    {rows === null ? 'بنحمّل…' : rows.length ? `${ar(rows.length)} مدرس` : 'لسه مفيش مدرسين في فريقك.'}
                </p>
                {rows && rows.length ? (
                    <ul className="tsh-students">
                        {rows.map((row) => (
                            <li key={row.id} className="tsh-student tsh-booklet">
                                <span className="tsh-student-name">{row.full_name || row.email}</span>
                                <span className="tsh-student-meta">
                                    {row.email} {row.created_at ? `· اتضاف ${day(row.created_at)}` : ''}
                                </span>
                                <span className="tsh-booklet-actions">
                                    <span className={`tsh-chip ${row.approval_status === 'approved' ? 'is-live' : 'is-draft'}`}>
                                        {row.approval_status === 'approved' ? 'شغال' : row.approval_status === 'suspended' ? 'موقوف' : row.approval_status}
                                    </span>
                                    <button
                                        type="button"
                                        className="tsh-btn"
                                        disabled={busy === `reset-${row.id}`}
                                        onClick={() => { void reset(row); }}
                                    >
                                        {busy === `reset-${row.id}` ? '…' : 'باسورد جديد'}
                                    </button>
                                    <button
                                        type="button"
                                        className="tsh-btn is-danger"
                                        disabled={busy === `del-${row.id}`}
                                        onClick={() => { void remove(row); }}
                                    >
                                        شيله
                                    </button>
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </section>
        </>
    );
}
