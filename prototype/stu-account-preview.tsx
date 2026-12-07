// معاينة شاشات حساب التلميذ بالكومبوننت الحقيقي، مع ردود API وهمية عشان الشكل بس.
// الاستخدام: /prototype/stu-account-preview.html?screen=login|register|account|teacher
import { createRoot } from 'react-dom/client';
import '../src/styles/global.css';
import '../src/styles/staff-chat.css';
import { StudentAuthScreen } from '../src/screens/StudentAuthScreen';
import { StudentAccountPanel } from '../src/screens/StudentAccountPanel';
import { StudentScreen } from '../src/screens/StudentScreen';
import { AdminScreen } from '../src/screens/AdminScreen';
import { BookletPrintScreen } from '../src/screens/BookletPrintScreen';
import { BookPrintScreen } from '../src/screens/BookPrintScreen';
import { TeacherDashboard } from '../src/components/TeacherDashboard';

const screen = new URLSearchParams(window.location.search).get('screen') || 'login';

const json = (body: unknown) => Promise.resolve(new Response(JSON.stringify(body), {
    status: 200,
    headers: { 'content-type': 'application/json' },
}));

// جلسة تلميذ وهمية عشان «حسابي» تفتح بالشكل النهائي.
const demoUser = { id: 'stu-1', email: '', role: 'student', name: 'أحمد محمود', status: 'approved', admin: false, phone: '01012345678', teacherId: 't-1' };
if (screen === 'admin') {
    window.localStorage.setItem('dodt.exams.session', JSON.stringify({ token: 'demo-admin', user: { id: 'a-1', email: 'admin@dodt', role: 'teacher', name: 'الإدارة', status: 'approved', admin: true } }));
}
if (['account','teacher','student','booklets','print','books','bookprint','reports','billing','billingadmin','settings','settingsadmin'].includes(screen)) {
    window.localStorage.removeItem('dodt.exams.session');
    window.localStorage.setItem('dodt.exams.session', JSON.stringify({ token: 'demo-token', user: screen === 'teacher' ? { ...demoUser, role: 'teacher', name: 'أ. محمد عبد الرحمن' } : demoUser }));
}

