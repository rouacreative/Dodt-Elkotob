// صفحة الكورس: غلاف + مدرس + وصف + وحدات ودروس (أكورديون) + شريط سفلي ثابت بالسعر والزرار.
import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { ar } from '../lib/text';
import { priceLabel } from '../courses/cards';
import { courseBySlug, lessonCount, minutesOf, teacherById } from '../courses/seed';
import { STAGES } from '../data/curriculum';

export function CourseScreen({ slug, onHome, onBooks, onStart }: {
    slug: string;
    onHome: () => void;
    onBooks: () => void;
    // بيفتح مادة الكورس في المنصة (الأسئلة الحقيقية على نفس الدرس).
    onStart: (yearId: string, subjectId: string) => void;
}) {
    const course = courseBySlug(slug);
    if (!course) {
        return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
            <div className="cc ds"><p className="cc-empty">الكورس ده مش موجود.</p><a className="cc-btn is-ghost" href="/courses">كل الكورسات</a></div>
        </SiteLayout>;
    }
    const teacher = teacherById(course.teacherId);
    const year = STAGES.map((stage) => stage.years.filter((item) => item.id === course.yearId)[0]).filter(Boolean)[0];
    const subject = year ? year.subjects.filter((item) => item.name === course.subjectName)[0] : undefined;
    const start = () => { if (year && subject) onStart(year.id, subject.id); };

    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <img className="cc-hero" src={course.cover} alt="" />

            <header className="cc-chead">
                <h1 className="cc-h1">{course.title}</h1>
                <p className="cc-facts">
                    {ar(lessonCount(course))} درس · {ar(Math.round(minutesOf(course) / 60))} ساعة · أسئلة وتصحيح بعد كل درس
                </p>
                {teacher ? <a className="cc-trow" href={`/teachers/${teacher.id}`}>
                    <img className="cc-avatar" src={teacher.photo} alt="" />
                    <span>{teacher.name}</span>
                </a> : null}
            </header>

            <p className="cc-bio">{course.description}</p>

            <h2 className="cc-h2">المحتوى</h2>
            <div className="cc-units">
                {course.units.map((unit, index) => <details key={unit.title} className="cc-unit" open={index === 0}>
                    <summary>
                        <span>{unit.title}</span>
                        <span className="cc-unit-n">{ar(unit.lessons.length)} دروس</span>
                    </summary>
                    <ul className="cc-lessons">
                        {unit.lessons.map((lesson) => <li key={lesson.title}>
                            <span className="cc-lesson-t">{lesson.title}</span>
                            <span className="cc-lesson-m">{ar(lesson.minutes)} دقيقة</span>
                        </li>)}
                    </ul>
                </details>)}
            </div>

            <div className="cc-buy">
                <div className="cc-buy-price">
                    <span className={`cc-price${course.price === null ? ' is-free' : ''}`}>{priceLabel(course)}</span>
                    {course.oldPrice ? <span className="cc-old">{ar(course.oldPrice)} ج.م</span> : null}
                </div>
                <button type="button" className="cc-btn" onClick={start}>ابدأ</button>
            </div>
        </div>
    </SiteLayout>;
}
