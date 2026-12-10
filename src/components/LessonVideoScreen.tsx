// خطوة الفيديو في أول الدرس: مشغّل الدرايف فوق، وبعده زرار يبدأ الأسئلة.
import { useEffect, useRef, useState } from 'react';
import { PageShell } from './PageShell';
import { SiteHead } from './SiteHead';
import { drivePreviewUrl, driveViewUrl, type LessonVideo } from '../data/videos';

export function LessonVideoScreen({ video, lessonName, onStart, onHome, onBack }: {
    video: LessonVideo;
    lessonName: string;
    onStart: () => void;
    onHome: () => void;
    onBack: () => void;
}) {
    const stageRef = useRef<HTMLDivElement>(null);
    const [isFull, setIsFull] = useState(false);

    useEffect(() => {
        const onChange = () => setIsFull(Boolean(document.fullscreenElement));
        document.addEventListener('fullscreenchange', onChange);
        document.addEventListener('webkitfullscreenchange', onChange);
        return () => {
            document.removeEventListener('fullscreenchange', onChange);
            document.removeEventListener('webkitfullscreenchange', onChange);
        };
    }, []);

    const toggleFullscreen = async () => {
        const stage = stageRef.current;
        if (!stage) return;
        try {
            if (document.fullscreenElement) {
                await document.exitFullscreen();
                return;
            }
            const request = stage.requestFullscreen
                || (stage as unknown as { webkitRequestFullscreen?: () => Promise<void> }).webkitRequestFullscreen;
            if (request) await request.call(stage);
        } catch {
            // المتصفح رفض التكبير: المشغّل نفسه فيه زرار تكبير جواه.
        }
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
                            className="lv-fs"
                            onClick={toggleFullscreen}
                            aria-label={isFull ? 'تصغير الفيديو' : 'تكبير الفيديو'}
                        >{isFull ? 'تصغير' : 'تكبير'}</button>
                    </div>
                    {video.driveId && <p className="lv-alt">
                        المشغّل مش شغال؟ <a href={driveViewUrl(video.driveId)} target="_blank" rel="noreferrer">افتح الفيديو في تاب جديد</a>
                    </p>}
                    <p className="lv-note">اتفرّج على الدرس الأول، وبعد كده حل أسئلته، وفي آخر الدرس امتحان قصير.</p>
                    <button type="button" className="lv-start" onClick={onStart}>يلا نحل أسئلة الدرس</button>
                </section>
            </div>
        </div>
    </PageShell>;
}
