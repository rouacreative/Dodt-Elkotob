import React from 'react';
import logo from '../assets/photos/logo.jpg';
import { scrollToId } from '../lib/quiz';

// الهيدر: العلامة، وروابط الصفحة الرئيسية أو رجوع للرئيسية في باقي الشاشات.
export function SiteHead({ onHome }: { onHome?: () => void }) {
    const jump = (id: string) => (event: React.MouseEvent) => {
        event.preventDefault();
        scrollToId(id);
    };
    return <header className="bwq-head">
        <span className="bwq-brand">
            <img className="bwq-mark" src={logo} alt="" />
            <span className="bwq-logo">دودة الكتب</span>
        </span>
        {onHome
            ? <button type="button" className="bwq-head-back" onClick={onHome}>الرئيسية</button>
            : <nav className="bwq-nav">
                <a href="#stages" onClick={jump('stages')}>الصفوف</a>
                <a href="#how" onClick={jump('how')}>إزاي تذاكر</a>
            </nav>}
    </header>;
}
