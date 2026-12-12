// صفحة الهبوط الجديدة: طبقات مش بلوكات. صورة مدرس، كارت متراكب عليها،
// سلايدر كورسات، سؤال بيتصحح قدام الطالب، مدرسين، أرقام، خطوات، فوتر.
// الصور مؤقتة للعرض (public/demo) والبيانات من src/courses/seed.

import { useEffect, useRef, useState } from 'react';
import logo from '../assets/photos/logo.jpg';
import { ar } from '../lib/text';
import { DEMO_COURSES, DEMO_TEACHERS, coursesOfTeacher, lessonCount, minutesOf, teacherById } from '../courses/seed';
import { priceLabel } from '../courses/cards';
import { PAPER_META } from '../data/papers';
import { banks } from '../data/banks';

const StarIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.3 6.2 20.4l1.1-6.4L2.6 9.4l6.5-.9z" /></svg>;
const HomeIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z" /></svg>;
const BookIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M20 18v3H6.5A2.5 2.5 0 0 1 4 18.5" /></svg>;
const UsersIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" /><path d="M16.5 5.4a3 3 0 0 1 0 5.6M18 20a5.6 5.6 0 0 0-1.6-4" /></svg>;
const UserIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" /><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" /></svg>;
const PlayIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none" /></svg>;
const CheckIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;
const SparkIcon = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" /></svg>;

// سؤال تجريبي حقيقي: أول سؤال اختيار من متعدد في أول بنك منهج.
const SAMPLE = {
    q: 'إيه اللي بيميّز الخلية النباتية عن الخلية الحيوانية؟',
    options: ['الجدار الخلوي', 'النواة', 'السيتوبلازم', 'الغشاء البلازمي'],
    answer: 0,
    explain: 'الخلية النباتية ليها جدار خلوي من السليلوز، والخلية الحيوانية مفيهاش جدار خلوي.',
};

function useReveal() {
    useEffect(() => {
        const nodes = Array.from(document.querySelectorAll('.nx-reveal'));
        if (!('IntersectionObserver' in window)) {
            nodes.forEach((node) => node.classList.add('is-in'));
            return;
        }
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-in');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -12% 0px' });
        nodes.forEach((node) => io.observe(node));
        return () => io.disconnect();
    }, []);
}

