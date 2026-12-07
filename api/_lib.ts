// أدوات السيرفر المشتركة. المفاتيح السرّية بتتقرأ من متغيرات البيئة على Vercel
// ومابتدخلش الواجهة ولا الريبو.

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

const env = (key: string) => {
    const value = process.env[key];
    if (!value) throw new Error(`متغير البيئة ${key} مش متظبط`);
    return value;
};

export const supabaseUrl = () => env('SUPABASE_URL');

// نداء REST على Supabase بمفتاح السيرفر. كل الاستعلامات بتعدّي من هنا.
export async function sb(path: string, init: RequestInit = {}, key?: string) {
    const res = await fetch(`${supabaseUrl()}${path}`, {
        ...init,
        headers: {
            apikey: key || env('SUPABASE_SERVICE_ROLE_KEY'),
            authorization: `Bearer ${key || env('SUPABASE_SERVICE_ROLE_KEY')}`,
            'content-type': 'application/json',
            ...(init.headers || {}),
        },
    });
    const text = await res.text();
    const data = text ? JSON.parse(text) : null;
    if (!res.ok) throw new Error(typeof data?.message === 'string' ? data.message : `Supabase ${res.status}`);
    return data;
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

export type SbUser = { id: string; email: string };

// التحقق من التوكن مع Supabase Auth (بمفتاح الـanon، مش السيرفر).
export async function readUser(token: string | null): Promise<SbUser | null> {
    if (!token) return null;
    try {
        // التوكن بتاع المستخدم هو اللي بيتحقق منه، مش مفتاح السيرفر.
        const res = await fetch(`${supabaseUrl()}/auth/v1/user`, {
            headers: { apikey: env('SUPABASE_ANON_KEY'), authorization: `Bearer ${token}` },
        });
        if (!res.ok) return null;
        const user = await res.json();
        if (user?.id) return { id: user.id as string, email: (user.email as string) || '' };
    } catch {
        // توكن باطل أو منتهي
    }
    return null;
}

export type Profile = { id: string; role: 'teacher' | 'student'; full_name: string; teacher_id: string | null };

export async function profileOf(userId: string): Promise<Profile | null> {
    const rows = await sb(`/rest/v1/profiles?id=eq.${encodeURIComponent(userId)}&select=id,role,full_name,teacher_id`, {
        method: 'GET',
    });
    return Array.isArray(rows) && rows[0] ? (rows[0] as Profile) : null;
}

export function fail(res: Res, code: number, error: string) {
    res.status(code).json({ error });
}
