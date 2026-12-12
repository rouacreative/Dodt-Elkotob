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

// غلاف الكورس: تدرّج كحلي + دوائر خفيفة + حرف المادة كبير وشفاف + شريحة ذهبية.
// الحرف بيتكتب بخط النظام جوه SVG، ومش معتمد على تحميل خط خارجي.
function cover(i, glyph) {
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
  <text x="560" y="300" text-anchor="middle" font-size="260" font-weight="800"
        font-family="Cairo, 'Segoe UI', Tahoma, sans-serif" fill="#FAF7F0" fill-opacity=".12">${glyph}</text>
  <rect x="0" y="0" width="640" height="10" fill="${GOLD}" fill-opacity=".85"/>
  <rect x="440" y="320" width="160" height="44" rx="22" fill="${GOLD}" fill-opacity=".9"/>
</svg>`;
}

// صورة المدرس: دايرة بتدرّج وحرف اسمه — بديل محترم لصورة شخص حقيقي.
function avatar(i, letter) {
    const [a, b] = palettes[i % palettes.length];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" width="160" height="160" role="img" aria-label="صورة مدرس تجريبية">
  <defs>
    <linearGradient id="a${i}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${a}"/>
      <stop offset="1" stop-color="${b}"/>
    </linearGradient>
  </defs>
  <circle cx="80" cy="80" r="80" fill="url(#a${i})"/>
  <text x="80" y="104" text-anchor="middle" font-size="76" font-weight="800"
        font-family="Cairo, 'Segoe UI', Tahoma, sans-serif" fill="${CREAM}">${letter}</text>
</svg>`;
}

const courses = [
    ['arabic-sec3', 'ع'],
    ['biology-sec3', 'أ'],
    ['chemistry-sec3', 'ك'],
    ['english-prep3', 'E'],
    ['math-primary2', 'ر'],
];
courses.forEach(([slug, glyph], i) => fs.writeFileSync(path.join(covers, `${slug}.svg`), cover(i, glyph)));

const people = [
    ['mahmoud', 'م'],
    ['sara', 'س'],
    ['noha', 'ن'],
    ['heba', 'ه'],
];
people.forEach(([id, letter], i) => fs.writeFileSync(path.join(teachers, `${id}.svg`), avatar(i, letter)));

console.log(`اتولد ${courses.length} غلاف و${people.length} صورة مدرس في public/demo`);