export function Landing({ onCourses, onTeachers, onLogin, onStart }: {
    onCourses: () => void;
    onTeachers: () => void;
    onLogin: () => void;
    onStart: () => void;
}) {
    useReveal();
    const hero = DEMO_TEACHERS[0];
    const heroCourses = coursesOfTeacher(hero.id);
    const [picked, setPicked] = useState<number | null>(null);
    const railRef = useRef<HTMLDivElement | null>(null);

    const questions = banks.filter((bank) => bank.kind !== 'predictions').reduce((sum, bank) => sum + bank.total, 0);

    return <div className="nx" dir="rtl" lang="ar">
        <header className="nx-head">
            <a className="nx-brand" href="/" onClick={(e) => { e.preventDefault(); onStart(); }}>
                <img src={logo} alt="" />
                <span>دودة الكتب</span>
            </a>
            <button type="button" className="nx-login" onClick={onLogin}>دخول</button>
        </header>

        {/* ===== الوش: صورة + شارة + كارت متراكب ===== */}
        <section className="nx-hero">
            <div className="nx-hero-photo">
                <img src="/demo/subjects/class1-0.jpg" alt="حصة على السبورة" />
                <span className="nx-hero-badge">+{ar(182)} بنك أسئلة على منهج الوزارة</span>
                <h1 className="nx-hero-name">{hero.name}</h1>
                <p className="nx-hero-sub">{hero.subject} · {hero.stage}</p>
            </div>

            <div className="nx-hero-card">
                <div className="nx-hero-card-top">
                    <img className="nx-hero-avatar" src={hero.photo} alt="" />
                    <div>
                        <div className="nx-hero-card-name">{hero.name}</div>
                        <div className="nx-hero-card-sub">{hero.subject} · {ar(heroCourses.length)} كورس</div>
                    </div>
                    <span className="nx-stars">{[0,1,2,3,4].map((i) => <StarIcon key={i} />)}<b>{ar(hero.rating)}</b></span>
                </div>
                <div className="nx-studentline">
                    <span className="nx-faces">
                        {DEMO_TEACHERS.slice(0, 3).map((t) => <img key={t.id} src={t.photo} alt="" />)}
                    </span>
                    <span>+{ar(2400)} طالب بيتدربوا</span>
                </div>
                <button type="button" className="nx-cta" onClick={onStart}>
                    <PlayIcon /> ابدأ التدريب
                </button>
                <p className="nx-cta-note">من غير حساب · من غير كارت · اختار درسك وابدأ</p>
            </div>
        </section>

        {/* ===== الكورسات: سلايدر ===== */}
        <section className="nx-sec nx-reveal">
            <div className="nx-sec-head">
                <h2 className="nx-h2">كورسات على المنهج</h2>
                <a className="nx-more" href="/courses" onClick={(e) => { e.preventDefault(); onCourses(); }}>شوف الكل</a>
            </div>
            <div className="nx-rail" ref={railRef}>
                {DEMO_COURSES.map((course) => {
                    const teacher = teacherById(course.teacherId);
                    return <a key={course.slug} className="nx-ccard" href={`/courses/${course.slug}`}>
                        <div className="nx-ccard-cover">
                            <img src={course.cover} alt="" loading="lazy" />
                            <span className={`nx-pill${course.price === null ? ' is-free' : ''}`}>{priceLabel(course)}</span>
                            {teacher ? <img className="nx-ccard-face" src={teacher.photo} alt="" loading="lazy" /> : null}
                        </div>
                        <div className="nx-ccard-body">
                            <span className="nx-ccard-title">{course.title}</span>
                            <span className="nx-ccard-meta">{teacher ? teacher.name : ''}</span>
                            <span className="nx-ccard-meta">{ar(lessonCount(course))} درس · {ar(Math.round(minutesOf(course) / 60))} ساعة · {course.gradeName}</span>
                            <span className="nx-ccard-foot">
                                <span className="nx-stars">{[0,1,2,3,4].map((i) => <StarIcon key={i} />)}<b>{ar(course.rating)}</b></span>
                                <span className="nx-ccard-meta">+{ar(course.students)} طالب</span>
                            </span>
                        </div>
                    </a>;
                })}
            </div>
        </section>

        {/* ===== جرّب سؤال ===== */}
        <section className="nx-sec nx-reveal">
            <div className="nx-sec-head">
                <h2 className="nx-h2">جرّب سؤال دلوقتي</h2>
                <span className="nx-more">بدون حساب</span>
            </div>
            <div className="nx-try">
                <p className="nx-try-q">{SAMPLE.q}</p>
                {SAMPLE.options.map((option, index) => {
                    const state = picked === null ? '' : index === SAMPLE.answer ? ' is-right' : index === picked ? ' is-wrong' : '';
                    return <button
                        key={option}
                        type="button"
                        className={`nx-opt${state}`}
                        onClick={() => setPicked(index)}
                    >
                        <span className="nx-opt-n">{ar(index + 1)}</span>
                        <span>{option}</span>
                    </button>;
                })}
                {picked !== null ? <p className="nx-explain"><b>{picked === SAMPLE.answer ? 'صح.' : 'الإجابة الصح هي الأولى.'}</b> {SAMPLE.explain}</p> : null}
            </div>
        </section>

        {/* ===== المدرسين ===== */}
        <section className="nx-sec nx-reveal">
            <div className="nx-sec-head">
                <h2 className="nx-h2">المدرسين</h2>
                <a className="nx-more" href="/teachers" onClick={(e) => { e.preventDefault(); onTeachers(); }}>شوف الكل</a>
            </div>
            <div className="nx-teachers">
                {DEMO_TEACHERS.map((teacher) => <a key={teacher.id} className="nx-tcard" href={`/teachers/${teacher.id}`}>
                    <img src={teacher.photo} alt="" loading="lazy" />
                    <span className="nx-tcard-name">{teacher.name}</span>
                    <span className="nx-tcard-meta">{teacher.subject}</span>
                    <span className="nx-tcard-meta">{ar(coursesOfTeacher(teacher.id).length)} كورس</span>
                </a>)}
            </div>
        </section>

        {/* ===== شريط الأرقام ===== */}
        <section className="nx-stats nx-reveal">
            <div className="nx-stat"><span className="nx-stat-n">{ar(questions)}</span><span className="nx-stat-l">سؤال على المنهج</span></div>
            <div className="nx-stat"><span className="nx-stat-n">{ar(PAPER_META.length)}</span><span className="nx-stat-l">نموذج امتحان</span></div>
            <div className="nx-stat"><span className="nx-stat-n">{ar(DEMO_TEACHERS.length)}</span><span className="nx-stat-l">مدرس</span></div>
        </section>

        {/* ===== إزاي تذاكر ===== */}
        <section className="nx-sec nx-reveal">
            <h2 className="nx-h2" style={{ marginBottom: 14 }}>إزاي تذاكر</h2>
            <div className="nx-steps">
                <div className="nx-step">
                    <span className="nx-step-ico"><BookIcon /></span>
                    <span><span className="nx-step-t">اختار درسك</span><br /><span className="nx-step-b">من المرحلة للصف للمادة، في خطوتين.</span></span>
                </div>
                <div className="nx-step">
                    <span className="nx-step-ico"><CheckIcon /></span>
                    <span><span className="nx-step-t">حل الأسئلة</span><br /><span className="nx-step-b">كل سؤال بيتصحح على طول، والشرح بيظهر معاه.</span></span>
                </div>
                <div className="nx-step">
                    <span className="nx-step-ico"><SparkIcon /></span>
                    <span><span className="nx-step-t">شوف اللي غلطت فيه</span><br /><span className="nx-step-b">الإجابات الغلط بتتجمع لك عشان ترجع لها.</span></span>
                </div>
            </div>
        </section>

        {/* ===== الفوتر ===== */}
        <footer className="nx-foot">
            <div className="nx-foot-brand"><img src={logo} alt="" /> دودة الكتب</div>
            <div className="nx-foot-links">
                <a href="/courses" onClick={(e) => { e.preventDefault(); onCourses(); }}>الكورسات</a>
                <a href="/teachers" onClick={(e) => { e.preventDefault(); onTeachers(); }}>المدرسين</a>
                <a href="/books">كتب المنهج</a>
                <a href="/teacher">دخول المدرس</a>
                <a href="/help/password">نسيت كلمة السر</a>
            </div>
            <div className="nx-worm"><img src={logo} alt="" /> الدودة بالنظارة: أسئلة على المنهج، وتصحيح على طول.</div>
            <p className="nx-foot-note">أسئلة معمولة على المنهج، ونماذج امتحانات وزارة. الصور والكورسات في الصفحة دي بيانات تجريبية للعرض.</p>
        </footer>

        {/* ===== الشريط السفلي ===== */}
        <nav className="nx-tabs" aria-label="تنقل الموقع">
            <a className="nx-tab is-on" href="/" onClick={(e) => { e.preventDefault(); onStart(); }}><HomeIcon />الرئيسية</a>
            <a className="nx-tab" href="/courses" onClick={(e) => { e.preventDefault(); onCourses(); }}><BookIcon />الكورسات</a>
            <a className="nx-tab" href="/teachers" onClick={(e) => { e.preventDefault(); onTeachers(); }}><UsersIcon />المدرسين</a>
            <button type="button" className="nx-tab" onClick={onLogin}><UserIcon />حسابي</button>
        </nav>
    </div>;
}
