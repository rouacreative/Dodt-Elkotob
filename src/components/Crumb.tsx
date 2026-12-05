import { ArrowBack } from './Icon';

export type CrumbItem = { label: string; onClick?: () => void };

// مسار الصفحة: زرار رجوع، وجنبه المسار من الرئيسية لحد الصفحة الحالية.
export function Crumb({ items, onBack }: { items: CrumbItem[]; onBack: () => void }) {
    return <nav className="bwq-trail" aria-label="مسار الصفحة">
        <button type="button" className="bwq-trail-back" onClick={onBack}>
            <ArrowBack />
            رجوع
        </button>
        <ol className="bwq-trail-list">
            {items.map((item, index) => {
                const last = index === items.length - 1;
                return <li key={`${item.label}-${index}`}>
                    {!last && item.onClick
                        ? <button type="button" onClick={item.onClick}>{item.label}</button>
                        : <span aria-current={last ? 'page' : undefined}>{item.label}</span>}
                </li>;
            })}
        </ol>
    </nav>;
}
