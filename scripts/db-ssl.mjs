// إعدادات TLS لقاعدة البيانات للسكربتات (نفس قاعدة api/_lib.ts).
// التحقق من الشهادة شغال دايماً. شهادة المزوّد بتتحمّل من:
//   DATABASE_CA_CERT       نص الشهادة نفسه في متغير بيئة
//   DATABASE_CA_CERT_FILE  مسار ملف الشهادة (أسهل في التشغيل اليدوي)
// أو من NODE_EXTRA_CA_CERTS (مخزن Node بيدعمها أصلاً) لو الاتنين مش متظبطين.
// Supabase pooler بيستخدم جذر خاص («Supabase Root 2021 CA») مش في المخزن العام،
// فلازم واحدة من التلاتة. ممنوع rejectUnauthorized:false.

import fs from 'node:fs';

export function databaseSsl(connectionString) {
    if (connectionString.includes('sslmode=disable')) return undefined;
    let ca = process.env.DATABASE_CA_CERT;
    const file = process.env.DATABASE_CA_CERT_FILE;
    if (!ca && file) {
        try {
            ca = fs.readFileSync(file, 'utf8');
        } catch (error) {
            console.error(`مش قادر أقرا DATABASE_CA_CERT_FILE (${file}): ${error instanceof Error ? error.message : error}`);
            process.exit(1);
        }
    }
    return ca ? { rejectUnauthorized: true, ca } : { rejectUnauthorized: true };
}

// رسالة واضحة بدل الخطأ الخام لو الشهادة مش معروفة.
export function tlsHint(error) {
    const message = error instanceof Error ? error.message : String(error);
    if (/self-signed certificate|certificate/i.test(message)) {
        return `${message}\nالشهادة مش معروفة: ظبّط DATABASE_CA_CERT_FILE على ملف شهادة المزوّد `
            + '(أو DATABASE_CA_CERT، أو NODE_EXTRA_CA_CERTS). متعطّلش التحقق.';
    }
    return message;
}
