// فحص فصل البيئات: بيطبع هوية كل قاعدة (مضيف/اسم قاعدة، من غير أي سر) وبيفشل
// لو الاتنين نفس القاعدة. التأكيد النهائي على إعدادات فيرسل نفسه بيتعمل من
// لوحة المنصة — السكربت ده بيمنع الغلطة الواضحة بس.
//
// الاستخدام: node scripts/check-env.mjs
// متغيرات: DATABASE_URL، PRODUCTION_DATABASE_URL (أو STAGING_DATABASE_URL)

function identity(value) {
    if (!value) return null;
    try {
        const url = new URL(value);
        return `${url.hostname}/${url.pathname.replace(/^\//, '')}`;
    } catch {
        return 'غير مقروء';
    }
}

const current = identity(process.env.DATABASE_URL);
const production = identity(process.env.PRODUCTION_DATABASE_URL);
const staging = identity(process.env.STAGING_DATABASE_URL);

console.log('DATABASE_URL     ->', current || '(مش متظبط)');
console.log('PRODUCTION_URL   ->', production || '(مش متظبط)');
console.log('STAGING_URL      ->', staging || '(مش متظبط)');

if (current && production && current === production) {
    console.error('خطأ: البيئة الحالية بتشاور على نفس قاعدة الإنتاج.');
    process.exit(1);
}
if (staging && production && staging === production) {
    console.error('خطأ: staging وproduction نفس القاعدة.');
    process.exit(1);
}
if (!process.env.DATABASE_CA_CERT) {
    console.log('ملاحظة: DATABASE_CA_CERT مش متظبط — التحقق بيعتمد على شهادات النظام.');
}
