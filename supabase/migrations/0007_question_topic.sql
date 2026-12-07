-- محور/درس السؤال: عليه بيتحسب تحليل مستوى الطالب (دقة كل درس وأضعف الدروس).
alter table questions add column if not exists topic text not null default '';
