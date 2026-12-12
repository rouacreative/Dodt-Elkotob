import { STAGES } from '../data/curriculum';
import { PAPER_META } from '../data/papers';
import { banks } from '../data/banks';
import { subjectSlug, slugMatchesSubject } from './slugs';
import type { Bank } from '../data/types';

// مسارات الموقع الحقيقية: /years/sec-3/اللغة-العربية/exams بدل الـhash القديم.
// الراوت بيتقرأ من location.pathname، والشاشة بتتحوّل لمسار كل ما تتغيّر.

export type Tab = 'lessons' | 'exams' | 'books' | 'training';

export type Route =
    | { kind: 'home' }
    | { kind: 'stage'; stageId: string }
    | { kind: 'year'; yearId: string }
    | { kind: 'books'; yearId?: string }
    | { kind: 'subject'; yearId: string; subjectId: string; tab: Tab }
    | { kind: 'paper'; paperId: string }
    | { kind: 'study'; yearId: string; subjectId: string; lessonKey: string | null; slug?: string }
    | { kind: 'exam'; yearId: string; subjectId: string; lessonKey: string | null; slug?: string }
    | { kind: 'teacher' }
    | { kind: 'student' }
    | { kind: 'student-login' }
    | { kind: 'student-register' }
    | { kind: 'register' }
    | { kind: 'help' }
    | { kind: 'courses' }
    | { kind: 'course'; slug: string }
    | { kind: 'teachers' }
    | { kind: 'direction'; n: string }
    | { kind: 'next' }
    | { kind: 'start' }
    | { kind: 'teacher-page'; teacherId: string }
    | { kind: 'admin' }
    | { kind: 'take'; examId: string }
    | { kind: 'join' }
    | { kind: 'result'; token: string }
    | { kind: 'statement'; slug: string }
    | { kind: 'booklet-print'; bookletId: string }
    | { kind: 'book-print'; bookId: string };

export const enc = (part: string) => encodeURIComponent(part);

const decode = (part: string) => {
    try {
        return decodeURIComponent(part);
    } catch {
        return part;
    }
};

export function stageOfYear(yearId: string) {
    return STAGES.filter((stage) => stage.years.some((year) => year.id === yearId))[0];
}

export function yearOf(yearId: string) {
    const stage = stageOfYear(yearId);
    if (!stage) return undefined;
    return stage.years.filter((year) => year.id === yearId)[0];
}

export function subjectOf(yearId: string, subjectId: string) {
    const year = yearOf(yearId);
    if (!year) return undefined;
    const direct = year.subjects.filter((subject) => subject.id === subjectId)[0];
    if (direct) return direct;
    // لينك جاي بالاسم بدل المعرّف (مسافة أو حروف مش لاتينية): بنطابقه بالاسم
    // وبالشكل اللي المعرّف بيتكتب بيه، عشان الصفحة تفتح بالأسئلة مش «قريبًا».
    const key = (v: string) => v.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
    // الرابط الجديد بيستخدم سلاج إنجليزي للمادة، والقديم بالاسم العربي لسه شغال.
    return year.subjects.filter((subject) => slugMatchesSubject(subject.name, subjectId)
        || key(subject.id) === key(subjectId) || key(subject.name) === key(subjectId))[0];
}

export function subjectPapersOf(yearId: string, subjectId: string) {
    const target = subjectOf(yearId, subjectId);
    const name = target ? target.name : subjectId;
    return PAPER_META.filter((paper) => paper.year === yearId && paper.subject === name);
}

export function bankOf(yearId: string, subjectId: string) {
    const target = subjectOf(yearId, subjectId);
    if (!target || !target.bankId) return undefined;
    return banks.filter((bank) => bank.id === target.bankId)[0];
}

// الدرس بيتعرّف بمفتاحه (الوحدة||الدرس)، والرابط بياخد بصمة قصيرة منه
// عشان المسار يفضل قصير وثابت مهما اتغيّر ترتيب الأسئلة.
export function lessonSlug(key: string) {
    let hash = 5381;
    for (let i = 0; i < key.length; i += 1) hash = ((hash * 33) ^ key.charCodeAt(i)) >>> 0;
    return `k${hash.toString(36)}`;
}

// بصمة الدرس في الرابط بتتحوّل لمفتاحه بعد ما بنك الأسئلة يتحمّل،
// لأن الأسئلة مبقيتش في الملف الرئيسي.
export function keyFromSlug(bank: Bank, slug: string) {
    const seen = new Set<string>();
    for (const q of bank.questions) {
        const key = `${q.unit || bank.unit}||${q.lesson}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (lessonSlug(key) === slug) return key;
    }
    for (const row of bank.lessons || []) {
        const key = `${row.unit}||${row.lesson}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (lessonSlug(key) === slug) return key;
    }
    return null;
}

