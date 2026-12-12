// هيدر رفيع بالهوية الجديدة: لوجو + اسم + زرار دخول صغير.
import logo from '../assets/photos/logo.jpg';
import { Button } from './ui/button';

export function AppHeader({ onHome, onLogin }: { onHome: () => void; onLogin?: () => void }) {
    return <header dir="rtl" className="tw sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-line bg-paper/95 px-4 py-2.5 font-cairo backdrop-blur-xl">
        <a className="flex items-center gap-2 text-[17px] font-extrabold text-ink" href="/"
            onClick={(e) => { e.preventDefault(); onHome(); }}>
            <img src={logo} alt="" className="h-9 w-9 rounded-full object-cover ring-1 ring-line" />
            <span>دودة الكتب</span>
        </a>
        {onLogin ? <Button variant="outline" size="sm" className="min-h-11 rounded-full px-4" onClick={onLogin}>دخول</Button> : null}
    </header>;
}
