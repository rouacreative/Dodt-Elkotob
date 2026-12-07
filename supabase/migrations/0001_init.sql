-- منصة الامتحانات: الجداول وسياسات الوصول
-- كل الجداول مربوطة بـauth.users، والـservice_role بس هو اللي بيلمس الدرجات النهائية.

create type user_role as enum ('teacher', 'student');
create type exam_status as enum ('draft', 'published', 'closed');
create type question_type as enum ('mcq', 'mrq', 'open');
create type attempt_status as enum ('in_progress', 'submitted', 'graded');

-- 1) البروفايل: كل مستخدم ليه صف واحد، والمدرس مرتبط بمدرسه لو كان طالب
create table profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    role user_role not null default 'student',
    full_name text not null default '',
    teacher_id uuid references profiles(id) on delete set null,
    created_at timestamptz not null default now()
);

-- 2) دعوات المدرسين: مفيش تسجيل مفتوح، المدرس بيدعي اللي بعده
create table invitations (
    id uuid primary key default gen_random_uuid(),
    inviter_id uuid not null references profiles(id) on delete cascade,
    email text not null,
    token text not null unique default encode(gen_random_bytes(24), 'hex'),
    role user_role not null default 'teacher',
    expires_at timestamptz not null default now() + interval '14 days',
    used_at timestamptz,
    created_at timestamptz not null default now()
);

-- 3) الامتحان
create table exams (
    id uuid primary key default gen_random_uuid(),
    teacher_id uuid not null references profiles(id) on delete cascade,
    title text not null,
    subject text not null default '',
    grade text not null default '',
    minutes int,
    published_at timestamptz,
    status exam_status not null default 'draft',
    created_at timestamptz not null default now()
);

-- 4) الأسئلة: من غير مفاتيح الإجابة (المفاتيح في question_keys)
create table questions (
    id uuid primary key default gen_random_uuid(),
    exam_id uuid not null references exams(id) on delete cascade,
    n int not null,
    type question_type not null default 'mcq',
    text text not null,
    options jsonb not null default '[]'::jsonb,
    marks numeric(5,2) not null default 1,
    unique (exam_id, n)
);

-- 5) مفاتيح الإجابة: ممنوعة تمامًا على الطالب، والمدرس بيشوفها
create table question_keys (
    question_id uuid primary key references questions(id) on delete cascade,
    answers int[],
    model_answer text,
    rubric text
);

-- 6) المحاولة: بتتفتح بلينك فيه توكن
create table attempts (
    id uuid primary key default gen_random_uuid(),
    exam_id uuid not null references exams(id) on delete cascade,
    student_id uuid references profiles(id) on delete set null,
    student_name text not null default '',
    token text not null unique default encode(gen_random_bytes(24), 'hex'),
    status attempt_status not null default 'in_progress',
    started_at timestamptz not null default now(),
    submitted_at timestamptz,
    score numeric(6,2),
    max_score numeric(6,2),
    token_expires_at timestamptz not null default now() + interval '30 days'
);

-- 7) الإجابات
create table answers (
    attempt_id uuid not null references attempts(id) on delete cascade,
    question_id uuid not null references questions(id) on delete cascade,
    chosen int[],
    text text,
    auto_marks numeric(5,2),
    ai_suggested numeric(5,2),
    ai_reason text,
    awarded_marks numeric(5,2),
    approved_by uuid references profiles(id) on delete set null,
    approved_at timestamptz,
    primary key (attempt_id, question_id)
);

create index on exams (teacher_id);
create index on attempts (exam_id);
create index on attempts (student_id);
create index on answers (question_id);

-- ===== RLS =====
alter table profiles enable row level security;
alter table invitations enable row level security;
alter table exams enable row level security;
alter table questions enable row level security;
alter table question_keys enable row level security;
alter table attempts enable row level security;
alter table answers enable row level security;

create or replace function my_role() returns user_role
language sql stable security definer set search_path = public as
$$ select role from profiles where id = auth.uid() $$;

create or replace function owns_exam(p_exam uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from exams e where e.id = p_exam and e.teacher_id = auth.uid()) $$;

create or replace function owns_attempt(p_attempt uuid) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from attempts a join exams e on e.id = a.exam_id
                  where a.id = p_attempt and e.teacher_id = auth.uid()) $$;

-- البروفايل: صاحبه بس، والمدرس يشوف طلابه
create policy profiles_self on profiles for select using (id = auth.uid() or teacher_id = auth.uid());
create policy profiles_update_self on profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy profiles_insert_self on profiles for insert with check (id = auth.uid());

-- الدعوات: اللي بعتها بس
create policy invitations_owner on invitations for all using (inviter_id = auth.uid()) with check (inviter_id = auth.uid());

-- الامتحانات: المدرس بيدير امتحاناته، والطالب يشوف المنشور بس
create policy exams_teacher on exams for all using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy exams_student_read on exams for select using (status = 'published');

-- الأسئلة: مع الامتحان
create policy questions_teacher on questions for all using (owns_exam(exam_id)) with check (owns_exam(exam_id));
create policy questions_student_read on questions for select using (
    exists (select 1 from exams e where e.id = questions.exam_id and e.status = 'published')
);

-- مفاتيح الإجابة: المدرس بس. مفيش أي سياسة للطالب.
create policy question_keys_teacher on question_keys for all
    using (exists (select 1 from questions q where q.id = question_keys.question_id and owns_exam(q.exam_id)))
    with check (exists (select 1 from questions q where q.id = question_keys.question_id and owns_exam(q.exam_id)));

-- المحاولات: المدرس يشوف محاولات امتحاناته، والطالب يشوف محاولته
create policy attempts_teacher on attempts for select using (owns_attempt(id));
create policy attempts_teacher_update on attempts for update using (owns_attempt(id)) with check (owns_attempt(id));
create policy attempts_student on attempts for select using (student_id = auth.uid());
create policy attempts_student_update on attempts for update using (student_id = auth.uid() and status = 'in_progress') with check (student_id = auth.uid());

-- الإجابات: من خلال المحاولة، والطالب مايقدرش يكتب awarded_marks
create policy answers_read on answers for select using (owns_attempt(attempt_id) or exists (select 1 from attempts a where a.id = answers.attempt_id and a.student_id = auth.uid()));
create policy answers_teacher_write on answers for all using (owns_attempt(attempt_id)) with check (owns_attempt(attempt_id));

-- الملاحظة: التصحيح الآلي وتسجيل الدرجة بيحصلوا في Edge Function بالـservice_role،
-- لأن الطالب مش مسموح له يكتب في answers أصلًا (مفيش سياسة insert ليه).