export const homePath = () => '/';
export const stagePath = (stageId: string) => `/stages/${enc(stageId)}`;
export const yearPath = (yearId: string) => `/years/${enc(yearId)}`;
export const booksPath = (yearId?: string) => (yearId ? `/books/${enc(yearId)}` : '/books');
// المادة في الرابط بسلاج إنجليزي مفهوم (arabic · math · science…) بدل الاسم العربي.
export const subjectPart = (yearId: string, subjectId: string) => {
    const target = subjectOf(yearId, subjectId);
    return target ? subjectSlug(target.name) : subjectId;
};
export const subjectPath = (yearId: string, subjectId: string, tab: Tab = 'lessons') =>
    `/years/${enc(yearId)}/${enc(subjectPart(yearId, subjectId))}${tab === 'lessons' ? '' : `/${tab}`}`;
export const paperPath = (paperId: string) => `/papers/${enc(paperId)}`;
export const teacherPath = () => '/teacher';
export const studentPath = () => '/student';
// دخول التلميذ وتأسيس حسابه: رقم موبايل وكلمة سر.
export const studentLoginPath = () => '/student/login';
export const studentRegisterPath = () => '/student/register';
export const registerPath = () => '/teacher/register';
export const adminPath = () => '/admin';
// صفحة مساعدة: استرجاع باسورد المدرس عبر الإدارة.
export const helpPath = () => '/help/password';
// الكورسات والمدرسين: صفحات عامة بتتشارك بلينك.
export const coursesPath = () => '/courses';
export const coursePath = (slug: string) => `/courses/${enc(slug)}`;
export const teachersPath = () => '/teachers';
// تلات اتجاهات للـlanding للمقارنة (مؤقتة).
export const directionPath = (n: string) => `/d/${n}`;
// صفحة الهبوط الجديدة (الهوية الجديدة).
export const nextPath = () => '/';
// شاشة بداية التدريب (اختيار المرحلة والصف والمادة) بالهوية الجديدة.
export const startPath = () => '/start';
export const teacherProfilePath = (id: string) => `/teachers/${enc(id)}`;
export const takePath = (examId: string) => `/e/${enc(examId)}`;
// الطالب بيدخل بكود الامتحان من غير لينكات.
export const joinPath = () => '/join';
// بيان الأوائل: لينك عام بيتفتح من غير حساب.
export const statementPath = (slug: string) => `/h/${enc(slug)}`;
// طباعة ملزمة: صفحة نضيفة بتفتح في تاب جديد.
export const bookletPrintPath = (id: string) => `/booklets/${enc(id)}/print`;
// طباعة كتاب كامل: غلاف + فهرس + فصول.
export const bookPrintPath = (id: string) => `/books/${enc(id)}/print`;
// صفحة نتيجة الطالب بلينك منفصل، الكود اللي فيها هو كود جلسته.
export const resultPath = (token: string) => `/r/${enc(token)}`;
export const lessonPath = (yearId: string, subjectId: string, key: string, exam = false) =>
    `${exam ? '/exam' : '/lessons'}/${enc(yearId)}/${enc(subjectPart(yearId, subjectId))}/${lessonSlug(key)}`;
// نفس المسار لكن بالبصمة الجاهزة (لما الدرس لسه ما اتحمّلش ومفتاحه مش معروف)
export const lessonSlugPath = (yearId: string, subjectId: string, slug: string, exam = false) =>
    `${exam ? '/exam' : '/lessons'}/${enc(yearId)}/${enc(subjectPart(yearId, subjectId))}/${slug}`;
export const studyPath = (yearId: string, subjectId: string) => `/study/${enc(yearId)}/${enc(subjectPart(yearId, subjectId))}`;
export const examAllPath = (yearId: string, subjectId: string) => `/exam/${enc(yearId)}/${enc(subjectPart(yearId, subjectId))}`;

