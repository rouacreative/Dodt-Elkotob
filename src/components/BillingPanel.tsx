// قسم «الاشتراك والمدفوعات»: حالة الاشتراك، تحويل إنستاباي، وسجل الفواتير.
// المدرس بيبعت رقم عملية التحويل، والإدارة هي اللي بتأكد يدوي — مفيش بوابة دفع ولا تفعيل أوتوماتيك.
import React from 'react';
import { ar } from '../lib/text';
import { billingApi, type Invoice, type PendingInvoice, type Subscription } from '../exams/api';

const statusText: Record<string, string> = {
    trial: 'تجربة',
    active: 'مفعّل',
    expired: 'منتهي',
};

const invoiceText: Record<string, string> = {
    pending: 'مستنية تأكيد',
    confirmed: 'متأكدة',
    rejected: 'مرفوضة',
};

const fmt = (value: string | null) => (value ? new Date(value).toLocaleDateString('ar-EG') : '—');

export function BillingPanel() {
    const [subscription, setSubscription] = React.useState<Subscription | null>(null);
    const [invoices, setInvoices] = React.useState<Invoice[]>([]);
    const [price, setPrice] = React.useState(149);
    const [instapay, setInstapay] = React.useState('');
    const [pending, setPending] = React.useState(false);
    const [reference, setReference] = React.useState('');
    const [note, setNote] = React.useState('');
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    const [notice, setNotice] = React.useState('');

    const load = React.useCallback(() => {
        billingApi
            .status()
            .then((data) => {
                setSubscription(data.subscription);
                setInvoices(data.invoices);
                setPrice(data.price);
                setInstapay(data.instapayNumber);
                setPending(Boolean(data.instapayPending));
            })
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب حالة الاشتراك'));
    }, []);

    React.useEffect(() => { load(); }, [load]);

    const submit = async () => {
        setBusy(true);
        setError('');
        setNotice('');
        try {
            await billingApi.submitPayment({ reference: reference.trim(), note: note.trim() });
            setReference('');
            setNote('');
            setNotice('سجّلنا التحويل. الاشتراك بيتفعّل بعد ما الإدارة تتأكد من العملية.');
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نسجّل التحويل');
        } finally {
            setBusy(false);
        }
    };

    const hasPendingInvoice = invoices.some((invoice) => invoice.status === 'pending');

    return (
        <>
            <section className="tsh-block">
                <h2 className="tsh-block-title">اشتراكك</h2>
                {error ? <p className="tsh-note is-err">{error}</p> : null}
                <div className="tsh-kpis">
                    <div className="tsh-kpi">
                        <span className="tsh-kpi-label">الحالة</span>
                        <span className="tsh-kpi-value">{subscription ? statusText[subscription.status] || subscription.status : '—'}</span>
                        <span className="tsh-kpi-hint">
                            {subscription?.renews_at ? `يتجدد ${fmt(subscription.renews_at)}` : 'مفيش تجديد مجدول'}
                        </span>
                    </div>
                    <div className="tsh-kpi">
                        <span className="tsh-kpi-label">السعر</span>
                        <span className="tsh-kpi-value">{ar(price)} ج</span>
                        <span className="tsh-kpi-hint">كل شهر</span>
                    </div>
                    <div className="tsh-kpi">
                        <span className="tsh-kpi-label">فواتير</span>
                        <span className="tsh-kpi-value">{ar(invoices.length)}</span>
                        <span className="tsh-kpi-hint">{hasPendingInvoice ? 'فيه فاتورة مستنية التأكيد' : 'مفيش فواتير معلّقة'}</span>
                    </div>
                </div>
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">الدفع بإنستاباي</h2>
                {pending ? (
                    <p className="tsh-note is-err">تعليمات الدفع (رقم إنستاباي) قيد التأكيد — هتظهر هنا أول ما تتأكد.</p>
                ) : (
                    <p className="tsh-soon-text">
                        حوّل {ar(price)} جنيه على رقم إنستاباي: <strong dir="ltr">{instapay || '—'}</strong>، وبعدها اكتب رقم
                        العملية هنا. الاشتراك بيتفعّل بعد ما الإدارة تتأكد من التحويل — مش أوتوماتيك.
                    </p>
                )}
                <div className="tsh-form">
                    <label className="tsh-field">
                        <span className="tsh-label">رقم عملية التحويل</span>
                        <input
                            className="tsh-input"
                            value={reference}
                            onChange={(event) => setReference(event.target.value)}
                            placeholder="مثال: 8892341"
                        />
                    </label>
                    <label className="tsh-field">
                        <span className="tsh-label">ملاحظة (اختياري)</span>
                        <input
                            className="tsh-input"
                            value={note}
                            onChange={(event) => setNote(event.target.value)}
                            placeholder="اسم المُحوِّل أو وقت التحويل"
                        />
                    </label>
                    <button
                        type="button"
                        className="tsh-btn is-primary"
                        disabled={busy || hasPendingInvoice || reference.trim().length < 4}
                        onClick={() => { void submit(); }}
                    >
                        {busy ? 'بنسجّل…' : hasPendingInvoice ? 'فيه فاتورة مستنية التأكيد' : 'سجّل التحويل'}
                    </button>
                </div>
                {notice ? <p className="tsh-note is-ok">{notice}</p> : null}
            </section>

            <section className="tsh-block">
                <h2 className="tsh-block-title">سجل الفواتير</h2>
                {invoices.length === 0 ? (
                    <p className="tsh-soon-text">لسه مفيش فواتير. أول ما تسجّل تحويل هتلاقيه هنا.</p>
                ) : (
                    <ul className="tsh-students">
                        {invoices.map((invoice) => (
                            <li key={invoice.id} className="tsh-student">
                                <span className="tsh-student-name">{ar(invoice.amount)} ج · إنستاباي</span>
                                <span className="tsh-student-meta">
                                    عملية {invoice.reference} · {fmt(invoice.created_at)}
                                    {invoice.note ? ` · ${invoice.note}` : ''}
                                </span>
                                <span className={`tsh-chip ${invoice.status === 'confirmed' ? 'is-live' : 'is-draft'}`}>
                                    {invoiceText[invoice.status] || invoice.status}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </>
    );
}

// شاشة الإدارة: الفواتير المستنية التأكيد اليدوي.
export function AdminInvoices() {
    const [rows, setRows] = React.useState<PendingInvoice[] | null>(null);
    const [busy, setBusy] = React.useState('');
    const [error, setError] = React.useState('');
    const [notice, setNotice] = React.useState('');

    const load = React.useCallback(() => {
        billingApi
            .pending()
            .then((data) => setRows(data.invoices))
            .catch((err: unknown) => setError(err instanceof Error ? err.message : 'مقدرناش نجيب الفواتير'));
    }, []);

    React.useEffect(() => { load(); }, [load]);

    const decide = async (id: string, confirmed: boolean) => {
        setBusy(id);
        setError('');
        setNotice('');
        try {
            await billingApi.decide(id, confirmed);
            setNotice(confirmed ? 'الفاتورة اتأكدت والاشتراك اتفعّل شهر.' : 'الفاتورة اترفضت.');
            load();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'مقدرناش نحدّث الفاتورة');
        } finally {
            setBusy('');
        }
    };

    return (
        <section className="tsh-block">
            <h2 className="tsh-block-title">فواتير مستنية التأكيد</h2>
            {error ? <p className="tsh-note is-err">{error}</p> : null}
            {notice ? <p className="tsh-note is-ok">{notice}</p> : null}
            {rows === null ? <p className="tsh-soon-text">بنحمّل…</p> : null}
            {rows && rows.length === 0 ? <p className="tsh-soon-text">مفيش فواتير مستنية تأكيد دلوقتي.</p> : null}
            {rows && rows.length ? (
                <ul className="tsh-students">
                    {rows.map((row) => (
                        <li key={row.id} className="tsh-student">
                            <span className="tsh-student-name">{row.teacher_name || row.teacher_email}</span>
                            <span className="tsh-student-meta">
                                {ar(row.amount)} ج · عملية {row.reference} · {fmt(row.created_at)}
                            </span>
                            <span className="tsh-booklet-actions">
                                <button
                                    type="button"
                                    className="tsh-btn is-primary"
                                    disabled={busy === row.id}
                                    onClick={() => { void decide(row.id, true); }}
                                >
                                    أكّد
                                </button>
                                <button
                                    type="button"
                                    className="tsh-btn is-danger"
                                    disabled={busy === row.id}
                                    onClick={() => { void decide(row.id, false); }}
                                >
                                    ارفض
                                </button>
                            </span>
                        </li>
                    ))}
                </ul>
            ) : null}
        </section>
    );
}
