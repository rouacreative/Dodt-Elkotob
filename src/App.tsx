import { useEffect, useRef, useState } from 'react';
import { STAGES } from './data/curriculum';
import { banks, loadBank } from './data/banks';
import { trainingQuestions } from './data/training';
import { PAPER_META, loadPaper } from './data/papers';
import { prepare, paperQuestions, questionsForLesson, paperTime, EXAM_SIZE, FULL_EXAM_SIZE, LESSON_EXAM_SIZE, LESSON_EXAM_MINUTES } from './lib/quiz';
import type { QuizQ } from './lib/quiz';
import { HomeScreen } from './screens/HomeScreen';
import { StageScreen } from './screens/StageScreen';
import { YearScreen } from './screens/YearScreen';
import { SubjectScreen } from './screens/SubjectScreen';
import type { SubjectTab } from './screens/SubjectScreen';
import { BooksScreen } from './screens/BooksScreen';
import { TeacherScreen } from './screens/TeacherScreen';
import { StudentScreen } from './screens/StudentScreen';
import { StudentAuthScreen } from './screens/StudentAuthScreen';
import { BookletPrintScreen } from './screens/BookletPrintScreen';
import { BookPrintScreen } from './screens/BookPrintScreen';
import { TeacherRegisterScreen } from './screens/TeacherRegisterScreen';
import { HelpScreen } from './screens/HelpScreen';
import { CoursesScreen } from './screens/CoursesScreen';
import { CourseScreen } from './screens/CourseScreen';
import { TeachersScreen } from './screens/TeachersScreen';
import { TeacherProfileScreen } from './screens/TeacherProfileScreen';
import { DirectionCourses, DirectionProduct, DirectionTeacher } from './screens/directions';
import { Landing } from './screens/Landing';
import { StartScreen } from './screens/StartScreen';
import { AdminScreen } from './screens/AdminScreen';
import { ExamRunScreen } from './screens/ExamRunScreen';
import { ResultScreen } from './screens/ResultScreen';
import { StatementScreen } from './screens/StatementScreen';
import { QuizScreen } from './screens/QuizScreen';
import { LessonVideoScreen } from './components/LessonVideoScreen';
import { videoFor } from './data/videos';
import { DoneScreen, PaperDoneScreen } from './screens/DoneScreen';
import { Celebration } from './components/ProgressUI';
import { finishLesson, recordAnswer, type SessionAward } from './lib/progress';
import { gradeTraining, isScored, type TrainingAnswerValue } from './lib/training';
import type { Question } from './data/types';
import {
    examAllPath, homePath, keyFromSlug, legacyPath, lessonPath, paperPath, parsePath, routePath, stageOfYear, stagePath,
    studyPath, subjectOf, subjectPath, yearPath, booksPath,
    teacherPath,
    studentPath,
    studentLoginPath,
    studentRegisterPath,
    registerPath,
    helpPath,
    coursesPath,
    coursePath,
    teachersPath,
    teacherProfilePath,
    directionPath,
    nextPath, startPath,
    adminPath,
    takePath,
    joinPath,
    resultPath,
    statementPath,
    bookletPrintPath,
    bookPrintPath,
} from './lib/routes';
import type { Route } from './lib/routes';
import { clearSession, loadSession, newSessionId, saveSession, sessionIdFromUrl, type SessionState } from './lib/session';
import { isUnanswerableListening, listeningEnabled } from './lib/flags';
import { listeningScriptOf } from './lib/listening';
import type { Bank, ModelPaper } from './data/types';
import { useSeo, organizationLd, websiteLd, courseLd, quizLd, breadcrumbLd } from './lib/seo';

type Screen = 'home' | 'stage' | 'year' | 'subject' | 'quiz' | 'done' | 'books' | 'teacher' | 'student' | 'student-login' | 'student-register' | 'register' | 'help' | 'courses' | 'course' | 'teachers' | 'teacher-profile' | 'direction' | 'next' | 'start' | 'admin' | 'take' | 'join' | 'result' | 'statement' | 'booklet-print' | 'book-print';
type Mode = 'study' | 'exam' | 'paper';

// آخر صف ومادة اختارهم الطالب على الجهاز ده، عشان «ابدأ التدريب» يوديه على طول.
const LAST_PICK_KEY = 'dodt:last-pick';