window.fetch = ((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(typeof input === 'string' ? input : input instanceof URL ? input.href : input.url);
    const body = init?.body ? JSON.parse(String(init.body)) : {};
    if (url.includes('/api/students')) {
        if (body.action === 'me') {
            return json({
                account: {
                    id: 'stu-1',
                    name: 'أحمد محمود',
                    phone: '01012345678',
                    joinedAt: new Date().toISOString(),
                    teacher: { id: 't-1', name: 'أ. محمد عبد الرحمن', code: 'K7M2QP' },
                    attempts: 7,
                    submitted: 6,
                },
            });
        }
        return json({
            code: 'K7M2QP',
            groups: [
                {
                    id: 'g1', name: 'مجموعة السبت', code: 'G4T7YB', created_at: new Date().toISOString(), members: 2,
                    students: [
                        { id: '1', name: 'أحمد محمود', phone: '01012345678', attempts: 7, avg: '82', last_at: new Date().toISOString() },
                        { id: '2', name: 'مريم سيد', phone: '01198765432', attempts: 4, avg: '74', last_at: new Date(Date.now() - 86400000).toISOString() },
                    ],
                },
            ],
            students: [
                { id: '1', name: 'أحمد محمود', phone: '01012345678', attempts: 7, submitted: 6, last_at: new Date().toISOString(), avg: '82' },
                { id: '2', name: 'مريم سيد', phone: '01198765432', attempts: 4, submitted: 4, last_at: new Date(Date.now() - 86400000).toISOString(), avg: '74' },
                { id: '3', name: 'يوسف إبراهيم', phone: '01234567890', attempts: 2, submitted: 1, last_at: new Date(Date.now() - 3 * 86400000).toISOString(), avg: '61' },
            ],
        });
    }
    if (url.includes('/api/auth')) {
        return json({ user: { id: 'a-1', email: 'admin@dodt', role: 'teacher', name: 'الإدارة', status: 'approved', admin: true } });
    }
    if (url.includes('/api/admin')) {
        if (body.action === 'students') {
            return json({
                students: [
                    { id: 's1', full_name: 'أحمد محمود', phone: '01012345678', teacher_name: 'أ. محمد عبد الرحمن', attempts: 7, last_at: new Date().toISOString(), created_at: new Date().toISOString(), approval_status: 'approved' },
                    { id: 's2', full_name: 'مريم سيد', phone: '01198765432', teacher_name: null, attempts: 0, last_at: null, created_at: new Date().toISOString(), approval_status: 'approved' },
                ],
            });
        }
        if (body.action === 'teachers') {
            return json({ teachers: [
                { id: 't1', full_name: 'أ. محمد عبد الرحمن', email: 'teacher@example.com', approval_status: 'approved', is_admin: false, exams: 9, published: 7, created_at: new Date().toISOString() },
            ] });
        }
        return json({ ok: true });
    }
    if (url.includes('/api/settings')) {
        if (body.action === 'get') {
            return json({
                profile: { name: 'أ. محمد عبد الرحمن', email: 'teacher@example.com', phone: '01090532600', whatsapp: '01090532600' },
                code: 'K7QM4P',
                instapayNumber: '01111011288',
                instapayPending: true,
                isAdmin: false,
            });
        }
        return json({ ok: true, code: 'NEWC0D', number: '01111011288' });
    }
    if (url.includes('/api/billing')) {
        if (body.action === 'pending') {
            return json({
                invoices: [
                    { id: 'i9', amount: 149, method: 'instapay', reference: '8892341', note: 'تحويل من سلمى', status: 'pending', created_at: new Date().toISOString(), decided_at: null, teacher_name: 'أ. محمد عبد الرحمن', teacher_email: 'teacher@example.com' },
                    { id: 'i10', amount: 149, method: 'instapay', reference: '7712990', note: '', status: 'pending', created_at: new Date(Date.now() - 3600000).toISOString(), decided_at: null, teacher_name: 'أ. هدى سامي', teacher_email: 'huda@example.com' },
                ],
            });
        }
        return json({
            subscription: { status: 'active', amount: 149, started_at: new Date(Date.now() - 20 * 86400000).toISOString(), renews_at: new Date(Date.now() + 10 * 86400000).toISOString() },
            invoices: [
                { id: 'i1', amount: 149, method: 'instapay', reference: '5541200', note: 'تحويل فودافون كاش', status: 'confirmed', created_at: new Date(Date.now() - 20 * 86400000).toISOString(), decided_at: new Date(Date.now() - 20 * 86400000).toISOString() },
                { id: 'i2', amount: 149, method: 'instapay', reference: '4100882', note: '', status: 'pending', created_at: new Date(Date.now() - 3600000).toISOString(), decided_at: null },
            ],
            price: 149,
            instapayNumber: '',
            instapayPending: true,
        });
    }
    if (url.includes('/api/reports')) {
        const days = [0,1,2,3,4,5,6].map((i) => {
            const d = new Date(Date.now() - (6 - i) * 86400000);
            const key = d.toISOString().slice(0, 10);
            const attempts = [4, 0, 7, 11, 9, 0, 13][i];
            return { day: key, attempts, avg: attempts ? String([72, 0, 65, 81, 76, 0, 84][i]) : null };
        });
        return json({
            students: [
                { id: 'p1', name: 'سلمى أحمد', phone: '01011112222', attempts: 12, submitted: 11, last_at: new Date().toISOString(), avg: '84' },
                { id: 'p2', name: 'يوسف محمود', phone: '01033334444', attempts: 8, submitted: 7, last_at: new Date(Date.now() - 2 * 86400000).toISOString(), avg: '71' },
                { id: 'p3', name: 'مريم حسن', phone: '01055556666', attempts: 3, submitted: 2, last_at: new Date(Date.now() - 5 * 86400000).toISOString(), avg: '58' },
            ],
            topics: [
                { topic: 'الوحدة الأولى — القوى والحركة', asked: 42, wrong: 24, wrongPct: 57.1 },
                { topic: 'قواعد النحو — الفاعل والمفعول', asked: 31, wrong: 12, wrongPct: 38.7 },
                { topic: 'الكسور العشرية', asked: 18, wrong: 5, wrongPct: 27.8 },
            ],
            week: { attempts: 44, students: 3, avg: '76' },
            before: { attempts: 37, students: 3, avg: '72' },
            days,
            studentWeek: [
                { name: 'سلمى أحمد', attempts: 18, avg: '84', last_at: new Date().toISOString() },
                { name: 'يوسف محمود', attempts: 15, avg: '73', last_at: new Date(Date.now() - 86400000).toISOString() },
                { name: 'مريم حسن', attempts: 11, avg: '62', last_at: new Date(Date.now() - 2 * 86400000).toISOString() },
            ],
            generatedAt: new Date().toISOString(),
        });
    }
    if (url.includes('/api/books')) {
        if (body.action === 'list') {
            return json({
                books: [
                    { id: 'bk1', title: 'مراجعة العلوم — الترم الأول', subject: 'العلوم', grade: 'الصف الخامس الابتدائي', status: 'draft', created_at: new Date().toISOString(), chapters: 2, questions: 36 },
                ],
            });
        }
        if (body.action === 'get') {
            const q = (text, options, answer) => ({ text, options, answer });
            return json({
                book: {
                    id: 'bk1', title: 'مراجعة العلوم — الترم الأول', subject: 'العلوم', grade: 'الصف الخامس الابتدائي',
                    status: 'draft', created_at: new Date().toISOString(), teacher_name: 'أ. محمد عبد الرحمن',
                    items: [
                        { title: 'الوحدة الأولى — مراجعة شاملة', questions: [
                            q('الوحدة التي تُقاس بها القوة هي:', ['النيوتن', 'الجول', 'المتر', 'الثانية'], 0),
                            q('عندما تزداد كتلة الجسم مع ثبات الحجم فإن الكثافة:', ['تقل', 'تزيد', 'تظل ثابتة', 'تساوي صفرًا'], 1),
                        ] },
                        { title: 'قواعد النحو — ملزمة قصيرة', questions: [
                            q('الفاعل في جملة «كتبَ التلميذُ الدرسَ» هو:', ['كتب', 'التلميذ', 'الدرس', 'لا يوجد'], 1),
                        ] },
                    ],
                },
            });
        }
        return json({ ok: true });
    }
    if (url.includes('/api/booklets')) {
        if (body.action === 'list') {
            return json({
                booklets: [
                    { id: 'b1', title: 'الوحدة الأولى — مراجعة شاملة', subject: 'العلوم', grade: 'الصف الخامس الابتدائي', status: 'published', created_at: new Date().toISOString(), count: 24 },
                    { id: 'b2', title: 'قواعد النحو — ملزمة قصيرة', subject: 'اللغة العربية', grade: 'الصف الرابع الابتدائي', status: 'draft', created_at: new Date(Date.now() - 172800000).toISOString(), count: 12 },
                ],
            });
        }
        if (body.action === 'get') {
            return json({
                booklet: {
                    id: 'b1', title: 'الوحدة الأولى — مراجعة شاملة', subject: 'العلوم', grade: 'الصف الخامس الابتدائي',
                    status: 'published', created_at: new Date().toISOString(), teacher_name: 'أ. محمد عبد الرحمن',
                    questions: [
                        { text: 'الوحدة التي تُقاس بها القوة هي:', options: ['النيوتن', 'الجول', 'المتر', 'الثانية'], answer: 0 },
                        { text: 'عندما تزداد كتلة الجسم مع ثبات الحجم فإن الكثافة:', options: ['تقل', 'تزيد', 'تظل ثابتة', 'تساوي صفرًا'], answer: 1 },
                        { text: 'أي مما يلي من أشكال الطاقة؟', options: ['الضوء', 'الكتلة', 'الحجم', 'الطول'], answer: 0 },
                    ],
                },
            });
        }
        return json({ ok: true });
    }
    if (url.includes('/api/attempt')) {
        return json({
            attempts: [
                { token: 'demo-1', title: 'امتحان الوحدة الأولى — علوم', status: 'submitted', submittedAt: new Date().toISOString(), startedAt: new Date().toISOString(), late: false, hideScore: false, score: '16', maxScore: '20' },
                { token: 'demo-2', title: 'مراجعة النحو — لغة عربية', status: 'submitted', submittedAt: new Date(Date.now() - 86400000).toISOString(), startedAt: new Date(Date.now() - 86400000).toISOString(), late: false, hideScore: false, score: '22', maxScore: '25' },
            ],
        });
    }
    return json({ ok: true });
}) as typeof window.fetch;

