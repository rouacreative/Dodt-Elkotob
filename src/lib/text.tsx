import React from 'react';

const ARABIC = /[\u0600-\u06FF]/;

// أي مقطع لاتيني أو رقمي جوه جملة عربية: أرقام، ورموز، ومتغيرات زي 2x³y²، ومعادلات كاملة.
// المقطع كله بيتلف في سبان واحد، وإلا الأرقام والرموز بتتقفز للجهة التانية في السطر العربي.
// الشرطة المائلة داخلة في المقطع كمان، وإلا الكسر بيتقسم لجزئين ويتقلب (١/٦ يظهر ٦/١).
const RUN = /[-−(]?(?=[A-Za-z0-9\u0660-\u0669\u00B9\u00B2\u00B3\u2070-\u2079])[A-Za-z0-9\u0660-\u0669\s+\-−×÷=()\u066B\u066C\/٪%\u2070-\u2079\u00B9\u00B2\u00B3\u207A\u207B→⟶⇌]*/g;

// العربي بيتقرأ من اليمين، والأرقام والمعادلات من الشمال، فبنلف كل مقطع في سبان بتاعه.
export function fmt(text: string): React.ReactNode {
    if (!ARABIC.test(text)) return text;
    const parts: React.ReactNode[] = [];
    let last = 0;
    RUN.lastIndex = 0;
    let match = RUN.exec(text);
    while (match !== null) {
        const core = match[0];
        if (match.index > last) parts.push(text.slice(last, match.index));
        if (core.trim()) {
            parts.push(<span key={`run-${match.index}`} className="bwq-math">{core}</span>);
        } else {
            parts.push(core);
        }
        last = match.index + core.length;
        RUN.lastIndex = last;
        match = RUN.exec(text);
    }
    if (last < text.length) parts.push(text.slice(last));
    return parts.length === 1 ? parts[0] : <>{parts}</>;
}

export function isArabic(text: string): boolean {
    return ARABIC.test(text);
}

export function ar(value: number): string {
    return value.toLocaleString('ar-EG');
}
