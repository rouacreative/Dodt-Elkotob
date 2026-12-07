-- مصادقة داخل القاعدة: كلمة السر hash والجلسات في جدول.
-- السبب: السيرفر بيكلم القاعدة مباشرة، فمش محتاجين أي مفتاح API في المتصفح ولا في الواجهة.

alter table profiles add column if not exists email text;
alter table profiles add column if not exists password_hash text;
alter table profiles add column if not exists created_by uuid references profiles(id) on delete set null;

-- الحسابات بقت مستقلة عن auth.users، فالمعرّف بيتولّد هنا.
alter table profiles alter column id set default gen_random_uuid();

-- الجلسات: التوكن نفسه مش متخزن، المتخزن بصمته بس.
create table if not exists sessions (
    id uuid primary key default gen_random_uuid(),
    profile_id uuid not null references profiles(id) on delete cascade,
    token_hash text not null unique,
    created_at timestamptz not null default now(),
    expires_at timestamptz not null default now() + interval '30 days',
    last_seen_at timestamptz
);

create index if not exists sessions_profile_idx on sessions (profile_id);
alter table sessions enable row level security;

do $$
begin
    if exists (
        select 1 from information_schema.table_constraints
        where constraint_name = 'profiles_id_fkey' and table_name = 'profiles'
    ) then
        alter table profiles drop constraint profiles_id_fkey;
    end if;
end $$;
-- الإيميل مينفعش يتكرر (بنقارنه بحروف صغيرة).
create unique index if not exists profiles_email_key on profiles (lower(email)) where email is not null;
