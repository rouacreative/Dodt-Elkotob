// نص الاستماع في أوراق الامتحانات: الورقة بتخزّن نص الاستماع مع نصوص تانية
// (الإملاء، القراءة) في نفس الحقل teacherScript. الدالة دي بتطلّع جزء الاستماع بس،
// عشان الطالب مايشوفش نص الإملاء قبل ما يتحلّى عليه.

const CUT = /(نص\s+الإملاء|نص\s+الاملاء|نص\s+القراءة|نص\s+القراءه|نص\s*\(١\)|نص\s*\(1\)|نص\s*\(٢\)|نص\s*\(2\))/;

export function listeningScriptOf(script?: string | null): string {
    if (!script) return '';
    const raw = String(script).replace(/\r/g, '');
    const cut = raw.search(CUT);
    const head = cut > 0 ? raw.slice(0, cut) : raw;
    // بنشيل سطر الترويسة («نص الاستماع (يُقرأ للتلاميذ مرتين):») ونبقي النص نفسه.
    return head
        .replace(/^\s*نص\s+الاستماع[^\n:：]*[:：]?\s*/i, '')
        .trim();
}

// هل القسم ده قسم استماع؟
export const isListeningSection = (section?: string | null): boolean => /(استماع|Listening)/i.test(String(section || ''));
