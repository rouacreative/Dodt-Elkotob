// «حسابي» جوه صفحة التلميذ: بياناته، والمدرس اللي اتربط بيه، وفكّ الربط.
// الربط بكود المدرس فوري — مفيش موافقة من المدرس، والتلميذ بيفكّه وقت ما يحب.
import { useEffect, useState } from 'react';
import { Alert, Card, Empty } from '../components/exam-ui';
import { auth, studentAuth } from '../exams/auth';
import { studentAccountApi, type StudentAccount } from '../exams/api';
import { ar } from '../lib/text';

export function StudentAccountPanel({ onSignedOut }: { onSignedOut: () => void }) {
    const [account, setAccount] = useState<StudentAccount | null>(null);
    const [loading, setLoading] = useState(true);
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [note, setNote] = useState('');
    const [busy, setBusy] = useState(false);

    const load = () => {
        setLoading(true);
        void studentAccountApi.me()
            .then((data) => setAccount(data.account))
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب بيانات الحساب'))
            .finally(() => setLoading(false));
    };

    useEffect(load, []);

    const link = async (event: React.FormEvent) => {
        event.preventDefault();
        if (busy) return;
        setError('');
        setNote('');
        setBusy(true);
        try {
            const teacher = await studentAuth.linkTeacher(code.trim());
            setNote(`اتربطت بـ${teacher.name || 'مدرسك'} ✓`);
            setCode('');
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'الكود مش مظبوط');
        } finally {
            setBusy(false);
        }
    };

    const unlink = async () => {
        if (busy) return;
        setBusy(true);
        setError('');
        setNote('');
        try {
            await studentAuth.unlinkTeacher();
            setNote('فكّيت الربط بمدرسك.');
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نفكّ الربط');
        } finally {
            setBusy(false);
        }
    };

    const signOut = async () => {
        await auth.signOut();
        onSignedOut();
    };

    if (loading && !account) {
        return <Card title="حسابي"><Empty>بنحمّل بيانات حسابك…</Empty></Card>;
    }

    if (!account) {
        return (
            <Card title="حسابي">
                {error ? <Alert>{error}</Alert> : <Empty>مفيش بيانات للحساب.</Empty>}
            </Card>
        );
    }

    return (
        <>
            <Card title="حسابي" note="بياناتك ومدرسك">
                <ul className="staff-list stu-account-list">
                    <li className="staff-row">
                        <span className="staff-row-main">
                            <span className="staff-row-title">{account.name || 'تلميذ'}</span>
                            <span className="staff-row-meta" dir="ltr">{account.phone}</span>
                        </span>
                    </li>
                    <li className="staff-row">
                        <span className="staff-row-main">
                            <span className="staff-row-title">محاولاتك</span>
                            <span className="staff-row-meta">
                                {ar(account.attempts)} محاولة · {ar(account.submitted)} مسلّمة
                            </span>
                        </span>
                    </li>
                    <li className="staff-row">
                        <span className="staff-row-main">
                            <span className="staff-row-title">مدرسك</span>
                            <span className="staff-row-meta">
                                {account.teacher ? account.teacher.name || 'مدرس مربوط' : 'مش مربوط بمدرس'}
                            </span>
                        </span>
                        {account.teacher ? (
                            <span className="staff-row-foot">
                                <button type="button" className="staff-btn is-quiet" onClick={() => { void unlink(); }} disabled={busy}>
                                    فكّ الربط
                                </button>
                            </span>
                        ) : null}
                    </li>
                </ul>

                {error ? <Alert>{error}</Alert> : null}
                {note ? <Alert tone="ok">{note}</Alert> : null}

                {account.teacher ? null : (
                    <form className="staff-form stu-link-form" onSubmit={link}>
                        <p className="stu-help-text">
                            مدرسك أدالك كود؟ اكتبه هنا وهتظهر في قايمة طلبته، وتقدر تفكّ الربط وقت ما تحب.
                        </p>
                        <div className="stu-link-row">
                            <input
                                className="staff-input"
                                value={code}
                                onChange={(event) => setCode(event.target.value.toUpperCase())}
                                placeholder="كود المدرس"
                                dir="ltr"
                                maxLength={8}
                                aria-label="كود المدرس"
                            />
                            <button type="submit" className="staff-btn is-primary" disabled={busy || code.trim().length < 4}>
                                {busy ? 'لحظة…' : 'اربط مدرسك'}
                            </button>
                        </div>
                    </form>
                )}

                <div className="staff-actions">
                    <button type="button" className="staff-btn is-quiet" onClick={() => { void signOut(); }}>خروج من الحساب</button>
                </div>
            </Card>
        </>
    );
}
