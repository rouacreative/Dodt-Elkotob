import { useEffect, useState } from 'react';
import { STAGES } from './data/curriculum';
import { banks } from './data/banks';
import { PAPERS, MODEL_IMAGES } from './data/papers';
import { prepare, paperQuestions, questionsForLesson, paperMinutes } from './lib/quiz';
import type { QuizQ } from './lib/quiz';
import { HomeScreen } from './screens/HomeScreen';
import { StageScreen } from './screens/StageScreen';
import { YearScreen } from './screens/YearScreen';
import { SubjectScreen } from './screens/SubjectScreen';
import type { SubjectTab } from './screens/SubjectScreen';
import { BooksScreen } from './screens/BooksScreen';
import { QuizScreen } from './screens/QuizScreen';
import { DoneScreen, PaperDoneScreen } from './screens/DoneScreen';

type Screen = 'home' | 'stage' | 'year' | 'subject' | 'quiz' | 'done' | 'books';
type Mode = 'study' | 'exam' | 'paper';

export function App() {
    const [screen, setScreen] = useState<Screen>('home');
    const [stageId, setStageId] = useState(STAGES[0].id);
    const [yearId, setYearId] = useState(STAGES[0].years[0].id);
    const [subjectId, setSubjectId] = useState('');
    const [subjectTab, setSubjectTab] = useState<SubjectTab>('lessons');
    const [bankId, setBankId] = useState('');
    const [lesson, setLesson] = useState<string | null>(null);
    const [deadline, setDeadline] = useState<number | undefined>(undefined);
    const [mode, setMode] = useState<Mode>('study');
    const [paperId, setPaperId] = useState('');
    const [queue, setQueue] = useState<QuizQ[]>([]);
    const [answers, setAnswers] = useState<Record<string, number>>({});
    const [pos, setPos] = useState(0);
    const [picked, setPicked] = useState<number | null>(null);

    const stage = STAGES.filter((s) => s.id === stageId)[0] || STAGES[0];
    const year = stage.years.filter((y) => y.id === yearId)[0] || stage.years[0];
    // مادة ليها نماذج وزارة بس (من غير كارت منهج) بيفضل ليها صفحة.
    const subject = year.subjects.filter((s) => s.id === subjectId)[0]
        || (subjectId ? ({ id: subjectId, name: subjectId, resources: [] } as typeof year.subjects[number]) : undefined);

    const go = (next: Screen) => {
        setScreen(next);
        window.scrollTo(0, 0);
    };

    // كل شاشة جديدة لازم تبدأ من فوق، وإلا الشاشة اللي قبلها بتسيب الصفحة متزحلقة
    // والهيدر بيلزق في المحتوى على الموبايل.
    useEffect(() => {
        const top = () => window.scrollTo(0, 0);
        top();
        const t1 = window.setTimeout(top, 120);
        const t2 = window.setTimeout(top, 400);
        return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
    }, [screen, paperId, pos]);

    // لينكات مباشرة: #books لصفحة الكتب، و#books/sec-3 لكتب صف معيّن.
    useEffect(() => {
        const hash = window.location.hash.replace(/^#/, '');
        if (hash.startsWith('paper/')) {
            const pid = hash.split('/')[1];
            if (PAPERS.some((pp) => pp.id === pid)) startPaper(pid);
            return;
        }
        // #year/<yearId> لصفحة الصف
        if (hash.startsWith('year/')) {
            const y = hash.split('/')[1];
            const st = STAGES.filter((x) => x.years.some((yy) => yy.id === y))[0];
            if (st) { setStageId(st.id); setYearId(y); setScreen('year'); }
            return;
        }
        // #subject/<yearId>/<subjectId> و#subject/<yearId>/<subjectId>/exams
        if (hash.startsWith('subject/')) {
            const parts = hash.split('/');
            const y = parts[1];
            const sub = parts[2] ? decodeURIComponent(parts[2]) : '';
            const wantedTab = parts[3];
            const st = STAGES.filter((x) => x.years.some((yy) => yy.id === y))[0];
            if (st && sub) {
                setStageId(st.id);
                setYearId(y);
                setSubjectId(sub);
                if (wantedTab === 'exams' || wantedTab === 'books' || wantedTab === 'lessons') setSubjectTab(wantedTab);
                setScreen('subject');
            }
            return;
        }
        if (!hash.startsWith('books')) return;
        const wanted = hash.split('/')[1];
        if (wanted && STAGES.some((st) => st.years.some((y) => y.id === wanted))) {
            const st = STAGES.filter((x) => x.years.some((y) => y.id === wanted))[0];
            setStageId(st.id);
            setYearId(wanted);
        } else {
            setYearId('');
        }
        setScreen('books');
    }, []);

    const openStage = (id: string) => { setStageId(id); go('stage'); };
    const openYear = (id: string) => { setYearId(id); go('year'); };
    // التاب الافتراضى: الدروس لو فيه بنك أسئلة، وإلا نماذج الامتحانات لو المادة ليها نماذج بس.
    const openSubject = (id: string, wanted?: SubjectTab) => {
        const target = year.subjects.filter((s) => s.id === id)[0];
        const hasBank = !!(target && target.bankId);
        const hasPapers = PAPERS.some((p) => p.year === year.id && p.subject === (target ? target.name : id));
        setSubjectId(id);
        setSubjectTab(wanted || (hasBank ? 'lessons' : hasPapers ? 'exams' : 'lessons'));
        go('subject');
    };

    const goHome = () => {
        setAnswers({});
        setPicked(null);
        go('home');
    };

    const start = (nextMode: 'study' | 'exam', id?: string, key: string | null = null, minutes = 10) => {
        const target = banks.filter((b) => b.id === (id || bankId))[0];
        if (!target) return;
        setBankId(target.id);
        setLesson(key);
        setMode(nextMode);
        const pool = questionsForLesson(target.questions, key);
        const size = nextMode === 'exam' ? Math.min(pool.length, minutes >= 30 ? 30 : 10) : undefined;
        setQueue(prepare(pool, size));
        setDeadline(nextMode === 'exam' ? Date.now() + minutes * 60 * 1000 : undefined);
        setAnswers({});
        setPos(0);
        setPicked(null);
        go('quiz');
    };

    const subjectPapers = year ? PAPERS.filter((p) => p.subject === (subject ? subject.name : '') && p.year === year.id) : [];

    const startPaper = (id: string) => {
        const paper = PAPERS.filter((p) => p.id === id)[0];
        if (!paper) return;
        setPaperId(paper.id);
        setMode('paper');
        setQueue(paperQuestions(paper, MODEL_IMAGES));
        setDeadline(Date.now() + paperMinutes(paper) * 60 * 1000);
        setAnswers({});
        setPos(0);
        setPicked(null);
        go('quiz');
    };

    if (screen === 'books') {
        return <BooksScreen onHome={goHome} onBack={() => go('home')} year={yearId ? year : undefined} />;
    }

    if (screen === 'home') {
        return <HomeScreen onStage={openStage} onBooks={() => { setYearId(''); go('books'); }} />;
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
            yearName={year.name}
            subjectPapers={subjectPapers}
            onHome={goHome}
            onBack={() => go('year')}
            bank={subject && subject.bankId ? banks.filter((b) => b.id === subject.bankId)[0] : undefined}
            onStudy={(key) => subject && subject.bankId ? start('study', subject.bankId, key) : undefined}
            onExam={(key) => subject && subject.bankId ? start('exam', subject.bankId, key, 10) : undefined}
            onFullExam={() => subject && subject.bankId ? start('exam', subject.bankId, null, 30) : undefined}
            onPaper={startPaper}
            tab={subjectTab}
            onTab={setSubjectTab}
            onBooks={() => go('books')}
        />;
    }

    if (screen === 'done' && mode === 'paper') {
        const paper = PAPERS.filter((p) => p.id === paperId)[0];
        return <PaperDoneScreen
            queue={queue}
            answers={answers}
            paper={paper}
            onHome={goHome}
            onBack={() => go('subject')}
            onRetry={() => startPaper(paperId)}
        />;
    }

    if (screen === 'done') {
        return <DoneScreen
            queue={queue}
            answers={answers}
            onHome={goHome}
            onBack={() => go('subject')}
            onRetry={() => start(mode === 'exam' ? 'exam' : 'study', bankId, lesson)}
        />;
    }

    const q = queue[pos];
    const chosen = answers[q.id];

    const answer = (index: number) => {
        if (mode !== 'exam' && picked !== null) return;
        setAnswers({ ...answers, [q.id]: index });
        if (mode !== 'exam') setPicked(index);
    };

    // لما الطالب يرجع لسؤال جاوب عليه قبل كده، بنعرض إجابته اللي اختارها ونتيجتها زي ما هي.
    const pickedAt = (index: number) => {
        const value = answers[queue[index].id];
        return value === undefined ? null : value;
    };

    const next = () => {
        if (pos + 1 >= queue.length) {
            go('done');
            return;
        }
        setPos(pos + 1);
        setPicked(pickedAt(pos + 1));
    };

    const prev = () => {
        if (pos === 0) return;
        setPos(pos - 1);
        setPicked(pickedAt(pos - 1));
    };

    return <QuizScreen
        queue={queue}
        mode={mode}
        pos={pos}
        chosen={chosen}
        picked={picked}
        onHome={goHome}
        onBack={() => go('subject')}
        onAnswer={answer}
        onPrev={prev}
        onNext={next}
        deadline={deadline}
        onTimeUp={() => go('done')}
    />;
}
