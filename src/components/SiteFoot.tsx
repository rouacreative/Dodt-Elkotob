import logo from '../assets/photos/logo.jpg';

// الفوتر: العلامة والملاحظات المهمة عن مصدر الأسئلة، وروابط سريعة.
export function SiteFoot({ onHome, onBooks }: { onHome?: () => void; onBooks?: () => void }) {
    return <footer className="bwq-foot">
        <div className="bwq-foot-in">
            <div>
                <p className="bwq-foot-brand">
                    <img className="bwq-mark" src={logo} alt="" />
                    دودة الكتب
                </p>
                <div className="bwq-foot-notes">
                    <p className="bwq-note">الأسئلة معمولة على المنهج، ومش امتحانات وزارة.</p>
                    <p className="bwq-note bwq-note-src">الكتب والنماذج من موقع وزارة التربية والتعليم.</p>
                </div>
            </div>
            <nav className="bwq-foot-nav" aria-label="روابط سريعة">
                {onHome ? <button type="button" className="bwq-foot-link" onClick={onHome}>الرئيسية</button> : null}
                {onBooks ? <button type="button" className="bwq-foot-link" onClick={onBooks}>كتب المنهج</button> : null}
                <a className="bwq-foot-link" href="/teacher">دخول المدرس</a>
            </nav>
        </div>
    </footer>;
}
