import React, { useEffect, useState } from 'react';
import logo from '../assets/photos/logo.jpg';
import { scrollToId } from '../lib/quiz';
import { auth, type ExamUser } from '../exams/auth';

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
    // لو فيه حساب مسجّل على الجهاز: بنعرض اسمه وزرار خروج بدل مداخل الدخول.
    const [user, setUser] = useState<ExamUser | null>(() => auth.stored()?.user ?? null);
    // زرار «دخول» بيفتح اختيار: تلميذ ولا مدرس.
    const [menu, setMenu] = useState(false);
    const menuRef = React.useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (!menu) return;
        const close = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenu(false);
        };
        document.addEventListener('mousedown', close);
        return () => document.removeEventListener('mousedown', close);
    }, [menu]);
    useEffect(() => {
        const sync = () => setUser(auth.stored()?.user ?? null);
        sync();
        window.addEventListener('dodt:auth', sync);
        window.addEventListener('storage', sync);
        return () => {
            window.removeEventListener('dodt:auth', sync);
            window.removeEventListener('storage', sync);
        };
    }, []);
    const signOut = async () => {
        await auth.signOut();
        setUser(null);
        window.location.href = '/';
    };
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
            {user ? (
                <div className="bwq-head-logins is-in" aria-label="حسابك">
                    <span className="bwq-who" title={user.email}>{user.name || user.email}</span>
                    <button type="button" className="bwq-login" onClick={() => { void signOut(); }}>خروج</button>
                </div>
            ) : (
                <div className="bwq-head-logins" ref={menuRef}>
                    <button
                        type="button"
                        className="bwq-login is-student"
                        aria-expanded={menu}
                        aria-haspopup="menu"
                        onClick={() => setMenu((open) => !open)}
                    >
                        دخول
                    </button>
                    {menu ? (
                        <div className="bwq-menu" role="menu">
                            <a role="menuitem" href="/student">دخول كطالب</a>
                            <a role="menuitem" href="/teacher">دخول كمدرس</a>
                        </div>
                    ) : null}
                </div>
            )}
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
