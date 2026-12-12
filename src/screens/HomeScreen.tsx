import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { VisitStat } from '../components/VisitCounter';
import { ChevronEnd } from '../components/Icon';
import { scrollToId } from '../lib/quiz';
import { ar } from '../lib/text';
import { STAGES } from '../data/curriculum';
import { banks } from '../data/banks';
import { PAPER_META } from '../data/papers';
import logo from '../assets/photos/logo.jpg';

export function HomeScreen({ onStage, onBooks, onJoin }: {
    onStage: (id: string) => void;
    onBooks: () => void;
    // الطالب اللي عنده كود امتحان بيدخل بيه على طول من غير ما يدور على صفه.
    onJoin: () => void;
}) {
    // أرقام الصفحة الرئيسية بتتحسب من نفس البيانات، فمش محتاجة تحديث يدوي.
    const subjects = STAGES.reduce((sum, stage) => sum + stage.years.reduce((n, year) => n + year.subjects.filter((s) => s.bankId).length, 0), 0);
    // بنوك التوقعات مش منهج رسمي، فمش داخلة في عدّاد أسئلة المنهج.
    const questions = banks.filter((bank) => bank.kind !== 'predictions').reduce((sum, bank) => sum + bank.total, 0);
    return <SiteLayout
        head={<SiteHead variant="home" onBooks={onBooks} />}
        foot={<SiteFoot onBooks={onBooks} />}
    >
        <section className="bwq-hero">
            <div className="bwq-hero-copy">
                <img className="bwq-hero-badge is-inline" src={logo} alt="دودة الكتب" />
                <p className="bwq-hero-kicker">أسئلة على المنهج</p>
                <h1 className="bwq-hero-title">ذاكر مع دودة الكتب</h1>
                <p className="bwq-hero-sub">اختار مرحلتك وصفك، وهتلاقي كتب الوزارة والنماذج الرسمية وأسئلة تذاكر بيها.</p>
                <div className="bwq-hero-cta">
                    <a className="bwq-cta" href="#stages" onClick={(e) => { e.preventDefault(); scrollToId('stages'); }}>اختار صفك</a>
                    <button type="button" className="bwq-cta is-ghost" onClick={onBooks}>كتب المنهج</button>
                    <button type="button" className="bwq-cta is-ghost" onClick={onJoin}>عندك كود امتحان؟</button>
                </div>
            </div>
            <div className="bwq-hero-art">
                <img className="bwq-hero-badge" src={logo} alt="" />
            </div>
        </section>

        <div className="bwq-stats">
            <div className="bwq-stat">
                <span className="bwq-stat-n">{ar(subjects)}</span>
                <span className="bwq-stat-l">مادة</span>
            </div>
            <div className="bwq-stat">
                <span className="bwq-stat-n">{ar(questions)}</span>
                <span className="bwq-stat-l">سؤال على المنهج</span>
            </div>
            <div className="bwq-stat">
                <span className="bwq-stat-n">{ar(PAPER_META.length)}</span>
                <span className="bwq-stat-l">نموذج امتحان</span>
            </div>
            <VisitStat />
        </div>

        <section id="stages" className="bwq-sec">
            <h2 className="bwq-sec-t is-center">اختار مرحلتك</h2>
            <div className="bwq-stages">
                {STAGES.map((item) => <button
                    key={item.id}
                    type="button"
                    className="bwq-stage"
                    onClick={() => onStage(item.id)}
                >
                    <span className="bwq-stage-body">
                        <span className="bwq-stage-name">{item.name}</span>
                        <span className="bwq-stage-meta">
                            <span><b>{ar(item.years.length)}</b> صفوف</span>
                            <span>من الأول لـ {item.years[item.years.length - 1].short}</span>
                        </span>
                    </span>
                    <span className="bwq-chev"><ChevronEnd /></span>
                </button>)}
            </div>
        </section>

        <section id="how" className="bwq-sec">
            <h2 className="bwq-sec-t is-center">إزاي تذاكر؟</h2>
            <ol className="bwq-steps">
                <li><span className="bwq-step-n">١</span><span>اختار صفك</span></li>
                <li><span className="bwq-step-n">٢</span><span>ذاكر بالأسئلة</span></li>
                <li><span className="bwq-step-n">٣</span><span>شوف درجتك</span></li>
            </ol>
        </section>
    </SiteLayout>;
}
