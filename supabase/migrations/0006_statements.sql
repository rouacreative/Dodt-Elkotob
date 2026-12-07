-- بيان أوائل: المدرس بيحفظ إعداداته، والبيان بيتفتح بلينك عام من غير حساب.
create table if not exists statements (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references profiles(id) on delete cascade,
    slug text not null unique default encode(gen_random_bytes(6), 'hex'),
    exam_ids uuid[] not null,
    -- single = امتحان واحد، term = تراكمي على كل امتحانات المدرس في نفس المادة
    scope text not null default 'single',
    top_n int,
    show_score boolean not null default true,
    show_percent boolean not null default true,
    show_class boolean not null default true,
    school text not null default '',
    logo text,
    signature text not null default '',
    issued_on date not null default current_date,
    created_at timestamptz not null default now()
);
create index if not exists statements_teacher_idx on statements (teacher_id);
create index if not exists statements_slug_idx on statements (slug);
