-- صلاحيات الإدارة: حالة رابعة (إيقاف مؤقت) للمدرس.
alter table profiles drop constraint if exists profiles_approval_status_check;
alter table profiles add constraint profiles_approval_status_check check (approval_status in ('pending', 'approved', 'rejected', 'suspended'));
