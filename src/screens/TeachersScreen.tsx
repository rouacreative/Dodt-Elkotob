import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';

export function TeachersScreen({ onHome, onBooks }: { onHome: () => void; onBooks: () => void }) {
    return <SiteLayout head={<SiteHead variant="inner" onHome={onHome} onBooks={onBooks} />} foot={<SiteFoot onBooks={onBooks} />}>
        <div className="cc ds">
            <header className="cc-head"><h1 className="cc-h1">المدرسين</h1></header>
            <section className="cc-empty-state">
                <h2>لسه مفيش مدرسين في الدليل</h2>
                <p>المدرسين بيظهروا في الدليل بعد مراجعة طلب التسجيل واعتماده للنشر.</p>
                <a className="cc-btn" href="/teacher/register">سجّل كمدرس</a>
            </section>
        </div>
    </SiteLayout>;
}
