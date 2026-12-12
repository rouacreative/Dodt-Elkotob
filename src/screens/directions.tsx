// تلات اتجاهات للـlanding، كل واحد صفحة كاملة على نفس التوكنز ونفس الخط.
// الفرق في الهيكل والترتيب مش في الألوان. البيانات تجريبية من src/courses/seed.

import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { ar } from '../lib/text';
import { CourseCard, TeacherCard, priceLabel } from '../courses/cards';
import { DEMO_COURSES, DEMO_TEACHERS, coursesOfTeacher, lessonCount, teacherById } from '../courses/seed';

const firstCourseOf = (teacherId: string) => coursesOfTeacher(teacherId)[0];

function Shell({ children, onHome, onBooks }: { children: React.ReactNode; onHome: () => void; onBooks: () => void }) {
    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="dr ds">{children}</div>
    </SiteLayout>;
}

// ===== اتجاه ١: المدرس هو المنتج =====
export function DirectionTeacher({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    const hero = DEMO_TEACHERS[0];
    const heroCourses = coursesOfTeacher(hero.id);
    const others = DEMO_TEACHERS.slice(1);
    return <Shell onHome={onHome} onBooks={onBooks}>
        <section className="dr-hero-teacher">
            <img className="dr-hero-photo" src={hero.photo} alt="" />
            <p className="dr-kicker">مدرّس الشهر على المنصة</p>
            <h1 className="dr-name">{hero.name}</h1>
            <p className="dr-meta">{hero.subject} · {hero.stage}</p>
            <p className="dr-bio">{hero.bio}</p>
            <a className="dr-btn" href={`/teachers/${hero.id}`}>شوف كورساته</a>
            <p className="dr-small">{ar(heroCourses.length)} كورس · {ar(heroCourses.reduce((n, c) => n + lessonCount(c), 0))} درس · تصحيح بعد كل سؤال</p>
        </section>

        <section className="dr-sec">
            <h2 className="dr-h2">كورساته</h2>
            <div className="dr-grid">{heroCourses.map((course) => <CourseCard key={course.slug} course={course} />)}</div>
        </section>

        <section className="dr-sec">
            <h2 className="dr-h2">مدرسين تانيين</h2>
            <div className="dr-tstrip">
                {others.map((teacher) => {
                    const course = firstCourseOf(teacher.id);
                    return <a key={teacher.id} className="dr-tmini" href={`/teachers/${teacher.id}`}>
                        <img src={teacher.photo} alt="" loading="lazy" />
                        <span className="dr-tmini-body">
                            <span className="dr-tmini-name">{teacher.name}</span>
                            <span className="dr-meta">{teacher.subject}</span>
                            {course ? <span className="dr-tmini-price">{priceLabel(course)}</span> : null}
                        </span>
                    </a>;
                })}
            </div>
        </section>

        <section className="dr-band">
            <p className="dr-band-t">كل درس بيقفل بأسئلة على المنهج، والتصحيح والشرح على طول.</p>
            <a className="dr-btn is-light" href="/courses">كل الكورسات</a>
        </section>
    </Shell>;
}

// ===== اتجاه ٢: المنتج بيشرح نفسه =====
export function DirectionProduct({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    const course = DEMO_COURSES[0];
    const teacher = teacherById(course.teacherId);
    return <Shell onHome={onHome} onBooks={onBooks}>
        <section className="dr-split">
            <div className="dr-split-copy">
                <h1 className="dr-h1">منهجك، سؤال ورا سؤال</h1>
                <p className="dr-lede">كورس، درس، وبعده أسئلة بتتصحح وتشرح لك غلطك. مفيش قوائم فيديو وخلاص.</p>
                <a className="dr-btn" href="/courses">ابدأ من الكورسات</a>
            </div>
            <div className="dr-stack">
                <div className="dr-float is-q">
                    <span className="dr-float-t">سؤال ٣ من ١٠</span>
                    <p className="dr-q">إيه اللي بيميّز الخلية النباتية عن الحيوانية؟</p>
                    <span className="dr-opt is-right">الجدار الخلوي</span>
                    <span className="dr-opt">النواة</span>
                    <span className="dr-tag-ok">صح · الشرح ظهر</span>
                </div>
                <div className="dr-float is-progress">
                    <span className="dr-float-t">تقدمك في الدرس</span>
                    <span className="dr-big">٧٨٪</span>
                    <span className="dr-small">٧ صح من ٩</span>
                </div>
                <div className="dr-float is-report">
                    <span className="dr-float-t">تقرير لولي الأمر</span>
                    <span className="dr-small">جاهز يتبعت على واتساب بعد كل امتحان.</span>
                </div>
            </div>
        </section>

        <section className="dr-sec">
            <h2 className="dr-h2">حاجات حقيقية من المنصة</h2>
            <div className="dr-cards">
                <div className="dr-card">
                    <span className="dr-card-t">بنك أسئلة على كل درس</span>
                    <span className="dr-card-b">١٨٢ بنك على مناهج الوزارة، والتصحيح على السيرفر.</span>
                </div>
                <div className="dr-card">
                    <span className="dr-card-t">جلسة بتتحفظ</span>
                    <span className="dr-card-b">اقفل الصفحة وارجع، إجاباتك والمؤقت زي ما سبتهم.</span>
                </div>
                <div className="dr-card">
                    <span className="dr-card-t">امتحان بكود من المدرس</span>
                    <span className="dr-card-b">من غير حساب كامل: كود، اسمك، وتبدأ.</span>
                </div>
            </div>
        </section>

        <section className="dr-sec">
            <h2 className="dr-h2">كورس واحد نبدأ بيه</h2>
            <div className="dr-grid"><CourseCard course={course} /></div>
            {teacher ? <a className="dr-link" href={`/teachers/${teacher.id}`}>كل كورسات {teacher.name}</a> : null}
        </section>

        <section className="dr-sec">
            <h2 className="dr-h2">المدرسين</h2>
            <div className="dr-tstrip">{DEMO_TEACHERS.map((item) => <TeacherCard key={item.id} teacher={item} />)}</div>
        </section>
    </Shell>;
}

// ===== اتجاه ٣: الكورسات أول حاجة =====
export function DirectionCourses({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    return <Shell onHome={onHome} onBooks={onBooks}>
        <section className="dr-first">
            <h1 className="dr-h1">كورسات على منهج الوزارة</h1>
            <div className="dr-chips">
                <span className="dr-chip is-on">كل المراحل</span>
                <span className="dr-chip">ابتدائي</span>
                <span className="dr-chip">إعدادي</span>
                <span className="dr-chip">ثانوي</span>
            </div>
            <div className="dr-grid">{DEMO_COURSES.slice(0, 4).map((course) => <CourseCard key={course.slug} course={course} />)}</div>
            <a className="dr-btn is-ghost" href="/courses">شوف كل الكورسات ({ar(DEMO_COURSES.length)})</a>
        </section>

        <section className="dr-sec">
            <h2 className="dr-h2">المدرسين اللي بيدرّسوا هنا</h2>
            <div className="dr-tstrip">{DEMO_TEACHERS.map((item) => <TeacherCard key={item.id} teacher={item} />)}</div>
        </section>

        <section className="dr-band">
            <p className="dr-band-t">جرّب أي درس من غير حساب قبل ما تدفع.</p>
            <a className="dr-btn is-light" href="/teachers">المدرسين</a>
        </section>
    </Shell>;
}
