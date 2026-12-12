import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';

export function TeacherProfileScreen({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <header className="cc-head"><h1 className="cc-h1">صفحة المدرس مش متاحة</h1></header>
            <section className="cc-empty-state">

                <p>ارجع لدليل المدرسين.</p>
                <a className="cc-btn" href="/teachers">دليل المدرسين</a>
            </section>
        </div>
    </SiteLayout>;
}
