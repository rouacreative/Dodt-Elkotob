// أيقونات صغيرة مرسومة هنا بدل مكتبة أيقونات.
// في RTL اتجاه "قدّام" هو الشمال، فالسهم بيتقفل على الشمال.
export function ChevronEnd() {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>;
}

export function ArrowBack() {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" width="14" height="14">
        <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>;
}
