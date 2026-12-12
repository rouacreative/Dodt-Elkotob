// أوراق الامتحانات: الورقة بأسئلتها وصورها في ملف لكل ورقة، وبتتحمّل وقت الفتح بس.
// اللي بيتحمّل مع الموقع هو PAPER_META (العنوان والمادة والسنة وعدد الأسئلة) عشان القوايم.
import type { ModelPaper } from '../types';
import { PAPER_META, paperLoaders, type PaperMeta } from './meta';

export { PAPER_META };
export type { PaperMeta, PaperSectionMeta } from './meta';

export type LoadedPaper = { paper: ModelPaper; images: Record<string, string> };

const cache = new Map<string, LoadedPaper>();

export const paperMetaOf = (id: string): PaperMeta | undefined => PAPER_META.filter((paper) => paper.id === id)[0];

// تحميل ورقة كاملة بأسئلتها وصورها.
export async function loadPaper(id: string): Promise<LoadedPaper | undefined> {
    const hit = cache.get(id);
    if (hit) return hit;
    const loader = paperLoaders[id];
    if (!loader) return undefined;
    try {
        const loaded = await loader();
        if (!loaded || !loaded.paper) return undefined;
        cache.set(id, loaded);
        return loaded;
    } catch {
        return undefined;
    }
}
