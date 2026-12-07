// راوتر content: booklets, books في دالة واحدة.
// فيرسل على الخطة الحالية بيسمح بـ١٢ دالة بس، فالملفات اتجمّعت هنا والمسارات القديمة
// بتفضل زي ما هي عن طريق rewrites في vercel.json (كل مسار بيوصل هنا بباراميتر __r).

import type { Req, Res } from './_lib.js';
import bookletsHandler from './_booklets.js';
import booksHandler from './_books.js';

type ReqWithUrl = Req & { url?: string };
type Handler = (req: Req, res: Res) => unknown;

const routes: Record<string, Handler> = { booklets: bookletsHandler, books: booksHandler };

export default async function handler(req: ReqWithUrl, res: Res) {
    const raw = req.url || '';
    const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : '';
    const name = new URLSearchParams(query).get('__r') || 'books';
    const target = routes[name] || routes['books'];
    return target(req, res);
}
