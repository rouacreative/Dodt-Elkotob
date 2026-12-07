// تسجيل مدرس جديد: إيميل واسم وباسورد. الحساب بيفضل مستني موافقة الإدارة،
// ومش بيقدر ينشر أي امتحان قبل الموافقة.

import { useState } from 'react';
import { SiteHead } from '../components/SiteHead';
import { auth } from '../exams/auth';
import { CONTACT_LINE, CONTACT_URL } from '../exams/contact';

export function TeacherRegisterScreen({ onHome, onLogin }: { onHome: () => void; onLogin: () => void }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [done, setDone] = useState('');

    const submit = async () => {
        if (password.length < 8) {
            setError('الباسورد لازم ٨ حروف أو أكتر');
            return;
        }
        if (password !== confirm) {
            setError('الباسورد مش متطابق');
            return;
        }
        setBusy(true);
        setError('');
        try {
            const out = await auth.signUp(email.trim().toLowerCase(), name.trim(), password);
            setDone(out.email);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إنشاء الحساب');
        } finally {
            setBusy(false);
        }
    };

    if (done) {
        return (
            <main className="tch-page">
                <SiteHead />
                <h1>حسابك اتعمل</h1>
                <p className="tch-ok">
                    سجلنا حساب المدرس على <b dir="ltr">{done}</b>. الحساب مستني موافقة الإدارة، ومش هتقدر تنشر امتحان قبل ما يتوافق.
                </p>
                {CONTACT_LINE ? (
                    <p className="tch-sub">
                        لو محتاج حاجة، {CONTACT_URL ? <a href={CONTACT_URL}>{CONTACT_LINE}</a> : CONTACT_LINE}
                    </p>
                ) : null}
                <button type="button" className="tch-primary" onClick={onLogin}>روح لصفحة الدخول</button>
                <button type="button" className="tch-link" onClick={onHome}>رجوع للرئيسية</button>
            </main>
        );
    }

    return (
        <main className="tch-page">
            <SiteHead />
            <h1>حساب مدرس جديد</h1>
            <p className="tch-sub">اكتب بياناتك. الحساب بيتفعّل بعد مراجعة الإدارة، وبعدها بتنشر امتحاناتك على طول.</p>
            <label>الاسم<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label>الإيميل<input value={email} onChange={(e) => setEmail(e.target.value)} dir="ltr" autoComplete="email" /></label>
            <label>الباسورد<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} dir="ltr" autoComplete="new-password" /></label>
            <label>تأكيد الباسورد<input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} dir="ltr" autoComplete="new-password" /></label>
            {error ? <p className="tch-err">{error}</p> : null}
            <button
                type="button"
                className="tch-primary"
                onClick={submit}
                disabled={busy || name.trim().length < 2 || !email || !password || !confirm}
            >
                {busy ? 'بنعمل الحساب…' : 'اعمل الحساب'}
            </button>
            <button type="button" className="tch-link" onClick={onLogin}>عندي حساب بالفعل</button>
            <button type="button" className="tch-link" onClick={onHome}>رجوع للرئيسية</button>
        </main>
    );
}
