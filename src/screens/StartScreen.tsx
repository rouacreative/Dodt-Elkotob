// شاشة بداية التدريب بالهوية الجديدة: مرحلة → صف → مادة، في نفس الشاشة.
// نفس مكوّنات اللاندنج (chips + كروت + تابات سفلية) عشان الطالب مايحسّش إنه خرج من المنتج.

import { useState } from 'react';
import { ArrowLeft, BookMarked, BookOpen, Calculator, FlaskConical, Globe, Home, Languages, User, Users } from 'lucide-react';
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
    // الشاشة بتبدأ نضيفة: مفيش مرحلة ولا صف متختارين، والطالب يختار بنفسه.
    const [stageId, setStageId] = useState<string | null>(null);
    const [yearId, setYearId] = useState<string | null>(null);
    const stage = stageId ? STAGES.filter((item) => item.id === stageId)[0] : undefined;
    const year = stage && yearId ? stage.years.filter((item) => item.id === yearId)[0] : undefined;
    const last = readLastPick();
    const lastLabel = last ? (() => {
        const y = STAGES.reduce((acc, st) => acc || st.years.filter((item) => item.id === last.yearId)[0], undefined as undefined | { name: string; subjects: { id: string; name: string }[] });
        const sub = y ? y.subjects.filter((item) => item.id === last.subjectId)[0] : undefined;
        return y && sub ? `${sub.name} ${y.name.replace('الصف ', '')}` : '';
    })() : '';

    const pickStage = (id: string) => {
        setStageId(id);
        setYearId(null);
    };

    return <div dir="rtl" lang="ar" className="tw min-h-dvh bg-paper pb-[92px] font-cairo text-ink">
        <div className="mx-auto w-full max-w-[560px]">
            <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-2.5 backdrop-blur-xl">
                <a className="flex items-center gap-2 text-[17px] font-extrabold text-ink" href="/n"
                    onClick={(e) => { e.preventDefault(); onHome(); }}>
                    <img src={logo} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-line" />
                    <span>دودة الكتب</span>
                </a>
                <Button variant="outline" size="sm" className="rounded-full px-4" onClick={onLogin}>دخول</Button>
            </header>

            <section className="px-4 pt-5">
                <h1 className="text-[24px] font-extrabold leading-tight text-ink">اختار درسك في خطوتين</h1>
                <p className="mt-1.5 text-[13px] font-semibold leading-relaxed text-muted">
                    المرحلة، بعدين الصف، وبعدها المادة — وأول سؤال بيفتح على طول.
                </p>

                {/* المرحلة */}
                <div className="mt-5 flex flex-wrap gap-2">
                    {STAGES.map((item) => <button key={item.id} type="button" onClick={() => pickStage(item.id)}
                        className={cn('rounded-full border px-4 py-2 text-[13px] font-extrabold transition',
                            item.id === stageId ? 'border-ink bg-ink text-white shadow-soft' : 'border-line bg-surface text-ink hover:border-ink/30')}>
                        {item.name.replace('المرحلة ', '')}
                    </button>)}
                </div>

                {/* الصف */}
                {stage ? <div className="mt-3 flex flex-wrap gap-2">
                    {stage.years.map((item) => <button key={item.id} type="button" onClick={() => setYearId(item.id)}
                        className={cn('rounded-full border px-3.5 py-1.5 text-[12.5px] font-bold transition',
                            item.id === yearId ? 'border-accent bg-accent-soft text-accent-2' : 'border-line bg-surface text-muted hover:text-ink')}>
                        {item.short}
                    </button>)}
                </div> : null}
                {!stage && last && lastLabel ? <button type="button" onClick={() => onPick(last.yearId, last.subjectId)}
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12px] font-bold text-muted transition hover:text-ink">
                    كمّل من حيث وقفت: {lastLabel}
                </button> : null}
            </section>

            {/* المواد */}
            {year ? <section className="mt-5 px-4">
                <div className="mb-2.5 flex items-end justify-between">
                    <h2 className="text-[17px] font-extrabold text-ink">مواد {year ? year.name : ''}</h2>
                    <span className="text-[11.5px] font-semibold text-muted">{ar(year.subjects.filter((s) => s.bankId).length)} مادة فيها أسئلة</span>
                </div>
                <div className="space-y-2.5">
                    {year.subjects.map((subject) => {
                        const total = bankTotal(subject.bankId);
                        const has = !!subject.bankId && total > 0;
                        return <button key={subject.id} type="button" disabled={!has}
                            onClick={() => year && onPick(year.id, subject.id)}
                            className={cn('w-full text-start', !has && 'cursor-default opacity-55')}>
                            <Card className={cn('flex items-center gap-3 rounded-[20px] px-3.5 py-3 transition',
                                has && 'hover:-translate-y-0.5 hover:shadow-soft')}>
                                <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl',
                                    has ? 'bg-accent-soft text-accent-2' : 'bg-paper text-muted')}>{iconFor(subject.name)}</span>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-[14.5px] font-extrabold leading-tight text-ink">{subject.name}</p>
                                    <p className="mt-0.5 text-[11.5px] font-semibold text-muted">
                                        {has ? `أسئلة الدرس والتصحيح · ${ar(total)} سؤال` : 'الأسئلة بتتنزل قريب'}
                                    </p>
                                </div>
                                {has ? <span className="flex items-center gap-1.5">
                                    <Badge variant="soft" className="px-2 py-0.5 text-[10.5px]">ابدأ</Badge>
                                    <ArrowLeft className="h-4 w-4 text-muted" />
                                </span> : null}
                            </Card>
                        </button>;
                    })}
                </div>
            </section> : <p className="px-4 pt-6 text-[12.5px] font-semibold text-muted">اختار المرحلة بعدين الصف، وهتظهر مواد الصف على طول.</p>}

            <p className="px-4 pt-5 text-[11px] leading-relaxed text-muted">
                الأسئلة على منهج وزارة التربية والتعليم، والتصحيح والشرح بيظهروا مع كل سؤال.
            </p>
        </div>

        <nav aria-label="تنقل الموقع"
            className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-[560px] items-stretch justify-between border-t border-line bg-surface/95 px-2 pb-[max(env(safe-area-inset-bottom),4px)] pt-1.5 backdrop-blur-xl">
            {[
                { icon: <Home className="h-[22px] w-[22px]" />, label: 'الرئيسية', on: false, action: onHome },
                { icon: <BookOpen className="h-[22px] w-[22px]" />, label: 'الكورسات', on: false, action: onCourses },
                { icon: <Users className="h-[22px] w-[22px]" />, label: 'المدرسين', on: false, action: onTeachers },
                { icon: <User className="h-[22px] w-[22px]" />, label: 'حسابي', on: false, action: onLogin },
            ].map((tab) => <button key={tab.label} type="button" onClick={tab.action}
                className="flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10.5px] font-bold text-muted transition hover:text-ink">
                {tab.icon}
                {tab.label}
            </button>)}
        </nav>
    </div>;
}
