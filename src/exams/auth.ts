// طبقة المصادقة الوحيدة في منصة الامتحانات.
// كل المنصة بتكلم الواجهة دي بس، فلو استبدلنا Supabase Auth بأي مزوّد تاني
// بيتغيّر الملف ده لوحده، والباقي مايتلمسش.
// مفيش أي مفتاح هنا: الواجهة بتكلم السيرفر بتاعنا، والسيرفر هو اللي بيكلم Supabase.

export type ExamRole = 'teacher' | 'student';

// 'suspended' = إيقاف مؤقت من الإدارة (نفس الحالة اللي في الباك وفي قيد 0004).
export type ApprovalStatus = 'pending' | 'approved' | 'rejected' | 'suspended';

export type ExamUser = {
    id: string;
    email: string;
    role: ExamRole;
    name: string;
    status: ApprovalStatus;
    admin: boolean;
    // التلميذ بيدخل بالموبايل، وممكن يكون مربوط بمدرس بكود.
    phone?: string;
    teacherId?: string | null;
};

export type Session = {
    token: string;
    user: ExamUser;
};

export interface AuthProvider {
    stored(): Session | null;
    verify(): Promise<ExamUser | null>;
    signIn(email: string, password: string): Promise<Session>;
    signUp(
        email: string, name: string, password: string,
        request?: { school: string; subject: string; stage: string; whatsapp: string },
    ): Promise<{ pending: true; email: string }>;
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
        // الحساب اللي لسه مستني الموافقة أو اترفض: السيرفر بيرجّع حالته من غير توكن،
        // فبنعرضها في الذاكرة بس وما بنحفظش جلسة في المتصفح.
        const token = String(data.token || '');
        const session: Session = { token, user: data.user as ExamUser };
        memory = session;
        write(token ? session : null);
        return session;
    },
    // تسجيل مدرس جديد: الحساب بيفضل pending، فمفيش جلسة هنا.
    async signUp(
        email: string, name: string, password: string,
        request?: { school: string; subject: string; stage: string; whatsapp: string },
    ) {
        const data = await post('/api/auth', { action: 'register', email, name, password, ...(request || {}) });
        return { pending: true as const, email: String(data?.email || email) };
    },
    async signOut() {
        memory = null;
        write(null);
    },
};

// ===== حساب التلميذ =====
// نفس التخزين ونفس الجلسة، بس الدخول برقم الموبايل، والتأسيس بيعمل جلسة على طول.
export const studentAuth = {
    async signIn(phone: string, password: string): Promise<Session> {
        const data = await post('/api/auth', { action: 'student_login', phone, password });
        const session: Session = { token: data.token as string, user: data.user as ExamUser };
        memory = session;
        write(session);
        window.dispatchEvent(new Event('dodt:auth'));
        return session;
    },
    async signUp(input: { name: string; phone: string; password: string; code?: string }): Promise<Session> {
        const data = await post('/api/auth', {
            action: 'student_register',
            name: input.name,
            phone: input.phone,
            password: input.password,
            code: input.code || '',
        });
        const session: Session = { token: data.token as string, user: data.user as ExamUser };
        memory = session;
        write(session);
        window.dispatchEvent(new Event('dodt:auth'));
        return session;
    },
    async linkTeacher(code: string): Promise<{ id: string; name: string }> {
        const token = auth.token();
        const data = await post('/api/auth', { action: 'link_teacher', code }, token || undefined);
        const teacher = (data?.teacher || {}) as { id: string; name: string };
        const current = auth.stored();
        if (current) {
            const session: Session = { token: current.token, user: { ...current.user, teacherId: teacher.id } };
            memory = session;
            write(session);
            window.dispatchEvent(new Event('dodt:auth'));
        }
        return teacher;
    },
    async unlinkTeacher(): Promise<void> {
        const token = auth.token();
        await post('/api/auth', { action: 'unlink_teacher' }, token || undefined);
        const current = auth.stored();
        if (current) {
            const session: Session = { token: current.token, user: { ...current.user, teacherId: null } };
            memory = session;
            write(session);
            window.dispatchEvent(new Event('dodt:auth'));
        }
    },
    // محاولات الجهاز بتتنقل على الحساب أول ما التلميذ يسجّل.
    async claim(tokens: string[]): Promise<number> {
        const token = auth.token();
        if (!token || !tokens.length) return 0;
        const data = await post('/api/auth', { action: 'claim_attempts', tokens }, token);
        return Number(data?.claimed || 0);
    },
};
