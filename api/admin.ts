// راوتر admin: reports, admin في دالة واحدة.
// فيرسل على الخطة الحالية بيسمح بـ١٢ دالة بس، فالملفات اتجمّعت هنا والمسارات القديمة
// بتفضل زي ما هي عن طريق rewrites في vercel.json (كل مسار بيوصل هنا بباراميتر __r).

import type { Req, Res } from './_lib.js';
import reportsHandler from './_reports.js';
import adminHandler from './_admin.js';

type ReqWithUrl = Req & { url?: string };
type Handler = (req: Req, res: Res) => unknown;

const routes: Record<string, Handler> = { reports: reportsHandler, admin: adminHandler };

export default async function handler(req: ReqWithUrl, res: Res) {
    const raw = req.url || '';
    const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : '';
    const name = new URLSearchParams(query).get('__r') || 'admin';
    const target = routes[name] || routes['admin'];
    return target(req, res);
}
