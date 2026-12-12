// كروت الكورس والمدرس: نفس الشكل في كل الصفحات، عشان أي تعديل يحصل في مكان واحد.

import { ar } from '../lib/text';
import { courseBySlug, coursesOfTeacher, lessonCount, minutesOf, teacherById, type DemoCourse, type DemoTeacher } from './seed';

export function priceLabel(course: DemoCourse) {
    return course.price === null ? 'مجاني' : `${ar(course.price)} ج.م`;
}

export function CourseCard({ course }: { course: DemoCourse }) {
    const teacher = teacherById(course.teacherId);
    return <a className="cc-card" href={`/courses/${course.slug}`}>
        <span className="cc-cover"><img src={course.cover} alt="" loading="lazy" /></span>
        <span className="cc-body">
            <span className="cc-title">{course.title}</span>
            <span className="cc-teacher">
                {teacher ? <img className="cc-avatar" src={teacher.photo} alt="" loading="lazy" /> : null}
                <span>{teacher ? teacher.name : ''}</span>
            </span>
            <span className="cc-meta">{course.gradeName} · {course.subjectName}</span>
            <span className="cc-foot">
                <span className="cc-lessons">{ar(lessonCount(course))} درس · {ar(Math.round(minutesOf(course) / 60))} ساعة</span>
                <span className={`cc-price${course.price === null ? ' is-free' : ''}`}>{priceLabel(course)}</span>
            </span>
        </span>
    </a>;
}

export function TeacherCard({ teacher }: { teacher: DemoTeacher }) {
    const list = coursesOfTeacher(teacher.id);
    const lessons = list.reduce((sum, course) => sum + lessonCount(course), 0);
    return <a className="cc-tcard" href={`/teachers/${teacher.id}`}>
        <img className="cc-tphoto" src={teacher.photo} alt="" loading="lazy" />
        <span className="cc-tbody">
            <span className="cc-title">{teacher.name}</span>
            <span className="cc-meta">{teacher.subject} · {teacher.stage}</span>
            <span className="cc-meta">{ar(list.length)} كورس · {ar(lessons)} درس</span>
        </span>
    </a>;
}

// كارت صغير جوه صفحة المدرس وصفحة الكورس.
export function MiniCourse({ slug }: { slug: string }) {
    const course = courseBySlug(slug);
    if (!course) return null;
    return <CourseCard course={course} />;
}
