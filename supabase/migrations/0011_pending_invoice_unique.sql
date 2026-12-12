-- A6: فاتورة واحدة pending لكل مدرس.
-- قبل كده الشيك كان select ثم insert من غير قيد في القاعدة، فطلبين متوازيين
-- كانوا بيعملوا فاتورتين مستنيتين لنفس المدرس.

-- قبل ما القيد يتعمل: لو البيانات الحالية فيها أكتر من pending لنفس المدرس
-- (من الثغرة القديمة)، بنسيب الأحدث وبنعلّم الباقي rejected عشان القيد ينفع.
update invoices
set status = 'rejected', decided_at = now()
where status = 'pending'
  and id not in (
      select distinct on (teacher_id) id
      from invoices
      where status = 'pending'
      order by teacher_id, created_at desc, id
  );

create unique index if not exists invoices_pending_teacher_key
    on invoices (teacher_id) where status = 'pending';
