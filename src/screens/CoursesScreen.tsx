import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';

export function CoursesScreen({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <header className="cc-head"><h1 className="cc-h1">الكورسات</h1></header>
            <section className="cc-empty-state">
                <h2>لسه مفيش كورسات منشورة</h2>
                <p>تقدر تبدأ تدريب من بنك أسئلة المنهج من غير حساب.</p>
                <a className="cc-btn" href="/start">ابدأ التدريب</a>
            </section>
        </div>
    </SiteLayout>;
}
