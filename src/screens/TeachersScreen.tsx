// صفحة المدرسين: كروت بصور ومواد وعدد كورسات ودروس.
import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { ar } from '../lib/text';
import { TeacherCard } from '../courses/cards';
import { DEMO_TEACHERS } from '../courses/seed';

export function TeachersScreen({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <header className="cc-head">
                <h1 className="cc-h1">المدرسين</h1>
                <p className="cc-sub">{ar(DEMO_TEACHERS.length)} مدرسين على المنصة. اضغط على أي مدرس تشوف كورساته.</p>
                <a className="cc-btn is-ghost" href="/courses">شوف الكورسات</a>
            </header>
            <div className="cc-tgrid">
                {DEMO_TEACHERS.map((teacher) => <TeacherCard key={teacher.id} teacher={teacher} />)}
            </div>
        </div>
    </SiteLayout>;
}
