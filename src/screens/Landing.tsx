// صفحة الهبوط: مكوّنات shadcn/ui + Tailwind، بطبقات مش بلوكات.
// صورة كبيرة + شارة فوقها + كارت متراكب على حدها + كومة وشوش + تقييم + سلايدر.
// الصور مؤقتة للعرض (public/demo) والبيانات من src/courses/seed.

import { useEffect, useRef, useState } from 'react';
import {
    BookOpen, CheckCircle2, GraduationCap, Home, Layers, Play,
    Sparkles, User, Users, XCircle,
} from 'lucide-react';
import logo from '../assets/photos/logo.jpg';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import { subjectPath } from '../lib/routes';
import { PAPER_META } from '../data/papers';
import { banks } from '../data/banks';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNav } from '../components/ui/carousel';
import { cn } from '../lib/cn';

const SAMPLE = {
    q: 'إيه اللي بيميّز الخلية النباتية عن الخلية الحيوانية؟',
    options: ['الجدار الخلوي', 'النواة', 'السيتوبلازم', 'الغشاء البلازمي'],
    answer: 0,
    explain: 'الخلية النباتية ليها جدار خلوي من السليلوز، والخلية الحيوانية مفيهاش جدار خلوي.',
};

function SecHead({ kicker, title, action, onAction }: { kicker: string; title: string; action?: string; onAction?: () => void }) {
    return <div className="mb-3 flex items-end justify-between gap-3">
        <div>
            <p className="text-[11.5px] font-extrabold tracking-wide text-accent">{kicker}</p>
            <h2 className="mt-0.5 text-[22px] font-extrabold leading-tight text-ink">{title}</h2>
        </div>
        {action ? <button type="button" onClick={onAction}
            className="shrink-0 rounded-full border border-line bg-surface px-3 py-1.5 text-[12.5px] font-bold text-muted transition hover:text-ink">
            {action}
        </button> : null}
    </div>;
}

