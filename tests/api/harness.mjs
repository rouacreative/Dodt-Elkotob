// حزمة اختبارات الـAPI: قاعدة بيانات معزولة + تحميل الـhandlers الحقيقية.
//
// قاعدة البيانات:
//  - لو TEST_DATABASE_URL متظبط، بنستخدمه (قاعدة فاضية مخصصة للاختبار بس).
//  - لو مش متظبط، بنشغّل Postgres حقيقي (WASM) من @electric-sql/pglite لو متسطّب،
//    وبنفتح له سوكيت عشان مكتبة pg تشتغل عليه بconnections متعددة (لازم لاختبارات التزامن).
//  - لو الاتنين مش موجودين، الاختبارات بتفشل بصوت عالي بدل ما تعدّي من غير ما تجري.
//
// ملاحظة: مفيش أي DDL هنا بيعمل جداول التطبيق. الجداول بتيجي من supabase/migrations
// بس، وده اللي بنختبره. اللي بنعمله في الـbootstrap هو بدائل حاجات بتوفرها Supabase
// ومش جزء من سكيما التطبيق: auth.users، auth.uid()، gen_random_bytes (pgcrypto)،
// ودورين anon/authenticated عشان نقدر نتأكد إن صلاحياتهم مسحوبة.

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import esbuild from 'esbuild';
import pg from 'pg';

const root = path.resolve(import.meta.dirname, '..', '..');
const require = createRequire(import.meta.url);

const BOOTSTRAP = `
create schema if not exists auth;
create table if not exists auth.users (id uuid primary key, email text);
create or replace function auth.uid() returns uuid language sql stable as $$ select null::uuid $$;

do $bootstrap$
begin
    if not exists (
        select 1 from pg_proc p join pg_namespace n on n.oid = p.pronamespace
        where n.nspname = 'public' and p.proname = 'gen_random_bytes'
    ) then
        create function gen_random_bytes(int) returns bytea language sql volatile
        as $fn$ select decode(string_agg(lpad(to_hex((random() * 255)::int), 2, '0'), ''), 'hex')
                  from generate_series(1, $1) $fn$;
    end if;
    if not exists (select 1 from pg_roles where rolname = 'anon') then
        create role anon nologin;
    end if;
    if not exists (select 1 from pg_roles where rolname = 'authenticated') then
        create role authenticated nologin;
    end if;
end
$bootstrap$;
`;

// ===== تحميل ملفات api/*.ts الحقيقية =====
// esbuild بيحوّل TS لـCJS، والـrequire بيرجّع الملفات النسبية لملفات api تانية.
const moduleCache = new Map();

export function loadApi(name) {
    const file = path.join(root, 'api', name.endsWith('.ts') ? name : `${name}.ts`);
    if (moduleCache.has(file)) return moduleCache.get(file).exports;
    const mod = { exports: {} };
    moduleCache.set(file, mod);
    const { code } = esbuild.transformSync(fs.readFileSync(file, 'utf8'), {
        loader: 'ts', format: 'cjs', target: 'node20',
    });
    const req = (id) => {
        if (id.startsWith('.')) {
            const resolved = path.resolve(path.dirname(file), id).replace(/\.js$/, '.ts');
            return loadApi(path.relative(path.join(root, 'api'), resolved));
        }
        return require(id);
    };
    new Function('exports', 'module', 'require', code)(mod.exports, mod, req);
    return mod.exports;
}

// ===== تشغيل قاعدة البيانات =====
// بنستخدم pool واحد بس (اللي جوه api/_lib.ts) عشان الاختبار يمشي على نفس مسار
// الإنتاج: كل الطلبات والتحقق من البيانات بيمرّوا على نفس الاتصال.
const lib = loadApi('_lib');

export async function setup() {
    let stop;
    let isPglite = false;

    if (process.env.TEST_DATABASE_URL) {
        process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
        stop = async () => {};
    } else {
        let PGlite;
        let PGLiteSocketServer;
        try {
            ({ PGlite } = await import('@electric-sql/pglite'));
            ({ PGLiteSocketServer } = await import('@electric-sql/pglite-socket'));
        } catch {
            throw new Error(
                'مفيش قاعدة بيانات للاختبار: ظبّط TEST_DATABASE_URL على قاعدة فاضية مخصصة للاختبار، '
                + 'أو سطّب @electric-sql/pglite و@electric-sql/pglite-socket للتشغيل المحلي.',
            );
        }
        isPglite = true;
        const db = new PGlite();
        const port = 41000 + Math.floor(Math.random() * 15000);
        const server = new PGLiteSocketServer({ db, port, host: '127.0.0.1', maxConnections: 4 });
        await server.start();
        process.env.DATABASE_URL = `postgresql://postgres@127.0.0.1:${port}/postgres?sslmode=disable`;
        stop = async () => {
            await lib.closePool();
            await server.stop();
            await db.close();
        };
    }

    const query = (text, params) => lib.q(text, params);
    await applyMigrations({ query });
    // PGlite محرك واحد (connection واحدة) مهما اتفتح من سوكيت، فاختبارات التزامن
    // الحقيقية بتتقيس على Postgres في CI (TEST_DATABASE_URL) وبتتخطى محلياً.
    return { query, stop, isPglite };
}

