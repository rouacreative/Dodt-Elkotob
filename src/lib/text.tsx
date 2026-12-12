import React from 'react';

const ARABIC = /[\u0600-\u06FF]/;

// أي مقطع لاتيني أو رقمي جوه جملة عربية: أرقام، ورموز، ومتغيرات زي 2x³y²، ومعادلات كاملة.
// المقطع كله بيتلف في سبان واحد، وإلا الأرقام والرموز بتتقفز للجهة التانية في السطر العربي.
// الشرطة المائلة داخلة في المقطع كمان، وإلا الكسر بيتقسم لجزئين ويتقلب (١/٦ يظهر ٦/١).
const RUN = /[-−(]?(?=[A-Za-z0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079])[A-Za-z0-9\u0660-\u0669\s+\-−×÷=(){}\^_\u066B\u066C\/٪%\u2070-\u2079\u00B9\u00B2\u00B3\u207A\u207B→⟶⇌√]*/g;

// الأس والأس السفلي: ١٠^٨ تبقى ١٠ وأسها ٨ فوقها، وبتترسم جوه مقطع ltr عشان الترتيب مايتقلبش.
// بيدعم ^{...} و_{...} والرمز اللي بعد العلامة مباشرة (رقم أو حرف).
const EXP_TOKEN = /^[0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079]+|^[A-Za-z\u0621-\u064A]/;
// الأس من المصدر بييجي أحيانًا كحرف يونيكود (٩×١٠⁹)، والخط مش مضمون إنه يرسمه فوق السطر
// فبيطلع «١٠٩» كأنه رقم عادي. بنحوّله لعنصر sup حقيقي.
const SUP_MAP: Record<string, string> = {
    '\u2070': '\u0660', '\u00B9': '\u0661', '\u00B2': '\u0662', '\u00B3': '\u0663', '\u2074': '\u0664',
    '\u2075': '\u0665', '\u2076': '\u0666', '\u2077': '\u0667', '\u2078': '\u0668', '\u2079': '\u0669',
    '\u207A': '+', '\u207B': '\u2212', '\u207C': '=',
};
const SUB_MAP: Record<string, string> = {
    '\u2080': '\u0660', '\u2081': '\u0661', '\u2082': '\u0662', '\u2083': '\u0663', '\u2084': '\u0664',
    '\u2085': '\u0665', '\u2086': '\u0666', '\u2087': '\u0667', '\u2088': '\u0668', '\u2089': '\u0669',
};
const HAS_SUPSUB = /[\u2070-\u2079\u00B9\u00B2\u00B3\u2080-\u2089\u207A-\u207C]/;

function mathNodes(text: string, base: string): React.ReactNode {
    const out: React.ReactNode[] = [];
    let buf = '';
    let i = 0;
    let k = 0;
    const flush = () => { if (buf) { out.push(buf); buf = ''; } };
    while (i < text.length) {
        const ch = text[i];
        if (SUP_MAP[ch] || SUB_MAP[ch]) {
            const isSup = Boolean(SUP_MAP[ch]);
            const map = isSup ? SUP_MAP : SUB_MAP;
            let glyphs = '';
            while (i < text.length && map[text[i]]) { glyphs += map[text[i]]; i += 1; }
            flush();
            out.push(isSup
                ? <sup key={`${base}-usup-${k++}`}>{glyphs}</sup>
                : <sub key={`${base}-usub-${k++}`}>{glyphs}</sub>);
            continue;
        }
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
        // المسافة في آخر المقطع بتفضل بره الـbdi. لو دخلت جواه، الـisolate-override
        // بيحطها على يمين الرقم بدل شماله، فالنص يطلع «٢ميكروكولوم» بدل «٢ ميكروكولوم».
        const coreBody = core.replace(/\s+$/, '');
        if (coreBody) {
            parts.push(<bdi key={`run-${keyBase}${match.index}`} dir="ltr" className="bwq-math">{mathNodes(coreBody, `${keyBase}r${match.index}`)}</bdi>);
            if (coreBody.length < core.length) parts.push(core.slice(coreBody.length));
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

function fmtInner(text: string): React.ReactNode {
    if (!ARABIC.test(text) && !/[\^_]/.test(text) && !HAS_SUPSUB.test(text)) return text;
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

// تعبير رياضي كامل بيتعزل في bdi اتجاهه ltr، وإلا الأقواس بتتقفل في الاتجاه الغلط
// في وسط جملة عربية: (٥^٤)^٢ كانت تطلع ٥)⁴(². وبيغطي حالتين: قوس فيه حروف عربي وأس
// بره القوس زي (س + ص)^ن، ومقطع أرقام ورموز فيه أس أو كسر زي (٥^٤)^٢ و١/٦.
const AR_EXPR = /\([^()]*[\u0621-\u064A][^()]*\)\s*[\^_]\s*(?:\{[^}]*\}|[0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079]+|[A-Za-z\u0621-\u064A])/g;
const MATH_WINDOW = /[0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079A-Za-z^_{}()\[\]\u2212+\-−×÷=\/%., ]+/g;

export function fmt(text: string): React.ReactNode {
    if (!/[\^_]/.test(text)) return fmtInner(text);
    const spans: { start: number; end: number; core: string }[] = [];
    let m: RegExpExecArray | null;
    AR_EXPR.lastIndex = 0;
    while ((m = AR_EXPR.exec(text)) !== null) {
        spans.push({ start: m.index, end: m.index + m[0].length, core: m[0] });
    }
    MATH_WINDOW.lastIndex = 0;
    while ((m = MATH_WINDOW.exec(text)) !== null) {
        const start = m.index;
        const end = m.index + m[0].length;
        if (spans.some((s) => start < s.end && end > s.start)) continue;
        const lead = m[0].length - m[0].replace(/^[\s.,]+/, '').length;
        const core = m[0].slice(lead).replace(/[\s.,]+$/, '').replace(/[\^_]+$/, '');
        if (!core || !/[\^_]/.test(core)) continue;
        spans.push({ start: start + lead, end: start + lead + core.length, core });
    }
    spans.sort((a, b) => a.start - b.start);
    const parts: React.ReactNode[] = [];
    let last = 0;
    for (const sp of spans) {
        if (sp.start < last) continue;
        if (sp.start > last) parts.push(fmtInner(text.slice(last, sp.start)));
        parts.push(<bdi key={`mx-${sp.start}`} dir="ltr" className="bwq-math">{mathNodes(sp.core, `mx${sp.start}`)}</bdi>);
        last = sp.end;
    }
    if (last < text.length) parts.push(fmtInner(text.slice(last)));
    return <>{parts}</>;
}

// القطعة الأجنبية (صيني/ياباني/كوري أو نص لاتيني طويل) بتتعزل في بلوك ltr لوحدها
// والتعليمات العربية تفضل سطر لوحدها، عشان مايدخلش جوه القطعة أي حرف عربي ولا علامة سؤال.
const CJK = /[\u3400-\u4DBF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/;
const AR_SPLIT = /([\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)/;

export function fmtBlocks(text: string): React.ReactNode {
    const parts = text.split(AR_SPLIT);
    const blocks: { text: string; ltr: boolean }[] = [];
    for (const part of parts) {
        if (!part) continue;
        const arabic = /^[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(part);
        const t = part.trim();
        if (!arabic && t && (CJK.test(t) || t.length >= 40)) {
            blocks.push({ text: t, ltr: true });
            continue;
        }
        const last = blocks[blocks.length - 1];
        if (last && !last.ltr) last.text += part;
        else blocks.push({ text: part, ltr: false });
    }
    const cleaned = blocks.map((b) => ({ ...b, text: b.text.trim() })).filter((b) => b.text);
    if (!cleaned.some((b) => b.ltr)) return fmt(text);
    return (
        <>
            {cleaned.map((b, i) => b.ltr
                ? <span key={`fb${i}`} dir="ltr" className="bwq-ltrblock">{b.text}</span>
                : <span key={`fb${i}`} className="bwq-arblock">{fmt(b.text)}</span>)}
        </>
    );
}

export function isArabic(text: string): boolean {
    return ARABIC.test(text);
}

export function ar(value: number): string {
    return value.toLocaleString('ar-EG-u-nu-arab').replace(/,/g, '٬');
}
// جمع العدد العربي: ١ درس واحد، ٢ درسان، ٣–١٠ دروس، ١١+ درسًا
// صيغة الدرجة في الواجهة: المفرد «درجة واحدة» مش «١ درجات».
export function marksLabel(n: number): string {
    return n === 1 ? 'درجة واحدة' : `${ar(n)} درجات`;
}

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
