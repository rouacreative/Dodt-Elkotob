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
    // التلميذ بيدخل بالموبايل، والمدرس بيفضل بالإيميل.
    phone?: string;
    teacherId?: string | null;
    teacherName?: string;
};

type ProfileRow = {
    id: string;
    role: 'teacher' | 'student';
    full_name: string | null;
    email: string | null;
    phone?: string | null;
    teacher_id?: string | null;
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
    ...(row.phone ? { phone: row.phone } : {}),
    teacherId: row.teacher_id ?? null,
});

// الجلسة: بناخد التوكن من الهيدر، بنبصم عليه، وندور على البصمة في جدول sessions.
export async function userFromToken(token: string | null): Promise<ExamUser | null> {
    if (!token) return null;
    // الأعمدة الجديدة بتتظبط هنا كمان، عشان أي مسار داخل بحساب يشتغل من أول مرة.
    await ensureStudentSchema();
    const row = await one<ProfileRow>(
        `select p.id, p.role, p.full_name, p.email, p.phone, p.teacher_id, p.approval_status, p.is_admin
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
        'select id, role, full_name, email, phone, teacher_id, password_hash, approval_status, is_admin from profiles where lower(email) = $1 limit 1',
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

// ===== حساب التلميذ =====
// الأعمدة دي بتتظبط أول مرة الحساب بيتستخدم، عشان النشرة تشتغل من غير خطوة يدوية على القاعدة.
// كل الأوامر idempotent، والوعد بيتنفّذ مرة واحدة لكل نسخة من الفانكشن.
let schemaReady: Promise<void> | null = null;

export function ensureStudentSchema(): Promise<void> {
    if (!schemaReady) {
        schemaReady = (async () => {
            await q('alter table profiles add column if not exists phone text');
            await q('create unique index if not exists profiles_phone_key on profiles (phone) where phone is not null');
            await q('alter table profiles add column if not exists teacher_code text');
            await q('create unique index if not exists profiles_teacher_code_key on profiles (upper(teacher_code)) where teacher_code is not null');
            await q('create index if not exists profiles_teacher_idx on profiles (teacher_id) where teacher_id is not null');
            await q('create index if not exists attempts_student_started_idx on attempts (student_id, started_at desc) where student_id is not null');
        })().catch((error) => {
            // لو فشلت مرة، بنحاول تاني في الطلب الجاي بدل ما نقفل الميزة خالص.
            schemaReady = null;
            throw error;
        });
    }
    return schemaReady;
}

// التلميذ بيدخل برقم موبايله وكلمة سر. الرقم بيتخزّن بشكل واحد ثابت
// (١١ رقم يبدأ بـ01) عشان «01012345678» و«+201012345678» يبقوا نفس الحساب.

export function normPhone(raw: string): string {
    let digits = String(raw || '').replace(/[^\d]/g, '');
    if (digits.startsWith('0020')) digits = digits.slice(4);
    else if (digits.startsWith('20') && digits.length === 12) digits = digits.slice(2);
    if (digits.length === 10 && digits.startsWith('1')) digits = '0' + digits;
    return digits;
}

export const validPhone = (phone: string) => /^01[0125]\d{8}$/.test(phone);

export type StudentRow = {
    id: string;
    full_name: string | null;
    phone: string | null;
    teacher_id: string | null;
    teacher_name?: string | null;
    created_at?: string;
};

const STUDENT_COLUMNS = 'id, role, full_name, email, phone, teacher_id, approval_status, is_admin';

export async function loginStudent(phone: string, password: string) {
    const row = await one<ProfileRow & { password_hash: string | null }>(
        `select ${STUDENT_COLUMNS}, password_hash from profiles
         where phone = $1 and role = 'student' limit 1`,
        [phone],
    );
    if (!row || !verifyPassword(password, row.password_hash)) return null;
    return toUser(row);
}

// كود المدرس: ٦ حروف/أرقام من غير اللي بتتلخبط (0/O، 1/I).
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const newCode = (len = 6) => {
    const bytes = randomBytes(len);
    let out = '';
    for (let i = 0; i < len; i += 1) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    return out;
};

export async function teacherByCode(code: string) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) return null;
    return one<{ id: string; full_name: string | null }>(
        `select id, full_name from profiles where upper(teacher_code) = $1 and role = 'teacher' limit 1`,
        [clean],
    );
}

export async function registerStudent(input: { phone: string; name: string; password: string; code?: string }) {
    const phone = normPhone(input.phone);
    if (!validPhone(phone)) return { error: 'اكتب رقم موبايل مصري صح (١١ رقم)', code: 400 as const };
    const exists = await one('select id from profiles where phone = $1 limit 1', [phone]);
    if (exists) return { error: 'الرقم ده عليه حساب بالفعل — ادخل بكلمة السر', code: 409 as const };
    let teacherId: string | null = null;
    if (input.code) {
        const teacher = await teacherByCode(input.code);
        if (!teacher) return { error: 'كود المدرس مش موجود — شيله وكلّمه بعدين', code: 404 as const };
        teacherId = teacher.id;
    }
    const rows = await q<ProfileRow>(
        `insert into profiles (role, full_name, phone, password_hash, approval_status, teacher_id)
         values ('student', $1, $2, $3, 'approved', $4)
         returning ${STUDENT_COLUMNS}`,
        [input.name, phone, hashPassword(input.password), teacherId],
    );
    return { user: toUser(rows[0]) };
}

// كود المدرس بيتولّد أول مرة بس، ولو حصل تصادم بنجرّب تاني.
export async function ensureTeacherCode(teacherId: string): Promise<string> {
    const current = await one<{ teacher_code: string | null }>('select teacher_code from profiles where id = $1', [teacherId]);
    if (current?.teacher_code) return current.teacher_code;
    for (let attempt = 0; attempt < 6; attempt += 1) {
        const code = newCode();
        try {
            const rows = await q<{ teacher_code: string }>(
                'update profiles set teacher_code = $2 where id = $1 and teacher_code is null returning teacher_code',
                [teacherId, code],
            );
            if (rows[0]) return rows[0].teacher_code;
            const again = await one<{ teacher_code: string | null }>('select teacher_code from profiles where id = $1', [teacherId]);
            if (again?.teacher_code) return again.teacher_code;
        } catch {
            // الكود مستخدم عند مدرس تاني: بنجرّب كود جديد.
        }
    }
    throw new Error('مقدرناش نولّد كود للمدرس');
}

export async function linkStudentToTeacher(studentId: string, code: string) {
    const teacher = await teacherByCode(code);
    if (!teacher) return { error: 'الكود غلط — اتأكد من كود المدرس', code: 404 as const };
    await q('update profiles set teacher_id = $2 where id = $1', [studentId, teacher.id]);
    return { teacher: { id: teacher.id, name: teacher.full_name || '' } };
}

export async function unlinkStudentTeacher(studentId: string) {
    await q('update profiles set teacher_id = null where id = $1', [studentId]);
}

export async function studentAccount(studentId: string) {
    const row = await one<StudentRow & { teacher_code: string | null; teacher_name: string | null }>(
        `select p.id, p.full_name, p.phone, p.teacher_id, p.created_at,
                t.full_name as teacher_name, t.teacher_code as teacher_code
         from profiles p left join profiles t on t.id = p.teacher_id
         where p.id = $1 and p.role = 'student'`,
        [studentId],
    );
    if (!row) return null;
    const counts = await one<{ attempts: string; submitted: string }>(
        `select count(*)::text as attempts,
                count(*) filter (where status <> 'in_progress')::text as submitted
         from attempts where student_id = $1`,
        [studentId],
    );
    return {
        id: row.id,
        name: row.full_name || '',
        phone: row.phone || '',
        joinedAt: row.created_at || null,
        teacher: row.teacher_id
            ? { id: row.teacher_id, name: row.teacher_name || '', code: row.teacher_code || '' }
            : null,
        attempts: Number(counts?.attempts || 0),
        submitted: Number(counts?.submitted || 0),
    };
}

export async function teacherStudents(teacherId: string) {
    return q<{ id: string; name: string; phone: string; attempts: number; submitted: number; last_at: string | null; avg: string | null }>(
        `select p.id, p.full_name as name, coalesce(p.phone, '') as phone,
                count(a.id)::int as attempts,
                count(a.id) filter (where a.status <> 'in_progress')::int as submitted,
                max(coalesce(a.submitted_at, a.started_at)) as last_at,
                round(avg(case when a.max_score > 0 then a.score / a.max_score * 100 end))::text as avg
         from profiles p
         left join attempts a on a.student_id = p.id
         where p.teacher_id = $1 and p.role = 'student'
         group by p.id, p.full_name, p.phone
         order by max(coalesce(a.submitted_at, a.started_at)) desc nulls last, p.full_name asc`,
        [teacherId],
    );
}
