// قسم «الإعدادات»: بيانات المدرس، كود المدرس (نسخ/تغيير)، كلمة السر، والواتساب.
// رقم إنستاباي بتاع المنصة بيظهر هنا ويتعدّل من حساب الإدارة.
import React from 'react';
import { settingsApi, type SettingsData } from '../exams/api';

export function SettingsPanel() {
    const [data, setData] = React.useState<SettingsData | null>(null);
    const [name, setName] = React.useState('');
    const [phone, setPhone] = React.useState('');
    const [whatsapp, setWhatsapp] = React.useState('');
    const [instapay, setInstapay] = React.useState('');
    const [current, setCurrent] = React.useState('');
    const [next, setNext] = React.useState('');
    const [busy, setBusy] = React.useState('');
    const [error, setError] = React.useState('');
    const [notice, setNotice] = React.useState('');

    const load = React.useCallback(() => {
        settingsApi
            .get()
            .then((value) => {
                setData(value);
                setName(value.profile.name);
                setPhone(value.profile.phone);
                setWhatsapp(value.profile.whatsapp);
                setInstapay(value.instapayNumber);
            })
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب الإعدادات'));
    }, []);

    React.useEffect(() => { load(); }, [load]);

    const run = async (key: string, task: () => Promise<unknown>, message: string) => {
        setBusy(key);
        setError('');
        setNotice('');
        try {
            await task();
            setNotice(message);
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نكمّل العملية');
        } finally {
            setBusy('');
        }
    };

    return (
        <>
            {error ? <p className="tsh-note is-err">{error}</p> : null}
            {notice ? <p className="tsh-note is-ok">{notice}</p> : null}
            {data === null && !error ? <p className="tsh-soon-text">بنحمّل…</p> : null}

            <section className="tsh-block">
                <h2 className="tsh-block-title">بيانات المدرس</h2>
                <div className="tsh-form">
                    <label className="tsh-field">
                        <span className="tsh-label">الاسم</span>
                        <input className="tsh-input" value={name} onChange={(event) => setName(event.target.value)} />
                    </label>
                    <label className="tsh-field">
                        <span className="tsh-label">الموبايل</span>
                        <input className="tsh-input" dir="ltr" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="01xxxxxxxxx" />
                    </label>
                    <label className="tsh-field">
                        <span className="tsh-label">رقم الواتساب</span>
                        <input className="tsh-input" dir="ltr" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} placeholder="01xxxxxxxxx" />
                    </label>
                    <p className="tsh-soon-text">الإيميل: {data?.profile.email || '—'}</p>
                    <button
                        type="button"
                        className="tsh-btn is-primary"
                        disabled={busy === 'profile' || name.trim().length < 3}
                        onClick={() => { void run('profile', () => settingsApi.saveProfile({ name: name.trim(), phone, whatsapp }), 'اتحفظت بياناتك.'); }}
                    >
                        {busy === 'profile' ? 'بنحفظ…' : 'حفظ البيانات'}
                    </button>
                </div>
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">كود المدرس</h2>
                <p className="tsh-soon-text">التلميذ بيكتب الكود ده عشان يتربط بحسابك وتشوف محاولاته.</p>
                <div className="tsh-code-row">
                    <span className="tsh-code">{data?.code || '—'}</span>
                    <button
                        type="button"
                        className="tsh-btn"
                        disabled={!data?.code}
                        onClick={() => { if (data?.code) { void navigator.clipboard?.writeText(data.code); setNotice('الكود اتنسخ.'); } }}
                    >
                        انسخ
                    </button>
                    <button
                        type="button"
                        className="tsh-btn"
                        disabled={busy === 'code'}
                        onClick={() => { void run('code', () => settingsApi.newCode(), 'بقى عندك كود جديد. الكود القديم مبقاش شغال.'); }}
                    >
                        {busy === 'code' ? 'بنغيّر…' : 'غيّر الكود'}
                    </button>
                </div>
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">كلمة السر</h2>
                <div className="tsh-form">
                    <label className="tsh-field">
                        <span className="tsh-label">كلمة السر الحالية</span>
                        <input className="tsh-input" type="password" value={current} onChange={(event) => setCurrent(event.target.value)} />
                    </label>
                    <label className="tsh-field">
                        <span className="tsh-label">كلمة السر الجديدة (٨ حروف على الأقل)</span>
                        <input className="tsh-input" type="password" value={next} onChange={(event) => setNext(event.target.value)} />
                    </label>
                    <button
                        type="button"
                        className="tsh-btn is-primary"
                        disabled={busy === 'pass' || next.length < 8 || current.length < 1}
                        onClick={() => { void run('pass', () => settingsApi.changePassword({ current, next }), 'اتغيرت كلمة السر.').then(() => { setCurrent(''); setNext(''); }); }}
                    >
                        {busy === 'pass' ? 'بنغيّر…' : 'غيّر كلمة السر'}
                    </button>
                </div>
            </section>

            {data?.isAdmin ? (
                <section className="tsh-block">
                    <h2 className="tsh-block-title">رقم إنستاباي</h2>
                    <p className="tsh-soon-text">
                        الرقم اللي بيظهر للمدرسين في قسم الاشتراك. لحد ما تحفظه من هنا، تعليمات الدفع بتظهر «قيد التأكيد».
                    </p>
                    <div className="tsh-form">
                        <label className="tsh-field">
                            <span className="tsh-label">رقم إنستاباي</span>
                            <input className="tsh-input" dir="ltr" value={instapay} onChange={(event) => setInstapay(event.target.value)} />
                        </label>
                        <button
                            type="button"
                            className="tsh-btn is-primary"
                            disabled={busy === 'instapay' || instapay.replace(/\D/g, '').length < 8}
                            onClick={() => { void run('instapay', () => settingsApi.saveInstapay(instapay), 'اتحفظ رقم إنستاباي.'); }}
                        >
                            {busy === 'instapay' ? 'بنحفظ…' : 'حفظ الرقم'}
                        </button>
                    </div>
                </section>
            ) : null}
        </>
    );
}
