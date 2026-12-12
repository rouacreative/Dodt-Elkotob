import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowLeft, ArrowUpLeft, Play } from 'lucide-react';
import '../../src/styles/tokens.css';
import './preview.css';
import { banks } from '../../src/data/banks';
import { bank } from '../../src/data/banks/bio3s-t1';
import { ar } from '../../src/lib/text';
import logo from '../../src/assets/photos/logo.jpg';
import poster from './lesson.jpg';

const total = banks.filter(b => b.kind !== 'predictions').reduce((sum,b) => sum+b.total,0);
const sample = bank.questions.find(q => q.id === 'bio3s-t1-u1-u1-fb1787e4.json-1')!;
const reduceQuery = matchMedia('(prefers-reduced-motion: reduce)');
const lessonUrl='https://drive.google.com/file/d/1hay6A5QzmOvwPYdjHVircwZ3exVzveF8/view';
function App(){
  const [reduce,setReduce]=useState(reduceQuery.matches);
  const [playing,setPlaying]=useState(!reduceQuery.matches);
  const hero=useRef<HTMLElement>(null), reel=useRef<HTMLVideoElement>(null), ink=useRef<HTMLDivElement>(null), sheet=useRef<HTMLElement>(null);
  const metric=useRef<HTMLElement>(null), count=useRef<HTMLElement>(null), button=useRef<HTMLAnchorElement>(null);
  const pointer=useRef({x:0,y:0,dx:0,dy:0,vx:0,vy:0,frame:0});
  useEffect(()=>{const onChange=(e:MediaQueryListEvent)=>{setReduce(e.matches);setPlaying(!e.matches);};reduceQuery.addEventListener('change',onChange);return()=>reduceQuery.removeEventListener('change',onChange);},[]);
  useEffect(()=>{const v=reel.current;if(!v)return;if(!playing||reduce)v.pause();else v.play().catch(()=>setPlaying(false));},[playing,reduce]);
  useEffect(()=>{
    const p=pointer.current; let frame=0, numberAnimation=0, observer:IntersectionObserver|undefined;
    const motion=()=>{frame=0; const h=hero.current?.offsetHeight||800;const y=window.scrollY; const lift=Math.min(h,y);
      if(reel.current)reel.current.style.transform=`translate3d(0,${Math.round(lift*.35)}px,0) scale(1.09)`;
      if(ink.current)ink.current.style.transform=`translate3d(0,${Math.round(Math.min(35,lift*.11))}px,0)`;
      if(sheet.current){const relative=sheet.current.getBoundingClientRect().top;sheet.current.style.setProperty('--card-y',`${Math.round(Math.max(-15,Math.min(32,(relative-innerHeight*.48)*.065)))}px`);}
    };
    const next=()=>{if(!frame)frame=requestAnimationFrame(motion);};
    if(reduce){ if(count.current)count.current.textContent=ar(total); for(const node of [reel.current,ink.current,sheet.current]){node?.style.removeProperty('transform');node?.style.removeProperty('--card-y');}button.current?.style.removeProperty('transform');return; }
    window.addEventListener('scroll',next,{passive:true});window.addEventListener('resize',next);next();
    if(metric.current&&count.current){ observer=new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)return;observer?.disconnect();const start=performance.now();const step=(now:number)=>{const t=Math.min(1,(now-start)/960);if(count.current)count.current.textContent=ar(Math.round(total*(1-Math.pow(1-t,3))));if(t<1)numberAnimation=requestAnimationFrame(step);};numberAnimation=requestAnimationFrame(step);},{threshold:.46});observer.observe(metric.current); }
    return()=>{window.removeEventListener('scroll',next);window.removeEventListener('resize',next);observer?.disconnect();cancelAnimationFrame(frame);cancelAnimationFrame(numberAnimation);cancelAnimationFrame(p.frame);p.frame=0;};
  },[reduce]);
  const spring=()=>{const p=pointer.current;if(p.frame)return;const move=()=>{p.vx=(p.vx+(p.dx-p.x)*.14)*.72;p.vy=(p.vy+(p.dy-p.y)*.14)*.72;p.x+=p.vx;p.y+=p.vy;button.current?.style.setProperty('transform',`translate3d(${p.x}px,${p.y}px,0)`);if(Math.abs(p.dx-p.x)+Math.abs(p.dy-p.y)+Math.abs(p.vx)+Math.abs(p.vy)>.07)p.frame=requestAnimationFrame(move);else p.frame=0;};p.frame=requestAnimationFrame(move);};
  const magnet=(e:PointerEvent<HTMLDivElement>)=>{if(reduce||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();const p=pointer.current;p.dx=Math.min(8,Math.max(-8,(e.clientX-r.left-r.width/2)*.13));p.dy=Math.min(6,Math.max(-6,(e.clientY-r.top-r.height/2)*.2));spring();};
  return <main>
  <section ref={hero} className="hero" aria-labelledby="hero-title">
    <div className="screen" aria-hidden="true"><div className="poster" style={{backgroundImage:`url(${poster})`}}/>{!reduce&&<video className="background" ref={reel} src="./lesson-local.mp4" poster={poster} muted loop playsInline autoPlay preload="metadata"/>}</div>
    <div className="scrim" aria-hidden="true"/>
    <header><a className="brand" href="/"><img src={logo} alt="" width="38" height="38"/><span>دودة الكتب</span></a><a className="login" href="/teacher">دخول</a></header>
    <div ref={ink} className="hero-ink">
      <p className="tag"><i aria-hidden="true"/> تدريب على منهج الوزارة</p>
      <h1 id="hero-title" aria-label="الكتاب مفتوح. دورك تحلّ.">
        <span className="line" aria-hidden="true">{['الكتاب','مفتوح.'].map((w,i)=><span className="mask" key={w}><span style={{'--i':i} as React.CSSProperties}>{w}</span></span>)}</span>
        <span className="line accent" aria-hidden="true">{['دورك','تحلّ.'].map((w,i)=><span className="mask" key={w}><span style={{'--i':i+2} as React.CSSProperties}>{w}</span></span>)}</span>
      </h1>
      <p className="lead">أسئلة على المنهج. تصحيح وشرح بعد كل إجابة.</p>
      <div className="magnet" onPointerMove={magnet} onPointerLeave={()=>{if(reduce)return;pointer.current.dx=0;pointer.current.dy=0;spring();}}><a ref={button} className="start" href="/start" onPointerDown={e=>{if(!reduce){const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--tap-x',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--tap-y',`${e.clientY-r.top}px`);}}}><span>ابدأ التدريب</span><ArrowLeft size={22} aria-hidden="true"/></a></div>
    </div>
    <div className="credit"><a href={lessonUrl}>من درس مقاييس التشتت <ArrowUpLeft size={14} aria-hidden="true"/></a>{!reduce&&<button type="button" onClick={()=>setPlaying(x=>!x)}>{playing?'إيقاف الخلفية':'تشغيل الخلفية'}</button>}</div>
  </section>
  <section className="metric" ref={metric}><p><ArrowDown size={15} aria-hidden="true"/> بنك الأسئلة</p><strong aria-hidden="true" ref={count}>{ar(reduce?total:0)}</strong><h2><span className="sr">{ar(total)} </span>سؤال على المنهج</h2></section>
  <section ref={sheet} className="sheet-zone"><article className="sheet"><div className="qmeta"><span>من بنك الأسئلة · الأحياء</span><span>ص {sample.page}</span></div><h2>{sample.text}</h2><ol>{sample.options.map((o,i)=><li key={o}><span>{'أبجد'[i]}</span>{o}</li>)}</ol></article></section>
  <footer><img src={logo} alt="" width="36" height="36"/><span>دودة الكتب</span><a href="/start">ابدأ التدريب <ArrowLeft size={17} aria-hidden="true"/></a></footer>
  </main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
