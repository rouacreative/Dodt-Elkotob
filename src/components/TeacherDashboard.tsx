// هيكل لوحة المدرس: سايدبار يمين بالأقسام التسعة + شريط علوي + كروت أرقام حقيقية + «ابدأ من هنا» + آخر الشغل.
// مفيش رقم ثابت هنا: كل اللي بيظهر جاي من props محسوبة من API المدرس، والأقسام اللي لسه ما اتبنتش بتفتح «قريب».
import React from 'react';
import { ar } from '../lib/text';
import { studentAccountApi, bookletsApi, booksApi, billingApi, type StudentGroup, type TeacherStudentRow, type Subscription } from '../exams/api';
import { copyText } from '../lib/routes';
import { BookletsPanel } from './BookletsPanel';
import { BooksPanel } from './BooksPanel';
import { ReportsPanel } from './ReportsPanel';
import { AdminInvoices, BillingPanel } from './BillingPanel';
import { SettingsPanel } from './SettingsPanel';
import { TeamPanel } from './TeamPanel';

export type SectionId = 'overview' | 'exams' | 'bank' | 'booklets' | 'books' | 'students' | 'team' | 'reports' | 'billing' | 'settings';

export type ShellStats = {
    exams: number;
    published: number;
    drafts: number;
    attempts: number;
    weekAttempts: number;
    graded: number;
    avg: number | null;
    pending: number;
};

const SECTIONS: { id: SectionId; label: string; badge?: 'مجاني' | 'مدفوع' }[] = [
    { id: 'overview', label: 'نظرة عامة' },
    { id: 'exams', label: 'امتحاناتي', badge: 'مجاني' },
    { id: 'bank', label: 'بنك الأسئلة', badge: 'مجاني' },
    { id: 'booklets', label: 'الملازم', badge: 'مدفوع' },
    { id: 'books', label: 'الكتب', badge: 'مدفوع' },
    { id: 'students', label: 'الطلاب والمجموعات' },
    { id: 'team', label: 'فريقي' },
    { id: 'reports', label: 'التقارير والتحليل', badge: 'مدفوع' },
    { id: 'billing', label: 'الاشتراك والمدفوعات' },
    { id: 'settings', label: 'الإعدادات' },
];

// الأقسام اللي لسه مش مبنية: بنقول «قريب» بصراحة بدل ما نعرض أرقام وهمية.
const SOON: Partial<Record<SectionId, string>> = {
    bank: 'بنك الأسئلة هيتفتح هنا: تدوّر بالدرس وتضيف أسئلة لامتحاناتك من بنك المنصة.',
    booklets: 'الملازم: هتعمل ملزمة PDF من درس أو من بنك الأسئلة وتنزّلها أو تبيعها. القسم ده مدفوع.',
    books: 'الكتب: هتجمع دروسك في كتاب واحد بفهرس وغلاف. القسم ده مدفوع.',
    students: 'الطلاب والمجموعات: هتشوف طلبة كل امتحان ومجموعاتهم وتتابعهم.',
    reports: 'التقارير والتحليل: مين ضعيف في إيه بالظبط، وتقرير لكل طالب ومجموعة. القسم ده مدفوع.',
    billing: 'الاشتراك والمدفوعات: خطتك، فاتورتك، وتفعيل الاشتراك بإنستاباي.',
    settings: 'الإعدادات: بياناتك، اسم المدرسة، والشعار اللي بيظهر على بيان الأوائل.',
};

