import React from 'react';
import { SiteHead } from './SiteHead';

// مكوّنات عرض مشتركة لشاشات منصة الامتحانات (المدرس، التسجيل، الإدارة).
// مافيش أي منطق هنا: كل حاجة عرض بس، والستايل كله في src/styles/global.css
// تحت قسم «منصة الامتحانات» ببادئة staff-.

// إطار الشاشة: هيدر الموقع نفسه + عمود محتوى بعرض محدود على الموبايل.
export function ExamPage({ onHome, wide, children }: {
    onHome?: () => void;
    wide?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div className="staff-page" lang="ar" dir="rtl">
            <SiteHead onHome={onHome} />
            <main className="staff-main">
                <div className={wide ? 'staff-wrap is-wide' : 'staff-wrap'}>{children}</div>
            </main>
        </div>
    );
}

// رأس الشاشة: شريط كحلي بهوية الموقع، والعنوان والشرح جواه.
export function PageHead({ eyebrow, title, lede, tone = 'hero' }: {
    eyebrow?: string;
    title: string;
    lede?: React.ReactNode;
    tone?: 'hero' | 'plain';
}) {
    return (
        <header className={tone === 'hero' ? 'staff-hero' : 'staff-head'}>
            {eyebrow ? <span className="staff-eyebrow">{eyebrow}</span> : null}
            <h1 className="staff-title">{title}</h1>
            {lede ? <p className="staff-lede">{lede}</p> : null}
        </header>
    );
}

export function Card({ id, title, note, children, className = '' }: {
    id?: string;
    title?: string;
    note?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section id={id} className={`staff-card ${className}`.trim()}>
            {title || note ? (
                <div className="staff-card-head">
                    {title ? <h2 className="staff-card-title">{title}</h2> : <span />}
                    {note ? <span className="staff-card-note">{note}</span> : null}
                </div>
            ) : null}
            {children}
        </section>
    );
}

export function Field({ id, label, hint, children }: {
    id: string;
    label: React.ReactNode;
    hint?: React.ReactNode;
    children: React.ReactNode;
}) {
    return (
        <div className="staff-field">
            <label className="staff-label" htmlFor={id}>{label}</label>
            {children}
            {hint ? <p className="staff-field-hint" id={`${id}-hint`}>{hint}</p> : null}
        </div>
    );
}

export function Alert({ tone = 'err', children }: { tone?: 'err' | 'ok' | 'info'; children: React.ReactNode }) {
    const icon = tone === 'ok'
        ? <path d="M20 6 9 17l-5-5" />
        : tone === 'info'
            ? <><circle cx="12" cy="12" r="9" /><path d="M12 8h.01M11 12h1v4h1" /></>
            : <><circle cx="12" cy="12" r="9" /><path d="M12 8h.01M12 12v4" /></>;
    return (
        <p className={`staff-alert is-${tone}`} role={tone === 'err' ? 'alert' : 'status'}>
            <svg className="staff-alert-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
            <span>{children}</span>
        </p>
    );
}

export function Spinner() {
    return <span className="staff-spin" aria-hidden="true" />;
}

// حالة تحميل الصفحة كلها (لحد ما نتأكد من الجلسة).
export function PageLoading() {
    return (
        <div className="staff-loading" role="status">
            <Spinner />
            <span>بنحمّل…</span>
        </div>
    );
}

export function Empty({ children }: { children: React.ReactNode }) {
    return <p className="staff-empty">{children}</p>;
}

// نص فيه لينك (زي لينك الطلبة بعد النشر): بيتحوّل للينك ظاهر وقابل للنقر.
export function NoticeText({ text }: { text: string }) {
    const parts = text.split(/((?:https?:\/\/|\/)[^\s]+)/g);
    return (
        <>
            {parts.map((part, index) => (
                /^(?:https?:\/\/|\/)/.test(part)
                    ? <a key={index} className="staff-notice-link" href={part} target="_blank" rel="noreferrer">{part}</a>
                    : <span key={index}>{part}</span>
            ))}
        </>
    );
}

// أيقونة دائرية كبيرة لحالات النجاح والانتظار.
export function StateMark({ tone, children }: { tone: 'ok' | 'wait'; children: React.ReactNode }) {
    return <span className={`staff-mark is-${tone}`} aria-hidden="true">{children}</span>;
}

export function CheckIcon() {
    return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>;
}

export function ClockIcon() {
    return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></svg>;
}
