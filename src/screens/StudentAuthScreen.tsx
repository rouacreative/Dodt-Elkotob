// دخول التلميذ وتأسيس حسابه: رقم الموبايل هو اسم الدخول، ومفيش إيميل.
// الامتحان بالكود والاسم بيفضل من غير حساب — الحساب بيحفظ المحاولات والتحليل.
import { useState } from 'react';
import { Alert, Card, ExamPage, Field, PageHead } from '../components/exam-ui';
import { studentAuth } from '../exams/auth';
import { joinPath, studentPath, studentLoginPath, studentRegisterPath } from '../lib/routes';
import '../styles/staff-chat.css';

const WA_LINK = 'https://wa.me/201111011288';

export function StudentAuthScreen({ mode, onHome, onDone }: {
    mode: 'login' | 'register';
    onHome: () => void;
    onDone: () => void;
}) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const submit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (busy) return;
        setError('');
        setBusy(true);
        try {
            if (mode === 'login') {
                await studentAuth.signIn(phone, password);
            } else {
                await studentAuth.signUp({ name, phone, password, code });
            }
            onDone();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إكمال الطلب');
        } finally {
            setBusy(false);
        }
    };

    return (
        <ExamPage onHome={onHome}>
            <PageHead
                eyebrow="حساب التلميذ"
                title={mode === 'login' ? 'دخول التلميذ' : 'اعمل حساب تلميذ'}
                lede={mode === 'login'
                    ? 'ادخل برقم موبايلك وكلمة السر — امتحاناتك ونتايجك هتلاقيها على أي جهاز.'
                    : 'حساب واحد بيحفظ امتحاناتك ونتايجك وتحليلك، وتقدر تربطه بمدرسك بكود.'}
            />

            <Card title={mode === 'login' ? 'بيانات الدخول' : 'بياناتك'}>
                <form className="staff-form stu-auth-form" onSubmit={submit}>
                    {mode === 'register' ? (
                        <Field id="stu-name" label="اسمك">
                            <input
                                id="stu-name"
                                className="staff-input"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                autoComplete="name"
                                required
                            />
                        </Field>
                    ) : null}

                    <Field id="stu-phone" label="رقم الموبايل" hint="نفس الرقم اللي بتستخدمه في واتساب — ١١ رقم.">
                        <input
                            id="stu-phone"
                            className="staff-input"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            inputMode="tel"
                            dir="ltr"
                            placeholder="01xxxxxxxxx"
                            autoComplete="tel"
                            required
                        />
                    </Field>

                    <Field
                        id="stu-pass"
                        label="كلمة السر"
                        hint={mode === 'register' ? '٦ حروف أو أرقام على الأقل.' : undefined}
                    >
                        <input
                            id="stu-pass"
                            className="staff-input"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                            required
                        />
                    </Field>

                    {mode === 'register' ? (
                        <Field id="stu-code" label="كود المدرس (اختياري)" hint="لو مدرسك أدالك كود، اكتبه هنا وانت مربوط بيه على طول.">
                            <input
                                id="stu-code"
                                className="staff-input"
                                value={code}
                                onChange={(event) => setCode(event.target.value.toUpperCase())}
                                dir="ltr"
                                placeholder="ABC123"
                                maxLength={8}
                            />
                        </Field>
                    ) : null}

                    {error ? <Alert>{error}</Alert> : null}

                    <div className="staff-actions">
                        <button type="submit" className="staff-btn is-primary" disabled={busy}>
                            {busy ? 'لحظة…' : mode === 'login' ? 'دخول' : 'اعمل الحساب'}
                        </button>
                        <a className="staff-btn is-quiet" href={mode === 'login' ? studentRegisterPath() : studentLoginPath()}>
                            {mode === 'login' ? 'معندكش حساب؟ اعمل واحد' : 'عندك حساب؟ ادخل'}
                        </a>
                    </div>
                </form>
            </Card>

            <Card title="محتاج مساعدة؟" note="كلمة السر بتتغيّر عن طريق الإدارة">
                <p className="stu-help-text">
                    نسيت كلمة السر؟ كلّم الإدارة على واتساب وهنعملك كلمة سر جديدة في نفس اليوم.
                    احنا مش بنبعت رسايل SMS، فالواتساب هو أسرع طريق.
                </p>
                <div className="staff-actions">
                    <a className="staff-btn is-primary" href={WA_LINK}>كلّم الإدارة على واتساب</a>
                    <a className="staff-btn is-quiet" href={joinPath()}>عندك كود امتحان؟ ادخل بيه من غير حساب</a>
                </div>
            </Card>

            <p className="stu-auth-back">
                <a href={studentPath()}>رجوع لصفحتي</a>
            </p>
        </ExamPage>
    );
}
