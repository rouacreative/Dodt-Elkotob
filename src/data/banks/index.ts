// بيانات البنوك من غير الأسئلة (خفيفة، بتتحمّل مع الموقع)،
// وأسئلة كل بنك بتتحمّل لوحدها وقت ما الطالب يفتح الدرس.
// الملف المولّد meta.ts هو اللي فيه البيانات وخريطة التحميل.
import type { Bank } from '../types';
import { bankLoaders, banks } from './meta';

export { banks };
export type { BankMeta } from '../types';

const cache = new Map<string, Bank>();

// تحميل بنك واحد بأسئلته. النتيجة بتتخزن في الذاكرة فالرجوع لنفس الدرس مش بيعيد التحميل.
export async function loadBank(id: string): Promise<Bank | undefined> {
    const hit = cache.get(id);
    if (hit) return hit;
    const loader = bankLoaders[id];
    if (!loader) return undefined;
    try {
        const mod = await loader();
        if (!mod || !mod.bank) return undefined;
        cache.set(id, mod.bank);
        return mod.bank;
    } catch {
        return undefined;
    }
}

export const bankMetaOf = (id: string) => banks.filter((bank) => bank.id === id)[0];

export const bankTotalOf = (id: string) => {
    const meta = bankMetaOf(id);
    return meta ? meta.total : 0;
};
