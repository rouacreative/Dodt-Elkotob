// لوحة الإدارة: المدرسين اللي مستنيين الموافقة، وموافقة أو رفض.
// الموافقة على المدرس مرة واحدة، وبعدها امتحاناته بتنشر على طول.

import { useEffect, useState } from 'react';
import { SiteHead } from '../components/SiteHead';
import { auth, type ExamUser } from '../exams/auth';
import { adminApi, type PendingTeacher } from '../exams/api';

export function AdminScreen({ onHome, onTeacher }: { onHome: () => void; onTeacher: () => void }) {
    const [user, setUser] = useState<ExamUser | null>(auth.stored()?.user || null);
    const [checking, setChecking] = useState(true);
    const [teachers, setTeachers] = useState<PendingTeacher[]>([]);
    const [busy, setBusy] = useState('');
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');

    useEffect(() => {
        let alive = true;
        auth.verify().then((verified) => {
            if (!alive) return;
            setUser(verified);
            setChecking(false);
        });
        return () => { alive = false; };
    }, []);

    const load = async () => {
        try {
            const data = await adminApi.pending();
            setTeachers(data.teachers);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل القايمة');
        }
    };

    useEffect(() => {
        if (user?.admin) void load();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.id]);

    const decide = async (teacherId: string, action: 'approve' | 'reject') => {
        setBusy(teacherId);
        setError('');
        try {
            await (action === 'approve' ? adminApi.approve(teacherId) : adminApi.reject(teacherId));
            setNotice(action === 'approve' ? 'المدرس اتفعّل.' : 'المدرس اترفض.');
            await load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تنفيذ الطلب');
        } finally {
            setBusy('');
        }
    };

    if (checking) {
        return <main className="tch-page"><p>بنحمّل…</p></main>;
    }

    if (!user || !user.admin) {
        return (
            <main className="tch-page">
                <SiteHead />
                <h1>لوحة الإدارة</h1>
                <p className="tch-err">الصفحة دي للإدارة بس.</p>
                <button type="button" className="tch-link" onClick={onTeacher}>صفحة المدرس</button>
                <button type="button" className="tch-link" onClick={onHome}>رجوع للرئيسية</button>
            </main>
        );
    }

    return (
        <main className="tch-page">
            <SiteHead />
            <header className="tch-top">
                <h1>لوحة الإدارة</h1>
                <button type="button" className="tch-link" onClick={onTeacher}>لوحة المدرس</button>
            </header>
            {notice ? <p className="tch-ok">{notice}</p> : null}
            {error ? <p className="tch-err">{error}</p> : null}

            <section className="tch-card">
                <h2>مدرسين مستنيين الموافقة</h2>
                {teachers.length === 0 ? <p className="tch-sub">مفيش طلبات مستنية.</p> : (
                    <ul className="tch-list">
                        {teachers.map((teacher) => (
                            <li key={teacher.id}>
                                <div className="tch-item is-static">
                                    <b>{teacher.full_name || 'من غير اسم'}</b>
                                    <span dir="ltr">{teacher.email}</span>
                                    <span>{teacher.approval_status === 'pending' ? 'مستني' : 'مرفوض'}</span>
                                </div>
                                <div className="tch-row">
                                    <button type="button" className="tch-primary" onClick={() => decide(teacher.id, 'approve')} disabled={busy === teacher.id}>موافق</button>
                                    <button type="button" className="tch-link" onClick={() => decide(teacher.id, 'reject')} disabled={busy === teacher.id}>رفض</button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    );
}
