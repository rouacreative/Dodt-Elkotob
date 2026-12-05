import React from 'react';

// إطار الصفحة: بيضبط اتجاه الصفحة واللغة العربية لكل الشاشات.
export function PageShell({ children }: { children: React.ReactNode }) {
    return <div className="bwq-filecard" lang="ar" dir="rtl">{children}</div>;
}
