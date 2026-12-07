// إجابة الطالب في الأسئلة المقالية: بتتحفظ على جهازه هو بس (localStorage)،
// ومابتتبعتش لأي مكان. لو التخزين مش متاح (تصفح خاص أو إعدادات متقفلة)
// الدوال دي بترجع فاضي وبتسكت، والورقة بتكمل عادي.

const PREFIX = 'dodt:draft:';

// المسودة مربوطة بالبنك/الورقة كمان، عشان سؤال بنفس الـid في بنكين مختلفين مايتلخبطش.
const keyOf = (questionId: string, scope?: string) => `${PREFIX}${scope ? `${scope}:` : ''}${questionId}`;

export function loadDraft(questionId: string, scope?: string): string {
    try {
        const raw = window.localStorage.getItem(keyOf(questionId, scope));
        return raw || '';
    } catch (err) {
        return '';
    }
}

export function saveDraft(questionId: string, text: string, scope?: string): void {
    try {
        if (text && text.trim()) window.localStorage.setItem(keyOf(questionId, scope), text);
        else window.localStorage.removeItem(keyOf(questionId, scope));
    } catch (err) {
        // التخزين مش متاح: الإجابة بتفضل في الصفحة لحد ما الطالب يقفلها.
    }
}