const root = createRoot(document.getElementById('root')!);

if (screen === 'teacher') {
    root.render(
        <TeacherDashboard
            name="أ. محمد عبد الرحمن"
            email="teacher@example.com"
            initial="م"
            admin={false}
            section="students"
            onSection={() => {}}
            stats={{ exams: 9, published: 7, drafts: 2, attempts: 313, weekAttempts: 48, graded: 290, avg: 78, pending: 23 }}
            recent={[]}
            onSignOut={() => {}}
            onHome={() => {}}
        />,
    );
} else if (screen === 'bookprint') {
    root.render(<BookPrintScreen id="bk1" onHome={() => {}} />);
} else if (screen === 'settings' || screen === 'settingsadmin') {
    root.render(
        <TeacherDashboard
            name="أ. محمد عبد الرحمن"
            email="teacher@example.com"
            initial="م"
            admin={screen === 'settingsadmin'}
            section="settings"
            onSection={() => {}}
            stats={{ exams: 9, published: 7, drafts: 2, attempts: 313, weekAttempts: 48, graded: 290, avg: 78, pending: 23 }}
            recent={[]}
            onSignOut={() => {}}
            onHome={() => {}}
        />,
    );
} else if (screen === 'billing' || screen === 'billingadmin') {
    root.render(
        <TeacherDashboard
            name={screen === 'billingadmin' ? 'إدارة دودة الكتب' : 'أ. محمد عبد الرحمن'}
            email="teacher@example.com"
            initial="م"
            admin={screen === 'billingadmin'}
            section="billing"
            onSection={() => {}}
            stats={{ exams: 9, published: 7, drafts: 2, attempts: 313, weekAttempts: 48, graded: 290, avg: 78, pending: 23 }}
            recent={[]}
            onSignOut={() => {}}
            onHome={() => {}}
        />,
    );
} else if (screen === 'reports') {
    root.render(
        <TeacherDashboard
            name="أ. محمد عبد الرحمن"
            email="teacher@example.com"
            initial="م"
            admin={false}
            section="reports"
            onSection={() => {}}
            stats={{ exams: 9, published: 7, drafts: 2, attempts: 313, weekAttempts: 48, graded: 290, avg: 78, pending: 23 }}
            recent={[]}
            onSignOut={() => {}}
            onHome={() => {}}
        />,
    );
} else if (screen === 'books') {
    root.render(
        <TeacherDashboard
            name="أ. محمد عبد الرحمن"
            email="teacher@example.com"
            initial="م"
            admin={false}
            section="books"
            onSection={() => {}}
            stats={{ exams: 9, published: 7, drafts: 2, attempts: 313, weekAttempts: 48, graded: 290, avg: 78, pending: 23 }}
            recent={[]}
            onSignOut={() => {}}
            onHome={() => {}}
        />,
    );
} else if (screen === 'print') {
    root.render(<BookletPrintScreen id="b1" onHome={() => {}} />);
} else if (screen === 'booklets') {
    root.render(
        <TeacherDashboard
            name="أ. محمد عبد الرحمن"
            email="teacher@example.com"
            initial="م"
            admin={false}
            section="booklets"
            onSection={() => {}}
            stats={{ exams: 9, published: 7, drafts: 2, attempts: 313, weekAttempts: 48, graded: 290, avg: 78, pending: 23 }}
            recent={[]}
            onSignOut={() => {}}
            onHome={() => {}}
        />,
    );
} else if (screen === 'admin') {
    root.render(<AdminScreen onHome={() => {}} onTeacher={() => {}} />);
} else if (screen === 'student' || screen === 'guest') {
    root.render(<StudentScreen onHome={() => {}} />);
} else if (screen === 'account') {
    root.render(
        <main className="staff-chat" style={{ padding: 16, maxWidth: 720, margin: '0 auto' }}>
            <StudentAccountPanel onSignedOut={() => {}} />
        </main>,
    );
} else {
    root.render(
        <StudentAuthScreen
            mode={screen === 'register' ? 'register' : 'login'}
            onHome={() => {}}
            onDone={() => {}}
        />,
    );
}
