// خطوة الفيديو في أول الدرس: فيديو الدرس فوق، وبعده زرار يبدأ الأسئلة.
import { PageShell } from './PageShell';
import { SiteHead } from './SiteHead';
import { drivePreviewUrl, type LessonVideo } from '../data/videos';

export function LessonVideoScreen({ video, lessonName, onStart, onHome, onBack }: {
    video: LessonVideo;
    lessonName: string;
    onStart: () => void;
    onHome: () => void;
    onBack: () => void;
}) {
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
                            ? <div className="lv-frame">
                                <iframe
                                    src={drivePreviewUrl(video.driveId)}
                                    title={video.title || lessonName}
                                    allow="autoplay; fullscreen"
                                    allowFullScreen
                                    loading="lazy"
                                />
                            </div>
                            : null}
                    <p className="lv-note">اتفرّج على الدرس الأول، وبعد كده حل أسئلته، وفي آخر الدرس امتحان قصير.</p>
                    <button type="button" className="lv-start" onClick={onStart}>يلا نحل أسئلة الدرس</button>
                </section>
            </div>
        </div>
    </PageShell>;
}
