-- A7: البيان العام بقى ليه إلغاء وانتهاء صلاحية.
-- قبل كده أي لينك بيان فضل شغال للأبد حتى لو المدرس عايز يشيله أو حسابه اتوقف.

alter table statements add column if not exists revoked_at timestamptz;
alter table statements add column if not exists expires_at timestamptz;

-- الاندكس على السلَج موجود من 0006، بس بنسأل على اللينكات الشغالة بس.
create index if not exists statements_live_idx on statements (slug)
    where revoked_at is null;
