export function Crumb({ title, onBack }: { title: string; onBack: () => void }) {
    return <div className="bwq-crumb">
        <button type="button" className="bwq-back-sm" onClick={onBack}>رجوع</button>
        <span className="bwq-crumb-t">{title}</span>
    </div>;
}
