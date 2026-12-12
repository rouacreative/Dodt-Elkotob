// كل الكورسات: فلاتر بالمرحلة والصف والمادة + ترتيب. الموبايل أول.
import { useState } from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { ar } from '../lib/text';
import { CourseCard } from '../courses/cards';
import { DEMO_COURSES, lessonCount } from '../courses/seed';

const STAGES = ['كل المراحل', 'المرحلة الابتدائية', 'المرحلة الإعدادية', 'المرحلة الثانوية'];
const SORTS = [
    { id: 'default', label: 'الترتيب الافتراضي' },
    { id: 'cheap', label: 'الأقل سعراً' },
    { id: 'lessons', label: 'الأكثر دروساً' },
] as const;

export function CoursesScreen({ onHome, onBooks, onTeachers }: {
    onHome: () => void;
    onBooks: () => void;
    onTeachers: () => void;
}) {
    const [stage, setStage] = useState(STAGES[0]);
    const [grade, setGrade] = useState('كل الصفوف');
    const [subject, setSubject] = useState('كل المواد');
    const [sort, setSort] = useState<(typeof SORTS)[number]['id']>('default');

    const byStage = DEMO_COURSES.filter((course) => stage === STAGES[0] || course.stageName === stage);
    const grades = ['كل الصفوف', ...byStage.map((course) => course.gradeName).filter((value, index, all) => all.indexOf(value) === index)];
    const subjects = ['كل المواد', ...byStage.map((course) => course.subjectName).filter((value, index, all) => all.indexOf(value) === index)];

    let shown = byStage
        .filter((course) => grade === 'كل الصفوف' || course.gradeName === grade)
        .filter((course) => subject === 'كل المواد' || course.subjectName === subject);

    if (sort === 'cheap') shown = [...shown].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    if (sort === 'lessons') shown = [...shown].sort((a, b) => lessonCount(b) - lessonCount(a));

    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <header className="cc-head">
                <h1 className="cc-h1">الكورسات</h1>
                <p className="cc-sub">{ar(DEMO_COURSES.length)} كورسات على المنهج · تقدر تجرب أي درس من غير حساب.</p>
                <a className="cc-btn is-ghost" href="/teachers">شوف المدرسين</a>
            </header>

            <div className="cc-filters">
                <div className="cc-chips" role="group" aria-label="المرحلة">
                    {STAGES.map((item) => <button
                        key={item}
                        type="button"
                        className={`cc-chip${item === stage ? ' is-on' : ''}`}
                        aria-pressed={item === stage}
                        onClick={() => { setStage(item); setGrade('كل الصفوف'); setSubject('كل المواد'); }}
                    >{item.replace('المرحلة ', '')}</button>)}
                </div>
                <div className="cc-selects">
                    <label className="cc-field">
                        <span>الصف</span>
                        <select value={grade} onChange={(e) => setGrade(e.target.value)}>
                            {grades.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>
                    <label className="cc-field">
                        <span>المادة</span>
                        <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                            {subjects.map((item) => <option key={item} value={item}>{item}</option>)}
                        </select>
                    </label>
                    <label className="cc-field">
                        <span>الترتيب</span>
                        <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
                            {SORTS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
                        </select>
                    </label>
                </div>
            </div>

            {shown.length
                ? <div className="cc-grid">{shown.map((course) => <CourseCard key={course.slug} course={course} />)}</div>
                : <p className="cc-empty">مفيش كورسات بالفلتر ده. جرّب مرحلة تانية.</p>}
        </div>
    </SiteLayout>;
}
