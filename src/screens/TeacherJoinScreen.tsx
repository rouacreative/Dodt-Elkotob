// شاشة حساب مدرس جديد: بتتفتح من لينك دعوة بس، ومفيش تسجيل مفتوح.
// الإيميل جاي من الدعوة نفسها، والمدرس بيكتب اسمه وباسورد.

import { useEffect, useState } from 'react';
import { SiteHead } from '../components/SiteHead';
import { auth } from '../exams/auth';
import { inviteApi } from '../exams/api';

export function TeacherJoinScreen({ onHome, onTeacher }: { onHome: () => void; onTeacher: () => void }) {
    const token = new URLSearchParams(window.location.search).get('token') || '';
    const [state, setState] = useState<'loading' | 'ready' | 'bad'>('loading');
    const [email, setEmail] = useState('');
    const [inviter, setInviter] = useState('');
    const [problem, setProblem] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        let alive = true;
        if (!token) {
            setState('bad');
            setProblem('اللينك مش كامل. اطلب لينك دعوة جديد.');
            return;
        }
        inviteApi.peek(token).then((data) => {
            if (!alive) return;
            setEmail(data.email);
            setInviter(data.inviter);
            setState('ready');
        }).catch((err) => {
            if (!alive) return;
            setState('bad');
            setProblem(err instanceof Error ? err.message : 'الدعوة مش صالحة');
        });
        return () => { alive = false; };
    }, [token]);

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
            await auth.join(token, name.trim(), password);
            onTeacher();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إنشاء الحساب');
            setBusy(false);
        }
    };

    if (state === 'loading') {
        return <main className="tch-page"><p>بنتأكد من الدعوة…</p></main>;
    }

    if (state === 'bad') {
        return (
            <main className="tch-page">
                <SiteHead />
                <h1>حساب مدرس</h1>
                <p className="tch-err">{problem}</p>
                <button type="button" className="tch-link" onClick={onHome}>رجوع للرئيسية</button>
            </main>
        );
    }

    return (
        <main className="tch-page">
            <SiteHead />
            <h1>حساب مدرس جديد</h1>
            <p className="tch-sub">
                الدعوة من {inviter || 'الإدارة'} لحساب <b dir="ltr">{email}</b>. اختار اسمك وباسورد، وبعدها الحساب يبقى جاهز.
            </p>
            <label>الإيميل<input value={email} readOnly dir="ltr" /></label>
            <label>الاسم<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
            <label>الباسورد<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} dir="ltr" autoComplete="new-password" /></label>
            <label>تأكيد الباسورد<input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} dir="ltr" autoComplete="new-password" /></label>
            {error ? <p className="tch-err">{error}</p> : null}
            <button
                type="button"
                className="tch-primary"
                onClick={submit}
                disabled={busy || name.trim().length < 2 || !password || !confirm}
            >
                {busy ? 'بنعمل الحساب…' : 'اعمل الحساب'}
            </button>
            <button type="button" className="tch-link" onClick={onHome}>رجوع للرئيسية</button>
        </main>
    );
}
