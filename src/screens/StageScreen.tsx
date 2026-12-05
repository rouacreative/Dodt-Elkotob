import { PageShell } from '../components/PageShell';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ar } from '../lib/text';
import type { Stage } from '../data/curriculum';

export function StageScreen({ stage, onHome, onYear }: { stage: Stage; onHome: () => void; onYear: (id: string) => void }) {
    return <PageShell>
        <div className="bwq-home">
            <SiteHead onHome={onHome} />
            <Crumb title={stage.name} onBack={onHome} />
            <section className="bwq-sec">
                <h2 className="bwq-sec-t">اختار صفك</h2>
                <div className="bwq-banks">
                    {stage.years.map((item) => <button
                        key={item.id}
                        type="button"
                        className="bwq-bank"
                        onClick={() => onYear(item.id)}
                    >
                        <span className="bwq-bank-grade">{item.name}</span>
                        <span className="bwq-bank-row">
                            <span className="bwq-bank-sub">{ar(item.subjects.length)} مواد</span>
                            {item.subjects.some((s) => s.bankId)
                                ? <span className="bwq-bank-count is-on">فيه أسئلة</span>
                                : <span className="bwq-bank-count">كتب الوزارة</span>}
                        </span>
                    </button>)}
                </div>
            </section>
            <SiteFoot />
        </div>
    </PageShell>;
}
