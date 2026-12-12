// صفحة المساعدة: استرجاع باسورد المدرس عبر الإدارة، مكتوبة خطوة خطوة.
// الرابط ده بيتفتح من شاشة الدخول، ومكتوب عشان أي مدرس يقراه لوحده.

import { CONTACT_LINE, CONTACT_URL } from '../exams/contact';
import { Card, ExamPage, PageHead } from '../components/exam-ui';

const STEPS = [
    'ابعتلنا على واتساب من نفس الرقم اللي سجلت بيه، واكتب اسمك والإيميل اللي على حسابك.',
    'بنراجع الطلب ونتأكد إن الحساب بتاعك، وبعدها بنعمل كلمة سر مؤقتة.',
    'بنبعتلك الكلمة المؤقتة على نفس المحادثة، وبتدخل بيها من صفحة الدخول.',
    'بعد أول دخول، غيّر الكلمة من إعدادات الحساب عشان تبقى كلمة تعرفها انت بس.',
];

export function HelpScreen({ onHome, onLogin }: { onHome: () => void; onLogin: () => void }) {
    return (
        <ExamPage onHome={onHome}>
            <PageHead
                eyebrow="مساعدة"
                title="نسيت كلمة السر؟"
                lede="استرجاع كلمة السر بيتم عن طريق الإدارة مش تلقائي. الخطوات تحت، وكلها بتاخد دقايق."
            />
            <Card>
                <ol className="staff-help-list">
                    {STEPS.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <div className="staff-actions">
                    {CONTACT_LINE ? <a className="staff-btn is-primary" href={CONTACT_URL}>{CONTACT_LINE}</a> : null}
                    <button type="button" className="staff-btn is-ghost" onClick={onLogin}>روح لصفحة الدخول</button>
                    <button type="button" className="staff-btn is-quiet" onClick={onHome}>رجوع للرئيسية</button>
                </div>
            </Card>
        </ExamPage>
    );
}
