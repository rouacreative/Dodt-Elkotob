import React from 'react';
import logo from '../assets/photos/logo.jpg';
import { scrollToId } from '../lib/quiz';

// الهيدر: العلامة على اليمين، وروابط الموقع على الشمال.
// variant:
//   home  — روابط الصفوف وإزاي تذاكر + زرار كتب المنهج
//   inner — زرار كتب المنهج بس (الرجوع في شريط المسار تحت الهيدر)
//   none  — زرار الرئيسية بس (شاشات الامتحان والنتيجة)
export function SiteHead({ onHome, onBooks, variant = 'none' }: {
    onHome?: () => void;
    onBooks?: () => void;
    variant?: 'home' | 'inner' | 'none';
}) {
    const jump = (id: string) => (event: React.MouseEvent) => {
        event.preventDefault();
        scrollToId(id);
    };
    const brand = <>
        <img className="bwq-mark" src={logo} alt="" />
        <span className="bwq-logo">دودة الكتب</span>
    </>;
    return <header className="bwq-head">
        <div className="bwq-head-in">
            {onHome
                ? <a className="bwq-brand" href="#" onClick={(event) => { event.preventDefault(); onHome(); }}>{brand}</a>
                : <span className="bwq-brand">{brand}</span>}
            <span className="bwq-head-spacer" />
            <nav className="bwq-head-logins" aria-label="الدخول">
                <a className="bwq-login is-student" href="/student">دخول كطالب</a>
                <a className="bwq-login" href="/teacher">دخول المدرس</a>
            </nav>
            {variant === 'home'
                ? <nav className="bwq-nav" aria-label="روابط الموقع">
                    <a href="#stages" onClick={jump('stages')}>الصفوف</a>
                    <a href="#how" onClick={jump('how')}>إزاي تذاكر</a>
                </nav>
                : null}
            {variant === 'none' && onHome
                ? <button type="button" className="bwq-head-cta" onClick={onHome}>الرئيسية</button>
                : null}
            {onBooks
                ? <button type="button" className="bwq-head-cta is-books" onClick={onBooks}>كتب المنهج</button>
                : null}
        </div>
    </header>;
}