export function parsePath(pathname: string): Route {
    const clean = pathname.replace(/\/+$/, '');
    // الجذر بقى الصفحة الجديدة (كان صفحة التدريب القديمة).
    if (!clean) return { kind: 'next' };
    const seg = clean.split('/').filter(Boolean).map(decode);
    const head = seg[0];
    const a = seg[1];
    const b = seg[2];
    const c = seg[3];

    if (head === 'stages' && a) {
        return STAGES.some((stage) => stage.id === a) ? { kind: 'stage', stageId: a } : { kind: 'home' };
    }
    if (head === 'years' && a && stageOfYear(a)) {
        if (!b) return { kind: 'year', yearId: a };
        const tab: Tab = c === 'exams' || c === 'books' || c === 'training' || c === 'lessons' ? c : 'lessons';
        return { kind: 'subject', yearId: a, subjectId: b, tab };
    }
    if (head === 'books') {
        return { kind: 'books', yearId: a && stageOfYear(a) ? a : undefined };
    }
    if (head === 'e' && a) {
        return { kind: 'take', examId: a };
    }
    if (head === 'join') return { kind: 'join' };
    if (head === 'booklets' && a && b === 'print') return { kind: 'booklet-print', bookletId: a };
    if (head === 'books' && a && b === 'print') return { kind: 'book-print', bookId: a };
    if (head === 'h' && a) return { kind: 'statement', slug: a };
    if (head === 'r' && a) return { kind: 'result', token: a };
    if (head === 'teacher' && a === 'register') {
        return { kind: 'register' };
    }
    if (head === 'admin') {
        return { kind: 'admin' };
    }
    if (head === 'help' && a === 'password') return { kind: 'help' };
    if (head === 'courses') return a ? { kind: 'course', slug: a } : { kind: 'courses' };
    if (head === 'teachers') return a ? { kind: 'teacher-page', teacherId: a } : { kind: 'teachers' };
    if (head === 'd' && a && ['1', '2', '3'].includes(a)) return { kind: 'direction', n: a };
    // /n تفضل شغالة كاسم قديم للصفحة الجديدة.
    if (head === 'n') return { kind: 'next' };
    if (head === 'start') return { kind: 'start' };
    if (head === 'student' && a === 'login') return { kind: 'student-login' };
    if (head === 'student' && a === 'register') return { kind: 'student-register' };
    if (head === 'student') return { kind: 'student' };
    if (head === 'teacher') {
        return { kind: 'teacher' };
    }
    if (head === 'papers' && a) {
        return PAPER_META.some((paper) => paper.id === a) ? { kind: 'paper', paperId: a } : { kind: 'home' };
    }
    if (head === 'lessons' && a && b && c && stageOfYear(a)) {
        return { kind: 'study', yearId: a, subjectId: b, lessonKey: null, slug: c };
    }
    if (head === 'exam' && a && b && stageOfYear(a)) {
        return { kind: 'exam', yearId: a, subjectId: b, lessonKey: null, slug: c || undefined };
    }
    if (head === 'study' && a && b && stageOfYear(a)) {
        return { kind: 'study', yearId: a, subjectId: b, lessonKey: null };
    }
    return { kind: 'home' };
}

// روابط الموقع القديمة (#year/…، #subject/…، #paper/…، #books) بتتحوّل لمسار حقيقي.
export function legacyPath(hash: string): string | null {
    const raw = hash.replace(/^#/, '');
    if (!raw) return null;
    const parts = raw.split('/').map(decode);
    const head = parts[0];
    if (head === 'paper' && parts[1]) {
        return PAPER_META.some((paper) => paper.id === parts[1]) ? paperPath(parts[1]) : null;
    }
    if (head === 'year' && parts[1] && stageOfYear(parts[1])) return yearPath(parts[1]);
    if (head === 'subject' && parts[1] && parts[2] && stageOfYear(parts[1])) {
        const tab: Tab = parts[3] === 'exams' || parts[3] === 'books' || parts[3] === 'training' ? parts[3] : 'lessons';
        return subjectPath(parts[1], parts[2], tab);
    }
    if (head === 'books') return booksPath(parts[1] && stageOfYear(parts[1]) ? parts[1] : undefined);
    return null;
}

// نسخ الرابط: clipboard في HTTPS، وبديل textarea لو المتصفح رافض.
export async function copyText(text: string): Promise<boolean> {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return true;
        }
    } catch {
        // بنكمّل على البديل تحت
    }
    try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-1000px';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(area);
        return ok;
    } catch {
        return false;
    }
}

export const absoluteUrl = (path: string) => `${window.location.origin}${path}`;

// مسار الراوت نفسه، بيستخدم عشان نصلّح عنوان المتصفح لو الرابط مش مطابق.
export function routePath(route: Route): string {
    switch (route.kind) {
        case 'stage': return stagePath(route.stageId);
        case 'year': return yearPath(route.yearId);
        case 'books': return booksPath(route.yearId);
        case 'subject': return subjectPath(route.yearId, route.subjectId, route.tab);
        case 'paper': return paperPath(route.paperId);
        case 'join': return joinPath();
        case 'statement': return statementPath(route.slug);
        case 'booklet-print': return bookletPrintPath(route.bookletId);
        case 'book-print': return bookPrintPath(route.bookId);
        case 'result': return resultPath(route.token);
        case 'teacher': return teacherPath();
        case 'student': return studentPath();
        case 'student-login': return studentLoginPath();
        case 'student-register': return studentRegisterPath();
        case 'register': return registerPath();
        case 'admin': return adminPath();
        case 'help': return helpPath();
        case 'courses': return coursesPath();
        case 'course': return coursePath(route.slug);
        case 'teachers': return teachersPath();
        case 'direction': return directionPath(route.n);
        case 'next': return nextPath();
        case 'start': return startPath();
        case 'teacher-page': return teacherProfilePath(route.teacherId);
        case 'study': return route.lessonKey
            ? lessonPath(route.yearId, route.subjectId, route.lessonKey, false)
            : route.slug ? lessonSlugPath(route.yearId, route.subjectId, route.slug, false) : studyPath(route.yearId, route.subjectId);
        case 'exam': return route.lessonKey
            ? lessonPath(route.yearId, route.subjectId, route.lessonKey, true)
            : route.slug ? lessonSlugPath(route.yearId, route.subjectId, route.slug, true) : examAllPath(route.yearId, route.subjectId);
        default: return homePath();
    }
}