export function TeacherDashboard({
    name, email, initial, admin, section, onSection, stats, recent, onSignOut, onHome, children,
}: {
    name: string;
    email: string;
    initial: string;
    admin: boolean;
    section: SectionId;
    onSection: (id: SectionId) => void;
    stats: ShellStats;
    recent: { id: string; title: string; meta: string; status: string }[];
    onSignOut: () => void;
    onHome: () => void;
    children?: React.ReactNode;
}) {
    const [drawer, setDrawer] = React.useState(false);
    const go = (id: SectionId) => { onSection(id); setDrawer(false); };
    // أرقام حقيقية من الـAPI: عدد الملازم والكتب وخطة المدرس الفعلية. لو الطلب فشل بنعرض شرطة بدل رقم وهمي.
    const [counts, setCounts] = React.useState<{ booklets: number; booklPub: number; books: number; bookPub: number } | null>(null);
    const [sub, setSub] = React.useState<Subscription | null>(null);
    React.useEffect(() => {
        let live = true;
        void Promise.all([bookletsApi.list(), booksApi.list()])
            .then(([a, b]) => {
                if (!live) return;
                setCounts({
                    booklets: a.booklets.length, booklPub: a.booklets.filter((x) => x.status === 'published').length,
                    books: b.books.length, bookPub: b.books.filter((x) => x.status === 'published').length,
                });
            })
            .catch(() => { if (live) setCounts(null); });
        void billingApi.status().then((r) => { if (live) setSub(r.subscription); }).catch(() => { if (live) setSub(null); });
        return () => { live = false; };
    }, []);
    const paid = !!sub && sub.status === 'active' && (!sub.renews_at || new Date(sub.renews_at).getTime() > Date.now());

    const nav = (
        <nav className="tsh-nav" aria-label="أقسام لوحة المدرس">
            <div className="tsh-brand">
                <span className="tsh-brand-name">دودة الكتب</span>
                <span className="tsh-brand-sub">لوحة المدرس</span>
            </div>
            <div className="tsh-teacher">
                <span className="tsh-avatar" title={email} aria-hidden="true">{initial}</span>
                <span className="tsh-teacher-body">
                    <span className="tsh-teacher-name">{name}</span>
                    <span className="tsh-teacher-role">شغلي</span>
                </span>
            </div>
            <ul className="tsh-list">
                {SECTIONS.map((item) => (
                    <li key={item.id}>
                        <button
                            type="button"
                            className={`tsh-link${section === item.id ? ' is-on' : ''}`}
                            aria-current={section === item.id ? 'page' : undefined}
                            onClick={() => go(item.id)}
                        >
                            <span className="tsh-link-label">{item.label}</span>
                            {item.badge ? (
                                <span className={`tsh-badge${item.badge === 'مدفوع' ? ' is-paid' : ''}`}>{item.badge}</span>
                            ) : null}
                        </button>
                    </li>
                ))}
            </ul>
            <div className="tsh-side-foot">
                {admin ? <button type="button" className="tsh-foot-btn" onClick={onHome}>لوحة الإدارة</button> : null}
                <button type="button" className="tsh-foot-btn" onClick={onSignOut}>خروج</button>
            </div>
        </nav>
    );

    return (
        <div className="tsh">
            <aside className={`tsh-side${drawer ? ' is-open' : ''}`}>{nav}</aside>
            {drawer ? <button type="button" className="tsh-scrim" aria-label="قفل القائمة" onClick={() => setDrawer(false)} /> : null}

            <div className="tsh-main">
                <header className="tsh-top">
                    <button type="button" className="tsh-burger" aria-label="أقسام اللوحة" onClick={() => setDrawer(true)}>
                        <span /><span /><span />
                    </button>
                    <div className="tsh-top-text">
                        <span className="tsh-hello">أهلا {name}</span>
                        <span className="tsh-summary">
                            {stats.drafts > 0 ? `${ar(stats.drafts)} امتحان محتاج نشر و ` : ''}
                            {ar(stats.weekAttempts)} محاولة جديدة من الطلبة آخر ٧ أيام
                        </span>
                    </div>
                    <span className="tsh-plan-chip">{paid ? 'اشتراك فعّال' : 'الدخلة المجانية'}</span>
                    <span className="tsh-avatar tsh-avatar-top" aria-hidden="true">{initial}</span>
                </header>

                {section === 'overview' ? (
                    <>
                        <div className="tsh-kpis">
                            <div className="tsh-kpi">
                                <span className="tsh-kpi-label">امتحانات منشورة</span>
                                <span className="tsh-kpi-value">{ar(stats.published)}</span>
                                <span className="tsh-kpi-hint">{stats.drafts ? `${ar(stats.drafts)} مسودة` : 'مفيش مسودات'}</span>
                            </div>
                            <div className="tsh-kpi">
                                <span className="tsh-kpi-label">محاولات الطلاب</span>
                                <span className="tsh-kpi-value">{ar(stats.attempts)}</span>
                                <span className="tsh-kpi-hint">+{ar(stats.weekAttempts)} هذا الأسبوع</span>
                            </div>
                            <div className="tsh-kpi">
                                <span className="tsh-kpi-label">متوسط الدرجات</span>
                                <span className="tsh-kpi-value">{stats.avg === null ? '—' : `${ar(Math.round(stats.avg))}٪`}</span>
                                <span className="tsh-kpi-hint">{ar(stats.graded)} محاولة مصححة</span>
                            </div>
                            <div className="tsh-kpi">
                                <span className="tsh-kpi-label">ملازم وكتب</span>
                                <span className="tsh-kpi-value">{counts ? ar(counts.booklets + counts.books) : '—'}</span>
                                <span className="tsh-kpi-hint">{counts ? `${ar(counts.booklets)} ملزمة · ${ar(counts.books)} كتاب` : 'مش قادر أحمّل الأرقام'}</span>
                            </div>
                        </div>

                        <section className="tsh-block">
                            <h2 className="tsh-block-title">ابدأ من هنا</h2>
                            <div className="tsh-start">
                                <button type="button" className="tsh-start-btn" onClick={() => go('exams')}>
                                    <span className="tsh-start-label">امتحان جديد</span>
                                    <span className="tsh-start-sub">من بنك الأسئلة أو من عندك</span>
                                </button>
                                <button type="button" className="tsh-start-btn" onClick={() => go('bank')}>
                                    <span className="tsh-start-label">ارفع أسئلة</span>
                                    <span className="tsh-start-sub">ملف Excel أو إدخال يدوي</span>
                                </button>
                                <button type="button" className="tsh-start-btn" onClick={() => go('booklets')}>
                                    <span className="tsh-start-label">اعمل ملزمة</span>
                                    <span className="tsh-start-sub">PDF من درس أو من بنك</span>
                                </button>
                                <button type="button" className="tsh-start-btn" onClick={() => go('books')}>
                                    <span className="tsh-start-label">اعمل كتاب</span>
                                    <span className="tsh-start-sub">اجمع دروسك في كتاب واحد</span>
                                </button>
                                <button type="button" className="tsh-start-btn" onClick={() => go('reports')}>
                                    <span className="tsh-start-label">تحليل الطلاب</span>
                                    <span className="tsh-start-sub">مين ضعيف في إيه بالظبط</span>
                                </button>
                                <button type="button" className="tsh-start-btn" onClick={() => go('exams')}>
                                    <span className="tsh-start-label">حفل النتائج</span>
                                    <span className="tsh-start-sub">Excel لكل محاولة</span>
                                </button>
                            </div>
                        </section>

                        <div className="tsh-cols">
                            <section className="tsh-block">
                                <h2 className="tsh-block-title">آخر شغلي</h2>
                                {recent.length ? (
                                    <ul className="tsh-recent">
                                        {recent.map((row) => (
                                            <li key={row.id} className="tsh-recent-row">
                                                <span className="tsh-recent-main">
                                                    <span className="tsh-recent-title">{row.title}</span>
                                                    <span className="tsh-recent-meta">{row.meta}</span>
                                                </span>
                                                <span className={`tsh-chip is-${row.status}`}>
                                                    {row.status === 'published' ? 'منشور' : row.status === 'draft' ? 'مسودة' : row.status}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : <p className="tsh-empty">لسه مفيش شغل. أول امتحان تعمله هيظهر هنا.</p>}
                            </section>

                            <section className="tsh-plan">
                                <span className="tsh-plan-title">خطة المدرس</span>
                                <span className="tsh-plan-price">{ar(149)} ج / شهر</span>
                                <ul className="tsh-plan-list">
                                    <li>امتحانات بلا حد على حسابك</li>
                                    <li>ملازم وكتب PDF من بنك الأسئلة</li>
                                    <li>تحليل طلابك وتقارير لكل واحد</li>
                                    <li>تصدير النتائج Excel</li>
                                </ul>
                                <div className="tsh-plan-actions">
                                    <button type="button" className="tsh-btn is-primary" onClick={() => go('billing')}>اشترك بإنستاباي</button>
                                    <button type="button" className="tsh-btn" onClick={() => go('billing')}>قارن الخطط</button>
                                </div>
                            </section>
                        </div>
                    </>
                ) : section === 'exams' ? (
                    children
                ) : section === 'students' ? (
                    <StudentsPanel />
                ) : section === 'team' ? (
                    <TeamPanel />
                ) : section === 'booklets' ? (
                    <BookletsPanel />
                ) : section === 'books' ? (
                    <BooksPanel />
                ) : section === 'reports' ? (
                    <ReportsPanel />
                ) : section === 'billing' ? (
                    admin ? <AdminInvoices /> : <BillingPanel />
                ) : section === 'settings' ? (
                    <SettingsPanel />
                ) : (
                    <section className="tsh-block tsh-soon">
                        <h2 className="tsh-block-title">{SECTIONS.filter((s) => s.id === section)[0]?.label}</h2>
                        <span className="tsh-soon-badge">قريب</span>
                        <p className="tsh-soon-text">{SOON[section] || 'القسم ده لسه تحت التنفيذ.'}</p>
                    </section>
                )}
            </div>
        </div>
    );
}


// «الطلاب والمجموعات»: كود المدرس اللي التلميذ بيكتبه، وقايمة اللي اتربطوا بيه فعلاً.
// الأرقام كلها من جدول المحاولات — مفيش رقم ثابت هنا.
function StudentsPanel() {
    const [code, setCode] = React.useState('');
    const [rows, setRows] = React.useState<TeacherStudentRow[] | null>(null);
    const [groups, setGroups] = React.useState<StudentGroup[]>([]);
    const [error, setError] = React.useState('');
    const [copied, setCopied] = React.useState(false);
    const [groupName, setGroupName] = React.useState('');
    const [busy, setBusy] = React.useState('');
    const [openGroup, setOpenGroup] = React.useState('');
    const [memberPhone, setMemberPhone] = React.useState('');

    const load = React.useCallback(() => {
        void studentAccountApi.list()
            .then((data) => {
                setCode(data.code);
                setRows(data.students);
                setGroups(data.groups || []);
                // مجموعة واحدة بس: بنفتحها على طول عشان المدرس يشوف طلبته من غير كليك.
                setOpenGroup((current) => current || (data.groups?.length === 1 ? data.groups[0].id : ''));
            })
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : 'مقدرناش نجيب طلبتك');
            });
    }, []);

    React.useEffect(() => { load(); }, [load]);

    const run = async (key: string, task: () => Promise<unknown>) => {
        setBusy(key);
        setError('');
        try {
            await task();
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نكمّل العملية');
        } finally {
            setBusy('');
        }
    };

    const copy = async () => {
        const ok = await copyText(code);
        setCopied(ok);
        window.setTimeout(() => setCopied(false), 2000);
    };

    const day = (value: string | null) => {
        if (!value) return '—';
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return '—';
        return date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' });
    };

    return (
        <>
            <section className="tsh-block">
                <h2 className="tsh-block-title">كود مدرسك</h2>
                <p className="tsh-soon-text">اكتب الكود ده للتلاميذ. اللي يكتبه في «حسابي» بيظهر هنا على طول، ويقدر يفكّ الربط وقت ما يحب.</p>
                {error ? <p className="tsh-soon-text">{error}</p> : null}
                <div className="tsh-code-row">
                    <span className="tsh-code" dir="ltr">{code || '••••••'}</span>
                    <button type="button" className="tsh-btn" onClick={() => { void copy(); }} disabled={!code}>
                        {copied ? 'اتنسخ ✓' : 'انسخ الكود'}
                    </button>
                </div>
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">مجموعاتي</h2>
                <p className="tsh-soon-text">المجموعة بقت اسم وكود وطلبة. ضيف التلميذ برقم موبايله بعد ما يكون مربوط بيك.</p>
                <div className="tsh-code-row">
                    <input
                        className="tsh-input"
                        value={groupName}
                        onChange={(event) => setGroupName(event.target.value)}
                        placeholder="اسم المجموعة — مثال: مجموعة السبت"
                        aria-label="اسم المجموعة"
                    />
                    <button
                        type="button"
                        className="tsh-btn"
                        disabled={busy === 'create' || groupName.trim().length < 2}
                        onClick={() => { void run('create', async () => { await studentAccountApi.createGroup(groupName.trim()); setGroupName(''); }); }}
                    >
                        {busy === 'create' ? 'لحظة…' : 'اعمل مجموعة'}
                    </button>
                </div>

                {groups.length === 0 ? (
                    <p className="tsh-soon-text">لسه مفيش مجموعات. اعمل أول واحدة من فوق.</p>
                ) : (
                    <ul className="tsh-groups">
                        {groups.map((group) => {
                            const isOpen = openGroup === group.id;
                            return (
                                <li key={group.id} className="tsh-group">
                                    <div className="tsh-group-head">
                                        <button
                                            type="button"
                                            className="tsh-group-toggle"
                                            onClick={() => { setOpenGroup(isOpen ? '' : group.id); setMemberPhone(''); }}
                                            aria-expanded={isOpen}
                                        >
                                            <span className="tsh-group-name">{group.name}</span>
                                            <span className="tsh-group-meta">{ar(group.members)} تلميذ · كود <span dir="ltr">{group.code}</span></span>
                                        </button>
                                        <button
                                            type="button"
                                            className="tsh-btn is-danger"
                                            disabled={busy === `del-${group.id}`}
                                            onClick={() => { void run(`del-${group.id}`, () => studentAccountApi.deleteGroup(group.id)); }}
                                        >
                                            حذف
                                        </button>
                                    </div>

                                    {isOpen ? (
                                        <div className="tsh-group-body">
                                            {group.students.length === 0 ? (
                                                <p className="tsh-soon-text">مفيش تلاميذ في المجموعة دي.</p>
                                            ) : (
                                                <ul className="tsh-students">
                                                    {group.students.map((student) => (
                                                        <li key={student.id} className="tsh-student">
                                                            <span className="tsh-student-name">{student.name || 'تلميذ'}</span>
                                                            <span className="tsh-student-phone" dir="ltr">{student.phone}</span>
                                                            <span className="tsh-student-meta">
                                                                {ar(student.attempts)} محاولة
                                                                {student.avg ? ` · متوسط ${ar(Number(student.avg))}%` : ''}
                                                            </span>
                                                            <button
                                                                type="button"
                                                                className="tsh-btn is-quiet"
                                                                disabled={busy === `rm-${group.id}-${student.id}`}
                                                                onClick={() => { void run(`rm-${group.id}-${student.id}`, () => studentAccountApi.removeMember(group.id, student.id)); }}
                                                            >
                                                                شيله
                                                            </button>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                            <div className="tsh-code-row">
                                                <input
                                                    className="tsh-input"
                                                    value={memberPhone}
                                                    onChange={(event) => setMemberPhone(event.target.value)}
                                                    placeholder="رقم موبايل التلميذ"
                                                    dir="ltr"
                                                    aria-label="رقم موبايل التلميذ"
                                                />
                                                <button
                                                    type="button"
                                                    className="tsh-btn"
                                                    disabled={busy === `add-${group.id}` || memberPhone.trim().length < 8}
                                                    onClick={() => { void run(`add-${group.id}`, async () => { await studentAccountApi.addMember(group.id, memberPhone.trim()); setMemberPhone(''); }); }}
                                                >
                                                    {busy === `add-${group.id}` ? 'لحظة…' : 'ضيف للتلميذ للمجموعة'}
                                                </button>
                                            </div>
                                        </div>
                                    ) : null}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">طلبتي</h2>
                <p className="tsh-soon-text">
                    {rows === null ? 'بنحمّل…' : rows.length ? `${ar(rows.length)} تلميذ مربوط بيك` : 'لسه مفيش تلميذ مربوط. ابعت الكود لطلبك.'}
                </p>
                {rows && rows.length ? (
                    <ul className="tsh-students">
                        {rows.map((row) => (
                            <li key={row.id} className="tsh-student">
                                <span className="tsh-student-name">{row.name || 'تلميذ'}</span>
                                <span className="tsh-student-phone" dir="ltr">{row.phone}</span>
                                <span className="tsh-student-meta">
                                    {ar(row.attempts)} محاولة
                                    {row.avg ? ` · متوسط ${ar(Number(row.avg))}%` : ''}
                                    {row.last_at ? ` · آخر نشاط ${day(row.last_at)}` : ''}
                                </span>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </section>
        </>
    );
}
