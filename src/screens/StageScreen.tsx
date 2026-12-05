import { SiteLayout } from '../components/SiteLayout';
import { SiteHead } from '../components/SiteHead';
import { SiteFoot } from '../components/SiteFoot';
import { Crumb } from '../components/Crumb';
import { ChevronEnd } from '../components/Icon';
import { ar } from '../lib/text';
import type { Stage } from '../data/curriculum';

export function StageScreen({ stage, onHome, onYear }: { stage: Stage; onHome: () => void; onYear: (id: string) => void }) {
    return <SiteLayout
        head={<SiteHead variant="inner" onHome={onHome} />}
        trail={<Crumb onBack={onHome} items={[{ label: 'الرئيسية', onClick: onHome }, { label: stage.name }]} />}
        foot={<SiteFoot onHome={onHome} />}
    >
        <header className="bwq-pagehead">
            <h1 className="bwq-h1">{stage.name}</h1>
            <div className="bwq-headmeta">
                <span className="bwq-chipx is-solid">{ar(stage.years.length)} صفوف</span>
            </div>
        </header>
        <section className="bwq-sec">
            <h2 className="bwq-sec-t">اختار صفك</h2>
            <div className="bwq-stages">
                {stage.years.map((item) => <button
                    key={item.id}
                    type="button"
                    className="bwq-stage"
                    onClick={() => onYear(item.id)}
                >
                    <span className="bwq-stage-body">
                        <span className="bwq-stage-name">{item.name}</span>
                        <span className="bwq-stage-meta">
                            <span><b>{ar(item.subjects.length)}</b> مواد</span>
                            {item.subjects.some((s) => s.bankId)
                                ? <span>فيه أسئلة</span>
                                : <span>كتب الوزارة</span>}
                        </span>
                    </span>
                    <span className="bwq-chev"><ChevronEnd /></span>
                </button>)}
            </div>
        </section>
    </SiteLayout>;
}
