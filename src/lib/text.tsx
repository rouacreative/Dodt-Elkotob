import React from 'react';

const ARABIC = /[\u0600-\u06FF]/;

// أي مقطع لاتيني أو رقمي جوه جملة عربية: أرقام، ورموز، ومتغيرات زي 2x³y²، ومعادلات كاملة.
// المقطع كله بيتلف في سبان واحد، وإلا الأرقام والرموز بتتقفز للجهة التانية في السطر العربي.
// الشرطة المائلة داخلة في المقطع كمان، وإلا الكسر بيتقسم لجزئين ويتقلب (١/٦ يظهر ٦/١).
const RUN = /[-−(]?(?=[A-Za-z0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079])[A-Za-z0-9\u0660-\u0669\s+\-−×÷=(){}\^_\u066B\u066C\/٪%\u2070-\u2079\u00B9\u00B2\u00B3\u207A\u207B→⟶⇌√]*/g;

// الأس والأس السفلي: ١٠^٨ تبقى ١٠ وأسها ٨ فوقها، وبتترسم جوه مقطع ltr عشان الترتيب مايتقلبش.
// بيدعم ^{...} و_{...} والرمز اللي بعد العلامة مباشرة (رقم أو حرف).
const EXP_TOKEN = /^[0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079]+|^[A-Za-z\u0621-\u064A]/;
function mathNodes(text: string, base: string): React.ReactNode {
    const out: React.ReactNode[] = [];
    let buf = '';
    let i = 0;
    let k = 0;
    const flush = () => { if (buf) { out.push(buf); buf = ''; } };
    while (i < text.length) {
        const ch = text[i];
        if (ch === '^' || ch === '_') {
            let exp = '';
            let j = i + 1;
            if (text[j] === '{') {
                const end = text.indexOf('}', j);
                if (end > j) { exp = text.slice(j + 1, end); j = end + 1; }
            }
            if (!exp) {
                const m = EXP_TOKEN.exec(text.slice(j));
                if (m) { exp = m[0]; j += exp.length; }
            }
            if (exp) {
                flush();
                out.push(ch === '^'
                    ? <sup key={`${base}-sup-${k++}`}>{exp}</sup>
                    : <sub key={`${base}-sub-${k++}`}>{exp}</sub>);
                i = j;
                continue;
            }
            buf += ch;
            i += 1;
            continue;
        }
        buf += ch;
        i += 1;
    }
    flush();
    return out.length ? out : text;
}

// العربي بيتقرأ من اليمين، والأرقام والمعادلات من الشمال، فبنلف كل مقطع في سبان بتاعه.
function runsOf(text: string, keyBase = ''): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    let last = 0;
    RUN.lastIndex = 0;
    let match = RUN.exec(text);
    while (match !== null) {
        const core = match[0];
        if (match.index > last) parts.push(text.slice(last, match.index));
        if (core.trim()) {
            parts.push(<span key={`run-${keyBase}${match.index}`} className="bwq-math">{mathNodes(core, `${keyBase}r${match.index}`)}</span>);
        } else {
            parts.push(core);
        }
        last = match.index + core.length;
        RUN.lastIndex = last;
        match = RUN.exec(text);
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts;
}

// الأس والأس السفلي: العلامة نفسها بتتشال من النص وبتتحول لعنصر فوق السطر أو تحته،
// والقاعدة ممكن تكون حروف عربي زي (س + ص)^ن، فبنقسم النص على العلامات الأول وبعدين
// بنمرّر كل جزء على مقاطع العربي/اللاتيني.
const POW = /([\^_])(\{[^}]*\}|[0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079]+|[A-Za-z\u0621-\u064A])/g;

export function fmt(text: string): React.ReactNode {
    if (!ARABIC.test(text) && !/[\^_]/.test(text)) return text;
    const parts: React.ReactNode[] = [];
    let last = 0;
    POW.lastIndex = 0;
    let m = POW.exec(text);
    if (!m) return runsOf(text).length === 1 ? runsOf(text)[0] : <>{runsOf(text)}</>;
    while (m !== null) {
        const chunk = text.slice(last, m.index);
        if (chunk) parts.push(...runsOf(chunk, `c${m.index}-`));
        const exp = m[2].startsWith('{') ? m[2].slice(1, -1) : m[2];
        parts.push(m[1] === '^'
            ? <sup key={`sup-${m.index}`} className="mt-sup">{exp}</sup>
            : <sub key={`sub-${m.index}`} className="mt-sub">{exp}</sub>);
        last = m.index + m[0].length;
        POW.lastIndex = last;
        m = POW.exec(text);
    }
    const tail = text.slice(last);
    if (tail) parts.push(...runsOf(tail, 'tail-'));
    return <>{parts}</>;
}

export function isArabic(text: string): boolean {
    return ARABIC.test(text);
}

export function ar(value: number): string {
    return value.toLocaleString('ar-EG');
}
// جمع العدد العربي: ١ درس واحد، ٢ درسان، ٣–١٠ دروس، ١١+ درسًا
export function arLessons(n: number): string {
    if (n === 1) return 'درس واحد';
    if (n === 2) return 'درسان';
    if (n >= 3 && n <= 10) return `${ar(n)} دروس`;
    return `${ar(n)} درسًا`;
}


// نص مكتوب بالعربي وفيه جمل لاتينية (إنجليزي/ألماني): كل جملة لاتينية بتتلف في عنصر معزول
// اتجاهه ltr، فعلامات الترقيم والأقواس بتفضل في مكانها جوه الجملة بدل ما تقفز لطرف السطر.
const L = 'A-Za-z\\u00C0-\\u024F';
const LATIN_RUN = new RegExp(`[«“"'‘(¿¡]*[${L}0-9][${L}0-9\\s'’\\-.,;:!?«»“”"()/&…%]*`, 'g');
const TRAIL_OPEN = /[\s(«“"'‘¿¡-]+$/;
export function fmtMixed(text: string): React.ReactNode {
    if (!ARABIC.test(text)) return text;
    const parts: React.ReactNode[] = [];
    let last = 0;
    LATIN_RUN.lastIndex = 0;
    let m = LATIN_RUN.exec(text);
    while (m !== null) {
        const run = m[0].replace(TRAIL_OPEN, '');
        if (m.index > last) parts.push(text.slice(last, m.index));
        parts.push(<bdi key={`l-${m.index}`} dir="ltr" className="bwq-ltr">{mathNodes(run, `l${m.index}`)}</bdi>);
        last = m.index + run.length;
        LATIN_RUN.lastIndex = last;
        m = LATIN_RUN.exec(text);
    }
    if (last < text.length) parts.push(text.slice(last));
    return <>{parts}</>;
}

// اتجاه الفقرة: أي حرف عربي يخليها rtl، وغير كده ltr (نص إنجليزي أو ألماني كامل).
export function mixedDir(text: string): 'rtl' | 'ltr' {
    return /[\u0621-\u0652]/.test(text) ? 'rtl' : 'ltr';
}
