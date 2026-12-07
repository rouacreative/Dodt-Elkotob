// طبقة المصادقة الوحيدة في منصة الامتحانات.
// كل المنصة بتكلم الواجهة دي بس، فلو استبدلنا Supabase Auth بأي مزوّد تاني
// بيتغيّر الملف ده لوحده، والباقي مايتلمسش.
// مفيش أي مفتاح هنا: الواجهة بتكلم السيرفر بتاعنا، والسيرفر هو اللي بيكلم Supabase.

export type ExamRole = 'teacher' | 'student';

export type ExamUser = {
    id: string;
    email: string;
    role: ExamRole;
    name: string;
};

export type Session = {
    token: string;
    user: ExamUser;
};

export interface AuthProvider {
    stored(): Session | null;
    verify(): Promise<ExamUser | null>;
    signIn(email: string, password: string): Promise<Session>;
    join(token: string, name: string, password: string): Promise<Session>;
    signOut(): Promise<void>;
    token(): string | null;
}

const STORAGE_KEY = 'dodt.exams.session';

async function post(path: string, body: unknown, token?: string) {
    const res = await fetch(path, {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            ...(token ? { authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        const message = typeof data?.error === 'string' ? data.error : 'تعذّر إكمال الطلب';
        throw new Error(message);
    }
    return data;
}

function read(): Session | null {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as Session;
        if (!parsed?.token || !parsed?.user?.id) return null;
        return parsed;
    } catch {
        return null;
    }
}

function write(session: Session | null) {
    try {
        if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        else window.localStorage.removeItem(STORAGE_KEY);
    } catch {
        // التخزين مقفول في المتصفح: الجلسة تفضل في الذاكرة بس.
    }
}

let memory: Session | null = null;

export const auth: AuthProvider = {
    stored() {
        if (memory) return memory;
        memory = read();
        return memory;
    },
    token() {
        return this.stored()?.token || null;
    },
    async verify() {
        const current = this.stored();
        if (!current) return null;
        try {
            const data = await post('/api/auth', { action: 'me' }, current.token);
            if (!data?.user) return null;
            const session: Session = { token: current.token, user: data.user as ExamUser };
            memory = session;
            write(session);
            return session.user;
        } catch {
            return null;
        }
    },
    async signIn(email: string, password: string) {
        const data = await post('/api/auth', { action: 'login', email, password });
        const session: Session = { token: data.token as string, user: data.user as ExamUser };
        memory = session;
        write(session);
        return session;
    },
    // إنشاء حساب مدرس من لينك دعوة: نفس طبقة المصادقة، فالباقي مايتغيّرش.
    async join(inviteToken: string, name: string, password: string) {
        const data = await post('/api/invite', { action: 'accept', token: inviteToken, name, password });
        const session: Session = { token: data.token as string, user: data.user as ExamUser };
        memory = session;
        write(session);
        return session;
    },
    async signOut() {
        memory = null;
        write(null);
    },
};