export const migrationsDir = path.join(root, 'supabase', 'migrations');

export function migrationFiles() {
    return fs.readdirSync(migrationsDir).filter((name) => name.endsWith('.sql')).sort();
}

export async function applyMigrations(db, { bootstrap = true } = {}) {
    if (bootstrap) await db.query(BOOTSTRAP);
    for (const name of migrationFiles()) {
        const sql = fs.readFileSync(path.join(migrationsDir, name), 'utf8');
        await db.query(sql);
    }
}

// ===== مساعدات الطلبات =====
export function makeReq({ body = {}, token, ip = '10.0.0.1', url = '', headers: extra = {} } = {}) {
    const headers = { 'x-forwarded-for': ip, ...extra };
    if (token) headers.authorization = `Bearer ${token}`;
    return { method: 'POST', body, headers, url };
}

export async function call(handler, opts) {
    const req = makeReq(opts);
    let status = 200;
    let payload;
    const res = {
        status(code) { status = code; return res; },
        json(value) { payload = value; },
        setHeader() {},
    };
    await handler(req, res);
    return { status, body: payload };
}

// ===== مساعدات البيانات =====
const { hashPassword, tokenHash } = { hashPassword: lib.hashPassword, tokenHash: lib.tokenHash };

export { hashPassword, tokenHash };

export async function createProfile(db, {
    role = 'teacher', name = 'مدرس تجريبي', email = null, phone = null,
    status = 'approved', admin = false, ownerId = null, teacherId = null, password = 'password123',
} = {}) {
    const rows = await db.query(
        `insert into profiles (role, full_name, email, phone, password_hash, approval_status, is_admin, owner_id, teacher_id)
         values ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         returning id, role, full_name, email, phone, approval_status, is_admin`,
        [role, name, email, phone, hashPassword(password), status, admin, ownerId, teacherId],
    );
    return rows[0];
}

export async function issueToken(db, profileId) {
    const token = `tok_${Math.random().toString(16).slice(2)}${Date.now().toString(16)}`;
    await db.query('insert into sessions (profile_id, token_hash) values ($1, $2)', [profileId, tokenHash(token)]);
    return token;
}

export async function expireToken(db, token) {
    await db.query("update sessions set expires_at = now() - interval '1 day' where token_hash = $1", [tokenHash(token)]);
}

export async function createExam(db, teacherId, { title = 'امتحان', status = 'draft', hideScore = false, minutes = null, code = null } = {}) {
    const rows = await db.query(
        `insert into exams (teacher_id, title, subject, grade, minutes, status, hide_score, code)
         values ($1, $2, 'رياضيات', 'الصف الثالث', $3, $4, $5, $6)
         returning id, title, status, hide_score, code`,
        [teacherId, title, minutes, status, hideScore, code],
    );
    return rows[0];
}

export async function addQuestion(db, examId, { n = 1, type = 'mcq', marks = 2, text = 'سؤال', options = ['أ', 'ب'], answer = 0, topic = 'درس' } = {}) {
    const q = await db.query(
        `insert into questions (exam_id, n, type, text, options, marks, topic)
         values ($1, $2, $3::question_type, $4, $5::jsonb, $6, $7) returning id`,
        [examId, n, type, text, JSON.stringify(options), marks, topic],
    );
    await db.query(
        'insert into question_keys (question_id, answers, model_answer) values ($1, $2::int[], $3)',
        [q[0].id, type === 'open' ? null : [answer], type === 'open' ? 'إجابة نموذجية' : null],
    );
    return q[0].id;
}

export async function truncateAll(db) {
    const tables = await db.query(
        `select tablename from pg_tables where schemaname = 'public' order by tablename`,
    );
    const names = tables.map((row) => `public."${row.tablename}"`).join(', ');
    if (names) await db.query(`truncate ${names} restart identity cascade`);
}

export async function tableNames(db) {
    const rows = await db.query(
        `select tablename from pg_tables where schemaname = 'public' order by tablename`,
    );
    return rows.map((row) => row.tablename);
}
