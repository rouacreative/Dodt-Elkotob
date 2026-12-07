// أدوات السيرفر: اتصال مباشر بقاعدة Postgres + تشفير كلمات السر + الجلسات.
// مفيش أي مفتاح API هنا. كل السر في متغير البيئة DATABASE_URL اللي على Vercel بس.

import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { Pool } from 'pg';

export type Req = {
    method?: string;
    body?: unknown;
    headers: Record<string, string | string[] | undefined>;
};
export type Res = {
    status: (code: number) => Res;
    json: (body: unknown) => void;
    setHeader: (name: string, value: string) => void;
};

let pool: Pool | null = null;

function db() {
    if (!pool) {
        const connectionString = process.env.DATABASE_URL;
        if (!connectionString) throw new Error('DATABASE_URL مش متظبط');
        pool = new Pool({
            connectionString,
            ssl: connectionString.includes('sslmode=disable') ? undefined : { rejectUnauthorized: false },
            max: 3,
        });
    }
    return pool;
}

export async function q<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
    const result = await db().query(text, params);
    return result.rows as T[];
}

export async function one<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T | null> {
    const rows = await q<T>(text, params);
    return rows[0] || null;
}

export async function readBody(req: Req): Promise<Record<string, unknown>> {
    if (req.body && typeof req.body === 'object') return req.body as Record<string, unknown>;
    if (typeof req.body === 'string') {
        try {
            return JSON.parse(req.body) as Record<string, unknown>;
        } catch {
            return {};
        }
    }
    const chunks: Buffer[] = [];
    for await (const chunk of req as unknown as AsyncIterable<Buffer>) chunks.push(chunk);
    if (!chunks.length) return {};
    try {
        return JSON.parse(Buffer.concat(chunks).toString('utf8')) as Record<string, unknown>;
    } catch {
        return {};
    }
}

export function bearer(req: Req): string | null {
    const raw = req.headers.authorization;
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (!value) return null;
    const match = /^Bearer\s+(.+)$/i.exec(value);
    return match ? match[1] : null;
}

// كلمة السر: scrypt بملح عشوائي لكل مستخدم، والمتخزن بالشكل salt:hash.
export function hashPassword(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string | null): boolean {
    if (!stored) return false;
    const [salt, hash] = stored.split(':');
    if (!salt || !hash) return false;
    const candidate = scryptSync(password, salt, 64);
    const expected = Buffer.from(hash, 'hex');
    return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

export const tokenHash = (token: string) => createHash('sha256').update(token).digest('hex');

export type Approval = 'pending' | 'approved' | 'rejected';

export type ExamUser = {
    id: string;
    email: string;
    role: 'teacher' | 'student';
    name: string;
    status: Approval;
    admin: boolean;
};

type ProfileRow = {
    id: string;
    role: 'teacher' | 'student';
    full_name: string | null;
    email: string | null;
    approval_status: Approval;
    is_admin: boolean;
};

const toUser = (row: ProfileRow): ExamUser => ({
    id: row.id,
    email: row.email || '',
    role: row.role,
    name: row.full_name || '',
    status: row.approval_status,
    admin: Boolean(row.is_admin),
});

// الجلسة: بناخد التوكن من الهيدر، بنبصم عليه، وندور على البصمة في جدول sessions.
export async function userFromToken(token: string | null): Promise<ExamUser | null> {
    if (!token) return null;
    const row = await one<ProfileRow>(
        `select p.id, p.role, p.full_name, p.email, p.approval_status, p.is_admin
         from sessions s join profiles p on p.id = s.profile_id
         where s.token_hash = $1 and s.expires_at > now()`,
        [tokenHash(token)],
    );
    if (!row) return null;
    await q('update sessions set last_seen_at = now() where token_hash = $1', [tokenHash(token)]);
    return toUser(row);
}

export async function createSession(profileId: string): Promise<string> {
    const token = randomBytes(32).toString('hex');
    await q('insert into sessions (profile_id, token_hash) values ($1, $2)', [profileId, tokenHash(token)]);
    return token;
}

export async function dropSession(token: string | null) {
    if (!token) return;
    await q('delete from sessions where token_hash = $1', [tokenHash(token)]);
}

export type LoginRow = ProfileRow & { password_hash: string | null };

export async function loginWithPassword(email: string, password: string) {
    const row = await one<LoginRow>(
        'select id, role, full_name, email, password_hash, approval_status, is_admin from profiles where lower(email) = $1 limit 1',
        [email],
    );
    if (!row || !verifyPassword(password, row.password_hash)) return null;
    return toUser(row);
}

// تسجيل مدرس جديد: الحساب بيتعمل بحالة pending لحد موافقة الإدارة.
export async function registerTeacher(email: string, name: string, password: string) {
    const existing = await one('select id from profiles where lower(email) = lower($1) limit 1', [email]);
    if (existing) return { error: 'فيه حساب بالإيميل ده بالفعل', code: 409 as const };
    const rows = await q<ProfileRow>(
        `insert into profiles (role, full_name, email, password_hash, approval_status)
         values ('teacher', $1, $2, $3, 'pending')
         returning id, role, full_name, email, approval_status, is_admin`,
        [name, email, hashPassword(password)],
    );
    return { user: toUser(rows[0]) };
}

export function fail(res: Res, code: number, error: string) {
    res.status(code).json({ error });
}

// معاملة واحدة: يا كل الخطوات تنجح يا مفيش حاجة بتتسجل.
export async function withTx<T>(fn: (run: <R = Record<string, unknown>>(text: string, params?: unknown[]) => Promise<R[]>) => Promise<T>): Promise<T> {
    const client = await db().connect();
    try {
        await client.query('begin');
        const run = async <R = Record<string, unknown>>(text: string, params: unknown[] = []) => {
            const result = await client.query(text, params);
            return result.rows as R[];
        };
        const out = await fn(run);
        await client.query('commit');
        return out;
    } catch (error) {
        await client.query('rollback').catch(() => undefined);
        throw error;
    } finally {
        client.release();
    }
}
