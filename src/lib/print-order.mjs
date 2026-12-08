// ترتيب اختيارات ثابت للطباعة: نفس السؤال بيطلع بنفس ترتيب الاختيارات في كل طبعة،
// والتوزيع متوازن على الخيارات في الورقة كلها بدل ما الإجابات تتكدس في خيار واحد.
// بيستخدمه شاشات الطباعة (BookPrintScreen / BookletPrintScreen) وفحص البنوك — نفس الدالة.

// سقف نسبة الإجابات اللي مسموح تقع على خيار واحد في المطبوع.
export const PRINT_CAP = 0.4;

// بذرة ثابتة من نص السؤال — نفس النص بيدي نفس الترتيب في كل مرة.
export function seedFrom(text) {
    let hash = 2166136261;
    const source = String(text ?? '');
    for (let i = 0; i < source.length; i += 1) {
        hash ^= source.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
}

// مولّد أرقام شبه عشوائية ثابت (mulberry32) — نفس البذرة بيدي نفس السلسلة.
function rng(seed) {
    let state = seed >>> 0;
    return function next() {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

// ترتيب مبدئي لاختيارات سؤال واحد، مبني على بذرته.
function seededPermutation(seed, count) {
    const order = Array.from({ length: count }, (_, i) => i);
    const next = rng(seed);
    for (let i = order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(next() * (i + 1));
        const tmp = order[i];
        order[i] = order[j];
        order[j] = tmp;
    }
    return order;
}

// items: [{ key, options, answer }] بترتيب الطباعة.
// بيرجّع لكل سؤال { options, answer } بترتيب الاختيارات اللي هيتطبع، ومؤشر الإجابة متحرك معاه.
export function printOrders(items) {
    const total = Array.isArray(items) ? items.length : 0;
    const cap = Math.max(1, Math.ceil(PRINT_CAP * total));
    const used = new Map();
    return (Array.isArray(items) ? items : []).map((item) => {
        const options = Array.isArray(item?.options) ? item.options.slice() : [];
        const answer = item?.answer;
        const count = options.length;
        if (count < 2 || !Number.isInteger(answer) || answer < 0 || answer >= count) {
            return { options, answer };
        }
        const order = seededPermutation(seedFrom(item?.key ?? ''), count);
        // مكان الإجابة الصح في الترتيب المبذور
        const slot = order.indexOf(answer);
        // أقل مكان لسه تحت السقف، والأولوية في التعادل للبذرة
        let chosen = -1;
        for (let i = 0; i < count; i += 1) {
            const candidate = (slot + i) % count;
            if ((used.get(candidate) || 0) + 1 > cap) continue;
            if (chosen < 0 || (used.get(candidate) || 0) < (used.get(chosen) || 0)) chosen = candidate;
        }
        if (chosen < 0) {
            // مفيش مكان تحت السقف: ناخد الأقل استخدامًا
            for (let i = 0; i < count; i += 1) {
                if (chosen < 0 || (used.get(i) || 0) < (used.get(chosen) || 0)) chosen = i;
            }
        }
        used.set(chosen, (used.get(chosen) || 0) + 1);
        // نبدّل مكان الإجابة الصح بمكان الإجابة المختار
        const tmp = order[slot];
        order[slot] = order[chosen];
        order[chosen] = tmp;
        return { options: order.map((index) => options[index]), answer: chosen };
    });
}
