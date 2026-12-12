-- A3: ميجريشن واحد مرتّب لكل الجداول والأعمدة والاندكسات اللي كانت بتتعمل
-- وقت الطلب جوه api/_lib.ts (ensureStudentSchema).
--
-- سبب الملف:
--  1) الجداول دي كانت بتتعمل من الـrequest handlers، فأي نشر جديد بيعدّل السكيما
--     في نص الطلب، وترتيب الأوامر كان غلط (alter ... enable row level security
--     على student_group_members قبل create table)، فأول تشغيل على سكيما فاضية بيفشل.
--  2) question_reports كانت بتتعمل من غير RLS خالص.
--  3) بعد الملف ده، السكيما بتيجي من الميجريشنز بس، والكود مابيعملش DDL.
--
-- الترتيب داخل الملف: create table → columns → indexes → RLS → grants.
-- كل الأوامر idempotent، فينفع يتنفّذ على قاعدة فيها البيانات الحالية.

-- ===== ١) الجداول =====
create table if not exists student_groups (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references profiles(id) on delete cascade,
    name text not null,
    code text not null,
    created_at timestamptz not null default now()
);

create table if not exists student_group_members (
    group_id uuid not null references student_groups(id) on delete cascade,
    student_id uuid not null references profiles(id) on delete cascade,
    joined_at timestamptz not null default now(),
    primary key (group_id, student_id)
);

create table if not exists booklets (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references profiles(id) on delete cascade,
    title text not null,
    subject text not null default '',
    grade text not null default '',
    lesson_key text not null default '',
    mode text not null default 'booklet',
    status text not null default 'draft',
    questions jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

create table if not exists books (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references profiles(id) on delete cascade,
    title text not null,
    subject text not null default '',
    grade text not null default '',
    status text not null default 'draft',
    items jsonb not null default '[]'::jsonb,
    created_at timestamptz not null default now()
);

create table if not exists question_reports (
    id uuid primary key default gen_random_uuid(),
    bank_id text not null,
    question_id text not null,
    kind text not null default 'other',
    note text not null default '',
    mode text not null default '',
    page text not null default '',
    ip text not null default '',
    status text not null default 'new',
    created_at timestamptz not null default now()
);

create table if not exists app_settings (
    key text primary key,
    value text not null default '',
    updated_at timestamptz not null default now()
);

create table if not exists subscriptions (
    teacher_id uuid primary key references profiles(id) on delete cascade,
    status text not null default 'trial',
    amount integer not null default 149,
    started_at timestamptz not null default now(),
    renews_at timestamptz
);

create table if not exists invoices (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references profiles(id) on delete cascade,
    amount integer not null default 149,
    method text not null default 'instapay',
    reference text not null default '',
    note text not null default '',
    status text not null default 'pending',
    created_at timestamptz not null default now(),
    decided_at timestamptz
);

create table if not exists rate_limits (
    key text primary key,
    count integer not null default 0,
    window_start timestamptz not null default now()
);

-- ===== ٢) الأعمدة على profiles =====
alter table profiles add column if not exists phone text;
alter table profiles add column if not exists teacher_code text;
alter table profiles add column if not exists school text;
alter table profiles add column if not exists subject text;
alter table profiles add column if not exists stage text;
alter table profiles add column if not exists owner_id uuid;
alter table profiles add column if not exists whatsapp text;
update profiles set whatsapp = '' where whatsapp is null;
alter table profiles alter column whatsapp set default '';
alter table profiles alter column whatsapp set not null;

-- ===== ٣) الاندكسات =====
create unique index if not exists profiles_phone_key on profiles (phone) where phone is not null;
create unique index if not exists profiles_teacher_code_key on profiles (upper(teacher_code)) where teacher_code is not null;
create index if not exists profiles_teacher_idx on profiles (teacher_id) where teacher_id is not null;
create index if not exists attempts_student_started_idx on attempts (student_id, started_at desc) where student_id is not null;
create unique index if not exists student_groups_code_key on student_groups (upper(code));
create index if not exists student_groups_teacher_idx on student_groups (teacher_id);
create index if not exists booklets_teacher_idx on booklets (teacher_id, created_at desc);
create index if not exists books_teacher_idx on books (teacher_id, created_at desc);
create index if not exists question_reports_created_idx on question_reports (created_at desc);
create index if not exists question_reports_question_idx on question_reports (bank_id, question_id);
create index if not exists invoices_teacher_idx on invoices (teacher_id, created_at desc);

-- ===== ٤) الإعدادات الافتراضية للمنصة =====
-- لحد ما الإدارة تأكد الرقم، تعليمات الدفع بتظهر «قيد التأكيد» ومش بنعرض الرقم للمدرس.
insert into app_settings (key, value) values ('instapay_number', '01111011288') on conflict (key) do nothing;
insert into app_settings (key, value) values ('instapay_confirmed', '0') on conflict (key) do nothing;

-- ===== ٥) RLS بعد ما الجداول اتوجدت =====
-- مفيش أي سياسة = منع كامل لـanon/authenticated. السيرفر بيدخل بدور المالك
-- (DATABASE_URL) وبيتخطى RLS، فالشغل كله بيفضل زي ما هو.
alter table profiles enable row level security;
alter table invitations enable row level security;
alter table exams enable row level security;
alter table questions enable row level security;
alter table question_keys enable row level security;
alter table attempts enable row level security;
alter table answers enable row level security;
alter table sessions enable row level security;
alter table statements enable row level security;
alter table student_groups enable row level security;
alter table student_group_members enable row level security;
alter table booklets enable row level security;
alter table books enable row level security;
alter table question_reports enable row level security;
alter table app_settings enable row level security;
alter table subscriptions enable row level security;
alter table invoices enable row level security;
alter table rate_limits enable row level security;

-- ===== ٦) سحب صلاحيات anon/authenticated =====
-- قاعدة البيانات دي مش بتتقرأ من المتصفح خالص (كل حاجة عن طريق الـAPI)، فأي
-- صلاحية لـanon أو authenticated على جداول public مش محتاجة وأي تسريب مفتاح
-- anon بيبقى قراءة/كتابة مباشرة. لو الدور مش موجود (بوستجرس عادي) بنتخطاه.
do $$
declare
    role_name text;
begin
    foreach role_name in array array['anon', 'authenticated'] loop
        if exists (select 1 from pg_roles where rolname = role_name) then
            execute format('revoke all on all tables in schema public from %I', role_name);
            execute format('revoke all on all sequences in schema public from %I', role_name);
            execute format('revoke all on all functions in schema public from %I', role_name);
            execute format('alter default privileges in schema public revoke all on tables from %I', role_name);
        end if;
    end loop;
end $$;
