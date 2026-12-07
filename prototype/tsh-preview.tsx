// معاينة بصرية للهيكل الجديد بأرقام تجريبية — نفس الكومبوننت الحقيقي، مفيش ماركب مكرر.
import { createRoot } from 'react-dom/client';
import '../src/styles/global.css';
import '../src/styles/staff-chat.css';
import { TeacherDashboard } from '../src/components/TeacherDashboard';

const recent = [
    { id: '1', title: 'امتحان الوحدة الأولى — علوم', meta: 'علوم · ٢٠ سؤال · ٤٥ دقيقة', status: 'published' },
    { id: '2', title: 'مراجعة ليلة الامتحان — رياضيات', meta: 'رياضيات · ٢٥ سؤال · ٦٠ دقيقة', status: 'published' },
    { id: '3', title: 'امتحان تجريبي — لغة عربية', meta: 'لغة عربية · ١٥ سؤال · ٣٠ دقيقة', status: 'draft' },
    { id: '4', title: 'ملزمة: قواعد النحو كاملة', meta: 'ملزمة · ١٨ صفحة', status: 'draft' },
];

createRoot(document.getElementById('root')!).render(
    <TeacherDashboard
        name="أ. محمد عبد الرحمن"
        email="teacher@example.com"
        initial="م"
        admin={false}
        section="overview"
        onSection={() => {}}
        stats={{ exams: 9, published: 7, drafts: 2, attempts: 313, weekAttempts: 48, graded: 290, avg: 78, pending: 23 }}
        recent={recent}
        onSignOut={() => {}}
        onHome={() => {}}
    />,
);
