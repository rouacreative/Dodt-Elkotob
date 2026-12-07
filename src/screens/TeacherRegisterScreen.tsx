// تسجيل مدرس جديد: إيميل واسم وباسورد. الحساب بيفضل مستني موافقة الإدارة،
// ومش بيقدر ينشر أي امتحان قبل الموافقة. الشاشة عرض بس؛ التسجيل في src/exams/auth.

import { useState } from 'react';
import { auth } from '../exams/auth';
import { CONTACT_LINE, CONTACT_URL } from '../exams/contact';
import { Alert, Card, CheckIcon, ExamPage, Field, PageHead, Spinner, StateMark } from '../components/exam-ui';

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
            <ExamPage onHome={onHome}>
                <PageHead eyebrow="منصة الامتحانات" title="حسابك اتعمل" />
                <Card className="is-auth is-state">
                    <StateMark tone="ok"><CheckIcon /></StateMark>
                    <p className="staff-state-text">
                        سجلنا حساب المدرس على <b dir="ltr">{done}</b>. الحساب مستني موافقة الإدارة، ومش هتقدر تنشر امتحان قبل ما يتوافق.
                    </p>
                    <div className="staff-actions">
                        <button type="button" className="staff-btn is-primary" onClick={onLogin}>روح لصفحة الدخول</button>
                        {CONTACT_LINE ? <a className="staff-btn is-ghost" href={CONTACT_URL}>{CONTACT_LINE}</a> : null}
                        <button type="button" className="staff-btn is-quiet" onClick={onHome}>رجوع للرئيسية</button>
                    </div>
                </Card>
            </ExamPage>
        );
    }

    return (
        <ExamPage onHome={onHome}>
            <PageHead
                eyebrow="منصة الامتحانات"
                title="حساب مدرس جديد"
                lede="اكتب بياناتك. الحساب بيتفعّل بعد مراجعة الإدارة، وبعدها بتنشر امتحاناتك."
            />
            <Card className="is-auth">
                {error ? <Alert>{error}</Alert> : null}
                <Field id="reg-name" label="الاسم">
                    <input
                        id="reg-name"
                        className="staff-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                    />
                </Field>
                <Field id="reg-email" label="الإيميل">
                    <input
                        id="reg-email"
                        className="staff-input"
                        type="email"
                        inputMode="email"
                        dir="ltr"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={error ? true : undefined}
                    />
                </Field>
                <Field id="reg-password" label="الباسورد" hint="٨ حروف أو أكتر">
                    <input
                        id="reg-password"
                        className="staff-input"
                        type="password"
                        dir="ltr"
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        aria-describedby="reg-password-hint"
                        aria-invalid={error ? true : undefined}
                    />
                </Field>
                <Field id="reg-confirm" label="تأكيد الباسورد">
                    <input
                        id="reg-confirm"
                        className="staff-input"
                        type="password"
                        dir="ltr"
                        autoComplete="new-password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        aria-invalid={error ? true : undefined}
                    />
                </Field>
                <button
                    type="button"
                    className="staff-btn is-primary"
                    onClick={submit}
                    disabled={busy || name.trim().length < 2 || !email || !password || !confirm}
                >
                    {busy ? <><Spinner />بنعمل الحساب…</> : 'اعمل الحساب'}
                </button>
                <div className="staff-divider">أو</div>
                <button type="button" className="staff-btn is-ghost" onClick={onLogin}>عندي حساب بالفعل</button>
            </Card>
            <button type="button" className="staff-link" onClick={onHome}>رجوع للرئيسية</button>
        </ExamPage>
    );
}
