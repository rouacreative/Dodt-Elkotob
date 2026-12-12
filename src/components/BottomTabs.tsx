// الشريط السفلي بالهوية الجديدة — نفس التابات في كل الشاشات.
import { BookOpen, Home, User, Users } from 'lucide-react';
import { cn } from '../lib/cn';

export type TabKey = 'home' | 'courses' | 'teachers' | 'account';

export function BottomTabs({ active, onHome, onCourses, onTeachers, onLogin }: {
    active?: TabKey;
    onHome: () => void;
    onCourses: () => void;
    onTeachers: () => void;
    onLogin: () => void;
}) {
    const tabs: { key: TabKey; label: string; icon: React.ReactNode; action: () => void }[] = [
        { key: 'home', label: 'الرئيسية', icon: <Home className="h-[22px] w-[22px]" />, action: onHome },
        { key: 'courses', label: 'الكورسات', icon: <BookOpen className="h-[22px] w-[22px]" />, action: onCourses },
        { key: 'teachers', label: 'المدرسين', icon: <Users className="h-[22px] w-[22px]" />, action: onTeachers },
        { key: 'account', label: 'حسابي', icon: <User className="h-[22px] w-[22px]" />, action: onLogin },
    ];
    return <nav dir="rtl" aria-label="تنقل الموقع"
        className="tw fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-[560px] items-stretch justify-between border-t border-line bg-surface/95 px-2 pb-[max(env(safe-area-inset-bottom),4px)] pt-1.5 font-cairo backdrop-blur-xl">
        {tabs.map((tab) => <button key={tab.key} type="button" onClick={tab.action} aria-current={tab.key === active ? 'page' : undefined}
            className={cn('flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10.5px] font-bold motion-safe:transition motion-safe:active:translate-y-0.5',
                tab.key === active ? 'text-accent' : 'text-muted hover:text-ink')}>
            {tab.icon}
            {tab.label}
        </button>)}
    </nav>;
}
