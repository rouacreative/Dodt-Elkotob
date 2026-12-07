// راوتر billing: statement, settings, billing في دالة واحدة.
// فيرسل على الخطة الحالية بيسمح بـ١٢ دالة بس، فالملفات اتجمّعت هنا والمسارات القديمة
// بتفضل زي ما هي عن طريق rewrites في vercel.json (كل مسار بيوصل هنا بباراميتر __r).

import type { Req, Res } from './_lib.js';
import statementHandler from './_statement.js';
import settingsHandler from './_settings.js';
import billingHandler from './_billing.js';

type ReqWithUrl = Req & { url?: string };
type Handler = (req: Req, res: Res) => unknown;

const routes: Record<string, Handler> = { statement: statementHandler, settings: settingsHandler, billing: billingHandler };

export default async function handler(req: ReqWithUrl, res: Res) {
    const raw = req.url || '';
    const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : '';
    const name = new URLSearchParams(query).get('__r') || 'billing';
    const target = routes[name] || routes['billing'];
    return target(req, res);
}
