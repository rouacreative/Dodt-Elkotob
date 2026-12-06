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

// عين: علامة الزوار في صف الأرقام.
export function Eye() {
    return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" width="13" height="13">
        <path d="M2.2 12s3.6-6.4 9.8-6.4S21.8 12 21.8 12s-3.6 6.4-9.8 6.4S2.2 12 2.2 12z" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.9" />
    </svg>;
}
