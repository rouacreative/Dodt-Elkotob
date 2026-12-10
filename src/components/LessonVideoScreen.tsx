// خطوة الفيديو في أول الدرس: كارت الدرس → نافذة فيديو فوق الصفحة (زي منصة رؤى).
import { useEffect, useRef, useState } from 'react';
import { PageShell } from './PageShell';
import { SiteHead } from './SiteHead';
import { drivePreviewUrl, driveThumbUrl, driveViewUrl, type LessonVideo } from '../data/videos';

const fmt = (seconds: number): string => {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
};

export function LessonVideoScreen({ video, lessonName, onStart, onHome, onBack }: {
    video: LessonVideo;
    lessonName: string;
    onStart: () => void;
    onHome: () => void;
    onBack: () => void;
}) {
    const [open, setOpen] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [failed, setFailed] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    const title = video.title || lessonName;
    // درايف مش بيدعم التشغيل المباشر في <video> (بيتمرّد على CORS، فبنستخدم الـiframe).
    // التحكم المخصص (±١٠ ثانية) بيشتغل بس على فيديو مستضاف عندنا (src).
    const streamUrl = video.src || null;
    const poster = video.poster || (video.driveId ? driveThumbUrl(video.driveId, 720) : undefined);
    const fallbackUrl = video.driveId ? driveViewUrl(video.driveId) : video.src || null;

    // قفل تمرير الصفحة ورا النافذة + الهروب بيقفل.
    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
        document.addEventListener('keydown', onKey);
        return () => {
            document.body.style.overflow = prev;
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const seekBy = (delta: number) => {
        const el = videoRef.current;
        if (!el) return;
        el.currentTime = Math.max(0, Math.min((el.duration || 0), el.currentTime + delta));
        setTime(el.currentTime);
    };

    const togglePlay = () => {
        const el = videoRef.current;
        if (!el) return;
        if (el.paused) void el.play().catch(() => {});
        else el.pause();
    };

    const close = () => {
        const el = videoRef.current;
        if (el) el.pause();
        setOpen(false);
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
                    <h1 className="lv-h">{title}</h1>

                    <button type="button" className={`lv-card${video.portrait ? ' is-portrait' : ''}`} onClick={() => setOpen(true)}>
                        <span className="lv-card-media">
                            {poster ? <img src={poster} alt="" loading="lazy" /> : null}
                            <span className="lv-card-play" aria-hidden="true" />
                        </span>
                        <span className="lv-card-body">
                            <span className="lv-card-badge">فيديو الدرس</span>
                            <span className="lv-card-title">{title}</span>
                            <span className="lv-card-sub">اتفرّج قبل ما تحل الأسئلة</span>
                        </span>
                    </button>

                    <p className="lv-note">اتفرّج على الدرس الأول، وبعد كده حل أسئلته، وفي آخر الدرس امتحان قصير.</p>
                    <button type="button" className="lv-start" onClick={onStart}>يلا نحل أسئلة الدرس</button>
                </section>
            </div>
        </div>

        {open && <div className="lv-modal" role="dialog" aria-modal="true" aria-label={title}>
            <button type="button" className="lv-modal-close" onClick={close} aria-label="إغلاق">×</button>
            {streamUrl && !failed
                ? <video
                    ref={videoRef}
                    className="lv-modal-video"
                    src={streamUrl}
                    poster={poster}
                    playsInline
                    preload="metadata"
                    onPlay={() => setPlaying(true)}
                    onPause={() => setPlaying(false)}
                    onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    onError={() => setFailed(true)}
                />
                : video.driveId
                    ? <iframe
                        className="lv-modal-frame"
                        src={drivePreviewUrl(video.driveId)}
                        title={title}
                        allow="autoplay; fullscreen; encrypted-media"
                        allowFullScreen
                    />
                    : null}

            {streamUrl && !failed && <div className="lv-modal-bar">
                <input
                    className="lv-modal-seek"
                    type="range"
                    min={0}
                    max={Math.max(1, Math.floor(duration))}
                    value={Math.floor(time)}
                    onChange={(e) => {
                        const el = videoRef.current;
                        const v = Number(e.target.value);
                        if (el) el.currentTime = v;
                        setTime(v);
                    }}
                    aria-label="شريط التقدم"
                />
                <div className="lv-modal-row">
                    <button type="button" className="lv-modal-btn lv-back10" onClick={() => seekBy(-10)} aria-label="رجوع ١٠ ثوان">−١٠</button>
                    <button type="button" className="lv-modal-btn lv-play" onClick={togglePlay} aria-label={playing ? 'إيقاف' : 'تشغيل'}>{playing ? '❚❚' : '▶'}</button>
                    <button type="button" className="lv-modal-btn lv-fwd10" onClick={() => seekBy(10)} aria-label="تقديم ١٠ ثوان">+١٠</button>
                </div>
                <div className="lv-modal-time">{fmt(time)} / {fmt(duration)}</div>
            </div>}

            <div className="lv-modal-foot">
                <span className="lv-modal-title">{title}</span>
                {fallbackUrl && <a className="lv-modal-alt" href={fallbackUrl} target="_blank" rel="noreferrer">فتح في درايف</a>}
            </div>
        </div>}
    </PageShell>;
}
