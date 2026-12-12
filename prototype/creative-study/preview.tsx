import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowUpLeft, Play } from 'lucide-react';
import '../../src/styles/tokens.css';
import './preview.css';
import { banks } from '../../src/data/banks';
import { bank } from '../../src/data/banks/bio3s-t1';
import { ar } from '../../src/lib/text';
import logo from '../../src/assets/photos/logo.jpg';
import still from './lesson.jpg';

const bold = location.search === '?b';
const amount = ar(banks.filter(b => b.kind !== 'predictions').reduce((sum,b) => sum + b.total, 0));
const sample = bank.questions.find(q => q.id === 'bio3s-t1-u1-u1-fb1787e4.json-1')!;
function Head() { return <header><a href="/" className="brand"><img src={logo} alt=""/><span>دودة الكتب</span></a><a className="login" href="/teacher">دخول <ArrowUpLeft size={15} aria-hidden="true"/></a></header>; }
function Start() { return <a className="start" href="/start">ابدأ التدريب <ArrowLeft size={21} aria-hidden="true"/></a>; }
function Lesson() { return <a className="lesson" href="https://drive.google.com/file/d/1hay6A5QzmOvwPYdjHVircwZ3exVzveF8/view" aria-label="شاهد درس مقاييس التشتت"><span className="still"><img src={still} alt="لقطة من الدرس: مخطط ساعات نوم أحمد"/><i><Play size={15} fill="currentColor" aria-hidden="true"/></i></span><span className="lessontext"><small>فيديو درس · رياضيات</small><strong>مقاييس التشتت</strong><span>شاهد الدرس <ArrowUpLeft size={13} aria-hidden="true"/></span></span></a>; }
function Question() { return <div className="question"><div className="qmeta"><span>من بنك الأسئلة · الأحياء</span><span>ص {sample.page}</span></div><h2>{sample.text}</h2><ol>{sample.options.map((o,i)=><li key={o}><span>{'أبجد'[i]}</span>{o}</li>)}</ol></div>; }
function Paper() { return <><div className="paper-hero"><div className="paper-tab">فَصْل المراجعة</div><h1>الكتاب مفتوح.<br/><em>دورك تحلّ.</em></h1><p>أسئلة على منهج الوزارة، وتصحيح وشرح بعد كل إجابة.</p><div className="paper-bottom"><div className="book" aria-hidden="true"><img src={logo} alt=""/><b>دفتر<br/>التدريب</b><small>دودة الكتب</small></div><div className="paper-action"><b><bdi>{amount}</bdi></b><span>سؤال على المنهج</span><Start/></div></div></div><section className="paper-next"><Question/><Lesson/></section></>; }
function Poster() { return <><div className="poster-hero"><p className="edition">دودة الكتب <span/> تدريب على منهج الوزارة</p><h1>الكتاب مفتوح.<br/><em>دورك تحلّ.</em></h1><div className="number"><bdi>{amount}</bdi><span>سؤال على المنهج</span></div><div className="poster-bottom"><p>أسئلة على منهج الوزارة، وتصحيح وشرح بعد كل إجابة.</p><Start/></div></div><section className="poster-next"><Lesson/><Question/></section></>; }
createRoot(document.getElementById('root')!).render(<main className={bold?'poster':'paper'}><Head/>{bold?<Poster/>:<Paper/>}</main>);
