// صفحة المدرس: صورته ونبذته وكورساته.
import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { ar } from '../lib/text';
import { CourseCard } from '../courses/cards';
import { coursesOfTeacher, lessonCount, teacherById } from '../courses/seed';

export function TeacherProfileScreen({ teacherId, onHome, onBooks }: { teacherId: string; onHome: () => void; onBooks: () => void }) {
    const teacher = teacherById(teacherId);
    if (!teacher) {
        return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
            <div className="cc ds"><p className="cc-empty">المدرس ده مش موجود.</p><a className="cc-btn is-ghost" href="/teachers">كل المدرسين</a></div>
        </SiteLayout>;
    }
    const courses = coursesOfTeacher(teacher.id);
    const lessons = courses.reduce((sum, course) => sum + lessonCount(course), 0);
    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <header className="cc-profile">
                <img className="cc-profile-photo" src={teacher.photo} alt="" />
                <div className="cc-profile-body">
                    <h1 className="cc-h1">{teacher.name}</h1>
                    <p className="cc-meta">{teacher.subject} · {teacher.stage}</p>
                    <p className="cc-meta">{ar(courses.length)} كورس · {ar(lessons)} درس</p>
                </div>
            </header>
            <p className="cc-bio">{teacher.bio}</p>
            <h2 className="cc-h2">كورساته</h2>
            <div className="cc-grid">{courses.map((course) => <CourseCard key={course.slug} course={course} />)}</div>
            <a className="cc-btn is-ghost" href="/teachers">كل المدرسين</a>
        </div>
    </SiteLayout>;
}
