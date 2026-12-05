import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { scrollToId } from '../lib/quiz';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import logo from '../assets/photos/logo.jpg';

export function HomeScreen({ onStage, onBooks }: { onStage: (id: string) => void; onBooks: () => void }) {
    return <PageShell>
        <div className="bwq-home">
            <SiteHead />
            <section className="bwq-hero">
                <img className="bwq-hero-badge" src={logo} alt="دودة الكتب" />
                <p className="bwq-hero-kicker">أسئلة على المنهج</p>
                <h1 className="bwq-hero-title">ذاكر مع دودة الكتب</h1>
                <p className="bwq-hero-sub">اختار مرحلتك وصفك، وهتلاقي كتب الوزارة والنماذج الرسمية وأسئلة تذاكر بيها.</p>
                <a className="bwq-cta" href="#stages" onClick={(e) => { e.preventDefault(); scrollToId('stages'); }}>اختار صفك</a>
                <button type="button" className="bwq-cta bwq-cta-alt" onClick={onBooks}>كتب المنهج</button>
            </section>
            <section id="stages" className="bwq-sec">
                <h2 className="bwq-sec-t">اختار مرحلتك</h2>
                <div className="bwq-banks">
                    {STAGES.map((item) => <button
                        key={item.id}
                        type="button"
                        className="bwq-bank"
                        onClick={() => onStage(item.id)}
                    >
                        <span className="bwq-bank-grade">{item.name}</span>
                        <span className="bwq-bank-row">
                            <span className="bwq-bank-sub">{ar(item.years.length)} صفوف</span>
                            <span className="bwq-bank-count">من الأول لـ {item.years[item.years.length - 1].short}</span>
                        </span>
                    </button>)}
                </div>
            </section>
            <section id="how" className="bwq-sec">
                <h2 className="bwq-sec-t">إزاي تذاكر؟</h2>
                <ol className="bwq-steps">
                    <li><span className="bwq-step-n">١</span><span>اختار صفك</span></li>
                    <li><span className="bwq-step-n">٢</span><span>ذاكر بالأسئلة</span></li>
                    <li><span className="bwq-step-n">٣</span><span>شوف درجتك</span></li>
                </ol>
            </section>
            <SiteFoot />
        </div>
    </PageShell>;
}
