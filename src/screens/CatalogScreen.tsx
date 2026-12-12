import { BookOpen, Users } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { BottomTabs } from '../components/BottomTabs';
import { Card } from '../components/ui/card';
import { coursesPath, registerPath, startPath, teachersPath } from '../lib/routes';

const pages = {
    teachers: {
        title: 'المدرسين', heading: 'لسه مفيش مدرسين في الدليل',
        description: 'لو إنت مدرس، سجّل حسابك عشان الإدارة تراجع طلبك.',
        cta: 'سجّل كمدرس', path: registerPath, active: 'teachers',
    },
    courses: {
        title: 'الكورسات', heading: 'لسه مفيش كورسات منشورة',
        description: 'تقدر تبدأ تدريب من بنك أسئلة المنهج من غير حساب.',
        cta: 'ابدأ التدريب', path: startPath, active: 'courses',
    },
    'teacher-profile': {
        title: 'المدرسين', heading: 'صفحة المدرس دي مش متاحة',
        description: 'ارجع لدليل المدرسين.',
        cta: 'دليل المدرسين', path: teachersPath, active: 'teachers',
    },
    course: {
        title: 'الكورسات', heading: 'الكورس ده مش متاح',
        description: 'ارجع لصفحة الكورسات أو ابدأ التدريب من بنك الأسئلة.',
        cta: 'كل الكورسات', path: coursesPath, active: 'courses',
    },
} as const;

export function CatalogScreen({ page, onHome, onCourses, onTeachers, onLogin }: {
    page: keyof typeof pages;
    onHome: () => void;
    onCourses: () => void;
    onTeachers: () => void;
    onLogin: () => void;
}) {
    const { title, heading, description, cta, path, active } = pages[page];
    const Icon = active === 'teachers' ? Users : BookOpen;
    return <div dir="rtl" lang="ar" className="tw min-h-dvh bg-paper pb-[calc(96px+env(safe-area-inset-bottom))] font-cairo text-ink">
        <div className="mx-auto w-full max-w-[560px]">
            <AppHeader onHome={onHome} onLogin={onLogin} />
            <main className="px-4 pt-6">
                <h1 className="mb-4 text-[30px] font-extrabold leading-tight text-ink">{title}</h1>
                <Card className="rounded-[24px] p-5 shadow-card" aria-labelledby="catalog-state-title">
                    <span aria-hidden="true" className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-accent-2"><Icon className="h-6 w-6" /></span>
                    <h2 id="catalog-state-title" className="text-[19px] font-extrabold leading-tight text-ink">{heading}</h2>
                    <p className="mt-2 text-[14px] font-semibold leading-relaxed text-muted">{description}</p>
                    <a href={path()} className="mt-4 inline-flex min-h-12 items-center justify-center rounded-2xl bg-accent-strong hover:bg-accent-pressed active:bg-accent-pressed px-5 py-2 text-center text-[15px] font-extrabold !text-white shadow-soft focus-visible:ring-2 focus-visible:ring-accent/35">{cta}</a>
                </Card>
            </main>
        </div>
        <BottomTabs active={active} onHome={onHome} onCourses={onCourses} onTeachers={onTeachers} onLogin={onLogin} />
    </div>;
}
