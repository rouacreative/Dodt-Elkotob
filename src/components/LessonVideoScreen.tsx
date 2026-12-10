// خطوة الفيديو في أول الدرس: مشغّل الدرايف فوق، وبعده زرار يبدأ الأسئلة.
import { useEffect, useRef, useState } from 'react';
import { PageShell } from './PageShell';
import { SiteHead } from './SiteHead';
import { drivePreviewUrl, driveViewUrl, type LessonVideo } from '../data/videos';

// التكبير: iOS Safari مش بيدعم fullscreen على عنصر عادي، فبنلف على سلسلة احتياطية.
type FsCapable = HTMLElement & {
    webkitRequestFullscreen?: () => Promise<void> | void;
    webkitEnterFullscreen?: () => Promise<void> | void;
    msRequestFullscreen?: () => Promise<void> | void;
};
type FsDocument = Document & {
    webkitFullscreenElement?: Element | null;
    webkitFullscreenEnabled?: boolean;
    webkitExitFullscreen?: () => Promise<void> | void;
    msFullscreenElement?: Element | null;
};

const currentFullscreenElement = (): Element | null => {
    const d = document as FsDocument;
    return d.fullscreenElement || d.webkitFullscreenElement || d.msFullscreenElement || null;
};

// هل المتصفح بيدعم تكبير عنصر أصلاً؟ على آيفون الجواب لا، فبنروح على التاب الجديد على طول.
const elementFullscreenEnabled = (): boolean => {
    const d = document as FsDocument;
    if (d.fullscreenEnabled === false) return false;
    if (d.webkitFullscreenEnabled === false) return false;
    if (d.fullscreenEnabled || d.webkitFullscreenEnabled) return true;
    const probe = document.createElement('div') as FsCapable;
    return typeof probe.requestFullscreen === 'function' || typeof probe.webkitRequestFullscreen === 'function';
};

const requestOn = (el: FsCapable | null): boolean => {
    if (!el) return false;
    const request = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
    if (typeof request !== 'function') return false;
    try {
        const result = request.call(el);
        if (result && typeof (result as Promise<void>).catch === 'function') {
            (result as Promise<void>).catch(() => { /* المتصفح رفض: الحل في اللينك الاحتياطي */ });
        }
        return true;
    } catch {
        return false;
    }
};

export function LessonVideoScreen({ video, lessonName, onStart, onHome, onBack }: {
    video: LessonVideo;
    lessonName: string;
    onStart: () => void;
    onHome: () => void;
    onBack: () => void;
}) {
    const stageRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLIFrameElement>(null);
    const [isFull, setIsFull] = useState(false);
    // آيفون/سفاري: مفيش fullscreen على عنصر، فالزرار بيفتح تاب جديد على طول.
    const [canElementFs, setCanElementFs] = useState<boolean>(() => (typeof document === 'undefined' ? true : elementFullscreenEnabled()));
    const fallbackUrl = video.driveId ? driveViewUrl(video.driveId) : video.src || null;

    useEffect(() => {
        setCanElementFs(elementFullscreenEnabled());
        const onChange = () => setIsFull(Boolean(currentFullscreenElement()));
        document.addEventListener('fullscreenchange', onChange);
        document.addEventListener('webkitfullscreenchange', onChange);
        return () => {
            document.removeEventListener('fullscreenchange', onChange);
            document.removeEventListener('webkitfullscreenchange', onChange);
        };
    }, []);

    const toggleFullscreen = () => {
        // 1) لو إحنا في fullscreen خلاص → اخرج.
        if (currentFullscreenElement()) {
            const d = document as FsDocument;
            const exit = d.exitFullscreen || d.webkitExitFullscreen;
            if (exit) {
                try { void exit.call(document); } catch { /* تجاهل */ }
            }
            return;
        }
        // 2) جرّب الحاوية، وبعدها الـiframe نفسه.
        if (canElementFs) {
            if (requestOn(stageRef.current as FsCapable | null)) return;
            if (requestOn(frameRef.current as unknown as FsCapable | null)) return;
        }
        // 3) آيفون أو متصفح رافض: افتح الفيديو في تاب جديد (زرار درايف جواه بيكبّر عادي).
        if (fallbackUrl) window.open(fallbackUrl, '_blank', 'noopener');
    };

    return <PageShell>
        <div className="bwq-shell bwq-lesson-video">
            <SiteHead onHome={onHome} />
            <div className="ex-wrap">
                <div className="ex-top">
                    <button type="button" className="bwq-back-sm" onClick={onBack}>رجوع</button>
                    <span className="ex-top-t">{lessonName}</span>
                </div>
                <section className="lv-wrap">
                    <h1 className="lv-h">{video.title || lessonName}</h1>
                    <div className={`lv-stage${video.portrait ? ' is-portrait' : ''}`} ref={stageRef}>
                        <div className="lv-frame">
                            {video.src
                                ? <video
                                    className="lv-player"
                                    src={video.src}
                                    poster={video.poster}
                                    controls
                                    playsInline
                                    preload="metadata"
                                    controlsList="nodownload"
                                    onContextMenu={(event) => event.preventDefault()}
                                >متصفحك مش بيدعم تشغيل الفيديو.</video>
                                : video.driveId
                                    ? <iframe
                                        ref={frameRef}
                                        src={drivePreviewUrl(video.driveId)}
                                        title={video.title || lessonName}
                                        allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                                        allowFullScreen
                                        loading="lazy"
                                    />
                                    : null}
                        </div>
                        <button
                            type="button"
                            className={`lv-fs${canElementFs ? '' : ' is-open'}`}
                            onClick={toggleFullscreen}
                            aria-label={isFull ? 'تصغير الفيديو' : (canElementFs ? 'تكبير الفيديو' : 'تشغيل الفيديو على الشاشة الكاملة')}
                        >{isFull ? 'تصغير' : (canElementFs ? 'تكبير' : 'شغّل على الشاشة الكاملة')}</button>
                    </div>
                    {fallbackUrl && <div className="lv-tools">
                        <a className="lv-open" href={fallbackUrl} target="_blank" rel="noreferrer">فتح في درايف</a>
                    </div>}
                    <p className="lv-note">اتفرّج على الدرس الأول، وبعد كده حل أسئلته، وفي آخر الدرس امتحان قصير.</p>
                    <button type="button" className="lv-start" onClick={onStart}>يلا نحل أسئلة الدرس</button>
                </section>
            </div>
        </div>
    </PageShell>;
}
