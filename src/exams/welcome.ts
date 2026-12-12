// رسالة الترحيب اللي الإدارة بتبعتها للمعلم على واتساب بعد الموافقة.
// مفيش مزوّد إيميل ولا SMS في المنصة، فالإدارة بتاخد الرسالة جاهزة وتبعتها من رقمها.

export const LOGIN_URL = 'https://dodt-elkotob.vercel.app/teacher';

// المراحل زي ما هي مكتوبة في المنهج، مكتوبة هنا عشان شاشة التسجيل متحمّلش المنهج كله.
export const STAGE_OPTIONS = [
    'الصف الأول الابتدائي',
    'الصف الثاني الابتدائي',
    'الصف الثالث الابتدائي',
    'الصف الرابع الابتدائي',
    'الصف الخامس الابتدائي',
    'الصف السادس الابتدائي',
    'الصف الأول الإعدادي',
    'الصف الثاني الإعدادي',
    'الصف الثالث الإعدادي',
    'الصف الأول الثانوي',
    'الصف الثاني الثانوي',
    'الصف الثالث الثانوي',
];

// رقم واتساب بصيغة wa.me: كود الدولة بدون + وأرقام إنجليزي بس.
export function normalizeWhatsapp(raw: string): string {
    const digits = String(raw || '').replace(/[^0-9]/g, '');
    if (/^01[0125][0-9]{8}$/.test(digits)) return `2${digits}`;
    if (/^201[0125][0-9]{8}$/.test(digits)) return digits;
    return '';
}

export function welcomeMessage(name: string, email?: string): string {
    const who = String(name || '').trim() || 'أستاذنا';
    const line = email ? `\nالإيميل: ${String(email).trim()}` : '';
    return [
        `أهلاً ${who}،`,
        'حسابك على دودة الكتب اتفعّل، وأهلاً بيك معانا.',
        '',
        `ادخل من هنا: ${LOGIN_URL}${line}`,
        'بالكلمة اللي سجلت بيها. لو نسيتها كلّمنا وهنبعتلك كلمة مؤقتة.',
        '',
        'لو في أي حاجة مش واضحة، ابعتلي على نفس الرقم ده.',
    ].join('\n');
}

// لينك واتساب جاهز بالرسالة. من غير رقم صحيح بيرجع لينك اختيار جهة الاتصال.
export function whatsappShareLink(phone: string, text: string): string {
    const to = normalizeWhatsapp(phone);
    const body = encodeURIComponent(text);
    return to ? `https://wa.me/${to}?text=${body}` : `https://wa.me/?text=${body}`;
}
