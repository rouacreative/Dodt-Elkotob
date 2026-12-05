import React from 'react';

const ARABIC = /[\u0600-\u06FF]/;

// رقم أو مقدار حسابي جوه جملة عربية. علامة السالب جزء من الرقم، وإلا بتتقفز للجهة التانية.
const MATH_RUN = /[-−]?[0-9\u0660-\u0669][0-9\u0660-\u0669\s+\-−×÷=()\u066B\u066C\u2070-\u2079\u00B9\u00B2\u00B3\u207A\u207B]*/g;

// معادلة كاملة (كيمياء أو جبر): لازم تفضل من الشمال لليمين كوحدة واحدة،
// وإلا الأسهم وعلامات الجمع بتتقلب جوه الجملة العربية.
const EQUATION_RUN = /[A-Za-z0-9\u2080-\u2089\u2070-\u2079\u00B9\u00B2\u00B3\u207A\u207B()]+(?:\s*(?:\+|→|⟶|=|⇌)\s*[A-Za-z0-9\u2080-\u2089\u2070-\u2079\u00B9\u00B2\u00B3\u207A\u207B()]+)+/g;

function numberParts(text: string, keyBase: string): React.ReactNode[] {
    const parts: React.ReactNode[] = [];
    let last = 0;
    MATH_RUN.lastIndex = 0;
    let match = MATH_RUN.exec(text);
    while (match !== null) {
        const core = match[0].replace(/\s+$/, '');
        if (match.index > last) parts.push(text.slice(last, match.index));
        parts.push(<span key={`${keyBase}-math-${match.index}`} className="bwq-math">{core}</span>);
        last = match.index + core.length;
        MATH_RUN.lastIndex = last;
        match = MATH_RUN.exec(text);
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts;
}

// العربي بيتقرأ من اليمين، والأرقام والمعادلات من الشمال، فبنلف كل واحد في سبان بتاعه.
export function fmt(text: string): React.ReactNode {
    if (!ARABIC.test(text)) return text;
    const parts: React.ReactNode[] = [];
    let last = 0;
    EQUATION_RUN.lastIndex = 0;
    let match = EQUATION_RUN.exec(text);
    while (match !== null) {
        if (match.index > last) parts.push(...numberParts(text.slice(last, match.index), `s${last}`));
        parts.push(<span key={`eq-${match.index}`} className="bwq-math">{match[0]}</span>);
        last = match.index + match[0].length;
        EQUATION_RUN.lastIndex = last;
        match = EQUATION_RUN.exec(text);
    }
    if (last < text.length) parts.push(...numberParts(text.slice(last), `s${last}`));
    return parts.length === 1 ? parts[0] : <>{parts}</>;
}

export function isArabic(text: string): boolean {
    return ARABIC.test(text);
}

export function ar(value: number): string {
    return value.toLocaleString('ar-EG');
}
