// صور مؤقتة للكورسات والمدرسين التجريبيين: SVG بيتولد هنا بدل صور حقيقية.
// كلها بيانات تجريبية بتتشال لما المحتوى الحقيقي يدخل.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const covers = path.join(root, 'public/demo/covers');
const teachers = path.join(root, 'public/demo/teachers');
fs.mkdirSync(covers, { recursive: true });
fs.mkdirSync(teachers, { recursive: true });

const NAVY = '#0F1B3D';
const GOLD = '#C9A227';
const CREAM = '#FAF7F0';

const palettes = [
    ['#0F1B3D', '#1E3A6E'],
    ['#12294F', '#2A5A7C'],
    ['#1A2340', '#3C2F6B'],
    ['#0F2A28', '#1F5A4E'],
    ['#2A1A2E', '#5A2A44'],
];

// غلاف الكورس: تدرّج كحلي + دوائر خفيفة + شريط ذهبي. من غير نص عربي،
// عشان الخط جوه SVG مش مضمون على كل جهاز.
function cover(i) {
    const [a, b] = palettes[i % palettes.length];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400" role="img" aria-label="غلاف كورس تجريبي">
  <defs>
    <linearGradient id="g${i}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/>
      <stop offset="1" stop-color="${b}"/>
    </linearGradient>
  </defs>
  <rect width="640" height="400" fill="url(#g${i})"/>
  <g fill="none" stroke="${GOLD}" stroke-opacity=".22" stroke-width="2">
    <circle cx="520" cy="70" r="120"/>
    <circle cx="520" cy="70" r="80"/>
    <circle cx="90" cy="360" r="140"/>
  </g>
  <g fill="${CREAM}" fill-opacity=".06">
    <rect x="0" y="300" width="640" height="100"/>
  </g>
  <rect x="0" y="0" width="640" height="10" fill="${GOLD}" fill-opacity=".85"/>
  <rect x="440" y="320" width="160" height="44" rx="22" fill="${GOLD}" fill-opacity=".9"/>
</svg>`;
}

// صورة المدرس: ظل رأس وكتفين على خلفية دائرية — بديل محترم لصورة شخص حقيقي.
function avatar(i) {
    const [a, b] = palettes[i % palettes.length];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="صورة مدرس تجريبية">
  <defs>
    <linearGradient id="a${i}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/>
      <stop offset="1" stop-color="${b}"/>
    </linearGradient>
  </defs>
  <circle cx="80" cy="80" r="80" fill="url(#a${i})"/>
  <circle cx="80" cy="62" r="26" fill="${CREAM}" fill-opacity=".92"/>
  <path d="M26 152c6-32 28-48 54-48s48 16 54 48z" fill="${CREAM}" fill-opacity=".92"/>
</svg>`;
}

const courses = ['arabic-sec3', 'biology-sec3', 'chemistry-sec3', 'english-prep3', 'math-primary2'];
courses.forEach((slug, i) => fs.writeFileSync(path.join(covers, `${slug}.svg`), cover(i)));

const people = ['mahmoud', 'sara', 'noha', 'heba'];
people.forEach((id, i) => fs.writeFileSync(path.join(teachers, `${id}.svg`), avatar(i)));

console.log(`اتولد ${courses.length} غلاف و${people.length} صورة مدرس في public/demo`);