export function Landing({ onHome, onCourses, onTeachers, onLogin, onStart }: {
    onHome: () => void;
    onCourses: () => void;
    onTeachers: () => void;
    onLogin: () => void;
    onStart: () => void;
}) {
    const [picked, setPicked] = useState<number | null>(null);
    const pageRef = useRef<HTMLDivElement>(null);
    const tabsRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const page = pageRef.current;
        const tabs = tabsRef.current;
        if (!page || !tabs) return;
        const measure = () => page.style.setProperty('--landing-tabs-height', `${tabs.offsetHeight}px`);
        measure();
        if (typeof ResizeObserver === 'undefined') {
            window.addEventListener('resize', measure);
            return () => window.removeEventListener('resize', measure);
        }
        const observer = new ResizeObserver(measure);
        observer.observe(tabs);
        return () => observer.disconnect();
    }, []);
    const questions = banks.filter((bank) => bank.kind !== 'predictions').reduce((sum, bank) => sum + bank.total, 0);
    // مواد حقيقية من بنوك الأسئلة — مفيش أرقام ولا مدرسين تجريبيين هنا.
    const subjects = STAGES.flatMap((stage) => stage.years.flatMap((year) => year.subjects
        .map((subject) => {
            const bank = subject.bankId ? banks.filter((row) => row.id === subject.bankId)[0] : undefined;
            return bank ? { yearId: year.id, subjectId: subject.id, name: subject.name, grade: year.short, total: bank.total } : undefined;
        })
        .filter((row): row is { yearId: string; subjectId: string; name: string; grade: string; total: number } => !!row)))
        .filter((row) => row.total > 0)
        .sort((a, b) => b.total - a.total);
    const heroSubject = subjects[0];

    useEffect(() => {
        const nodes = Array.from(document.querySelectorAll('.rv'));
        if (!('IntersectionObserver' in window)) {
            nodes.forEach((node) => node.classList.add('in'));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -10% 0px' });
        nodes.forEach((node) => io.observe(node));
        return () => io.disconnect();
    }, []);

    return <div ref={pageRef} dir="rtl" lang="ar" className="tw min-h-dvh bg-paper pb-[calc(var(--landing-tabs-height,76px)+16px)] font-cairo text-ink">
        <div className="mx-auto w-full max-w-[560px]">
            {/* ===== هيدر رفيع ===== */}
            <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-2.5 backdrop-blur-xl">
                <a className="flex items-center gap-2 text-[17px] font-extrabold text-ink" href="/"
                    onClick={(e) => { e.preventDefault(); onHome(); }}>
                    <img src={logo} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-line" />
                    <span>دودة الكتب</span>
                </a>
                <Button variant="outline" size="sm" className="rounded-full px-4" onClick={onLogin}>دخول</Button>
            </header>

            {/* ===== الشاشة الأولى: عنوان + كروت كورسات متراكبة + شريط وشوش ===== */}
            <section className="relative overflow-hidden px-4 pb-1 pt-3">
                <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
                <div className="pointer-events-none absolute -left-20 top-44 h-56 w-56 rounded-full bg-[#FFE0B2]/45 blur-3xl" />
                <div className="relative">
                    <Badge variant="soft">{ar(banks.length)} بنك أسئلة على منهج الوزارة</Badge>
                    <h1 className="mt-2.5 text-[29px] font-extrabold leading-[1.22] text-ink">
                        ذاكر من بنك أسئلة<br />على منهج الوزارة
                    </h1>
                    <p className="mt-2 max-w-[19rem] text-[13.5px] font-semibold leading-relaxed text-muted">
                        اختار درسك، حل الأسئلة، واعرف غلطك فين على طول، من غير حساب.
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                        <Button size="lg" className="flex-1" onClick={onStart}>
                            <Play className="h-5 w-5 fill-current" /> ابدأ التدريب
                        </Button>
                        <Button size="lg" variant="outline" onClick={onCourses}>الكورسات</Button>
                    </div>

                    {/* كارت مادة حقيقي: عدد الأسئلة من البنك نفسه */}
                    <div className="relative mt-7">
                        <div className="relative overflow-hidden rounded-[22px] border border-line/70 bg-surface shadow-lift">
                            <div className="flex items-center justify-between gap-3 px-4 pb-2.5 pt-4">
                                <div className="min-w-0">
                                    <p className="text-[11px] font-extrabold tracking-wide text-accent">{heroSubject ? heroSubject.grade : ''}</p>
                                    <p className="mt-0.5 truncate text-[16px] font-extrabold leading-tight text-ink">{heroSubject ? heroSubject.name : 'بنك الأسئلة'}</p>
                                </div>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-2">
                                    <GraduationCap className="h-5 w-5" />
                                </span>
                            </div>
                            <div className="grid grid-cols-2 divide-x divide-x-reverse divide-line border-t border-line">
                                <div className="px-3 py-2.5 text-center">
                                    <p className="tnum text-[17px] font-extrabold leading-none text-ink">{ar(heroSubject ? heroSubject.total : 0)}</p>
                                    <p className="mt-1 text-[10.5px] font-semibold text-muted">سؤال</p>
                                </div>
                                <div className="px-3 py-2.5 text-center">
                                    <p className="tnum text-[17px] font-extrabold leading-none text-ink">{ar(PAPER_META.length)}</p>
                                    <p className="mt-1 text-[10.5px] font-semibold text-muted">نموذج امتحان</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* شريط أرقام حقيقية من البنوك */}
                    <div className="mt-7 flex items-center gap-2.5 rounded-2xl border border-line/70 bg-surface/80 px-3 py-2 backdrop-blur">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft text-accent-2"><BookOpen className="h-4 w-4" /></span>
                        <p className="text-[11.5px] font-semibold text-muted">{ar(banks.length)} بنك أسئلة · {ar(questions)} سؤال على منهج الوزارة</p>
                    </div>
                </div>
            </section>

            {/* ===== شريط الأرقام: دليل رقمي قبل قائمة المنتجات ===== */}
            <section className="rv mt-5 px-4">
                <div className="flex items-center justify-between gap-1 rounded-2xl border border-line bg-surface px-2 py-2.5 shadow-card">
                    <div className="flex-1 text-center">
                        <p className="tnum text-[16px] font-extrabold leading-none text-ink">{ar(questions)}</p>
                        <p className="mt-1 text-[10.5px] font-semibold text-muted">سؤال على المنهج</p>
                    </div>
                    <span className="h-7 w-px bg-line" />
                    <div className="flex-1 text-center">
                        <p className="tnum text-[16px] font-extrabold leading-none text-ink">{ar(PAPER_META.length)}</p>
                        <p className="mt-1 text-[10.5px] font-semibold text-muted">نموذج امتحان</p>
                    </div>
                    <span className="h-7 w-px bg-line" />
                    <div className="flex-1 text-center">
                        <p className="tnum text-[16px] font-extrabold leading-none text-ink">{ar(banks.length)}</p>
                        <p className="mt-1 text-[10.5px] font-semibold text-muted">بنك أسئلة</p>
                    </div>
                </div>
            </section>

            {/* ===== المواد: سلايدر من بنوك الأسئلة الحقيقية ===== */}
            <section className="rv mt-6 px-4 pb-[calc(var(--landing-tabs-height,76px)+16px)] scroll-mb-[calc(var(--landing-tabs-height,76px)+16px)]">
                <SecHead kicker="على منهج الوزارة" title="مواد جاهزة" action="شوف الكل" onAction={onStart} />
                <Carousel>
                    <CarouselContent>
                        {subjects.slice(0, 12).map((subject) => <CarouselItem key={`${subject.yearId}-${subject.subjectId}`} className="basis-full">
                            <a href={subjectPath(subject.yearId, subject.subjectId)} className="block"
                                onClick={(e) => { e.preventDefault(); onStart(); }}>
                                <Card className="relative rounded-[24px] transition duration-200 hover:-translate-y-0.5 hover:shadow-soft">
                                    <div className="px-4 pb-3.5 pt-4">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <p className="text-[11px] font-extrabold tracking-wide text-accent">{subject.grade}</p>
                                                <p className="mt-0.5 truncate text-[16px] font-extrabold leading-tight text-ink">{subject.name}</p>
                                            </div>
                                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-2">
                                                <GraduationCap className="h-[18px] w-[18px]" />
                                            </span>
                                        </div>
                                        <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                                            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-muted">
                                                <BookOpen className="h-3.5 w-3.5" />{ar(subject.total)} سؤال
                                            </span>
                                            <span className="text-[12px] font-extrabold text-accent">ذاكر</span>
                                        </div>
                                    </div>
                                </Card>
                            </a>
                        </CarouselItem>)}
                    </CarouselContent>
                    <CarouselNav placement="below" />
                </Carousel>
            </section>

            {/* ===== جرّب سؤال ===== */}
            <section className="rv mt-6 px-4">
                <SecHead kicker="بدون حساب" title="جرّب سؤال دلوقتي" />
                <Card className="rounded-[26px] p-4">
                    <div className="flex items-start gap-2">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-extrabold text-accent-2">١</span>
                        <p className="text-[15.5px] font-extrabold leading-relaxed text-ink">{SAMPLE.q}</p>
                    </div>
                    <div className="mt-3 space-y-2">
                        {SAMPLE.options.map((option, index) => {
                            const done = picked !== null;
                            const right = index === SAMPLE.answer;
                            const chosen = picked === index;
                            return <button key={option} type="button" onClick={() => setPicked(index)}
                                className={cn(
                                    'flex w-full items-center gap-2.5 rounded-2xl border px-3 py-2.5 text-start text-[14px] font-semibold transition',
                                    !done && 'border-line bg-paper/60 text-ink hover:border-accent/40 hover:bg-accent-soft/60',
                                    done && right && 'border-ok/40 bg-ok/10 text-ok',
                                    done && chosen && !right && 'border-accent/40 bg-accent-soft text-accent-2',
                                    done && !chosen && !right && 'border-line bg-paper/40 text-muted',
                                )}>
                                <span className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold',
                                    done && right ? 'bg-ok text-white' : done && chosen ? 'bg-accent text-white' : 'bg-surface text-muted ring-1 ring-line')}>
                                    {ar(index + 1)}
                                </span>
                                <span className="flex-1">{option}</span>
                                {done && right ? <CheckCircle2 className="h-4 w-4 text-ok" /> : null}
                                {done && chosen && !right ? <XCircle className="h-4 w-4 text-accent" /> : null}
                            </button>;
                        })}
                    </div>
                    {picked !== null ? <div className="mt-3 rounded-2xl border-s-[3px] border-s-accent bg-paper px-3 py-2.5">
                        <p className="text-[12.5px] font-extrabold text-ink">{picked === SAMPLE.answer ? 'إجابة صح.' : 'الإجابة الصح هي الأولى.'}</p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{SAMPLE.explain}</p>
                    </div> : null}
                </Card>
            </section>

            {/* ===== ليه دودة الكتب: حقائق من المحتوى نفسه، مش أرقام تسويق ===== */}
            <section className="rv mt-6 px-4">
                <SecHead kicker="من غير حساب" title="ليه دودة الكتب" />
                <div className="grid grid-cols-2 gap-3">
                    {[
                        { t: 'أسئلة على المنهج', b: 'كل سؤال معاه صفحته من كتاب الوزارة.', icon: <BookOpen className="h-4 w-4" /> },
                        { t: 'تصحيح على طول', b: 'تعرف صح ولا غلط قبل ما تكمّل.', icon: <CheckCircle2 className="h-4 w-4" /> },
                        { t: 'شرح لكل سؤال', b: 'السبب مكتوب، مش إجابة بس.', icon: <Sparkles className="h-4 w-4" /> },
                        { t: 'من غير تسجيل', b: 'افتح الدرس وحل على طول.', icon: <Layers className="h-4 w-4" /> },
                    ].map((item) => <Card key={item.t} className="rounded-[22px] px-3.5 py-3.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-accent-soft text-accent-2">{item.icon}</span>
                        <p className="mt-2 text-[14px] font-extrabold leading-tight text-ink">{item.t}</p>
                        <p className="mt-1 text-[11.5px] font-semibold leading-relaxed text-muted">{item.b}</p>
                    </Card>)}
                </div>
            </section>

            {/* ===== إزاي تذاكر ===== */}
            <section className="rv mt-6 px-4">
                <SecHead kicker="٣ خطوات" title="إزاي تذاكر" />
                <div className="space-y-2.5">
                    {[
                        { icon: <Layers className="h-5 w-5" />, t: 'اختار درسك', b: 'من المرحلة للصف للمادة، في خطوتين.' },
                        { icon: <CheckCircle2 className="h-5 w-5" />, t: 'حل الأسئلة', b: 'كل سؤال بيتصحح على طول، والشرح بيظهر معاه.' },
                        { icon: <Sparkles className="h-5 w-5" />, t: 'شوف اللي غلطت فيه', b: 'الإجابات الغلط بتتجمع لك عشان ترجع لها.' },
                    ].map((step) => <Card key={step.t} className="flex items-center gap-3 rounded-[22px] px-3.5 py-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-2">{step.icon}</span>
                        <div className="min-w-0 flex-1">
                            <p className="text-[14.5px] font-extrabold text-ink">{step.t}</p>
                            <p className="mt-0.5 text-[12px] leading-relaxed text-muted">{step.b}</p>
                        </div>
                    </Card>)}
                </div>
            </section>

            {/* ===== الفوتر ===== */}
            <footer className="mt-6 rounded-t-[32px] bg-ink px-5 pb-8 pt-7 text-white">
                <div className="flex items-center gap-2 text-[17px] font-extrabold">
                    <img src={logo} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-white/20" />
                    دودة الكتب
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/60">أسئلة على منهج الوزارة، وتصحيح على طول، وشرح لكل سؤال.</p>
                <div className="mt-4 grid grid-cols-2 gap-2 text-[13px] font-semibold text-white/75">
                    <a href="/courses" className="rounded-xl bg-white/5 px-3 py-2" onClick={(e) => { e.preventDefault(); onCourses(); }}>الكورسات</a>
                    <a href="/teachers" className="rounded-xl bg-white/5 px-3 py-2" onClick={(e) => { e.preventDefault(); onTeachers(); }}>المدرسين</a>
                    <a href="/books" className="rounded-xl bg-white/5 px-3 py-2">كتب المنهج</a>
                    <a href="/teacher" className="rounded-xl bg-white/5 px-3 py-2">دخول المدرس</a>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5">
                    <img src={logo} alt="" className="h-6 w-6 rounded-full object-cover" />
                    <p className="text-[11.5px] font-semibold text-white/70">الدودة بالنظارة: أسئلة على المنهج، وتصحيح على طول.</p>
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-white/40">كل الأرقام في الصفحة دي من بنوك أسئلة المنصة نفسها.</p>
            </footer>
        </div>

        {/* ===== الشريط السفلي ===== */}
        <nav ref={tabsRef} aria-label="تنقل الموقع"
            className="fixed inset-x-0 bottom-0 z-40 mx-auto flex max-w-[560px] items-stretch justify-between border-t border-line bg-surface/95 px-2 pb-[max(env(safe-area-inset-bottom),4px)] pt-1.5 backdrop-blur-xl">
            {[
                { icon: <Home className="h-[22px] w-[22px]" />, label: 'الرئيسية', on: true, action: onHome },
                { icon: <BookOpen className="h-[22px] w-[22px]" />, label: 'الكورسات', on: false, action: onCourses },
                { icon: <Users className="h-[22px] w-[22px]" />, label: 'المدرسين', on: false, action: onTeachers },
                { icon: <User className="h-[22px] w-[22px]" />, label: 'حسابي', on: false, action: onLogin },
            ].map((tab) => <button key={tab.label} type="button" onClick={tab.action}
                className={cn('flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10.5px] font-bold transition',
                    tab.on ? 'text-accent' : 'text-muted hover:text-ink')}>
                {tab.icon}
                {tab.label}
            </button>)}
        </nav>
    </div>;
}
