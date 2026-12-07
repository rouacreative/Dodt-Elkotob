-- موافقة الإدارة على حساب المدرس: التسجيل مفتوح، والحساب يفضل pending
-- لحد ما الأدمن يوافق. الموافقة على المدرس مرة واحدة، مش على كل امتحان.

alter table profiles add column if not exists approval_status text not null default 'approved';
alter table profiles add column if not exists approved_at timestamptz;
alter table profiles add column if not exists approved_by uuid references profiles(id) on delete set null;
alter table profiles add column if not exists is_admin boolean not null default false;

do $$
begin
    if not exists (
        select 1 from pg_constraint where conname = 'profiles_approval_status_check'
    ) then
        alter table profiles add constraint profiles_approval_status_check
            check (approval_status in ('pending', 'approved', 'rejected'));
    end if;
end $$;

create index if not exists profiles_approval_idx on profiles (approval_status) where approval_status <> 'approved';
