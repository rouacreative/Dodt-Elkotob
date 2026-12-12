// لوحة الإدارة: كل المدرسين وحالتهم، موافقة/رفض/إيقاف/تنشيط/حذف،
// امتحانات المدرس مع إغلاق/فتح/حذف، محاولات الطلبة ودرجاتهم، وباسورد مؤقت بيظهر مرة واحدة.
// كل النداءات بتمر على src/exams/api (adminApi). الشاشة عرض بس: مافيش أي منطق مصادقة أو schema هنا.

import { useEffect, useState } from 'react';
import { auth, type ExamUser } from '../exams/auth';
import { welcomeMessage, whatsappShareLink } from '../exams/welcome';
import { adminApi, type AdminAttempt, type AdminExam, type AdminReport, type AdminStudent, type AdminTeacher } from '../exams/api';
import { Alert, Card, Empty, ExamPage, PageHead, PageLoading, Spinner } from '../components/exam-ui';

type TempPass = { name: string; contact: string; password: string; role: 'teacher' | 'student' };

const STATUS_TEXT: Record<string, string> = {
    pending: 'مستني الموافقة',
    approved: 'مفعّل',
    rejected: 'مرفوض',
    suspended: 'موقوف',
};

const statusClass = (status: string) => (
    status === 'approved' ? 'is-live' : status === 'pending' ? 'is-pending' : 'is-closed'
);

const examStatusText = (status: AdminExam['status']) => (
    status === 'draft' ? 'مسودة' : status === 'published' ? 'منشور' : 'مقفول'
);

const examStatusClass = (status: AdminExam['status']) => (
    status === 'draft' ? 'is-draft' : status === 'published' ? 'is-live' : 'is-closed'
);

const KIND_TEXT: Record<string, string> = {
    answer: 'الإجابة الصح',
    text: 'نص السؤال',
    options: 'الاختيارات',
    page: 'رقم الصفحة',
    other: 'حاجة تانية',
};

const REPORT_STATUS: Record<string, string> = {
    new: 'جديد',
    handled: 'اتراجع',
    ignored: 'مش مشكلة',
};

const ar = (value: number) => value.toLocaleString('ar-EG');

const dayOf = (value: string | null) => {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
};

