-- تحصين أمني: RLS على الجداول اللي بتتعمل من الكود + جدول عدّاد المحاولات.
-- سبب الملف: الجداول دي كانت بتتعمل في api/_lib.ts بـcreate table if not exists
-- من غير enable row level security، فكانت مكشوفة لأي مفتاح anon يتسرب.

alter table if exists student_groups enable row level security;
alter table if exists booklets enable row level security;
alter table if exists books enable row level security;
alter table if exists app_settings enable row level security;
alter table if exists subscriptions enable row level security;
alter table if exists invoices enable row level security;
alter table if exists student_group_members enable row level security;

-- مفيش أي سياسة = منع كامل لـanon/authenticated. السيرفر بيدخل بـDATABASE_URL
-- (دور المالك) وبيتخطى RLS، فالشغل كله بيفضل زي ما هو.

create table if not exists rate_limits (
    key text primary key,
    count integer not null default 0,
    window_start timestamptz not null default now()
);
alter table rate_limits enable row level security;

-- ملاحظة: سياسات 0001 كلها معتمدة على auth.uid()، والمنصة بقت بتعمل مصادقة
-- بنفسها (profiles.id مش مربوط بـauth.users). يعني auth.uid() دايمًا null
-- والسياسات دي مش بتسمح بأي حاجة. الحماية الفعلية هي شيكات الـAPI نفسها.
