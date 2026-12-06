// إجابة الطالب في الأسئلة المقالية: بتتحفظ على جهازه هو بس (localStorage)،
// ومابتتبعتش لأي مكان. لو التخزين مش متاح (تصفح خاص أو إعدادات متقفلة)
// الدوال دي بترجع فاضي وبتسكت، والورقة بتكمل عادي.

const PREFIX = 'dodt:draft:';

export function loadDraft(questionId: string): string {
    try {
        const raw = window.localStorage.getItem(PREFIX + questionId);
        return raw || '';
    } catch (err) {
        return '';
    }
}

export function saveDraft(questionId: string, text: string): void {
    try {
        if (text && text.trim()) window.localStorage.setItem(PREFIX + questionId, text);
        else window.localStorage.removeItem(PREFIX + questionId);
    } catch (err) {
        // التخزين مش متاح: الإجابة بتفضل في الصفحة لحد ما الطالب يقفلها.
    }
}
