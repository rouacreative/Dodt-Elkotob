// شاشة بداية التدريب بالهوية الجديدة: كل المراحل والصفوف ظاهرة من الأول،
// ولما الطالب يفتح صف بتظهر مواده تحته. الصفحة عمرها ما بتبقى فاضية.

import { useState } from 'react';
import { ArrowLeft, BookMarked, BookOpen, Calculator, ChevronDown, FlaskConical, Globe, Home, Languages, User, Users } from 'lucide-react';
import logo from '../assets/photos/logo.jpg';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import { banks } from '../data/banks';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { cn } from '../lib/cn';
import { readLastPick } from '../lib/lastPick';

function iconFor(name: string) {
    if (/عربي|العربية/.test(name)) return <BookMarked className="h-5 w-5" />;
    if (/نجليز/.test(name)) return <Languages className="h-5 w-5" />;
    if (/رياض/.test(name)) return <Calculator className="h-5 w-5" />;
    if (/كيمياء|أحياء|فيزياء|علوم/.test(name)) return <FlaskConical className="h-5 w-5" />;
    if (/دراسات|جغرافيا|تاريخ/.test(name)) return <Globe className="h-5 w-5" />;
    return <BookOpen className="h-5 w-5" />;
}

const bankTotal = (bankId?: string) => {
    if (!bankId) return 0;
    const row = banks.filter((bank) => bank.id === bankId)[0];
    return row ? row.total : 0;
};

export function StartScreen({ onPick, onHome, onCourses, onTeachers, onLogin }: {
    onPick: (yearId: string, subjectId: string) => void;
    onHome: () => void;
    onCourses: () => void;
    onTeachers: () => void;
    onLogin: () => void;
}) {
    const [openYearId, setOpenYearId] = useState<string | null>(null);
    const last = readLastPick();
    const lastLabel = last ? (() => {
        const year = STAGES.reduce((acc, stage) => acc || stage.years.filter((item) => item.id === last.yearId)[0], undefined as undefined | { name: string; subjects: { id: string; name: string }[] });
        const subject = year ? year.subjects.filter((item) => item.id === last.subjectId)[0] : undefined;
        return year && subject ? `${subject.name} · ${year.name}` : '';
    })() : '';

    return <div dir="rtl" lang="ar" className="tw min-h-dvh bg-paper pb-[92px] font-cairo text-ink">
        <div className="mx-auto w-full max-w-[560px]">
            <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-2.5 backdrop-blur-xl">
                <a className="flex items-center gap-2 text-[17px] font-extrabold text-ink" href="/"
                    onClick={(e) => { e.preventDefault(); onHome(); }}>
                    <img src={logo} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-line" />
                    <span>دودة الكتب</span>
                </a>
                <Button variant="outline" size="sm" className="rounded-full px-4" onClick={onLogin}>دخول</Button>
            </header>

            <section className="px-4 pt-5">
                <h1 className="text-[24px] font-extrabold leading-tight text-ink">اختار صفك ومادتك</h1>
                <p className="mt-1 text-[12.5px] font-semibold text-muted">مرحلة، صف، مادة — وأول سؤال بيفتح على طول.</p>
                {last && lastLabel ? <button type="button" onClick={() => onPick(last.yearId, last.subjectId)}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-[11.5px] font-bold text-muted transition hover:text-ink">
                    كمّل من حيث وقفت: {lastLabel}
                </button> : null}
            </section>

            {STAGES.map((stage) => <section key={stage.id} className="mt-5 px-4">
                <div className="flex items-center gap-2">
                    <h2 className="text-[16px] font-extrabold text-ink">{stage.name}</h2>
                    <span className="h-px flex-1 bg-line" />
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                    {stage.years.map((year) => {
                        const open = openYearId === year.id;
                        return <button key={year.id} type="button"
                            onClick={() => setOpenYearId(open ? null : year.id)}
                            className={cn('inline-flex items-center gap-1 rounded-full border px-3.5 py-2 text-[12.5px] font-extrabold transition',
                                open ? 'border-ink bg-ink text-white shadow-soft' : 'border-line bg-surface text-ink hover:border-ink/30')}>
                            {year.short}
                            <ChevronDown className={cn('h-3.5 w-3.5 transition', open && 'rotate-180')} />
                        </button>;
                    })}
                </div>

                {stage.years.filter((year) => year.id === openYearId).map((year) => <div key={year.id} className="mt-3 space-y-2">
                    {year.subjects.map((subject) => {
                        const total = bankTotal(subject.bankId);
                        const has = !!subject.bankId && total > 0;
                        return <button key={subject.id} type="button" disabled={!has}
                            onClick={() => onPick(year.id, subject.id)}
                            className={cn('w-full text-start', !has && 'cursor-default opacity-55')}>
                            <Card className={cn('flex items-center gap-3 rounded-[18px] px-3 py-2.5 transition',
                                has && 'hover:-translate-y-0.5 hover:shadow-soft')}>
                                <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
                                    has ? 'bg-accent-soft text-accent-2' : 'bg-paper text-muted')}>{iconFor(subject.name)}</span>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-[14px] font-extrabold leading-tight text-ink">{subject.name}</p>
                                    <p className="mt-0.5 text-[11px] font-semibold text-muted">
                                        {has ? `${ar(total)} سؤال · تصحيح وشرح` : 'الأسئلة بتتنزل قريب'}
                                    </p>
                                </div>
                                {has ? <span className="flex items-center gap-1.5">
                                    <Badge variant="soft" className="px-2 py-0.5 text-[10.5px]">ابدأ</Badge>
                                    <ArrowLeft className="h-4 w-4 text-muted" />
                                </span> : null}
                            </Card>
                        </button>;
                    })}
                </div>)}
            </section>)}
        </div>

        <nav aria-label="تنقل الموقع"
            className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-[560px] items-stretch justify-between border-t border-line bg-surface/95 px-2 pb-[max(env(safe-area-inset-bottom),4px)] pt-1.5 backdrop-blur-xl">
            {[
                { icon: <Home className="h-[22px] w-[22px]" />, label: 'الرئيسية', action: onHome },
                { icon: <BookOpen className="h-[22px] w-[22px]" />, label: 'الكورسات', action: onCourses },
                { icon: <Users className="h-[22px] w-[22px]" />, label: 'المدرسين', action: onTeachers },
                { icon: <User className="h-[22px] w-[22px]" />, label: 'حسابي', action: onLogin },
            ].map((tab) => <button key={tab.label} type="button" onClick={tab.action}
                className="flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10.5px] font-bold text-muted transition hover:text-ink">
                {tab.icon}
                {tab.label}
            </button>)}
        </nav>
    </div>;
}