function readLastPick(): { yearId: string; subjectId: string } | null {
    try {
        const raw = window.localStorage.getItem(LAST_PICK_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as { yearId?: string; subjectId?: string };
        if (!parsed || !parsed.yearId || !parsed.subjectId) return null;
        return { yearId: parsed.yearId, subjectId: parsed.subjectId };
    } catch {
        return null;
    }
}

function saveLastPick(yearId: string, subjectId: string) {
    try {
        window.localStorage.setItem(LAST_PICK_KEY, JSON.stringify({ yearId, subjectId }));
    } catch {
        // التخزين ممكن يكون مقفول (تصفح خاص) — مفيش مشكلة، الطالب هيختار عادي.
    }
}

export function App() {
    const [screen, setScreen] = useState<Screen>('home');
    const [stageId, setStageId] = useState(STAGES[0].id);
    const [yearId, setYearId] = useState(STAGES[0].years[0].id);
    const [subjectId, setSubjectId] = useState('');
    const [subjectTab, setSubjectTab] = useState<SubjectTab>('lessons');
    const [bankId, setBankId] = useState('');
    // بنك الأسئلة المحمّل حاليًا (بيتحمّل كسول لما المادة تتفتح)
    const [bank, setBank] = useState<Bank | undefined>(undefined);
    const [lesson, setLesson] = useState<string | null>(null);
    const [deadline, setDeadline] = useState<number | undefined>(undefined);
    // خلص وقت الورقة والطالب لسه في النص: شاشة النتيجة لازم تقول كده وتوري الأسئلة اللي ماوصلتلهاش.
    const [timedOut, setTimedOut] = useState(false);
    // مدة المحاولة الحالية بالدقايق، عشان «حل تاني» يرجع نفس المدة بالظبط.
    const [spanMin, setSpanMin] = useState(10);
    const [mode, setMode] = useState<Mode>('study');
    // خطوة الفيديو في أول الدرس: بتتفتح مرة واحدة في بداية الجلسة.
    const [videoSeen, setVideoSeen] = useState(false);
    // جلسة تدريب: بتتحسب في النقاط والستريك، لكن مش في إتقان دروس المنهج
    const [trainingMode, setTrainingMode] = useState(false);
    const [paperId, setPaperId] = useState('');
    // الورقة المحمّلة كاملة (أسئلة + صور) بعد فتحها؛ القوايم بتستخدم PAPER_META الخفيف.
    const [loadedPaper, setLoadedPaper] = useState<ModelPaper | undefined>(undefined);
    // جلسة الحل المحفوظة على الجهاز: معرّفها في الرابط وحالتها في localStorage.
    const [sessionId, setSessionId] = useState<string | null>(null);
    // الجلسة دي رجعت بعد ريفريش (بنقول للطالب إن إجاباته رجعت).
    const [sessionRestored, setSessionRestored] = useState(false);
    const [takeExamId, setTakeExamId] = useState('');
    const [courseSlug, setCourseSlug] = useState('');
    const [profileTeacherId, setProfileTeacherId] = useState('');
    const [directionN, setDirectionN] = useState('1');
    // كود جلسة الطالب اللي بيفتح بيه صفحة نتيجته.
    const [resultToken, setResultToken] = useState('');
    // سلَج بيان الأوائل المفتوح دلوقتي.
    const [statementSlug, setStatementSlug] = useState('');
    const [bookletId, setBookletId] = useState('');
    const [bookId, setBookId] = useState('');
    const [queue, setQueue] = useState<QuizQ[]>([]);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    // إجابات أسئلة التدريب اللي مش اختيار من متعدد (صح/خطأ، أكمل، مطابقة، ترتيب)
    const [tAnswers, setTAnswers] = useState<Record<string, TrainingAnswerValue>>({});
    const [pos, setPos] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);
    // نتيجة آخر جلسة درس: النقاط والستريك والشارات اللي بتظهر في لحظة الاحتفال.
    const [award, setAward] = useState<SessionAward | null>(null);
    // كل سؤال بيتحسب مرة واحدة في الجلسة، حتى لو الطالب رجع له تاني.
    const recorded = useRef<Set<string>>(new Set());

    const stage = STAGES.filter((s) => s.id === stageId)[0] || STAGES[0];
    const year = stage.years.filter((y) => y.id === yearId)[0] || stage.years[0];
    // مادة ليها نماذج وزارة بس (من غير كارت منهج) بيفضل ليها صفحة.
    const subject = year.subjects.filter((s) => s.id === subjectId)[0]
        || (subjectId ? ({ id: subjectId, name: subjectId, resources: [] } as typeof year.subjects[number]) : undefined);

    const go = (next: Screen) => {
        setScreen(next);
        window.scrollTo(0, 0);
    };

    // أسئلة المادة بتتحمّل لما صفحة المادة تتفتح، مش مع الموقع كله.
    const subjectBankId = subject && subject.bankId ? subject.bankId : '';
    useEffect(() => {
        if (!subjectBankId) {
            setBank(undefined);
            return;
        }
        let live = true;
        loadBank(subjectBankId).then((found) => {
            if (live) setBank(found);
        });
        return () => { live = false; };
    }, [subjectBankId]);

    // كل شاشة جديدة لازم تبدأ من فوق، وإلا الشاشة اللي قبلها بتسيب الصفحة متزحلقة
    // والهيدر بيلزق في المحتوى على الموبايل.
    useEffect(() => {
        const top = () => window.scrollTo(0, 0);
        top();
        const t1 = window.setTimeout(top, 120);
        const t2 = window.setTimeout(top, 400);
        return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
    }, [screen, paperId, pos]);


    const openYear = (id: string) => { setYearId(id); go('year'); };
    // التاب الافتراضى: الدروس لو فيه بنك أسئلة، وإلا نماذج الامتحانات لو المادة ليها نماذج بس.
    const openSubject = (id: string, wanted?: SubjectTab) => {
        const target = year.subjects.filter((s) => s.id === id)[0];
        const hasBank = !!(target && target.bankId);
        const hasPapers = PAPER_META.some((p) => p.year === year.id && p.subject === (target ? target.name : id));
        setSubjectId(id);
        setSubjectTab(wanted || (hasBank ? 'lessons' : hasPapers ? 'exams' : 'lessons'));
        go('subject');
    };

    // اختيار الصف والمادة من صفحة الهبوط: بنجهز السنة والمادة مع بعض قبل ما ننقل الشاشة،
    // عشان الاختيار يحصل من غير ما الطالب يعدّي على صفحة الصف.
    const openYearSubject = (yearId: string, subjectId: string) => {
        const targetYear = STAGES.map((item) => item.years.filter((y) => y.id === yearId)[0]).filter(Boolean)[0];
        const target = targetYear ? targetYear.subjects.filter((item) => item.id === subjectId)[0] : undefined;
        const hasBank = !!(target && target.bankId);
        const hasPapers = PAPER_META.some((p) => p.year === yearId && p.subject === (target ? target.name : subjectId));
        const stageOf = STAGES.filter((item) => item.years.some((y) => y.id === yearId))[0];
        if (stageOf) setStageId(stageOf.id);
        setYearId(yearId);
        setSubjectId(subjectId);
        setSubjectTab(hasBank ? 'lessons' : hasPapers ? 'exams' : 'lessons');
        if (hasBank) saveLastPick(yearId, subjectId);
        go('subject');
    };

    // «جلسة جديدة»: بيمسح الجلسة المحفوظة ويرجّع الطالب لصفحة المادة يبدأ من الأول.
    const startFreshSession = () => {
        if (!window.confirm('هتبدأ جلسة جديدة وتفقد إجاباتك في الجلسة دي. تمام؟')) return;
        if (sessionId) clearSession(sessionId);
        setSessionId(null);
        setSessionRestored(false);
        setAnswers({});
        setTAnswers({});
        setPicked(null);
        setPos(0);
        recorded.current = new Set();
        go('subject');
    };

    const goHome = () => {
        setAnswers({});
        setTAnswers({});
        setPicked(null);
        go('next');
    };

    // لو الرابط جاي بجلسة محفوظة، أول بدء تلقائي بيتخطى لحد ما الاسترجاع يخلص،
    // وإلا الجلسة الجديدة هتكتب فوق المحفوظة وتمسح تقدم الطالب.
    const pendingRestore = useRef<SessionState | null | undefined>(undefined);
    if (pendingRestore.current === undefined) {
        const bootId = sessionIdFromUrl();
        pendingRestore.current = bootId ? loadSession(bootId) : null;
    }
    const hasPendingRestore = () => Boolean(pendingRestore.current);

    // جلسة جديدة: معرّف عشوائي بيتحط في الرابط، والحفظ بيحصل بعد كده مع كل تغيير.
    const openSession = () => {
        const id = newSessionId();
        setSessionId(id);
        setSessionRestored(false);
        return id;
    };

    const start = async (nextMode: 'study' | 'exam', id?: string, key: string | null = null, minutes = 10) => {
        if (hasPendingRestore()) return;
        openSession();
        const meta = banks.filter((b) => b.id === (id || bankId))[0];
        if (!meta) return;
        // الأسئلة بتتحمّل هنا وقت بدء الحل؛ لو فشل التحميل مفيش امتحان فاضي.
        const target = bank && bank.id === meta.id ? bank : await loadBank(meta.id);
        if (!target) return;
        setBank(target);
        setBankId(target.id);
        setLesson(key);
        setMode(nextMode);
        setTrainingMode(false);
        // أسئلة الاستماع اللي ملهاش نص مش بتدخل امتحان محسوب (الممارسة بتفضل زي ما هي).
        const lessonPool = questionsForLesson(target.questions, key);
        const pool = nextMode === 'exam' && !listeningEnabled ? lessonPool.filter((q) => !isUnanswerableListening(q)) : lessonPool;
        // امتحان الدرس بياخد كل أسئلة الدرس لحد ٢٠، وبمؤقت دقيقة لكل سؤال زي الشامل.
        const lessonExam = nextMode === 'exam' && key !== null;
        const size = nextMode === 'exam'
            ? Math.min(pool.length, lessonExam ? LESSON_EXAM_SIZE : minutes >= 30 ? FULL_EXAM_SIZE : EXAM_SIZE)
            : undefined;
        // امتحان الدرس مش أقل من ٥ دقايق، عشان درس بسؤال واحد ميبقاش دقيقة واحدة.
        const span = lessonExam ? Math.max(size || 0, LESSON_EXAM_MINUTES) : minutes;
        setQueue(prepare(pool, size));
        setSpanMin(span);
        setDeadline(nextMode === 'exam' ? Date.now() + span * 60 * 1000 : undefined);
        setAnswers({});
        setTAnswers({});
        setPos(0);
        setPicked(null);
        recorded.current = new Set();
        setAward(null);
        setVideoSeen(false);
        go('quiz');
    };

    // التدريب: نفس بنك المادة، لكن الأسئلة بتيجي من بنك التدريب المنفصل.
    const startTraining = async (id: string, key: string | null) => {
        if (hasPendingRestore()) return;
        openSession();
        const meta = banks.filter((b) => b.id === id)[0];
        if (!meta) return;
        const target = bank && bank.id === meta.id ? bank : await loadBank(meta.id);
        if (!target) return;
        const pool = await trainingQuestions(target.id, key);
        if (!pool.length) return;
        // المقالي آخر الجلسة: الطالب يكمّل التدريب الموضوعي الأول.
        const isEssayQ = (item: { training?: { type?: string } }) => (item.training && item.training.type === 'essay' ? 1 : 0);
        pool.sort((a, b) => isEssayQ(a) - isEssayQ(b));
        setBank(target);
        setBankId(target.id);
        setLesson(key);
        setMode('study');
        setTrainingMode(true);
        setQueue(pool);
        setSpanMin(10);
        setDeadline(undefined);
        setAnswers({});
        setTAnswers({});
        setPos(0);
        setPicked(null);
        recorded.current = new Set();
        setAward(null);
        go('quiz');
    };

    // «حل تاني» بيعيد نفس المحاولة: نفس الأسئلة بنفس الترتيب ونفس ترتيب الاختيارات،
    // عشان المقارنة في شاشة النتيجة تبقى مقارنة عادلة. مجموعة أسئلة مختلفة بتيجي
    // من درس أو نموذج مختلف، مش من إعادة الحل.
    const retrySameSet = () => {
        if (!queue.length) return;
        setAnswers({});
        setTAnswers({});
        setPos(0);
        setPicked(null);
        setDeadline(mode === 'study' ? undefined : Date.now() + spanMin * 60 * 1000);
        setTimedOut(false);
        recorded.current = new Set();
        setAward(null);
        go('quiz');
    };

    // مادة من «مواد أخرى» مالهاش كائن في المنهج، فبنطابق باسمها اللي جاي في المسار.
    const subjectPapers = year ? PAPER_META.filter((p) => p.subject === (subject ? subject.name : subjectId) && p.year === year.id) : [];

    const startPaper = async (id: string) => {
        if (hasPendingRestore()) return;
        openSession();
        // الورقة نفسها (بأسئلتها وصورها) بتتحمّل هنا وقت الفتح، مش مع أول صفحة.
        const loaded = await loadPaper(id);
        if (!loaded) return;
        const paper = loaded.paper;
        setPaperId(paper.id);
        setLoadedPaper(paper);
        setMode('paper');
        setTrainingMode(false);
        setQueue(paperQuestions(paper, loaded.images));
        const paperClock = paperTime(paper);
        setSpanMin(paperClock.minutes);
        setDeadline(paperClock.minutes > 0 ? Date.now() + paperClock.minutes * 60 * 1000 : 0);
        setTimedOut(false);
        setAnswers({});
        setTAnswers({});
        setPos(0);
        setPicked(null);
        go('quiz');
    };

    // ---------- الراوتنج ----------
    // الشاشة مصدر الحقيقة، والـURL بيتبعها؛ والروابط القديمة بالـhash بتتحوّل لمسار حقيقي.
    const applyRoute = async (route: Route) => {
        // في جلسة محفوظة بتترجع: مسار الصفحة مايبدأش جلسة جديدة فوقها.
        if (pendingRestore.current) return;
        if (route.kind === 'home') {
            setAnswers({});
            setTAnswers({});
            setPicked(null);
            go('home');
            return;
        }
        if (route.kind === 'stage') {
            setStageId(route.stageId);
            go('stage');
            return;
        }
        if (route.kind === 'year') {
            const st = stageOfYear(route.yearId);
            if (st) setStageId(st.id);
            setYearId(route.yearId);
            go('year');
            return;
        }
        if (route.kind === 'books') {
            setYearId(route.yearId || '');
            go('books');
            return;
        }
        if (route.kind === 'register') {
            go('register');
            return;
        }
        if (route.kind === 'admin') {
            go('admin');
            return;
        }
        if (route.kind === 'help') {
            go('help');
            return;
        }
        if (route.kind === 'courses') {
            go('courses');
            return;
        }
        if (route.kind === 'course') {
            setCourseSlug(route.slug);
            go('course');
            return;
        }
        if (route.kind === 'teachers') {
            go('teachers');
            return;
        }
        if (route.kind === 'next') {
            go('next');
            return;
        }
        if (route.kind === 'start') {
            go('start');
            return;
        }
        if (route.kind === 'direction') {
            setDirectionN(route.n);
            go('direction');
            return;
        }
        if (route.kind === 'teacher-page') {
            setProfileTeacherId(route.teacherId);
            go('teacher-profile');
            return;
        }
        if (route.kind === 'teacher') {
            go('teacher');
            return;
        }
        if (route.kind === 'student-login') {
            go('student-login');
            return;
        }
        if (route.kind === 'student-register') {
            go('student-register');
            return;
        }
        if (route.kind === 'student') {
            go('student');
            return;
        }
        if (route.kind === 'take') {
            setTakeExamId(route.examId);
            go('take');
            return;
        }
        if (route.kind === 'join') {
            go('join');
            return;
        }
        if (route.kind === 'result') {
            setResultToken(route.token);
            go('result');
            return;
        }
        if (route.kind === 'statement') {
            setStatementSlug(route.slug);
            go('statement');
            return;
        }
        if (route.kind === 'booklet-print') {
            setBookletId(route.bookletId);
            go('booklet-print');
            return;
        }
        if (route.kind === 'book-print') {
            setBookId(route.bookId);
            go('book-print');
            return;
        }
        if (route.kind === 'paper') {
            startPaper(route.paperId);
            return;
        }
        const st = stageOfYear(route.yearId);
        if (st) setStageId(st.id);
        setYearId(route.yearId);
        const target = subjectOf(route.yearId, route.subjectId);
        setSubjectId(target ? target.id : route.subjectId);
        if (route.kind === 'subject' && target && target.id !== route.subjectId) {
            window.history.replaceState({}, '', subjectPath(route.yearId, target.id, route.tab));
        }
        if (route.kind === 'subject') {
            // تاب الامتحانات بيفضل مفتوح حتى لو المادة ملهاش نماذج، والصفحة بتقول إنها لسه فاضية.
            setSubjectTab(route.tab);
            go('subject');
            return;
        }
        const bankIdForRoute = target && target.bankId ? target.bankId : '';
        if (!bankIdForRoute) {
            setSubjectTab('exams');
            go('subject');
            return;
        }
        const isExam = route.kind === 'exam';
        // الرابط فيه بصمة الدرس، والمفتاح بيتحل بعد ما البنك يتحمّل.
        let key = route.lessonKey;
        if (route.slug) {
            const loaded = await loadBank(bankIdForRoute);
            key = loaded ? keyFromSlug(loaded, route.slug) : null;
            if (!key) {
                setSubjectTab('lessons');
                go('subject');
                return;
            }
            if (loaded) setBank(loaded);
        }
        const minutes = isExam ? (key ? 10 : 30) : 10;
        await start(isExam ? 'exam' : 'study', bankIdForRoute, key, minutes);
    };

    const applyRef = useRef(applyRoute);
    applyRef.current = applyRoute;

    const currentPath = () => {
        if (screen === 'home') return homePath();
        if (screen === 'stage') return stagePath(stageId);
        if (screen === 'year') return yearPath(yearId);
        if (screen === 'books') return booksPath(yearId || undefined);
        if (screen === 'teacher') return teacherPath();
        if (screen === 'student') return studentPath();
        if (screen === 'student-login') return studentLoginPath();
        if (screen === 'student-register') return studentRegisterPath();
        if (screen === 'register') return registerPath();
        if (screen === 'help') return helpPath();
        if (screen === 'courses') return coursesPath();
        if (screen === 'course') return coursePath(courseSlug);
        if (screen === 'teachers') return teachersPath();
        if (screen === 'teacher-profile') return teacherProfilePath(profileTeacherId);
        if (screen === 'direction') return directionPath(directionN);
        if (screen === 'next') return nextPath();
        if (screen === 'start') return startPath();
        if (screen === 'admin') return adminPath();
        if (screen === 'take') return takePath(takeExamId);
        if (screen === 'join') return joinPath();
        if (screen === 'result') return resultPath(resultToken);
        if (screen === 'statement') return statementPath(statementSlug);
        if (screen === 'booklet-print') return bookletPrintPath(bookletId);
        if (screen === 'book-print') return bookPrintPath(bookId);
        if (screen === 'subject') return subjectPath(yearId, subjectId, subjectTab);
        if (mode === 'paper') return paperPath(paperId);
        if (lesson) return lessonPath(yearId, subjectId, lesson, mode === 'exam');
        return mode === 'exam' ? examAllPath(yearId, subjectId) : studyPath(yearId, subjectId);
    };

    // ===== SEO =====
    // عنوان ووصف وcanonical وschema لكل شاشة، كلها من بيانات حقيقية (عدد الأسئلة والصف والمادة).
    const seoPath = currentPath();
    const bankMetaRow = banks.filter((row) => row.id === bankId)[0];
    const bankTotal = bankMetaRow ? bankMetaRow.total : 0;
    // بنوك التوقعات مش منهج رسمي، فمش داخلة في عدّاد أسئلة المنهج.
    const officialBanks = banks.filter((row) => row.kind !== 'predictions');
    const allQuestions = officialBanks.reduce((sum, row) => sum + row.total, 0);
    const lessonName = lesson ? (lesson.split('||')[1] || lesson) : '';
    const paperRow = paperId ? PAPER_META.filter((row) => row.id === paperId)[0] : undefined;
    const seoTitle = (main: string) => `${main} | دودة الكتب`;
    const subjectLabel = subject ? subject.name : '';
    const crumb = (extra?: { name: string; path: string }) => {
        const trail = [{ name: 'دودة الكتب', path: '/' }, { name: stage.name, path: stagePath(stage.id) }, { name: year.name, path: yearPath(year.id) }];
        if (extra) trail.push(extra);
        return breadcrumbLd(trail);
    };
    const seo = (() => {
        switch (screen) {
            case 'stage':
                return {
                    title: seoTitle(`${stage.name} — أسئلة على المنهج`),
                    description: `كل صفوف ${stage.name} على دودة الكتب: ${stage.years.map((row) => row.name).join(' · ')}. بنوك أسئلة اختيار من متعدد على مناهج وزارة التربية والتعليم، بدراسة وامتحان وشرح للإجابات.`,
                    path: seoPath,
                    jsonLd: [crumb()],
                };
            case 'year':
                return {
                    title: seoTitle(`${year.name} — كل المواد والبنوك`),
                    description: `${year.name}: ${year.subjects.filter((row) => row.bankId).map((row) => row.name).join(' · ')}. كل مادة ببنك أسئلة على المنهج، ووضع دراسة وامتحان بدرجة.`,
                    path: seoPath,
                    jsonLd: [crumb()],
                };
            case 'subject':
                return {
                    title: seoTitle(`${subjectLabel} — ${year.name}`),
                    description: `${bankTotal ? `${bankTotal} سؤال` : 'أسئلة'} على ${year.name} في مادة ${subjectLabel}${bank && bank.unit ? ` — ${bank.unit}` : ''}. حل بالدراسة مع الإجابة والشرح، أو امتحان بدرجة في الآخر.`,
                    path: seoPath,
                    jsonLd: [
                        courseLd({ name: `${subjectLabel} — ${year.name}`, description: `بنك أسئلة ${subjectLabel} لـ${year.name} على منهج وزارة التربية والتعليم.`, path: seoPath }),
                        quizLd({ name: `${subjectLabel} — ${year.name}`, path: seoPath, questions: bankTotal, about: subjectLabel }),
                        crumb({ name: subjectLabel, path: seoPath }),
                    ],
                };
            case 'quiz':
                if (mode === 'paper') {
                    return {
                        title: seoTitle(paperRow ? `${paperRow.title} — ${paperRow.subject}` : 'نموذج امتحان'),
                        description: paperRow ? `نموذج ${paperRow.subject} — ${paperRow.year} على دودة الكتب، بأسئلة اختيار من متعدد وإجابة في الآخر.` : 'نموذج امتحان على دودة الكتب.',
                        path: seoPath,
                        jsonLd: [quizLd({ name: paperRow ? paperRow.title : 'نموذج امتحان', path: seoPath, questions: 0 })],
                    };
                }
                return {
                    title: seoTitle(`${lessonName || subjectLabel} — ${year.name}`),
                    description: `${lessonName ? `${lessonName}: ` : ''}أسئلة ${subjectLabel} لـ${year.name}${bankTotal ? ` (${bankTotal} سؤال في البنك)` : ''}. ${mode === 'exam' ? 'امتحان بدرجة وإجابة نموذجية في الآخر.' : 'وضع دراسة: الإجابة والشرح بعد كل سؤال.'}`,
                    path: seoPath,
                    jsonLd: [quizLd({ name: `${lessonName || subjectLabel} — ${year.name}`, path: seoPath, questions: bankTotal, about: subjectLabel })],
                };
            case 'books':
                return {
                    title: seoTitle('كتب وملازم المنهج'),
                    description: `ملازم ومراجعات وكتب المنهج بصيغة PDF${yearId ? ` لـ${year.name}` : ''} — من إعداد دودة الكتب على مناهج وزارة التربية والتعليم.`,
                    path: seoPath,
                };
            case 'teacher':
                return {
                    title: seoTitle('لوحة المدرس'),
                    description: 'لوحة المدرس على دودة الكتب: امتحانات أونلاين بكود، تصحيح تلقائي، ملازم وكتب PDF، وتقارير أداء لكل طالب.',
                    path: seoPath,
                };
            case 'register':
                return {
                    title: seoTitle('تسجيل مدرس جديد'),
                    description: 'سجّل حساب مدرس على دودة الكتب واعمل امتحانات أونلاين وملازم لطلابك.',
                    path: seoPath,
                };
            case 'student-login':
                return {
                    title: seoTitle('دخول الطالب'),
                    description: 'ادخل بحساب الطالب على دودة الكتب لمتابعة محاولاتك ودرجاتك وتحليل مستواك في كل درس.',
                    path: seoPath,
                };
            case 'student-register':
                return {
                    title: seoTitle('تسجيل طالب جديد'),
                    description: 'اعمل حساب طالب على دودة الكتب برقم موبايلك، وتابع درجاتك وتحليل مستواك، واربط حسابك بكود مدرسك.',
                    path: seoPath,
                };
            case 'student':
            case 'admin':
            case 'take':
            case 'join':
            case 'result':
            case 'statement':
            case 'booklet-print':
            case 'book-print':
                return {
                    title: seoTitle(screen === 'admin' ? 'لوحة الإدارة' : screen === 'student' ? 'حساب الطالب' : 'صفحة خاصة'),
                    description: 'صفحة داخلية على دودة الكتب.',
                    path: seoPath,
                    robots: 'noindex' as const,
                };
            default:
                return {
                    title: 'دودة الكتب — أسئلة اختيار من متعدد على مناهج وزارة التربية والتعليم',
                    description: `أكثر من ${allQuestions} سؤال اختيار من متعدد على مناهج وزارة التربية والتعليم في ${officialBanks.length} بنك أسئلة، مرتبة بالمرحلة والصف والمادة والدرس. دراسة بإجابة وشرح فوري، أو امتحان بدرجة في الآخر.`,
                    path: '/',
                    jsonLd: [organizationLd(), websiteLd()],
                };
        }
    })();
    useSeo(seo);

    // أول تحميل: لو الرابط قديم بالـhash بنستبدله بمسار حقيقي، وبعدين بنفتح الشاشة.
    useEffect(() => {
        const legacy = legacyPath(window.location.hash);
        const route = parsePath(legacy || window.location.pathname);
        const path = routePath(route);
        if (path !== window.location.pathname) window.history.replaceState(null, '', path);
        applyRef.current(route);
    }, []);

    // زرار رجوع المتصفح.
    useEffect(() => {
        const onPop = () => applyRef.current(parsePath(window.location.pathname));
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, []);

    // أي تغيير في الشاشة بيكتب مساره في العنوان.
    const firstSync = useRef(true);
    useEffect(() => {
        if (firstSync.current) {
            firstSync.current = false;
            return;
        }
        const path = currentPath();
        // معرّف الجلسة بيفضل في الرابط طول ما الجلسة شغالة، عشان الريفريش يرجّعها.
        const url = sessionId ? `${path}?s=${sessionId}` : path;
        if (url !== `${window.location.pathname}${window.location.search}`) window.history.pushState(null, '', url);
    }, [screen, stageId, yearId, subjectId, subjectTab, mode, paperId, lesson, sessionId]);

    // حفظ الجلسة مع كل تغيير: الأسئلة، الإجابات، الموضع، ووقت النهاية المطلق.
    useEffect(() => {
        if (screen !== 'quiz' || !sessionId || !queue.length) return;
        const state: SessionState = {
            v: 1,
            id: sessionId,
            kind: mode,
            bankId,
            yearId,
            subjectId,
            lessonKey: lesson,
            paperId: paperId || null,
            trainingMode,
            queue,
            answers,
            trainingAnswers: tAnswers,
            pos,
            deadlineAt: deadline ?? null,
            spanMin,
            timedOut,
            startedAt: Date.now(),
        };
        saveSession(state);
    }, [screen, sessionId, mode, bankId, lesson, paperId, trainingMode, queue, answers, tAnswers, pos, deadline, spanMin, timedOut]);

    // استرجاع الجلسة لو الرابط فيه معرّف وجلسة محفوظة على الجهاز ده.
    useEffect(() => {
        const saved = pendingRestore.current;
        if (!saved) return;
        pendingRestore.current = null;
        setSessionId(saved.id);
        setSessionRestored(true);
        setBankId(saved.bankId);
        if (saved.yearId) {
            setYearId(saved.yearId);
            // المرحلة كمان، وإلا عنوان الصفحة بيرجع لأول صف في أول مرحلة
            const restoredStage = stageOfYear(saved.yearId);
            if (restoredStage) setStageId(restoredStage.id);
        }
        if (saved.subjectId) {
            const restoredSubject = subjectOf(saved.yearId || yearId, saved.subjectId);
            setSubjectId(restoredSubject ? restoredSubject.id : saved.subjectId);
        }
        setLesson(saved.lessonKey);
        setPaperId(saved.paperId || '');
        setMode(saved.kind);
        setTrainingMode(saved.trainingMode);
        setQueue(saved.queue as typeof queue);
        setAnswers(saved.answers);
        setTAnswers(saved.trainingAnswers as typeof tAnswers);
        setPos(saved.pos);
        // الإجابة المحفوظة للسؤال اللي الطالب واقف عليه لازم تظهر زي ما كانت.
        const currentQ = saved.queue[saved.pos];
        const savedPick = currentQ ? saved.answers[currentQ.id] : undefined;
        setPicked(typeof savedPick === 'number' ? savedPick : null);
        recorded.current = new Set(Object.keys(saved.answers || {}));
        setDeadline(saved.deadlineAt ?? undefined);
        setSpanMin(saved.spanMin);
        setTimedOut(saved.timedOut);
        if (saved.paperId) void loadPaper(saved.paperId).then((loaded) => { if (loaded) setLoadedPaper(loaded.paper); });
        go('quiz');
    }, []);

    // خلصت الجلسة: بنمسحها من الجهاز عشان فتح نفس اللينك بعد كده يبدأ من الأول.
    useEffect(() => {
        if (screen !== 'done' || !sessionId) return;
        clearSession(sessionId);
    }, [screen, sessionId]);

    if (screen === 'start') {
        return <StartScreen
            onPick={openYearSubject}
            onHome={() => go('next')}
            onCourses={() => go('courses')}
            onTeachers={() => go('teachers')}
            onLogin={() => go('teacher')}
        />;
    }

    if (screen === 'next') {
        return <Landing
            onHome={() => go('next')}
            onCourses={() => go('courses')}
            onTeachers={() => go('teachers')}
            onLogin={() => go('teacher')}
            onStart={() => {
                const last = readLastPick();
                if (last) {
                    openYearSubject(last.yearId, last.subjectId);
                    return;
                }
                go('start');
            }}
        />;
    }

    if (screen === 'direction') {
        const shared = { onHome: goHome, onBooks: () => { setYearId(''); go('books'); } };
        if (directionN === '2') return <DirectionProduct {...shared} />;
        if (directionN === '3') return <DirectionCourses {...shared} />;
        return <DirectionTeacher {...shared} />;
    }

    if (screen === 'courses') {
        return <CoursesScreen onHome={goHome} onBooks={() => { setYearId(''); go('books'); }} />;
    }

    if (screen === 'course') {
        return <CourseScreen
            slug={courseSlug}
            onHome={goHome}
            onBooks={() => { setYearId(''); go('books'); }}
            onStart={openYearSubject}
        />;
    }

    if (screen === 'teachers') {
        return <TeachersScreen onHome={goHome} onBooks={() => { setYearId(''); go('books'); }} />;
    }

    if (screen === 'teacher-profile') {
        return <TeacherProfileScreen teacherId={profileTeacherId} onHome={goHome} onBooks={() => { setYearId(''); go('books'); }} />;
    }

    if (screen === 'help') {
        return <HelpScreen onHome={goHome} onLogin={() => go('teacher')} />;
    }

    if (screen === 'register') {
        return <TeacherRegisterScreen onHome={goHome} onLogin={() => go('teacher')} />;
    }

    if (screen === 'admin') {
        return <AdminScreen onHome={goHome} onTeacher={() => go('teacher')} />;
    }

    if (screen === 'teacher') {
        return <TeacherScreen onHome={goHome} />;
    }

    if (screen === 'booklet-print') {
        return <BookletPrintScreen id={bookletId} onHome={goHome} />;
    }

    if (screen === 'book-print') {
        return <BookPrintScreen id={bookId} onHome={goHome} />;
    }

    if (screen === 'student-login') {
        return <StudentAuthScreen mode="login" onHome={goHome} onDone={() => go('student')} />;
    }

    if (screen === 'student-register') {
        return <StudentAuthScreen mode="register" onHome={goHome} onDone={() => go('student')} />;
    }

    if (screen === 'student') {
        return <StudentScreen onHome={goHome} />;
    }

    if (screen === 'take') {
        return <ExamRunScreen
            examId={takeExamId}
            onHome={goHome}
            onResult={(token) => {
                setResultToken(token);
                window.history.replaceState({}, '', resultPath(token));
                go('result');
            }}
        />;
    }

    if (screen === 'join') {
        return <ExamRunScreen
            onHome={goHome}
            onResult={(token) => {
                setResultToken(token);
                window.history.replaceState({}, '', resultPath(token));
                go('result');
            }}
        />;
    }

    if (screen === 'result') {
        return <ResultScreen token={resultToken} onHome={goHome} />;
    }

    if (screen === 'statement') {
        return <StatementScreen slug={statementSlug} onHome={goHome} />;
    }

    if (screen === 'books') {
        return <BooksScreen onHome={goHome} onBack={() => go('home')} year={yearId ? year : undefined} />;
    }

    if (screen === 'home') {
        return <HomeScreen
            onYearSubject={openYearSubject}
            onBooks={() => { setYearId(''); go('books'); }}
            onJoin={() => { window.history.replaceState({}, '', joinPath()); go('join'); }}
        />;
    }

    if (screen === 'stage') {
        return <StageScreen stage={stage} onHome={goHome} onYear={openYear} />;
    }

    if (screen === 'year') {
        return <YearScreen year={year} onHome={goHome} onBack={() => go('stage')} onSubject={openSubject} onBooks={() => go('books')} onExams={(id) => openSubject(id, 'exams')} />;
    }

    if (screen === 'subject') {
        return <SubjectScreen
            subject={subject}
            yearId={year.id}
            yearName={year.name}
            subjectPapers={subjectPapers}
            onHome={goHome}
            onBack={() => go('year')}
            bank={bank && subject && subject.bankId === bank.id ? bank : undefined}
            onStudy={(key) => subject && subject.bankId ? start('study', subject.bankId, key) : undefined}
            onExam={(key) => subject && subject.bankId ? start('exam', subject.bankId, key, 10) : undefined}
            onFullExam={() => subject && subject.bankId ? start('exam', subject.bankId, null, 30) : undefined}
            onPaper={startPaper}
            tab={subjectTab}
            onTab={setSubjectTab}
            onBooks={() => go('books')}
            onTraining={(key) => subject && subject.bankId ? startTraining(subject.bankId, key) : undefined}
        />;
    }

    if (screen === 'done' && mode === 'paper') {
        const paper = loadedPaper;
        return <PaperDoneScreen
            queue={queue}
            answers={answers}
            paper={paper}
            onHome={goHome}
            onBack={() => go('subject')}
            onRetry={retrySameSet}
            timedOut={timedOut}
        />;
    }

    if (screen === 'done') {
        return <>
            <DoneScreen
                queue={queue}
                answers={answers}
                trainingValues={tAnswers}
                examKey={mode === 'exam' ? `${bankId}|${lesson ?? 'all'}` : undefined}
                timedOut={timedOut}
                onHome={goHome}
                onBack={() => go('subject')}
                onRetry={retrySameSet}
                onExam={mode === 'study' && lesson ? () => start('exam', bankId, lesson, 10) : undefined}
            />
            {award ? <Celebration award={award} onClose={() => setAward(null)} kind={trainingMode ? 'training' : 'lesson'} /> : null}
        </>;
    }

    // فيديو الدرس: بيظهر قبل أول سؤال في جلسة الدرس، وبيتخطى لو الدرس مالوش فيديو.
    const lessonVideo = mode === 'study' && lesson ? videoFor(bankId, lesson) : undefined;
    if (lessonVideo && !videoSeen && queue.length > 0) {
        const lessonName = (bank ? bank.questions : []).filter((item) => `${item.unit || ''}||${item.lesson}` === lesson)[0];
        return <LessonVideoScreen
            video={lessonVideo}
            lessonName={(lessonName && lessonName.lesson) || 'الدرس'}
            onStart={() => setVideoSeen(true)}
            onHome={goHome}
            onBack={() => go('subject')}
        />;
    }

    const q = queue[pos];
    const chosen = answers[q.id];

    const answer = (index: number) => {
        // سؤال mrq بياخد اختيارين، فبنسمح باختيار تاني قبل ما يتقفل السؤال.
        const mrqQ = Array.isArray((q as unknown as { answers?: number[] }).answers)
            && ((q as unknown as { answers?: number[] }).answers || []).length > 1;
        if (mode !== 'exam' && picked !== null && !mrqQ) return;
        setAnswers({ ...answers, [q.id]: index });
        if (mode !== 'exam') setPicked(index);
    };

    // لما الطالب يرجع لسؤال جاوب عليه قبل كده، بنعرض إجابته اللي اختارها ونتيجتها زي ما هي.
    const pickedAt = (index: number) => {
        const value = answers[queue[index].id];
        return value === undefined ? null : value;
    };

    // مفتاح التقدّم: جلسات التدريب بتتخزن تحت مفتاح لوحدها، فإتقان درس المنهج مبيتأثرش بيها.
    const progressKey = () => (trainingMode ? `training:${lesson || '__all__'}` : (lesson || '__all__'));

    // بيسجل كل إجابة اتجاوبت ولسه متسجلتش في طبقة التقدّم — مرة واحدة لكل سؤال.
    // (النسخة القديمة كانت بتسجل السؤال الحالي بس، فالنقاط كانت بتتحسب لسؤال واحد.)
    const recordCurrent = () => {
        if (mode === 'paper') return;
        queue.forEach((item) => {
            const chosenIndex = answers[item.id];
            const tValue = tAnswers[item.id];
            const answered = item.training ? tValue !== undefined : chosenIndex !== undefined;
            if (!answered || recorded.current.has(item.id)) return;
            // المقالي مالوش تصحيح آلي، فمابيدخلش في حساب الإتقان
            if (item.training && !isScored(item as Question)) return;
            recorded.current.add(item.id);
            const list = (item as unknown as { answers?: number[] }).answers;
            const mrq = Array.isArray(list) && list.length > 1;
            const right = item.training
                ? gradeTraining(item as Question, tValue)
                : mrq ? chosenIndex === (list || []).reduce((m, i) => m | (1 << i), 0) : chosenIndex === item.answer;
            recordAnswer({ bankId, lessonKey: progressKey(), level: (item as unknown as { level?: string }).level, correct: right });
        });
    };

    // نهاية الجلسة: بنثبت الإتقان ونطلع لحظة الاحتفال لو الجلسة لدرس.
    const finishSession = () => {
        recordCurrent();
        if (mode === 'paper') return;
        const rows = queue.filter((item) => (item.training ? tAnswers[item.id] !== undefined : answers[item.id] !== undefined) && recorded.current.has(item.id));
        if (!rows.length) return;
        const correct = rows.filter((item) => {
            const list = (item as unknown as { answers?: number[] }).answers;
            const mrq = Array.isArray(list) && list.length > 1;
            const chosenIndex = answers[item.id];
            if (item.training) return gradeTraining(item as Question, tAnswers[item.id]);
            return mrq ? chosenIndex === (list || []).reduce((m, i) => m | (1 << i), 0) : chosenIndex === item.answer;
        }).length;
        setAward(finishLesson({ bankId, lessonKey: progressKey(), answered: rows.length, correct, masteryBadge: !trainingMode }));
    };

    const next = () => {
        recordCurrent();
        if (pos + 1 >= queue.length) {
            finishSession();
            go('done');
            return;
        }
        setPos(pos + 1);
        setPicked(pickedAt(pos + 1));
    };

    const prev = () => {
        if (pos === 0) return;
        recordCurrent();
        setPos(pos - 1);
        setPicked(pickedAt(pos - 1));
    };

    const currentPaper = mode === 'paper' ? loadedPaper : undefined;

    return <QuizScreen
        queue={queue}
        mode={mode}
        pos={pos}
        chosen={chosen}
        picked={picked}
        onHome={goHome}
        onBack={() => go('subject')}
        onAnswer={answer}
        trainingValue={q ? tAnswers[q.id] : undefined}
        onTrainingAnswer={(value) => { if (q) setTAnswers({ ...tAnswers, [q.id]: value }); }}
        onPrev={prev}
        onNext={next}
        deadline={deadline}
        onTimeUp={() => { finishSession(); setTimedOut(true); go('done'); }}
        draftScope={mode === 'paper' ? paperId : bankId}
        timeSource={mode === 'paper' && currentPaper ? paperTime(currentPaper).source : undefined}
        documentText={mode === 'paper' && currentPaper ? (currentPaper.document ?? undefined) : undefined}
        onClearSession={startFreshSession}
        restored={sessionRestored}
        paperListening={currentPaper ? listeningScriptOf(currentPaper.teacherScript) : undefined}
    />;
}
