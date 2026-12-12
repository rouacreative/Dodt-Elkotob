import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';

export function CourseScreen({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <header className="cc-head"><h1 className="cc-h1">الكورس ده مش متاح</h1></header>
            <section className="cc-empty-state">

                <p>ارجع لصفحة الكورسات أو ابدأ التدريب من بنك الأسئلة.</p>
                <a className="cc-btn" href="/courses">كل الكورسات</a>
            </section>
        </div>
    </SiteLayout>;
}
