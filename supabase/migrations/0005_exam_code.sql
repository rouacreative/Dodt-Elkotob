-- كود دخول قصير للامتحان (الطالب بيكتبه بدل اللينك) + خيار إخفاء الدرجة + تعليم التسليم بعد الوقت.
alter table exams add column if not exists code text;
alter table exams add column if not exists hide_score boolean not null default false;
alter table attempts add column if not exists late boolean not null default false;
create unique index if not exists exams_code_key on exams (upper(code)) where code is not null;
