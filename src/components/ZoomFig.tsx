import { useState } from 'react';

// سؤال محفوظ كصورة من صفحة الوزارة: الضغط عليه بيفتحه بالحجم الكامل عشان يبان على الموبايل.
export function ZoomFig({ src, small, full }: { src: string; small?: boolean; full?: boolean }) {
    const [open, setOpen] = useState(false);
    return <>
        <img
            className={'bwq-fig' + (small ? ' bwq-fig-sm' : '') + (full ? ' bwq-fig-full' : '')}
            src={src}
            alt="نص السؤال من ملف الوزارة"
            onClick={() => setOpen(true)}
        />
        {open ? <div className="bwq-zoom" onClick={() => setOpen(false)}>
            <img src={src} alt="نص السؤال بالحجم الكامل" />
            <button type="button" className="bwq-zoom-x" onClick={() => setOpen(false)}>إغلاق</button>
        </div> : null}
    </>;
}
