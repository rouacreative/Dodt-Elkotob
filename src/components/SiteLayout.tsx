import React from 'react';

// إطار صفحات الموقع: هيدر ثابت، محتوى في عمود بعرض محدود، وفوتر.
// شاشات الامتحان ليها إطارها (PageShell) عشان تفضل على قد الشاشة.
export function SiteLayout({ head, trail, foot, children }: {
    head: React.ReactNode;
    trail?: React.ReactNode;
    foot?: React.ReactNode;
    children: React.ReactNode;
}) {
    return <div className="bwq-page" lang="ar" dir="rtl">
        {head}
        <main className="bwq-main">
            <div className="bwq-wrap">
                {trail}
                {children}
            </div>
        </main>
        {foot}
    </div>;
}