export function AdminScreen({ onHome, onTeacher }: { onHome: () => void; onTeacher: () => void }) {
    const [user, setUser] = useState<ExamUser | null>(auth.stored()?.user || null);
    const [checking, setChecking] = useState(true);
    const [teachers, setTeachers] = useState<AdminTeacher[]>([]);
    const [students, setStudents] = useState<AdminStudent[]>([]);
    const [studentQuery, setStudentQuery] = useState('');
    const [busy, setBusy] = useState('');
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [tempPass, setTempPass] = useState<TempPass | null>(null);
    const [query, setQuery] = useState('');
    const [openTeacher, setOpenTeacher] = useState('');
    const [teacherExams, setTeacherExams] = useState<AdminExam[]>([]);
    const [openExam, setOpenExam] = useState('');
    const [examAttempts, setExamAttempts] = useState<AdminAttempt[]>([]);
    const [askDelete, setAskDelete] = useState('');
    const [reports, setReports] = useState<AdminReport[]>([]);
    const [welcome, setWelcome] = useState<{ name: string; text: string; link: string } | null>(null);

    // بلاغات الأسئلة: بتتحمّل مع الصفحة، وأي بلاغ جديد بيظهر فوق.
    const loadReports = async () => {
        try {
            const data = await adminApi.reports();
            setReports(data.reports || []);
        } catch {
            // لو فشل التحميل، القسم بيفضل فاضي ومش بيكسر الصفحة.
        }
    };

    const setReportStatus = async (id: string, status: 'new' | 'handled' | 'ignored') => {
        setBusy(`report-${id}`);
        try {
            await adminApi.setReportStatus(id, status);
            setReports((rows) => rows.map((row) => (row.id === id ? { ...row, status } : row)));
        } catch {
            setError('مش قادرين نحدّث البلاغ دلوقتي.');
        } finally {
            setBusy('');
        }
    };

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
            const data = await adminApi.teachers();
            setTeachers(data.teachers);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل القايمة');
        }
    };

    const loadStudents = async () => {
        try {
            const data = await adminApi.students();
            setStudents(data.students);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل التلاميذ');
        }
    };

    useEffect(() => {
        if (user?.admin) {
            void load();
            void loadStudents();
            void loadReports();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [user?.id]);

    const decide = async (teacher: AdminTeacher, action: 'approve' | 'reject' | 'suspend' | 'activate') => {
        setBusy(`${teacher.id}:${action}`);
        setError('');
        try {
            if (action === 'approve') await adminApi.approve(teacher.id);
            else if (action === 'reject') await adminApi.reject(teacher.id);
            else if (action === 'suspend') await adminApi.suspend(teacher.id);
            else await adminApi.activate(teacher.id);
            setNotice(
                action === 'approve' ? 'المدرس اتفعّل.'
                    : action === 'reject' ? 'المدرس اترفض.'
                        : action === 'suspend' ? 'المدرس اتوقف.'
                            : 'المدرس رجع مفعّل.',
            );
            await load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تنفيذ الطلب');
        } finally {
            setBusy('');
        }
    };

    const removeTeacher = async (teacher: AdminTeacher) => {
        setAskDelete('');
        setBusy(`${teacher.id}:delete`);
        setError('');
        try {
            await adminApi.deleteTeacher(teacher.id);
            setNotice('المدرس اتحذف.');
            if (openTeacher === teacher.id) {
                setOpenTeacher('');
                setTeacherExams([]);
                setOpenExam('');
                setExamAttempts([]);
            }
            await load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر حذف المدرس');
        } finally {
            setBusy('');
        }
    };

    // إعادة تعيين كلمة سر تلميذ: الباسورد المؤقت بيظهر هنا مرة واحدة، وبيتقفل كل دخوله القديم.
    const resetStudentPassword = async (student: AdminStudent) => {
        setBusy(`${student.id}:reset`);
        setError('');
        setNotice('');
        try {
            const data = await adminApi.resetStudentPassword(student.id);
            setTempPass({
                name: data.student.full_name || 'تلميذ',
                contact: data.student.phone || '',
                password: data.password,
                role: 'student',
            });
            setNotice('كلمة السر اتغيّرت. ابعتهاله على واتساب وهو يدخل بيها.');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إعادة تعيين كلمة السر');
        } finally {
            setBusy('');
        }
    };

    const deleteStudent = async (student: AdminStudent) => {
        setBusy(`${student.id}:delete`);
        setError('');
        setNotice('');
        try {
            await adminApi.deleteStudent(student.id);
            setNotice(`اتحذف حساب ${student.full_name || student.phone}. المحاولات فضلت في السجل.`);
            setStudents((list) => list.filter((row) => row.id !== student.id));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر حذف الحساب');
        } finally {
            setBusy('');
        }
    };

    const resetPassword = async (teacher: AdminTeacher) => {
        setBusy(`${teacher.id}:reset`);
        setError('');
        try {
            const data = await adminApi.resetPassword(teacher.id);
            setTempPass({
                name: data.teacher.full_name || data.teacher.email,
                contact: data.teacher.email,
                password: data.password,
                role: 'teacher',
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر إعادة تعيين الباسورد');
        } finally {
            setBusy('');
        }
    };

    const openTeacherExams = async (teacher: AdminTeacher) => {
        setOpenExam('');
        setExamAttempts([]);
        if (openTeacher === teacher.id) {
            setOpenTeacher('');
            setTeacherExams([]);
            return;
        }
        setOpenTeacher(teacher.id);
        setTeacherExams([]);
        setBusy(`${teacher.id}:exams`);
        setError('');
        try {
            const data = await adminApi.exams(teacher.id);
            setTeacherExams(data.exams);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل امتحانات المدرس');
        } finally {
            setBusy('');
        }
    };

    const examAction = async (exam: AdminExam, action: 'close' | 'open' | 'delete') => {
        setAskDelete('');
        setBusy(`${exam.id}:${action}`);
        setError('');
        try {
            if (action === 'close') {
                await adminApi.closeExam(exam.id);
                setNotice('الامتحان اتقفل.');
            } else if (action === 'open') {
                await adminApi.openExam(exam.id);
                setNotice('الامتحان اترجع منشور.');
            } else {
                await adminApi.deleteExam(exam.id);
                setNotice('الامتحان اتحذف.');
                if (openExam === exam.id) {
                    setOpenExam('');
                    setExamAttempts([]);
                }
            }
            if (openTeacher) {
                const data = await adminApi.exams(openTeacher);
                setTeacherExams(data.exams);
            }
            await load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تنفيذ الطلب');
        } finally {
            setBusy('');
        }
    };

    const openExamAttempts = async (exam: AdminExam) => {
        if (openExam === exam.id) {
            setOpenExam('');
            setExamAttempts([]);
            return;
        }
        setOpenExam(exam.id);
        setExamAttempts([]);
        setBusy(`${exam.id}:attempts`);
        setError('');
        try {
            const data = await adminApi.attempts(exam.id);
            setExamAttempts(data.attempts);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'تعذّر تحميل المحاولات');
        } finally {
            setBusy('');
        }
    };

    if (checking) {
        return <ExamPage onHome={onHome}><PageLoading /></ExamPage>;
    }

    if (!user || !user.admin) {
        return (
            <ExamPage onHome={onHome}>
                <PageHead eyebrow="منصة الامتحانات" title="لوحة الإدارة" lede="الصفحة دي للإدارة بس." />
                <Card className="is-auth">
                    <Alert>الحساب اللي داخل مش حساب إدارة.</Alert>
                    <div className="staff-actions">
                        <button type="button" className="staff-btn is-ghost" onClick={onTeacher}>صفحة المدرس</button>
                        <button type="button" className="staff-btn is-quiet" onClick={onHome}>رجوع للرئيسية</button>
                    </div>
                </Card>
            </ExamPage>
        );
    }

    const term = query.trim();
    const shown = term
        ? teachers.filter((teacher) => `${teacher.full_name} ${teacher.email}`.includes(term))
        : teachers;
    const pendingCount = teachers.filter((teacher) => teacher.approval_status === 'pending').length;

    return (
        <ExamPage onHome={onHome} wide>
            <header className="staff-dash-head">
                <div className="staff-dash-title">
                    <span className="staff-eyebrow">منصة الامتحانات</span>
                    <h1 className="staff-title">لوحة الإدارة</h1>
                </div>
                <div className="staff-top-actions">
                    <button type="button" className="staff-top-btn" onClick={onTeacher}>لوحة المدرس</button>
                </div>
            </header>

            {notice ? <Alert tone="ok">{notice}</Alert> : null}
            {error ? <Alert>{error}</Alert> : null}

            {tempPass ? (
                <Card className="is-auth" title="باسورد مؤقت" note="بيظهر مرة واحدة">
                    <p className="staff-state-text">
                        باسورد جديد لـ <b>{tempPass.name}</b> (<span dir="ltr">{tempPass.contact}</span>).
                        {tempPass.role === 'student'
                            ? ' ابعتهوله على واتساب، وخلّيه يدخل بيه ويغيّره من حسابه.'
                            : ' ابعته للمدرس، وخلّيه يغيّره بعد أول دخول.'}
                    </p>
                    <p className="staff-temp" dir="ltr">{tempPass.password}</p>
                    <button type="button" className="staff-btn is-quiet" onClick={() => setTempPass(null)}>تمام، شيله من الشاشة</button>
                </Card>
            ) : null}

            {welcome ? (
                <Card className="is-auth" title="رسالة الترحيب" note="انسخها وابعتها من واتساب">
                    <p className="staff-state-text">رسالة جاهزة لـ <b>{welcome.name}</b>.</p>
                    <pre className="staff-welcome" dir="rtl">{welcome.text}</pre>
                    <div className="staff-actions">
                        <a className="staff-btn is-primary" href={welcome.link} target="_blank" rel="noreferrer">افتح واتساب</a>
                        <button type="button" className="staff-btn is-quiet" onClick={() => setWelcome(null)}>قفل</button>
                    </div>
                </Card>
            ) : null}

            <Card
                title="المدرسين"
                note={pendingCount ? `${ar(teachers.length)} مدرس · ${ar(pendingCount)} مستني` : `${ar(teachers.length)} مدرس`}
            >
                <div className="staff-field">
                    <label className="staff-label" htmlFor="admin-search">دوّر بالاسم أو الإيميل</label>
                    <input
                        id="admin-search"
                        className="staff-input"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="مثال: سارة أو sara@"
                    />
                </div>

                {shown.length === 0 ? <Empty>{teachers.length ? 'مفيش نتايج للبحث ده.' : 'مفيش مدرسين على المنصة لسه.'}</Empty> : (
                    <ul className="staff-list">
                        {shown.map((teacher) => {
                            const isOpen = openTeacher === teacher.id;
                            return (
                                <li key={teacher.id} className={`staff-row${isOpen ? ' is-on' : ''}`}>
                                    <div className="staff-row-main is-static">
                                        <span className="staff-row-title">{teacher.full_name || 'من غير اسم'}</span>
                                        <span className="staff-row-meta staff-ltr">{teacher.email}</span>
                                        {teacher.school || teacher.subject || teacher.stage ? (
                                            <span className="staff-row-meta">
                                                {[teacher.school, teacher.subject, teacher.stage].filter(Boolean).join(' · ')}
                                            </span>
                                        ) : null}
                                        {teacher.whatsapp ? (
                                            <span className="staff-row-meta staff-ltr" dir="ltr">{teacher.whatsapp}</span>
                                        ) : null}
                                        <span className="staff-row-meta">
                                            {ar(teacher.exams)} امتحان · {ar(teacher.published)} منشور
                                            {teacher.created_at ? ` · سجل ${dayOf(teacher.created_at)}` : ''}
                                        </span>
                                    </div>

                                    <div className="staff-row-foot">
                                        <span className={`staff-chip ${statusClass(teacher.approval_status)}`}>
                                            {STATUS_TEXT[teacher.approval_status] || teacher.approval_status}
                                        </span>
                                        {teacher.is_admin ? <span className="staff-chip is-draft">إدارة</span> : null}
                                    </div>

                                    <div className="staff-admin-actions">
                                        {teacher.approval_status === 'pending' ? (
                                            <>
                                                <button type="button" className="staff-btn is-primary is-sm" onClick={() => decide(teacher, 'approve')} disabled={busy.startsWith(teacher.id)}>
                                                    {busy === `${teacher.id}:approve` ? <><Spinner />…</> : 'موافق'}
                                                </button>
                                                <button type="button" className="staff-btn is-danger is-sm" onClick={() => decide(teacher, 'reject')} disabled={busy.startsWith(teacher.id)}>رفض</button>
                                            </>
                                        ) : null}
                                        {teacher.approval_status === 'approved' && !teacher.is_admin ? (
                                            <button type="button" className="staff-btn is-ghost is-sm" onClick={() => decide(teacher, 'suspend')} disabled={busy.startsWith(teacher.id)}>إيقاف</button>
                                        ) : null}
                                        {teacher.approval_status === 'suspended' || teacher.approval_status === 'rejected' ? (
                                            <button type="button" className="staff-btn is-ghost is-sm" onClick={() => decide(teacher, 'activate')} disabled={busy.startsWith(teacher.id)}>تنشيط</button>
                                        ) : null}
                                        {teacher.approval_status === 'approved' ? (
                                            <button
                                                type="button"
                                                className="staff-btn is-ghost is-sm"
                                                onClick={() => {
                                                    const text = welcomeMessage(teacher.full_name || '', teacher.email);
                                                    setWelcome({ name: teacher.full_name || teacher.email, text, link: whatsappShareLink(teacher.whatsapp || '', text) });
                                                }}
                                            >
                                                رسالة الترحيب
                                            </button>
                                        ) : null}
                                        <button type="button" className="staff-btn is-ghost is-sm" onClick={() => resetPassword(teacher)} disabled={busy.startsWith(teacher.id)}>
                                            {busy === `${teacher.id}:reset` ? <><Spinner />…</> : 'باسورد مؤقت'}
                                        </button>
                                        <button type="button" className="staff-btn is-ghost is-sm" onClick={() => openTeacherExams(teacher)} disabled={busy.startsWith(teacher.id)}>
                                            {isOpen ? 'قفل الامتحانات' : 'امتحاناته'}
                                        </button>
                                        {!teacher.is_admin ? (
                                            askDelete === teacher.id ? (
                                                <span className="staff-confirm">
                                                    <button type="button" className="staff-btn is-danger is-sm" onClick={() => removeTeacher(teacher)}>متأكد؟ احذف</button>
                                                    <button type="button" className="staff-btn is-quiet is-sm" onClick={() => setAskDelete('')}>إلغاء</button>
                                                </span>
                                            ) : (
                                                <button type="button" className="staff-btn is-quiet is-sm" onClick={() => setAskDelete(teacher.id)} disabled={busy.startsWith(teacher.id)}>حذف</button>
                                            )
                                        ) : null}
                                    </div>

                                    {teacher.is_admin ? (
                                        <p className="staff-protect">حساب الإدارة محمي: مفيش إيقاف أو حذف من هنا.</p>
                                    ) : null}

                                    {isOpen ? (
                                        <div className="staff-sub">
                                            <p className="staff-sub-title">امتحانات {teacher.full_name || teacher.email}</p>
                                            {busy === `${teacher.id}:exams` ? <p className="staff-empty"><Spinner /> بنحمّل…</p> : null}
                                            {!busy && teacherExams.length === 0 ? <Empty>المدرس ده ملهوش امتحانات.</Empty> : null}
                                            <ul className="staff-list">
                                                {teacherExams.map((exam) => (
                                                    <li key={exam.id} className="staff-row is-quiet">
                                                        <div className="staff-row-main is-static">
                                                            <span className="staff-row-title">{exam.title}</span>
                                                            <span className="staff-row-meta">
                                                                {ar(exam.questions)} سؤال · {ar(exam.attempts)} محاولة
                                                                {exam.minutes ? ` · ${ar(exam.minutes)} دقيقة` : ''}
                                                            </span>
                                                        </div>
                                                        <div className="staff-row-foot">
                                                            <span className={`staff-chip ${examStatusClass(exam.status)}`}>{examStatusText(exam.status)}</span>
                                                            <div className="staff-admin-actions">
                                                                <button type="button" className="staff-btn is-ghost is-sm" onClick={() => openExamAttempts(exam)} disabled={busy.startsWith(exam.id)}>
                                                                    {openExam === exam.id ? 'قفل المحاولات' : 'المحاولات'}
                                                                </button>
                                                                {exam.status === 'published' ? (
                                                                    <button type="button" className="staff-btn is-ghost is-sm" onClick={() => examAction(exam, 'close')} disabled={busy.startsWith(exam.id)}>إغلاق</button>
                                                                ) : null}
                                                                {exam.status === 'closed' ? (
                                                                    <button type="button" className="staff-btn is-ghost is-sm" onClick={() => examAction(exam, 'open')} disabled={busy.startsWith(exam.id)}>فتح</button>
                                                                ) : null}
                                                                {askDelete === exam.id ? (
                                                                    <span className="staff-confirm">
                                                                        <button type="button" className="staff-btn is-danger is-sm" onClick={() => examAction(exam, 'delete')}>متأكد؟ احذف</button>
                                                                        <button type="button" className="staff-btn is-quiet is-sm" onClick={() => setAskDelete('')}>إلغاء</button>
                                                                    </span>
                                                                ) : (
                                                                    <button type="button" className="staff-btn is-quiet is-sm" onClick={() => setAskDelete(exam.id)} disabled={busy.startsWith(exam.id)}>حذف</button>
                                                                )}
                                                            </div>
                                                        </div>

                                                        {openExam === exam.id ? (
                                                            <div className="staff-sub">
                                                                {busy === `${exam.id}:attempts` ? <p className="staff-empty"><Spinner /> بنحمّل…</p> : null}
                                                                {!busy && examAttempts.length === 0 ? <Empty>مفيش محاولات على الامتحان ده.</Empty> : null}
                                                                <ul className="staff-list">
                                                                    {examAttempts.map((attempt) => (
                                                                        <li key={attempt.id} className="staff-row is-flat">
                                                                            <div className="staff-row-main is-static">
                                                                                <span className="staff-row-title">{attempt.student_name}</span>
                                                                                <span className="staff-row-meta">
                                                                                    {attempt.score === null
                                                                                        ? 'لسه ماتصححش'
                                                                                        : `${ar(Number(attempt.score))} من ${ar(Number(attempt.max_score || 0))}`}
                                                                                    {attempt.submitted_at ? ` · سلّم ${dayOf(attempt.submitted_at)}` : ''}
                                                                                </span>
                                                                            </div>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        ) : null}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ) : null}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </Card>

            <Card
                title="بلاغات الأسئلة"
                note={reports.length ? `${ar(reports.filter((row) => row.status === 'new').length)} جديد من ${ar(reports.length)}` : 'مفيش بلاغات لسه'}
            >
                {reports.length === 0 ? <Empty>مفيش بلاغات عن أسئلة لحد دلوقتي.</Empty> : (
                    <ul className="staff-list">
                        {reports.map((row) => (
                            <li key={row.id} className="staff-row">
                                <div className="staff-row-main is-static">
                                    <span className="staff-row-title">
                                        {KIND_TEXT[row.kind] || row.kind}
                                        <span className="staff-ltr"> · {row.bank_id} · {row.question_id}</span>
                                    </span>
                                    <span className="staff-row-meta">{row.note}</span>
                                    <span className="staff-row-meta">
                                        {row.page ? `صفحة ${row.page} · ` : ''}
                                        {row.mode === 'paper' ? 'نموذج امتحان' : row.mode === 'exam' ? 'امتحان' : 'تدريب'}
                                        {row.created_at ? ` · ${dayOf(row.created_at)}` : ''}
                                        {' · '}
                                        {REPORT_STATUS[row.status] || row.status}
                                    </span>
                                </div>
                                <div className="staff-row-foot">
                                    <button
                                        type="button"
                                        className="staff-btn is-ghost is-sm"
                                        onClick={() => { void setReportStatus(row.id, 'handled'); }}
                                        disabled={busy === `report-${row.id}` || row.status === 'handled'}
                                    >
                                        اتراجع
                                    </button>
                                    <button
                                        type="button"
                                        className="staff-btn is-ghost is-sm"
                                        onClick={() => { void setReportStatus(row.id, 'ignored'); }}
                                        disabled={busy === `report-${row.id}` || row.status === 'ignored'}
                                    >
                                        مش مشكلة
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </Card>

            <Card
                title="التلاميذ"
                note={students.length ? `${ar(students.length)} حساب` : 'مفيش حسابات تلاميذ لسه'}
            >
                <div className="staff-field">
                    <label className="staff-label" htmlFor="admin-student-search">دوّر بالموبايل أو الاسم</label>
                    <input
                        id="admin-student-search"
                        className="staff-input"
                        value={studentQuery}
                        onChange={(e) => setStudentQuery(e.target.value)}
                        placeholder="مثال: 0101 أو أحمد"
                    />
                </div>

                {(() => {
                    const term = studentQuery.trim();
                    const shownStudents = term
                        ? students.filter((student) => `${student.full_name} ${student.phone}`.includes(term))
                        : students;
                    if (!shownStudents.length) {
                        return <Empty>{students.length ? 'مفيش نتايج للبحث ده.' : 'مفيش تلاميذ سجّلوا حسابات لسه.'}</Empty>;
                    }
                    return (
                        <ul className="staff-list">
                            {shownStudents.map((student) => (
                                <li key={student.id} className="staff-row">
                                    <div className="staff-row-main is-static">
                                        <span className="staff-row-title">{student.full_name || 'من غير اسم'}</span>
                                        <span className="staff-row-meta staff-ltr">{student.phone}</span>
                                        <span className="staff-row-meta">
                                            {ar(student.attempts)} محاولة
                                            {student.teacher_name ? ` · مدرسه ${student.teacher_name}` : ' · مش مربوط بمدرس'}
                                            {student.last_at ? ` · آخر نشاط ${dayOf(student.last_at)}` : ''}
                                        </span>
                                    </div>
                                    <div className="staff-row-foot">
                                        <button
                                            type="button"
                                            className="staff-btn is-ghost is-sm"
                                            onClick={() => { void resetStudentPassword(student); }}
                                            disabled={busy === `${student.id}:reset`}
                                        >
                                            {busy === `${student.id}:reset` ? 'لحظة…' : 'كلمة سر جديدة'}
                                        </button>
                                        <button
                                            type="button"
                                            className="staff-btn is-ghost is-sm"
                                            onClick={() => { void deleteStudent(student); }}
                                            disabled={busy === `${student.id}:delete`}
                                        >
                                            حذف الحساب
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    );
                })()}
            </Card>
        </ExamPage>
    );
}
