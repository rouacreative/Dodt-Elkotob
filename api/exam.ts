// راوتر exam: attempt, analysis, generate, grade, exams في دالة واحدة.
// فيرسل على الخطة الحالية بيسمح بـ١٢ دالة بس، فالملفات اتجمّعت هنا والمسارات القديمة
// بتفضل زي ما هي عن طريق rewrites في vercel.json (كل مسار بيوصل هنا بباراميتر __r).

import type { Req, Res } from './_lib.js';
import attemptHandler from './_attempt.js';
import analysisHandler from './_analysis.js';
import generateHandler from './_generate.js';
import gradeHandler from './_gradeHandler.js';
import examsHandler from './_exams.js';

type ReqWithUrl = Req & { url?: string };
type Handler = (req: Req, res: Res) => unknown;

const routes: Record<string, Handler> = { attempt: attemptHandler, analysis: analysisHandler, generate: generateHandler, grade: gradeHandler, exams: examsHandler };

export default async function handler(req: ReqWithUrl, res: Res) {
    const raw = req.url || '';
    const query = raw.includes('?') ? raw.slice(raw.indexOf('?') + 1) : '';
    const name = new URLSearchParams(query).get('__r') || 'exams';
    const target = routes[name] || routes['exams'];
    return target(req, res);
}
