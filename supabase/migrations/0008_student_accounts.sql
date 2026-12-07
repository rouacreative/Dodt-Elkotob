-- حساب التلميذ: موبايل + كلمة سر، وربط اختياري بمدرس بكود.
-- profiles موجود فيه role و teacher_id من الأول، فالناقص: الموبايل وكود المدرس.

alter table profiles add column if not exists phone text;

-- الموبايل هو اسم الدخول للتلميذ: رقم واحد = حساب واحد.
create unique index if not exists profiles_phone_key on profiles (phone) where phone is not null;

-- كود المدرس: التلميذ بيكتبه فيتربط بالمدرس، وممكن يفكّ الربط وقت ما يحب.
alter table profiles add column if not exists teacher_code text;
create unique index if not exists profiles_teacher_code_key on profiles (upper(teacher_code)) where teacher_code is not null;
create index if not exists profiles_teacher_idx on profiles (teacher_id) where teacher_id is not null;

-- المحاولة بتتسجل على الحساب لو التلميذ داخل بحساب، وبيفضل التوكن شغال زي ما هو.
create index if not exists attempts_student_started_idx on attempts (student_id, started_at desc) where student_id is not null;
