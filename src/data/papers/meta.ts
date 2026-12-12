// مولّد من scripts/gen-data-meta.mjs — متعدّلش بإيدك.
// وصف خفيف لكل ورقة امتحان (بيتحمّل مع الموقع) + loader لملف الورقة بأسئلتها وصورها.
import type { ModelPaper } from '../types';

export type PaperSectionMeta = { title: string; marks: number | null };
export type PaperMeta = {
    id: string;
    title: string;
    subject: string;
    year: string;
    kind: 'ministry' | 'ours';
    minutes: number | null;
    sourceUrl: string | null;
    skipped: string | null;
    note: string | null;
    sections: PaperSectionMeta[];
    totalMarks: number | null;
    document: boolean;
    questionCount: number;
    marks: number;
    estimateMinutes: number;
};

export const PAPER_META: PaperMeta[] = [
    {
        "id": "eng-sec3-m1",
        "title": "نموذج الوزارة ١ — إنجليزي",
        "subject": "اللغة الإنجليزية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_1.pdf",
        "skipped": "الأسئلة المقالية ٤٠–٤٢ مش اختيار من متعدد، فمش داخلة الورقة. والأسئلة ٣٦–٣٩ (ترجمة عربي/إنجليزي) اتقرأت من صفحات الورقة نفسها واتضافت بعد ما كان نص الخيارات العربي مش واضح في ملف الوزارة.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: مقالية",
                "marks": 2
            },
            {
                "title": "رابعاً: مقالية",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 39,
        "marks": 50,
        "estimateMinutes": 60
    },
    {
        "id": "eng-sec3-m2",
        "title": "نموذج الوزارة ٢ — إنجليزي",
        "subject": "اللغة الإنجليزية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_2.pdf",
        "skipped": "الأسئلة المقالية ٤٠–٤٢ مش اختيار من متعدد، فمش داخلة في التصحيح.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: مقالية",
                "marks": 2
            },
            {
                "title": "رابعاً: مقالية",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 39,
        "marks": 51,
        "estimateMinutes": 60
    },
    {
        "id": "chem-sec3-m1",
        "title": "نموذج الوزارة ١ — كيمياء (إنجليزي)",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_1.pdf",
        "skipped": "السؤالين ٤٥ و٤٦ مقالى. والأسئلة ٨ و٢٥ نصها فى الورقة الأصلى مش مكتمل. والأسئلة ٤ و١٨ و٢٤ و٤١ و٤٢ منشورة ومعلّمة «غير محسوب».",
        "note": "الترويسة فيها قسم مقالي بدون درجات مكتوبة.",
        "sections": [
            {
                "title": "قسم مقالي (الدرجات غير مذكورة)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 37,
        "estimateMinutes": 65
    },
    {
        "id": "chem-sec3-m2",
        "title": "نموذج الوزارة ٢ — كيمياء (إنجليزي)",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_2.pdf",
        "skipped": "السؤالان ٤٥ و٤٦ في الورقة مقاليان (تفاعلات ومعادلات وأسماء مركبات) وليسا اختيارًا من متعدد فلم يُنشرا. والأسئلة ٢١ و٢٤ و٣٢ منشورة ومعلّمة «غير محسوب» لوجود أكثر من قراءة أو خلل مطبعي في الورقة.",
        "note": "الترويسة فيها قسم مقالي بدون درجات مكتوبة.",
        "sections": [
            {
                "title": "قسم مقالي (الدرجات غير مذكورة)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 40,
        "estimateMinutes": 65
    },
    {
        "id": "chem-sec3-m3",
        "title": "نموذج الوزارة ٢ — كيمياء (عربي)",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_2.pdf",
        "skipped": "النسخة العربية من نموذج الوزارة ٢. الأسئلة ٤٥ و٤٦ مقالية فمش اختيار من متعدد. والسؤال ٢٤ منشور ومعلّم «غير محسوب» لأن فيه خلل مطبعي في اختيارين، و٢٧ و٢٩ اتنشروا بعد مطابقة صيغهم بالنسخة الإنجليزية الرسمية (الورقة العربية طابعة الصيغ بدون روابط مزدوجة). والأسئلة ١١ و١٣ و٣٢ و٤٠ منشورة ومعلّمة «غير محسوب»: ١١ و١٣ فيهم أكتر من اختيار صحيح، ٣٢ وصف المركبين مش كفاية لتحديد الناتج، ٤٠ الصوديوم وبرمنجنات البوتاسيوم الاتنين مش بيفرّقوا. باقي ٣٩ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع، والإجابة والشرح من دودة الكتب.",
        "note": "الترويسة فيها قسم مقالي بدون درجات مكتوبة.",
        "sections": [
            {
                "title": "قسم مقالي (الدرجات غير مذكورة)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 39,
        "estimateMinutes": 65
    },
    {
        "id": "ar-sec3-m1",
        "title": "نموذج الوزارة ١ — عربي",
        "subject": "اللغة العربية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_1.pdf",
        "skipped": "الأسئلة المقالية ٧، ١٤، ٥٢، ٥٥ مش اختيار من متعدد، فمش داخلة في التصحيح. والسؤالان ٢٢ و٣٣ منشورين ومعلّمين «غير محسوب» لأن الإجابة تحتمل أكثر من قراءة.",
        "note": "ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.",
        "sections": [],
        "totalMarks": null,
        "document": false,
        "questionCount": 51,
        "marks": 49,
        "estimateMinutes": 75
    },
    {
        "id": "ar-sec3-m2",
        "title": "نموذج الوزارة ٢ — عربي",
        "subject": "اللغة العربية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_2.pdf",
        "skipped": "الأسئلة المقالية ٧، ١٤، ٥٢، ٥٥ مش اختيار من متعدد، فمش داخلة في التصحيح. والسؤالان ٤٣ و٥١ منشورين ومعلّمين «غير محسوب» لأن الإجابة تحتمل أكثر من قراءة.",
        "note": "ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.",
        "sections": [],
        "totalMarks": null,
        "document": false,
        "questionCount": 51,
        "marks": 49,
        "estimateMinutes": 75
    },
    {
        "id": "geo-sec3-m1",
        "title": "نموذج ١ — جغرافيا سياسية (ورقة الوزارة الرسمية)",
        "subject": "الجغرافيا السياسية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_1.pdf",
        "skipped": "سؤالان مقاليان في الورقة الرسمية: السؤال ٤٥ «ما العلاقة بين النظام العالمي الجديد والدول المتقدمة؟» والسؤال ٤٦ «ما مدى مصداقية العبارة؟» (دور الأمم المتحدة سياسياً في حل المشكلات بدول جنوب البحر المتوسط) — لم يُضمَّنا لأنهما ليسا اختياراً من متعدد. لم يُحذف أي سؤال موضوعي من الـ٤٤.",
        "note": "الترويسة فيها قسم مقالي بدون زمن أو درجات.",
        "sections": [
            {
                "title": "ثانياً: أسئلة مقالية (الدرجات غير مذكورة)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "geo-sec3-m2",
        "title": "نموذج ٢ — جغرافيا سياسية (ورقة الوزارة الرسمية)",
        "subject": "الجغرافيا السياسية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_2.pdf",
        "skipped": "سؤالان مقاليان في الورقة الرسمية: السؤال ٤٥ «من وجهة نظرك: كيف يمكن التغلب على مشكلات الرعاة في غرب أفريقيا؟» والسؤال ٤٦ «دلل جغرافياً على أثر انتهاء الحرب الباردة على القوة المورفولوجية للدول الربع الشمالي الشرقي» — لم يُضمَّنا لأنهما ليسا اختياراً من متعدد. لم يُحذف أي سؤال موضوعي من الـ٤٤.",
        "note": "الترويسة فيها قسم مقالي بدون زمن أو درجات.",
        "sections": [
            {
                "title": "ثانياً: أسئلة مقالية (الدرجات غير مذكورة)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "hist-sec3-m2",
        "title": "نموذج الوزارة ٢ — تاريخ",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_2.pdf",
        "skipped": "الملف أصله «الاختبار الاسترشادي الثاني لشهر نوفمبر ٢٠٢٥/٢٠٢٦». والسؤالان ١١ و٣٦ مقاليان (دلّل تاريخيًّا، وفنّد العبارة) فمش داخلين في التصحيح. والأسئلة ١٢، ١٤، ١٩، ٤٠ منشورة ومعلّمة «غير محسوب» لأن الإجابة تحتمل أكثر من قراءة.",
        "note": "ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.",
        "sections": [],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 40,
        "estimateMinutes": 65
    },
    {
        "id": "fr-sec3-m1",
        "title": "نموذج الوزارة ١ — فرنساوي",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/French_1_3_Secondar_1.pdf",
        "skipped": "أسئلة القواعد والتعبير من ٣٠ لـ٤٢ مش منشورة: نصها فى ملف الوزارة متداخل أو ناقص، ومحتاجة مراجعة على الصفحة. والسؤالان ٦ و١٥ منشورين ومعلّمين «غير محسوب».",
        "note": "ترويسة الورقة فيها العنوان بس، من غير زمن أو درجات.",
        "sections": [],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 28,
        "estimateMinutes": 45
    },
    {
        "id": "puremath-sec3-m1",
        "title": "نموذج الوزارة ١ — رياضيات بحتة",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_1.pdf",
        "skipped": "الأسئلة ١٩ و٢٠ مقالية (أوجد) فمش اختيار من متعدد. والأسئلة ١، ٢، ٣، ٥، ٧، ٩، ١٠، ١١، ١٣، ١٥، ١٧ منشورة بصورتها من ملف الوزارة لكن إجابتها معلّمة «غير محسوب»: الحل المحسوب مش مطابق لأي اختيار مطبوع، أو الشكل/الأرقام مش مقروءة بدقة كافية من الملف، فمش هنخمّن. السؤال ١٨ تأكدنا منه بالتفاضل.",
        "note": null,
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 11,
        "estimateMinutes": 45
    },
    {
        "id": "puremath-sec3-m2",
        "title": "نموذج الوزارة ٢ — رياضيات بحتة",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_2.pdf",
        "skipped": "الأسئلة ١٩ و٢٠ مقالية فمش اختيار من متعدد. والسؤالان ١ و٧ منشورين بصورتهما لكن إجابتهما معلّمة «غير محسوب»: الحل المحسوب مش مطابق لأي اختيار مطبوع، فمش هنخمّن. باقي ١٦ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع.",
        "note": null,
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 24,
        "estimateMinutes": 45
    },
    {
        "id": "applied-sec3-m2",
        "title": "نموذج الوزارة ٢ — رياضيات تطبيقية",
        "subject": "الرياضيات التطبيقية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_2.pdf",
        "skipped": "السؤالان ١٩ و٢٠ مقالية (أوجد) فمش اختيار من متعدد. والأسئلة ٢، ٣، ١١، ١٣، ١٤ منشورة بصورتها لكن إجابتها معلّمة «غير محسوب»: الشكل أو الأرقام في الملف مش مقروءة بدقة كافية، أو الحل المحسوب مش مطابق لأي اختيار مطبوع، فمش هنخمّن. باقي ١٣ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع.",
        "note": null,
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 18,
        "estimateMinutes": 25
    },
    {
        "id": "statistics-sec3-m2",
        "title": "نموذج الوزارة ٢ — إحصاء (عربي)",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_2.pdf",
        "skipped": "الأسئلة ٣٤ و٣٥ مقالية (توقع متغير عشوائي، وفترة ثقة) فمش اختيار من متعدد. والأسئلة ٦، ٧، ٩، ٢٥، ٢٨ منشورة بصورتها من ملف الوزارة لكن إجابتها معلّمة «غير محسوب»: البيانات أو الشكل مش مقروءين بدقة كافية، أو الحل المحسوب مش مطابق لأي اختيار مطبوع، فمش هنخمّن. باقي ٢٨ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع.",
        "note": null,
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 33,
        "marks": 49,
        "estimateMinutes": 50
    },
    {
        "id": "statistics-sec3-m1",
        "title": "نموذج الوزارة ١ — إحصاء (إنجليزي)",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_EN__3_Secondary_1.pdf",
        "skipped": "الأسئلة ٢ و٤ و١٩ و٢٣ منشورة بصورتها من صفحة الملف لأنها أشكال (شكل انتشار وصندوقين). والسؤالان ٣٤ و٣٥ مقاليان فمش اختيار من متعدد. الـ٣٣ سؤال المنشورين إجابتهم محسوبة ومطابقة لاختيار مطبوع.",
        "note": null,
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 33,
        "marks": 56,
        "estimateMinutes": 50
    },
    {
        "id": "statistics-sec3-en2",
        "title": "نموذج الوزارة ٢ — إحصاء (إنجليزي)",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_EN__3_Secondary_2.pdf",
        "skipped": "الأسئلة ٢ و٤ و١٩ و٢٣ منشورة بصورتها من صفحة الملف لأنها أشكال (شكل انتشار وصندوقين). والسؤالان ٣٤ و٣٥ مقاليان فمش اختيار من متعدد. والسؤال ٦ منشور ومعلّم «غير محسوب» لأن الحل المحسوب (٥/٦) مش مطابق لأي اختيار مطبوع، فمش هنخمّن. باقي ٢٨ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع. ملاحظة: جدول اختيارات السؤال ١٤ في الملف مطبوع فيه الحروف غلط، فسردنا الاختيارات بترتيبها الصح.",
        "note": null,
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 33,
        "marks": 55,
        "estimateMinutes": 50
    },
    {
        "id": "physics-sec3-m1",
        "title": "نموذج الوزارة ١ — فيزياء",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_1.pdf",
        "skipped": "السؤالان ٤٥ و٤٦ مقاليان (حساب) فمش اختيار من متعدد. والسؤالان ١٦ و٣٦ منشوران بصورتهما ومعلّمان «غير محسوب»: في ١٦ اتجاه لفّ الملف مش واضح من الشكل، وفي ٣٦ مواضع المؤشر على تدريج الأوميتر مش مقروءة بدقة. باقي ٤٢ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع. أسئلة الأشكال (٣٢ سؤال) منشورة بصورة الشكل من صفحة الملف، والإجابة والشرح من دودة الكتب.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 53,
        "estimateMinutes": 65
    },
    {
        "id": "physics-sec3-m2",
        "title": "نموذج الوزارة ٢ — فيزياء",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_2.pdf",
        "skipped": "السؤالان ٤٥ و٤٦ مقاليان فمش اختيار من متعدد. والسؤال ٢١ منشور ومعلّم «غير محسوب» لأن الاختيارين A و D كل واحد فيهم بيضاعف قراءة الأميتر الحراري (زيادة التردد لضعف بتضاعف ω، وتوصيل مكثف C على التوازي بيضاعف السعة) فالسؤال له إجابتان صح. والسؤال ٤٢ معلّم «غير محسوب» لأن صياغة الاختيارات ملخبطة: فرق الجهد لازم يبقى ٤ أمثال V (زيادة ٣V) والاختيار A بيقول «يزيد بمقدار 4V» وD بيقول «يزيد بمقدار 3V». والسؤال ٤٤ معلّم «غير محسوب» لأن البوابة (1) لازم تكون AND لكن نوع البوابة (2) مش بيتحدد من صفين جدول الحقيقة. باقي ٤١ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع. أسئلة الأشكال (٣٢ سؤال) منشورة بصورة الشكل من صفحة الملف، والإجابة والشرح من دودة الكتب.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 51,
        "estimateMinutes": 65
    },
    {
        "id": "physics-sec3-m3",
        "title": "نموذج الوزارة ١ — فيزياء (عربي)",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_AR_3_Secondary_1.pdf",
        "skipped": "النسخة العربية من نموذج الوزارة ١. السؤالان ٤٥ و٤٦ مقاليان (حساب) فمش اختيار من متعدد. والسؤالان ١٦ و٣٦ منشوران بصورتهما ومعلّمان «غير محسوب»: في ١٦ اتجاه لفّ الملف مش واضح من الشكل، وفي ٣٦ مواضع المؤشر على تدريج الأوميتر مش مقروءة بدقة. باقي ٤٢ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع. أسئلة الأشكال منشورة بصورة الشكل من صفحة الملف، والإجابة والشرح من دودة الكتب.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 53,
        "estimateMinutes": 85
    },
    {
        "id": "physics-sec3-m4",
        "title": "نموذج الوزارة ٢ — فيزياء (عربي)",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_AR_3_Secondary_2.pdf",
        "skipped": "النسخة العربية من نموذج الوزارة ٢. السؤالان ٤٥ و٤٦ مقاليان فمش اختيار من متعدد. والسؤال ٢١ منشور ومعلّم «غير محسوب» لأن الاختيارين أ و د كل واحد فيهم بيضاعف قراءة الأميتر الحراري فالسؤال له إجابتان صح. والسؤال ٤٢ معلّم «غير محسوب» لأن صياغة الاختيارات ملخبطة: فرق الجهد لازم يبقى ٤ أمثال V (زيادة ٣V) والاختيار أ بيقول «يزيد بمقدار 4V» ود بيقول «يزيد بمقدار 3V». والسؤال ٤٤ معلّم «غير محسوب» لأن البوابة (1) لازم تكون AND لكن نوع البوابة (2) مش بيتحدد من صفين جدول التحقق. باقي ٤١ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 51,
        "estimateMinutes": 85
    },
    {
        "id": "phy-sec3-model-1",
        "title": "نموذج دودة الكتب ١ — فيزياء",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_1.pdf",
        "skipped": "٢ أسئلة مقالية (السؤالان ٤٥ و٤٦ في الورقة الرسمية، القسم الثالث) لأنها ليست اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية: ٣٢ سؤال اختيار من متعدد بدرجة واحدة، و١٢ سؤال اختيار من متعدد بدرجتين، ثم سؤالان مقاليان بدرجتين لم يُضمَّنا. الورقة الرسمية لا تنص على زمن ولا على درجة كلية، فلم يُدرج حقل الزمن. الأسئلة مكتوبة من كتاب الطالب المدرسي للفصل الدراسي الأول (الأبواب الثمانية)، والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 56,
        "estimateMinutes": 65
    },
    {
        "id": "phy-sec3-model-2",
        "title": "نموذج دودة الكتب ٢ — فيزياء",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_1.pdf",
        "skipped": "٢ أسئلة مقالية (السؤالان ٤٥ و٤٦ في الورقة الرسمية، القسم الثالث) لأنها ليست اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار الورقة الرسمية الثانية (Model 2) وهي بنفس الهيكل: ٣٢ سؤال اختيار من متعدد بدرجة واحدة، و١٢ سؤال اختيار من متعدد بدرجتين، ثم سؤالان مقاليان بدرجتين لم يُضمَّنا. الورقة الرسمية لا تنص على زمن ولا على درجة كلية، فلم يُدرج حقل الزمن. الأسئلة مكتوبة من كتاب الطالب المدرسي للفصل الدراسي الأول (الأبواب الثمانية)، ولا يتكرر فيها أي سؤال من النموذج الأول. الإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 56,
        "estimateMinutes": 65
    },
    {
        "id": "chem-sec3-model-1",
        "title": "نموذج ١ — كيمياء (بأسلوب الوزارة)",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_1.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ٤٥ و٤٦ في الورقة الرسمية) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية (النموذج الإرشادي الأول — كيمياء): ٤٤ سؤال اختيار من متعدد، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمَّنا. ترويسة الورقة الرسمية لا تذكر زمن الامتحان ولا درجة لكل سؤال، فلم يُدرج حقل الزمن ولا الدرجات. الأسئلة مكتوبة من كتاب الطالب المدرسي للفصل الدراسي الأول (الأبواب الخمسة: العناصر الانتقالية، التحليل الكيميائي، الاتزان الكيميائي، الكيمياء الكهربية، الكيمياء العضوية)، والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أسئلة موضوعية",
                "marks": null
            },
            {
                "title": "أسئلة مقالية",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "chem-sec3-model-2",
        "title": "نموذج ٢ — كيمياء (بأسلوب الوزارة)",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_2.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ٤٥ و٤٦ في الورقة الرسمية) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية (النموذج الإرشادي الثاني — كيمياء): ٤٤ سؤال اختيار من متعدد، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمَّنا. ترويسة الورقة الرسمية لا تذكر زمن الامتحان ولا درجة لكل سؤال، فلم يُدرج حقل الزمن ولا الدرجات. الأسئلة مكتوبة من كتاب الطالب المدرسي للفصل الدراسي الأول (الأبواب الخمسة)، والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أسئلة موضوعية",
                "marks": null
            },
            {
                "title": "أسئلة مقالية",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "bio-sec3-model-1",
        "title": "نموذج ١ — أحياء (بأسلوب الوزارة)",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_EN_3_Secondary_1.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ٤٥ و٤٦ في الورقة الرسمية) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية (النموذج الإرشادي الأول — أحياء، ثالثة ثانوي، الفصل الدراسي الأول): القسم الأول ٣٢ سؤال اختيار من متعدد بدرجة واحدة لكل سؤال، والقسم الثاني ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمنا. درجات الأسئلة مأخوذة من ترويسة الورقة الرسمية، والورقة الرسمية لا تذكر زمن الامتحان فلم يُدرج حقل الزمن. الأسئلة مكتوبة من كتاب الطالب المدرسي للأحياء (اللغة العربية) للفصل الدراسي الأول — أبواب الدعامة والحركة، والتنسيق الهرموني، والتكاثر، والمناعة، وDNA، والأحماض النووية وتخليق البروتين، والأحياء وعلوم الأرض — والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 56,
        "estimateMinutes": 65
    },
    {
        "id": "bio-sec3-model-2",
        "title": "نموذج ٢ — أحياء (بأسلوب الوزارة)",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_EN_3_Secondary_2.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ٤٥ و٤٦ في الورقة الرسمية) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية (النموذج الإرشادي الثاني — أحياء، ثالثة ثانوي، الفصل الدراسي الأول): القسم الأول ٣٢ سؤال اختيار من متعدد بدرجة واحدة لكل سؤال، والقسم الثاني ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمنا. درجات الأسئلة مأخوذة من ترويسة الورقة الرسمية، والورقة الرسمية لا تذكر زمن الامتحان فلم يُدرج حقل الزمن. الأسئلة مكتوبة من كتاب الطالب المدرسي للأحياء (اللغة العربية) للفصل الدراسي الأول، ومختلفة تماماً عن أسئلة النموذج الأول، والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 56,
        "estimateMinutes": 65
    },
    {
        "id": "puremath-sec3-model-1",
        "title": "نموذج ١ — رياضيات بحتة (بأسلوب الوزارة)",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_1.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ١٩ و٢٠ في الورقة الرسمية، درجتان لكل منهما) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية (النموذج الاسترشادي الأول — الرياضيات البحتة، الشعبة العلمية، ثالثة ثانوي): القسم الأول ١٠ أسئلة اختيار من متعدد بدرجة واحدة لكل سؤال، والقسم الثاني ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (١٩ و٢٠) لم يُضمنا. الزمن المذكور في ترويسة الورقة الرسمية ساعتان، ودرجات الأسئلة مأخوذة منها أيضاً. الأسئلة مكتوبة من كتاب الطالب المدرسي للرياضيات البحتة (اللغة العربية) للصف الثالث الثانوي — وحدات: نظرية ذات الحدين، الأعداد المركبة، الهندسة والقياس في بعدين وثلاثة أبعاد، الخطوط المستقيمة والمستويات في الفراغ، الاشتقاق وتطبيقاته، سلوك الدالة ورسم المنحنيات، التكامل المحدد وتطبيقاته — والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجتان",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 26,
        "estimateMinutes": 25
    },
    {
        "id": "puremath-sec3-model-2",
        "title": "نموذج ٢ — رياضيات بحتة (بأسلوب الوزارة)",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_2.pdf",
        "skipped": "٢ سؤالان مقاليان في الورقة الرسمية (درجتان لكل منهما) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية (النموذج الاسترشادي الثاني — الرياضيات البحتة، الشعبة العلمية، ثالثة ثانوي): القسم الأول ١٠ أسئلة اختيار من متعدد بدرجة واحدة لكل سؤال، والقسم الثاني ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان لم يُضمنا. الزمن المذكور في ترويسة الورقة الرسمية ساعتان، والدرجات مأخوذة منها. الأسئلة مكتوبة من كتاب الطالب المدرسي للرياضيات البحتة (اللغة العربية) ومختلفة تماماً عن أسئلة النموذج الأول، والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجتان",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 26,
        "estimateMinutes": 25
    },
    {
        "id": "applied-sec3-model-1",
        "title": "نموذج ١ — رياضيات تطبيقية (بأسلوب الوزارة)",
        "subject": "الرياضيات التطبيقية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_2.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ١٩ و٢٠ في الورقة الرسمية، درجتان لكل منهما) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الوحيدة المتاحة للرياضيات التطبيقية (النموذج الاسترشادي الثاني — الشعبة العلمية رياضيات): القسم الأول ١٠ أسئلة اختيار من متعدد بدرجة واحدة لكل سؤال، والقسم الثاني ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (١٩ و٢٠) لم يُضمنا. الزمن المذكور في الترويسة ساعتان، والدرجات مأخوذة منها. الأسئلة مكتوبة من كتاب الطالب المدرسي للرياضيات التطبيقية (الميكانيكا) — الاستاتيكا: العزوم، القوى المستوية، الازدواجات؛ والديناميكا: الحركة في خط مستقيم، تطبيقات قوانين نيوتن، الشغل والطاقة والقدرة — والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجتان",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 26,
        "estimateMinutes": 25
    },
    {
        "id": "applied-sec3-model-2",
        "title": "نموذج ٢ — رياضيات تطبيقية (بأسلوب الوزارة)",
        "subject": "الرياضيات التطبيقية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_2.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ١٩ و٢٠ في الورقة الرسمية، درجتان لكل منهما) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على نفس هيكل ورقة الوزارة الرسمية الوحيدة المتاحة للرياضيات التطبيقية (النموذج الاسترشادي الثاني — الشعبة العلمية رياضيات)، والمادة ليس لها إلا هذه الورقة الاسترشادية في مجلد الوزارة، فاعتُمدت مرجعاً للنموذجين: القسم الأول ١٠ أسئلة اختيار من متعدد بدرجة واحدة، والقسم الثاني ٨ أسئلة اختيار من متعدد بدرجتين، ثم سؤالان مقاليان لم يُضمنا. الزمن ساعتان كما في الترويسة، والدرجات منها. الأسئلة من كتاب الطالب المدرسي للرياضيات التطبيقية (الميكانيكا): الاستاتيكا (العزوم، محصلة القوى، الازدواجات) والديناميكا (الحركة في خط مستقيم، قوانين نيوتن، الدفع، الشغل والطاقة والقدرة)، والإجابات والشروح من إعداد دودة الكتب.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجتان",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 26,
        "estimateMinutes": 25
    },
    {
        "id": "statistics-sec3-model-1",
        "title": "نموذج ١ — إحصاء (بأسلوب الوزارة)",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_EN__3_Secondary_1.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ٣٤ و٣٥ في الورقة الرسمية، درجتان لكل منهما) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الأولى للإحصاء (الشعبة الأدبية): القسم الأول ١٠ أسئلة اختيار من متعدد بدرجة واحدة، والقسم الثاني ٢٣ سؤالاً اختيار من متعدد بدرجتين، ثم سؤالان مقاليان (٣٤ و٣٥) لم يُضمنا. الزمن المذكور في الترويسة ثلاث ساعات (١٨٠ دقيقة)، والدرجات منها. الورقة الرسمية الأولى متاحة باللغة الإنجليزية فقط في مجلد الوزارة، والنسخة العربية متاحة للنموذج الثاني؛ والأسئلة مكتوبة من كتاب الطالب العربي (الإحصاء — الشعبة الأدبية): الارتباط والانحدار، الساق والأوراق والرباعيات ونصف المدى الربيعي، الاحتمال والاحتمال الشرطي والأحداث المستقلة، المتغير العشوائي المتقطع والتوقع والتباين والتوزيع الهندسي وذي الحدين، التوزيع الطبيعي وتطبيقاته، والتقدير الإحصائي وفترات الثقة. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجتان",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 33,
        "marks": 56,
        "estimateMinutes": 50
    },
    {
        "id": "statistics-sec3-model-2",
        "title": "نموذج ٢ — إحصاء (بأسلوب الوزارة)",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_2.pdf",
        "skipped": "٢ سؤالان مقاليان (السؤالان ٣٤ و٣٥ في الورقة الرسمية، درجتان لكل منهما) لأنهما ليسا اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الثانية للإحصاء (النموذج ٢ — الشعبة الأدبية، النسخة العربية): القسم الأول ١٠ أسئلة اختيار من متعدد بدرجة واحدة، والقسم الثاني ٢٣ سؤالاً اختيار من متعدد بدرجتين، ثم سؤالان مقاليان (٣٤ و٣٥) لم يُضمنا. الزمن ثلاث ساعات (١٨٠ دقيقة) كما في الترويسة، والدرجات منها. الأسئلة مكتوبة من كتاب الطالب العربي (الإحصاء — الشعبة الأدبية) في الوحدات الخمس: الارتباط والانحدار، المقاييس المتقدمة (الساق والأوراق والرباعيات ونصف المدى الربيعي)، الاحتمال، المتغيرات العشوائية والتوزيعات الاحتمالية، والتوزيع الطبيعي وفترات الثقة. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال درجتان",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 33,
        "marks": 56,
        "estimateMinutes": 50
    },
    {
        "id": "arabic-sec3-model-1",
        "title": "نموذج ١ — لغة عربية (بأسلوب الوزارة)",
        "subject": "اللغة العربية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_1.pdf",
        "skipped": "سؤال واحد مقالي (السؤال ٥٥ في الورقة الرسمية: كتابة كلمة افتتاحية في حدود ٨٠ كلمة) لأنه ليس اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الأولى للغة العربية (النموذج الاسترشادي الأول — ٢٠٢٦/٢٠٢٥): ٥٤ سؤال اختيار من متعدد (من ١ إلى ٥٤) بأربعة اختيارات لكل سؤال، ثم سؤال تعبير واحد (٥٥) لم يُضمن. الورقة الرسمية لا تذكر درجات لكل سؤال ولا زمناً في ترويستها، فلم يُسجَّل زمن، وسُجّلت الأسئلة بدرجة واحدة لكل سؤال على سبيل التوحيد فقط لا نقلاً عن الورقة. الأسئلة مأخوذة من كتاب الطالب المدرسي: موضوع القراءة «إرادة التغيير» لزكي نجيب محمود، وفصول الأدب (مدرسة الإحياء والبعث وجيل التطوير، الاتجاه الوجداني، مدرسة الديوان، مدرسة أبولو، مدرسة المهاجر، المقال، القصة القصيرة)، ومفاهيم البلاغة النقدية (التجربة الشعرية والوحدة الفنية والصورة البيانية والكناية)، وتدريبات النواسخ وإعراب الاسم والفعل والأدوات والممنوع من الصرف. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أسئلة الاختيار من متعدد",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 54,
        "marks": 54,
        "estimateMinutes": 80
    },
    {
        "id": "arabic-sec3-model-2",
        "title": "نموذج ٢ — لغة عربية (بأسلوب الوزارة)",
        "subject": "اللغة العربية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_2.pdf",
        "skipped": "سؤال واحد مقالي (السؤال ٥٥ في الورقة الرسمية: كتابة كلمة افتتاحية لندوة في حدود ٨٠ كلمة) لأنه ليس اختيار من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الثانية للغة العربية (النموذج الاسترشادي الثاني — ٢٠٢٦/٢٠٢٥): ٥٤ سؤال اختيار من متعدد (من ١ إلى ٥٤) بأربعة اختيارات لكل سؤال، ثم سؤال تعبير واحد (٥٥) لم يُضمن. الورقة الرسمية لا تذكر درجات لكل سؤال ولا زمناً في ترويستها، فلم يُسجَّل زمن، وسُجّلت الأسئلة بدرجة واحدة لكل سؤال على سبيل التوحيد فقط لا نقلاً عن الورقة. الأسئلة مأخوذة من كتاب الطالب المدرسي: موضوع القراءة «قيم إنسانية» في تكريم الإسلام الإنسان، وفصول الأدب (مدرسة الإحياء والبعث وجيل التطوير، الاتجاه الوجداني، مدرسة الديوان، مدرسة أبولو، مدرسة المهاجر، المقال، القصة القصيرة)، ومفاهيم البلاغة النقدية (التجربة الشعرية والوحدة الفنية والصورة البيانية والكناية)، وتدريبات النواسخ وإعراب الاسم والفعل والأدوات والممنوع من الصرف. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أسئلة الاختيار من متعدد",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 54,
        "marks": 54,
        "estimateMinutes": 80
    },
    {
        "id": "eng-sec3-model-1",
        "title": "نموذج ١ — إنجليزي لغة أولى (بأسلوب الوزارة)",
        "subject": "اللغة الإنجليزية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_1.pdf",
        "skipped": "٣ أسئلة مقالية في الورقة الرسمية: السؤال ٤٠ و٤١ (درجتان لكل منهما، عن رواية الكونت دي مونت كريستو) والسؤال ٤٢ (خمس درجات، كتابة فقرة من ستة أسطر) — لم تُضمن لأنها ليست اختياراً من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الأولى للإنجليزية (لغة أولى): ٢٧ سؤالاً موضوعياً بدرجة واحدة (مفردات وقواعد ثم سؤالان في فهم نصين)، و١٢ سؤالاً موضوعياً بدرجتين (تراكيب وقواعد ثم ترجمة وأسئلة فهم)، ثم أسئلة مقالية لم تُضمن (٤٠ و٤١ بدرجتين لكل منهما، و٤٢ بخمس درجات). الورقة الرسمية لا تذكر زمناً في ترويستها، فلم يُسجَّل زمن، والدرجات مأخوذة من عناوين الأقسام فيها. المفردات والقواعد من كتاب الطالب (وحدات: Inside the World of Care — Present Perfect و Present Perfect Continuous، The Power of Machines — Reported statements and commands، Protect Nature, Protect Future — Modal verbs)، ونصوص القراءة مكتوبة بصياغتنا بمفردات وموضوعات من هذه الوحدات. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية بدرجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية بدرجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 39,
        "marks": 51,
        "estimateMinutes": 60
    },
    {
        "id": "eng-sec3-model-2",
        "title": "نموذج ٢ — إنجليزي لغة أولى (بأسلوب الوزارة)",
        "subject": "اللغة الإنجليزية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_2.pdf",
        "skipped": "٣ أسئلة مقالية في الورقة الرسمية: السؤال ٤٠ و٤١ (درجتان لكل منهما، عن رواية الكونت دي مونت كريستو) والسؤال ٤٢ (خمس درجات، كتابة فقرة من ستة أسطر) — لم تُضمن لأنها ليست اختياراً من متعدد. لم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الثانية للإنجليزية (لغة أولى): ٢٧ سؤالاً موضوعياً بدرجة واحدة (مفردات وقواعد ثم سؤالان في فهم نصين)، و١٢ سؤالاً موضوعياً بدرجتين (تراكيب وقواعد ثم ترجمة وأسئلة فهم)، ثم أسئلة مقالية لم تُضمن (٤٠ و٤١ بدرجتين لكل منهما، و٤٢ بخمس درجات). الورقة الرسمية لا تذكر زمناً في ترويستها، فلم يُسجَّل زمن، والدرجات مأخوذة من عناوين الأقسام فيها. المفردات والقواعد من كتاب الطالب (وحدات: Marine Life، From Muscles to Mindset — causative verbs و Reported Questions، Let's Hang Out!)، ونصوص القراءة مكتوبة بصياغتنا بمفردات وموضوعات من هذه الوحدات. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية بدرجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية بدرجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 39,
        "marks": 51,
        "estimateMinutes": 60
    },
    {
        "id": "french-sec3-m1",
        "title": "نموذج ١ — فرنسي لغة أولى (بأسلوب الوزارة)",
        "subject": "اللغة الفرنسية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/French_1_3_Secondar_1.pdf",
        "skipped": "٣ أسئلة مقالية في الورقة الرسمية: السؤال ٤٠ و٤١ (سؤالان عن رواية Le Comte de Monte-Cristo) والسؤال ٤٢ (التعبير الكتابي: «La lecture développe la personnalité et la compréhension du monde»، من ٨٠ إلى ١٠٠ كلمة) — لم تُضمن لأنها ليست اختياراً من متعدد. ولم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الأولى للفرنسية (لغة أولى): ٣٩ سؤالاً موضوعياً بالاختيار من متعدد موزعة كما في الورقة: ٦ أسئلة فهم على النص الأول، ثم ٤ أسئلة مترادفات وأضداد، ثم ٦ أسئلة فهم على النص الثاني، ثم ٤ أسئلة مترادفات وأضداد، ثم ٨ أسئلة معجم ومواقف، ثم ١١ سؤالاً في القواعد. الورقة الرسمية تذكر قسمين فقط: «أولاً – الأسئلة الموضوعية (الاختيار من متعدد)» و«ثانياً – الأسئلة المقالية»، ولا تذكر درجات ولا زمناً في ترويستها، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد لا نقلاً عن الورقة. المفردات من معجم الدرس الأول (Une nouvelle créatrice) ومن المعجم الذي تختبره الورقة الرسمية (البيئة والطاقة)، والقواعد كلها من برنامج كتاب الطالب Champion 3 (جدول المحتويات): الضمائر المفعولية، الماضي المركب والناقص، الكلام المنقول، الشرط والشرط المؤدب، المبني للمجهول، صيغة subjonctif، أدوات الاستفهام وأسماء الإشارة، الأسماء الموصولة، participe présent، التفضيل. ونصا القراءة مكتوبان بصياغتنا بمفردات وموضوعات من الكتاب، وليسا منقولين من الورقة الرسمية. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 39,
        "marks": 39,
        "estimateMinutes": 60
    },
    {
        "id": "french-sec3-m2",
        "title": "نموذج ٢ — فرنسي لغة أولى (بأسلوب الوزارة)",
        "subject": "اللغة الفرنسية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/French_1_3_Secondar_2.pdf",
        "skipped": "٣ أسئلة مقالية في الورقة الرسمية: السؤال ٤٠ و٤١ (سؤالان عن رواية Le Comte de Monte-Cristo) والسؤال ٤٢ (التعبير الكتابي: «Quel type de personne êtes-vous…»، من ٨٠ إلى ١٠٠ كلمة) — لم تُضمن لأنها ليست اختياراً من متعدد. ولم يُحذف أي سؤال اختيار من متعدد لعدم وضوحه.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الثانية للفرنسية (لغة أولى)، وبنفس توزيع الأسئلة: ٦ أسئلة فهم على النص الأول، ٤ مترادفات وأضداد، ٦ أسئلة فهم على النص الثاني، ٤ مترادفات وأضداد، ٨ أسئلة معجم ومواقف، ١١ سؤالاً في القواعد. الورقة الرسمية تذكر قسمين فقط: «أولاً – الأسئلة الموضوعية (الاختيار من متعدد)» و«ثانياً – الأسئلة المقالية»، ولا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد لا نقلاً عن الورقة. المفردات من معجم الدروس الأولى في كتاب الطالب (Une nouvelle créatrice — Curriculum vitae) ومن معجم البيئة والحيوانات في الورقة الرسمية، والقواعد كلها من برنامج الكتاب: صيغة subjonctif، ce qui/ce que، الشرط الماضي، الضمائر المزدوجة، الكلام المنقول، grâce à/à cause de، أسماء الإشارة، الأسماء الموصولة، pour que، أدوات النفي. ونصا القراءة مكتوبان بصياغتنا (الأول لشخصية توضيحية باسم «نور» وليس لشخص حقيقي) بمفردات الكتاب، وليسا منقولين من ورقة الوزارة. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 39,
        "marks": 39,
        "estimateMinutes": 60
    },
    {
        "id": "geo-sec3-model-1",
        "title": "نموذج ١ — جغرافيا سياسية (بأسلوب الوزارة)",
        "subject": "الجغرافيا السياسية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_1.pdf",
        "skipped": "سؤالان مقاليان في الورقة الرسمية: السؤال ٤٥ «ما العلاقة بين النظام العالمي الجديد والدول المتقدمة؟» والسؤال ٤٦ «ما مدى مصداقية العبارة؟» — لم يُضمَّنا لأنهما ليسا اختياراً من متعدد. كما لم تُضمن الأسئلة المعتمدة على قراءة خرائط أو جداول أو أشكال، لعدم إمكان عرضها في صيغة نصية. ولم يُحذف أي درس من دروس الوحدتين الأولى والثانية.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الأولى للجغرافيا السياسية: ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم قسم مقالي بسؤالين لم يُضمَّنا. الورقة الرسمية لا تذكر درجات ولا زمناً في ترويستها، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد لا نقلاً عن الورقة. المحتوى كله من كتاب الطالب (الجغرافيا السياسية — الصف الثالث الثانوي): الوحدة الأولى «الدولة في الجغرافيا السياسية» (تعريف الدولة وأنواعها، المقومات الطبيعية لقوة الدولة، المقومات البشرية لقوة الدولة) والوحدة الثانية «المشكلات السياسية» (مفهوم الحدود السياسية وأهميتها والفرق بينها وبين التخوم ومراحل تخطيطها ووظائفها). والورقة الرسمية تعتمد في كثير من أسئلتها على خرائط وجداول وأشكال، وهي غير مدعومة في صيغة الأسئلة النصية، فاستُبدلت بأسئلة نصية تقيس المحتوى نفسه من الدروس ذاتها دون حذف درس. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "bio-sec3-m1",
        "title": "نموذج الوزارة ١ — أحياء (إنجليزي)",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_EN_3_Secondary_1.pdf",
        "skipped": "السؤالان ٤٥ و٤٦ مقاليان فمش اختيار من متعدد. والأسئلة ١ و٢ و٥ و٦ و٨ و١٣ و١٦ و٢١ و٣٠ و٣٨ و٤٣ منشورة ومعلّمة «غير محسوب»: ٢ و٥ و١٦ و٣٨ و٤٣ معتمدين على أشكال مش منشورة مع الأسئلة، و٦ و١٣ و٢١ كمان أشكال وتسميات مش مقروءة بدقة من الملف، و١ و٨ و٣٠ فيهم أكتر من قراءة محتملة للإجابة. باقي ٣٣ سؤال إجابتهم محسوبة.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 43,
        "estimateMinutes": 65
    },
    {
        "id": "bio-sec3-m2",
        "title": "نموذج الوزارة ٢ — أحياء (إنجليزي)",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_EN_3_Secondary_2.pdf",
        "skipped": "السؤالان ٤٥ و٤٦ مقاليان فمش اختيار من متعدد. والأسئلة ٢ و٥ و٨ و٩ و١٣ و١٤ و١٦ و٢٦ و٣٧ و٣٨ و٤٣ منشورة ومعلّمة «غير محسوب»: معظمها معتمد على أشكال أو جداول مش مقروءة بدقة من الملف، و٣٧ الاختيارات فيه مش فيها التوقيت الصحيح لبدء الانقسام الاختزالي الأول. باقي ٣٣ سؤال إجابتهم محسوبة.",
        "note": "الزمن مش مكتوب في الورقة",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 42,
        "estimateMinutes": 65
    },
    {
        "id": "geo-sec3-model-2",
        "title": "نموذج ٢ — جغرافيا سياسية (بأسلوب الوزارة)",
        "subject": "الجغرافيا السياسية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_2.pdf",
        "skipped": "سؤالان مقاليان في الورقة الرسمية: السؤال ٤٥ «من وجهة نظرك: كيف يمكن التغلب على مشكلات الرعاة في غرب أفريقيا؟» والسؤال ٤٦ «دلل جغرافياً: أثر انتهاء الحرب الباردة على القوة المورفولوجية للدول الربع الشمالي الشرقي» — لم يُضمَّنا لأنهما ليسا اختياراً من متعدد. كما لم تُضمن الأسئلة المعتمدة على قراءة خرائط أو أشكال، لعدم إمكان عرضها في صيغة نصية. ولم يُحذف أي درس من الدروس التي غطتها الورقة.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الثانية للجغرافيا السياسية: ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم قسم مقالي بسؤالين لم يُضمَّنا. الورقة الرسمية لا تذكر درجات ولا زمناً في ترويستها، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد لا نقلاً عن الورقة. المحتوى كله من كتاب الطالب (الجغرافيا السياسية — الصف الثالث الثانوي): المقدمة «ماهية الجغرافيا السياسية» (تعريفها وتطورها عبر العصور والعلماء وأهدافها ومجالاتها والتقنيات الحديثة)، والوحدة الأولى درس «النظام السياسي» (النظام السياسي وتصنيف أنظمة الحكم والفصل بين السلطات والنظام الانتخابي)، والوحدة الثانية (أنواع الحدود السياسية وتطور خريطة العالم في القرن العشرين)، والوحدة الثالثة «التكتلات الاقتصادية» (مفهومها ومراحلها ومقوماتها وأهدافها ومجلس التعاون لدول الخليج العربية والكوميسا)، والوحدة الرابعة «ماهية العلاقات الدولية» (مفهومها وعواملها والحرب وعصبة الأمم والأمم المتحدة). والورقة الرسمية تعتمد في بعض أسئلتها على خرائط وأشكال، وهي غير مدعومة في صيغة الأسئلة النصية، فاستُبدلت بأسئلة نصية تقيس المحتوى نفسه من الدروس ذاتها دون حذف درس. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "puremath-sec3-en1",
        "title": "نموذج الوزارة ١ — رياضيات بحتة (إنجليزي)",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_EN_3_Secondary_1.pdf",
        "skipped": "السؤالان ١٩ و٢٠ مقاليان (أعداد مركبة ومعدلات زمنية) فمش اختيار من متعدد. والسؤالان ١٣ و١٥ منشوران ومعلّمان «غير محسوب» لأن الرسم فيهما غير واضح بالقدر اللي يحدد الزاوية أو العلاقة المطلوبة. باقي ١٦ سؤال إجاباتهم محسوبة ومطابقة للاختيارات المطبوعة.",
        "note": "الورقة الرسمية كما هي: الزمن ساعتان، أولاً ١٠ أسئلة اختيار من متعدد بدرجة لكل سؤال، ثانياً ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (١٩ و٢٠) لم يُضمنا. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة، وكل إجابة تم التحقق منها بالحساب.",
        "sections": [
            {
                "title": "أولاً: أسئلة موضوعية",
                "marks": 1
            },
            {
                "title": "ثانياً: أسئلة موضوعية",
                "marks": 2
            },
            {
                "title": "ثالثاً: أسئلة مقالية",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 22,
        "estimateMinutes": 25
    },
    {
        "id": "puremath-sec3-en2",
        "title": "نموذج الوزارة ٢ — رياضيات بحتة (إنجليزي)",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_EN_3_Secondary_2.pdf",
        "skipped": "السؤالان ١٩ و٢٠ مقاليان (عدد مركب وميل مماس) فمش اختيار من متعدد، فمش منشورين. باقي ١٨ سؤال إجاباتهم محسوبة ومطابقة للاختيارات المطبوعة.",
        "note": "الورقة الرسمية كما هي: الزمن ساعتان، أولاً ١٠ أسئلة اختيار من متعدد بدرجة لكل سؤال، ثانياً ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (١٩ و٢٠) لم يُضمنا. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة، وكل إجابة اتحسبت بالرياضة وطابقت الاختيار المطبوع.",
        "sections": [
            {
                "title": "أولاً: اختيار من متعدد — درجة لكل سؤال",
                "marks": 1
            },
            {
                "title": "ثانياً: اختيار من متعدد — درجتان لكل سؤال",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 26,
        "estimateMinutes": 25
    },
    {
        "id": "his-sec3-m1",
        "title": "نموذج ١ — تاريخ (بأسلوب الوزارة)",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_1.pdf",
        "skipped": "سؤالان مقاليان في الورقة الرسمية: السؤال ٤٥ (إثبات صدق عبارة عن معاناة الشعب المصري خلال الحرب العالمية الأولى) والسؤال ٤٦ (البرهنة على صدق عبارة عن نتائج التقارب الإنجليزي الفرنسي على مصر) — لم يُضمَّنا لأنهما ليسا اختياراً من متعدد. كما لم تُضمن الأسئلة المعتمدة على صور أو خرائط، لعدم إمكان عرضها في صيغة نصية.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الأولى للتاريخ: ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. الورقة الرسمية لا تذكر درجات ولا زمناً في ترويستها، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد لا نقلاً عن الورقة. المحتوى كله من كتاب الطالب (تاريخ مصر والعرب الحديث — الصف الثالث الثانوي): الفصل الأول «الحملة الفرنسية على مصر والشام» والفصل الثاني «بناء الدولة الحديثة في مصر» وبدايات الفصل الثالث «مصر منذ الثورة العرابية حتى الحرب العالمية الأولى». والورقة الرسمية تعتمد في بعض أسئلتها على صور وخرائط ونصوص موثقة بالمراجع، وهي غير مدعومة في صيغة الأسئلة النصية، فاستُبدلت بأسئلة نصية تقيس المحتوى نفسه من الفصول ذاتها. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "his-sec3-m2",
        "title": "نموذج ٢ — تاريخ (بأسلوب الوزارة)",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_2.pdf",
        "skipped": "بندان في الورقة الرسمية بلا اختيارات: البند ١١ «دلل تاريخياً: حدوث تغيير في شكل الملكية الزراعية بعد تطبيق تسوية لندن؟» والبند ٣٦ «الضربة الاستباقية... فند العبارة السابقة؟» — لم يُضمَّنا لأنهما ليسا اختياراً من متعدد، فبقي من الورقة ٤٢ سؤالاً موضوعياً. كما لم تُضمن الأسئلة المعتمدة على صور وخرائط، لعدم إمكان عرضها في صيغة نصية.",
        "note": "بُني هذا النموذج على غرار ورقة الوزارة الرسمية الثانية للتاريخ (اختبار استرشادي لشهر نوفمبر): ٤٢ سؤالاً موضوعياً بالاختيار من متعدد، ثم بندان مقاليان لم يُضمَّنا. الورقة الرسمية لا تذكر درجات ولا زمناً في ترويستها، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد لا نقلاً عن الورقة. المحتوى كله من كتاب الطالب (تاريخ مصر والعرب الحديث — الصف الثالث الثانوي): الفصل الرابع «مصر بعد الحرب العالمية الأولى» (الاحتلال والنجلزة والاستثمارات الأجنبية والحركة الوطنية وثورة ١٩١٩ ودستور ١٩٢٣ ومعاهدة ١٩٣٦ وثورة ٢٣ يوليو وسياسة مصر الأفريقية والدولية) والفصل الخامس «التوسع الاستعماري في البلاد العربية قبل الحرب العالمية الأولى حتى الاستقلال» (الخليج وجنوب الجزيرة العربية والجزائر وتونس ومراكش وليبيا). والورقة الرسمية تعتمد في بعض أسئلتها على صور وخرائط، وهي غير مدعومة في صيغة الأسئلة النصية، فاستُبدلت بأسئلة نصية تقيس المحتوى نفسه من الفصول ذاتها. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: اختر الإجابات الصحيحة فيما يأتي",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 42,
        "marks": 42,
        "estimateMinutes": 65
    },
    {
        "id": "psy-sec3-m1",
        "title": "نموذج ١ — علم النفس والاجتماع (بأسلوب الوزارة)",
        "subject": "علم النفس والاجتماع",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من دروس الجزء الأول التي غطاها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية لهذه المادة في فولدر نماذج الوزارة (بحثنا بالأسماء المتوقعة وكلها غير موجودة)، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (علم النفس والاجتماع — الصف الثالث الثانوي)، الجزء الأول: علم النفس: الوحدة الأولى «الذكاء والتعلم» (الذكاءات المتعددة عند جاردنر، نظريات التعلم وتطبيقاتها، مبادئ التعلم الجيد وأسس الاستذكار) والوحدة الثانية «النمو الإنساني» (تعريف النمو ومبادئه والعوامل المؤثرة فيه، النمو في المراهقة) وبعض موضوعات الوحدة الثالثة. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "psy-sec3-m2",
        "title": "نموذج ٢ — علم النفس والاجتماع (بأسلوب الوزارة)",
        "subject": "علم النفس والاجتماع",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من دروس الجزء الثاني التي غطاها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية لهذه المادة في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (علم النفس والاجتماع — الصف الثالث الثانوي)، الجزء الثاني: علم الاجتماع: الوحدة الأولى «نظرية علم الاجتماع والعمليات الاجتماعية» (بناء النظرية ووظائفها والبنائية الوظيفية، التفاعل الاجتماعي والعلاقات الاجتماعية، العمليات الاجتماعية والتعاون) والوحدة الثانية «علم الاجتماع وقضايا التنمية» (علاقة علم الاجتماع بالعلوم الأخرى، الثقافة من منظور علم الاجتماع) والوحدة الثالثة «علم الاجتماع وبعض القضايا المجتمعية» (العولمة وآلياتها وآثارها). والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "ict-sec3-m1",
        "title": "نموذج ١ — تكنولوجيا المعلومات (بأسلوب الوزارة)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_1.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي موضوع من موضوعات الوحدة الأولى التي غطاها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية لهذه المادة في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (تكنولوجيا المعلومات والاتصالات — الصف الثالث الثانوي، الوحدة الأولى): النظم العددية (العشري والثنائي والسداسي عشر) والتحويل بينها، وإجراءات تنفيذ مشروع التحويل بلغة VB.NET، وإنتاج المشروع بلغة PHP على صفحة ويب. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "ict-sec3-m2",
        "title": "نموذج ٢ — تكنولوجيا المعلومات (بأسلوب الوزارة)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_1.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي موضوع من موضوعات الوحدة الأولى التي غطاها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية لهذه المادة في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (تكنولوجيا المعلومات والاتصالات — الصف الثالث الثانوي، الوحدة الأولى): النظم العددية وقيم الخانات والتحويل بين العشري والثنائي والسداسي عشر، ومتغيرات المشروع ودالة التحويل في VB.NET، وعناصر التحكم وإنتاج المشروع بلغة PHP على صفحة ويب. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "statistics-sec3-ar1",
        "title": "نموذج الوزارة ١ — إحصاء (عربي)",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_1.pdf",
        "skipped": "السؤال ٢ (أشكال الانتشار) لم يُضمَّن لاعتماده على صور. والأسئلة ٧ و١٤ و١٩ و٣٢ منشورة بغير درجة لأن الإجابة الصحيحة حسابياً لا تطابق أي اختيار مطبوع أو لأن جدول السؤال غير مقروء.السؤالان المقاليان أُضيفا في قسم الأسئلة المقالية.",
        "note": "ورقة الوزارة الاسترشادية الأولى للإحصاء (الشعبة الأدبية) — الترم الأول. الزمن في ترويسة الورقة ثلاث ساعات، والأسئلة الموضوعية بدرجة واحدة لكل سؤال. أرقام الأسئلة هنا هي أرقام الورقة الأصلية نفسها. السؤال ٢ (شكل الانتشار) لم يُضمَّن لأنه يعتمد على أربعة أشكال مرسومة لا يمكن نقلها في صيغة نصية. أربعة أسئلة (٧، ١٤، ١٩، ٣٢) منشورة «غير محسوبة»: الإجابة الصحيحة حسابياً غير موجودة في الاختيارات المطبوعة، أو أن بيانات السؤال غير قابلة للقراءة من الملف. الإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة. أُضيف السؤالان المقاليان (34 و35) إلى الورقة في قسم «ثالثًا: الأسئلة المقالية — كل سؤال من درجتين» بدرجتين لكل سؤال، وإجابتهما النموذجية ومعايير تصحيحهما من إعداد دودة الكتب وليست منشورة من الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد)",
                "marks": 1
            },
            {
                "title": "ثالثًا: الأسئلة المقالية — كل سؤال من درجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 34,
        "marks": 28,
        "estimateMinutes": 70
    },
    {
        "id": "his-sec3-m3",
        "title": "نموذج ٣ — تاريخ (بأسلوب الوزارة)",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": "لا توجد ورقة رسمية ثالثة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين وقد استُبعدا. ولم تُضمن الأسئلة المعتمدة على خرائط، ولم يدخل الفصل الثامن لتأجيله لمراجعة نصه كاملاً.",
        "note": "لا توجد ورقة رسمية ثالثة للتاريخ في فولدر نماذج الوزارة، فاستُعير شكل الورقتين الرسميتين للتاريخ نفسها: ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (تاريخ مصر والعرب الحديث — الصف الثالث الثانوي): الفصل السادس «التوسع الاستعماري في البلاد العربية بعد الحرب العالمية الأولى وحتى الاستقلال» (العراق وسوريا ولبنان والحجاز ومعاهدات الاستقلال) والفصل السابع «مصر وقضايا العالم العربي المعاصر» (الوحدة العربية وجامعة الدول العربية والصراع العربي الإسرائيلي من وعد بلفور حتى حرب الاستنزاف). والفصل الثامن (ثورتا يناير ويونيو) لم يدخل في هذا النموذج لأنه لم يكن قد قُرئ بالكامل عند إعداده. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "bio-sec3-ar1",
        "title": "نموذج الوزارة ١ — أحياء (عربي)",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_AR_3_Secondary_1.pdf",
        "skipped": "السؤالان المقاليان أُضيفا في قسم الأسئلة المقالية. والأسئلة ٢ و٥ و٦ و١٣ و١٦ و٢١ و٣٨ و٤٣ منشورة ومعلّمة «مش محسوب» لأنها معتمدة على أشكال مش منشورة مع الأسئلة، والأسئلة ١ و٨ و٣٠ و٣٧ معلّمة «مش محسوب» لأن اختياراتها في الورقة المطبوعة مش محددة إجابة واحدة صحيحة. باقي ٣٢ سؤال إجابتهم محسوبة.",
        "note": "الورقة الرسمية كما هي بالترتيب العربي: أولاً ٣٢ سؤال اختيار من متعدد بدرجة لكل سؤال، ثانياً ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمنا. الورقة مش مكتوب فيها الزمن، فالمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من الورقة. الأسئلة من ٢٤ لـ٣٢ ومن ٤٣ لـ٤٤ في باب الجيولوجيا كما في الورقة المطبوعة، والورقة نفسها منشورة بالعربي والإنجليزي. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أُضيف السؤالان المقاليان (45 و46) إلى الورقة في قسم «ثالثًا: الأسئلة المقالية — كل سؤال من درجتين» بدرجتين لكل سؤال، وإجابتهما النموذجية ومعايير تصحيحهما من إعداد دودة الكتب وليست منشورة من الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجتين",
                "marks": 2
            },
            {
                "title": "ثالثًا: الأسئلة المقالية — كل سؤال من درجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 41,
        "estimateMinutes": 85
    },
    {
        "id": "nat-sec3-m1",
        "title": "نموذج ١ — تربية وطنية (بأسلوب الوزارة)",
        "subject": "التربية الوطنية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي فصل من الفصول التي غطاها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية لهذه المادة في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (التربية الوطنية — الصف الثالث الثانوي، «المشاركة السياسية في المجتمع المصري»): الفصل الأول القانون والدستور، والفصل الثاني الديمقراطية، والفصل الثالث الأحزاب السياسية، والفصل الرابع المشاركة السياسية. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "nat-sec3-m2",
        "title": "نموذج ٢ — تربية وطنية (بأسلوب الوزارة)",
        "subject": "التربية الوطنية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي فصل من الفصول التي غطاها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية لهذه المادة في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (التربية الوطنية — الصف الثالث الثانوي، «المشاركة السياسية في المجتمع المصري»): القانون والدستور، والديمقراطية ونشوؤها ومعوقاتها، والأحزاب السياسية ومراحل الحياة الحزبية، والمشاركة السياسية والعملية الانتخابية. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "en2-sec3-m1",
        "title": "نموذج ١ — إنجليزي لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": "مفيش ورقة رسمية للمادة دي، فمفيش سؤال مقالي وزاري اتشال؛ الشكل المستعار فيه سؤالان مقاليان واتشالوا لأن كل الأسئلة المنشورة هنا اختيار من متعدد. ومفيش وحدة من الكتاب اتسابت برة.",
        "note": "مفيش ورقة نموذج وزارية رسمية للمادة دي، فاستُعير شكل أقرب ورقتين رسميتين (التاريخ والجغرافيا): ٤٤ سؤال اختيار من متعدد وسؤالان مقاليان اتشالوا. الورقة المستعارة مش مكتوب فيها درجات ولا زمن، فمفيش مؤقت والدرجة لكل سؤال درجة واحدة كاختيار موحّد من عندنا مش رقم من الوزارة. المحتوى كله من كتاب الطالب (اللغة الإنجليزية لغة ثانية، الصف الثالث الثانوي، الترم الأول): الوحدة ١ التعلم والطموح، والوحدة ٢ الرياضة والمجتمع، والوحدة ٣ الوظائف والتكنولوجيا، بما في ذلك مفردات كل وحدة وقواعدها ونصوص القراءة في الكتاب. الإجابات والشروح من إعداد دودة الكتب وليست إجابات منشورة من الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "en2-sec3-m2",
        "title": "نموذج ٢ — إنجليزي لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": "مفيش ورقة رسمية للمادة دي، فمفيش سؤال مقالي وزاري اتشال؛ الشكل المستعار فيه سؤالان مقاليان واتشالوا لأن كل الأسئلة المنشورة هنا اختيار من متعدد. ومفيش وحدة من الكتاب اتسابت برة.",
        "note": "مفيش ورقة نموذج وزارية رسمية للمادة دي، فاستُعير شكل أقرب ورقتين رسميتين (التاريخ والجغرافيا): ٤٤ سؤال اختيار من متعدد وسؤالان مقاليان اتشالوا. الورقة المستعارة مش مكتوب فيها درجات ولا زمن، فمفيش مؤقت والدرجة لكل سؤال درجة واحدة كاختيار موحّد من عندنا مش رقم من الوزارة. المحتوى كله من كتاب الطالب (اللغة الإنجليزية لغة ثانية، الصف الثالث الثانوي، الترم الأول): مفردات الوحدات وقواعد النبر، وقواعد الوحدات الثلاث، ونص قراءة الوحدة ١ وأسئلة الفهم عليه. الإجابات والشروح من إعداد دودة الكتب وليست إجابات منشورة من الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "bio-sec3-ar2",
        "title": "نموذج الوزارة ٢ — أحياء (عربي)",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_AR_3_Secondary_2.pdf",
        "skipped": "السؤالان المقاليان أُضيفا في قسم الأسئلة المقالية. والأسئلة ٢ و٥ و٨ و٩ و١٣ و١٤ و١٦ و٢٦ و٣٧ و٣٨ و٤٣ معلّمة «مش محسوب» لأنها معتمدة على أشكال أو جداول مش مقروءة بدقة من الملف، و٣٧ الاختيارات فيه مش فيها التوقيت الصحيح لبدء الانقسام الاختزالي الأول. باقي ٣٣ سؤال إجابتهم محسوبة.",
        "note": "الورقة الرسمية كما هي بالترتيب العربي: أولاً ٣٢ سؤال اختيار من متعدد بدرجة لكل سؤال، ثانياً ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمنا. الورقة مش مكتوب فيها الزمن، فالمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من الورقة. الأسئلة من ٢٤ لـ٣٢ ومن ٤١ لـ٤٤ في باب الجيولوجيا كما في الورقة المطبوعة، والورقة نفسها منشورة بالعربي والإنجليزي. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أُضيف السؤالان المقاليان (45 و46) إلى الورقة في قسم «ثالثًا: الأسئلة المقالية — كل سؤال من درجتين» بدرجتين لكل سؤال، وإجابتهما النموذجية ومعايير تصحيحهما من إعداد دودة الكتب وليست منشورة من الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجة واحدة",
                "marks": 1
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) — كل سؤال من درجتين",
                "marks": 2
            },
            {
                "title": "ثالثًا: الأسئلة المقالية — كل سؤال من درجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 42,
        "estimateMinutes": 85
    },
    {
        "id": "fr2-sec3-m1",
        "title": "نموذج ١ — فرنسي لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Une_deuxieme_langue_francaise_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من درسي الوحدة الأولى والثانية التي يغطيها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الفرنسية (لغة ثانية) في فولدر نماذج الوزارة، فبحثنا بالأسماء المتوقعة ولم نجدها، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب Club@dos PLUS 3 (الصف الثالث الثانوي): الوحدة الأولى «Le Club des sportifs» (faire du / de la + sport، jouer au / à la، les adjectifs possessifs، les pronoms COD et COI وموضعها مع l'impératif، Oui / Non / Si، devoir) والوحدة الثانية «Le Club des gourmands» (manger و boire، les articles partitifs، le pronom en، les quantités، les grands nombres، est-ce que، rayons du supermarché). والنموذج الثاني يغطي الوحدتين الثالثة والرابعة. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة. والمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من ورقة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "fr2-sec3-m2",
        "title": "نموذج ٢ — فرنسي لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Une_deuxieme_langue_francaise_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من درسي الوحدة الثالثة والرابعة التي يغطيها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الفرنسية (لغة ثانية) في فولدر نماذج الوزارة، فبحثنا بالأسماء المتوقعة ولم نجدها، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب Club@dos PLUS 3 (الصف الثالث الثانوي): الوحدة الثالثة «Le Club des explorateurs» (savoir + infinitif، pourquoi / parce que، ne... plus / jamais / rien / personne، le passé composé والجزء الماضي، مفردات حيوانات المزرعة وأماكنها) والوحدة الرابعة «Le Club des voyageurs» (وسائل النقل و en / à، attendre و descendre و monter و prendre، chez، le pronom y، avoir mal au / à la / à l' / aux وال sensations، le passé composé à la forme négative، المحلات التجارية). والنموذج الأول يغطي الوحدتين الأولى والثانية، ولا يتكرر بين النموذجين أي سؤال. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة. والمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من ورقة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "de-sec3-m1",
        "title": "نموذج ١ — ألماني لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Deutsch_language_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من درسي Lektion 10 و١١ التي يغطيها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الألمانية (لغة ثانية) في فولدر نماذج الوزارة، فبحثنا بالأسماء المتوقعة ولم نجدها، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب Schritte international (Ausgabe Ägypten)، الصف الثالث الثانوي: Lektion 10 «Gesundheit» (أعضاء الجسم، التعبير عن الألم والمرض، صيغ الأمر، حجز المواعيد وإلغاؤها) وLektion 11 «In der Stadt unterwegs» (السؤال عن الطريق ووصفه، وسائل النقل، حروف الجر المكانية مع Dativ وAkkusativ، المحطات والاستعلامات). والنموذج الثاني يغطي Lektionen 12–14. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة. والمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من ورقة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "de-sec3-m2",
        "title": "نموذج ٢ — ألماني لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Deutsch_language_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من دروس Lektionen 12–14 التي يغطيها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الألمانية (لغة ثانية) في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب Schritte international (Ausgabe Ägypten): Lektion 12 «Der Kunde ist König» (حروف الجر الزمنية، الطلبات المهذبة، الخدمات والهاتف)، وLektion 13 «Neue Kleider» (الملابس، der/das/die، welch-، dies-، المقارنة، mögen، ضمائر Dativ، gefallen/gehören/passen/stehen)، وLektion 14 «Feste» (الأعداد الترتيبية والتاريخ، ضمائر Akkusativ، denn، werden، التهاني والدعوات). والنموذج الأول يغطي Lektionen 10–11، ولا يتكرر بين النموذجين أي سؤال. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة. والمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من ورقة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "es-sec3-m1",
        "title": "نموذج ١ — إسباني لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Espanol_language_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من الوحدات 14 و15 و16 التي يغطيها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الإسبانية (لغة ثانية) في فولدر نماذج الوزارة، فبحثنا بالأسماء المتوقعة (Espanol وSpanish) ولم نجدها، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب ¡VALE! volumen 3، الصف الثالث الثانوي: Unidad 14 «En mi tiempo libre» (ضمائر المفعول غير المباشر me/te/le/nos/os/les مع أفعال مثل gustar وencantar، وسلم التفضيل Me encanta ← No me gusta nada، والسؤال ¿Qué te gusta más? و¿Cuál es…?، والتعبير ¡Qué bien! ¡Qué mal!، وحالات المزاج، ومفردات الفنون)، وUnidad 15 «Mi personaje» (الفرق بين pretérito indefinido وpretérito perfecto وظروف الزمن التي تحدد كلاً منهما، وضمير المفعول المباشر lo، ومفردات مراحل الحياة)، وUnidad 16 «En Internet» (المقارنة بـ más/tan/menos، وصيغ mejor وpeor وmayor وmenor، والفرق بين ¿Qué prefieres? و¿Cuál/¿Cuáles prefieres?، وضمائر المفعول غير المباشر، وصيغ الأمر الشاذة والأمر مع الضمائر، ومفردات الحاسوب والإنترنت). والنموذج الثاني يغطي بقية الوحدات. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "es-sec3-m2",
        "title": "نموذج ٢ — إسباني لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Espanol_language_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من الوحدات 17 إلى 22 التي يغطيها النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الإسبانية (لغة ثانية) في فولدر نماذج الوزارة، فبحثنا بالأسماء المتوقعة (Espanol وSpanish) ولم نجدها، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب ¡VALE! volumen 3، الصف الثالث الثانوي، والنموذج الثاني يغطي بقية الوحدات: Unidad 17 «¿Qué voy a ser de mayor?» (me gustaría + مصدر، querer + مصدر، tener que + مصدر، الحاضر بمعنى المستقبل، ir a + مصدر، المهن والكليات)، وUnidad 18 «En el centro comercial» (تقديم الأشخاص te presento/le presento، الاقتراح والدعوة والرد بالقبول أو الرفض، الطلب المهذب ¿puedes pasarme…? و¿me trae…?، وقائمة الطعام)، وUnidad 19 «En el país del Nilo» (hay que / no hay que + مصدر، أدوات الكمية demasiado/pocos/nada/nadie، ومعلومات عن إسبانيا)، وUnidad 20 «En tiempos del faraón» (الماضي الناقص pretérito imperfecto ووصف العادات في الطفولة، وأفعال الرأي، وروابط الكلام primero/luego/por último)، وUnidad 21 «¡Buena idea!» (المقارنة بالأسماء más/menos/tanto…como، والضمائر الملكية el mío/la tuya، ووصف الأشياء)، وUnidad 22 «Deporte y vida sana» (أفعال النصيحة poder/tener que/hay que/¿por qué no…?، وصيغ الأمر للجمع vosotros وustedes ومنها الشاذة، ومفردات الأكل والصحة). ولا يتكرر أي سؤال من النموذج الأول. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "it-sec3-m1",
        "title": "نموذج ١ — إيطالي لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Italiano_language_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من دروس النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الإيطالية (لغة ثانية) في فولدر نماذج الوزارة، فبحثنا بالأسماء المتوقعة (Italiano وItalian) ولم نجدها، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (T. Marin - A. Albano، corso multimediale di italiano per adolescenti)، الصف الثالث الثانوي: Unità 1 «Progetti... extrascolastici» (المستقبل البسيط: صيغه المنتظمة والشاذة، وقواعد -care/-gare و-ciare/-giare، واستخداماته: المشروع والتنبؤ والوعد والافتراض والأمر والجملة الشرطية)، وUnità 2 «Saremo tutti delle stelle!» (المستقبل المركب ومواضعه، وصفات الطبع، طلب التأكيد والتأكيد)، وUnità 3 «Ambiente ed ecologia» (ضمائر المفعول المباشر: الصيغة الضعيفة والقوية، صيغة الاحترام، وlo مع sapere، والتعبير عن الفرح والأسف). والنموذج الثاني يغطي الوحدات 4 إلى 6. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "it-sec3-m2",
        "title": "نموذج ٢ — إيطالي لغة ثانية (بأسلوب الوزارة)",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Italiano_language_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من دروس النموذج.",
        "note": "لا توجد ورقة نموذج رسمية للغة الإيطالية (لغة ثانية) في فولدر نماذج الوزارة، فاستُعير شكل التاريخ والجغرافيا: ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب نفسه، والنموذج الثاني يغطي: Unità 4 «L'ho sentita!» (ضمائر المفعول المباشر في الأزمنة المركبة ومطابقة اسم المفعول، والضمير الجزئي ne، والضمائر مع الأفعال الناقصة، ومفردات البيئة)، وUnità 5 «Facciamo spese» (الأفعال الانعكاسية والتبادلية في الحاضر، طلب الرأي وإبداؤه، الملابس والألوان)، وUnità 6 «Che numero porti?» (الأفعال الانعكاسية في الأزمنة المركبة ومع الأفعال الناقصة، وتعبيرات الشراء: السعر والمقاس والرقم واللون والطراز، وتحديد موعد). ولا يتكرر أي سؤال من النموذج الأول. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "chem-sec3-ar1",
        "title": "نموذج الوزارة ١ — كيمياء (عربي)",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_1.pdf",
        "skipped": "السؤالان المقاليان أُضيفا في قسم الأسئلة المقالية. والأسئلة ٤ و٨ و١٨ و٢٤ و٢٥ و٤١ و٤٢ معلّمة «مش محسوب» بنفس علامة النسخة الإنجليزية (bio-style twin parity): ٤ و٨ و٢٥ نصها في الورقة الأصلية مش مكتمل أو ملتبس، و١٨ و٢٤ و٤١ و٤٢ معتمدة على قراءة جدول أو شكل. باقي ٣٧ سؤال إجابتهم محسوبة.",
        "note": "الورقة الرسمية كما هي بالترتيب العربي: ٤٤ سؤال اختيار من متعدد ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمنا. الورقة مش مكتوب فيها الزمن، فالمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من الورقة. الورقة منشورة بالعربي والإنجليزي، والإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أُضيف السؤالان المقاليان (45 و46) إلى الورقة في قسم «ثالثًا: الأسئلة المقالية — كل سؤال من درجتين» بدرجتين لكل سؤال، وإجابتهما النموذجية ومعايير تصحيحهما من إعداد دودة الكتب وليست منشورة من الوزارة.",
        "sections": [],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 37,
        "estimateMinutes": 85
    },
    {
        "id": "his-sec3-m4",
        "title": "نموذج ٤ — تاريخ (بأسلوب الوزارة)",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/History_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية رابعة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين وقد استُبعدا. ولم تُضمن أسئلة تعتمد على الخرائط أو الصور، ولم تُدرج الأرقام والنسب التي جاءت غير واضحة في نسخة الكتاب المصورة (مثل نسبة فوز مرسي في انتخابات ٢٠١٢ وتواريخ بيان القوات المسلحة وفض الاعتصام) لأنها لم تُقرأ بثقة من الصفحة.",
        "note": "لا توجد ورقة رسمية رابعة للتاريخ في فولدر نماذج الوزارة، فاستُعير شكل الورقتين الرسميتين للتاريخ نفسها: ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب (تاريخ مصر والعرب الحديث — الصف الثالث الثانوي): الفصل الثامن «ثورتا ٢٥ يناير ٢٠١١ و٣٠ يونيو ٢٠١٣» (مقدمات ثورة يناير وأسبابها وأحداثها وتنحي مبارك، والمجلس الأعلى للقوات المسلحة والانتخابات وحكم مرسي، ثم ثورة ٣٠ يونيو وخارطة الطريق ودستور ٢٠١٤ وانتخابات الرئاسة)، ومعه الجزء الأخير من الفصل السابع الذي لم يدخل في النموذج الثالث: حرب أكتوبر ١٩٧٣ ومراحلها ونتائجها وموقف الدول العربية، ثم مبادرة السادات وكامب ديفيد ومعاهدة السلام وما بعدها. وسبب إضافة هذا الجزء أن الفصل الثامن نفسه لا يتجاوز صفحات قليلة في الكتاب لا تكفي وحدها أربعة وأربعين سؤالاً، فأُكمل من الفصل الذي يسبقه مباشرة من غير تكرار لأسئلة النموذج الثالث. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "isl-sec3-m1",
        "title": "نموذج ١ — تربية دينية إسلامية (بأسلوب الوزارة)",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Islamic_religion_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم تُضمَّن الأسئلة التي تعتمد على التلاوة والتجويد أو على رسم المصحف، ولا الأسئلة التي تُحتمل أكثر من إجابة أو التي مردّها الرأي، ولا التواريخ التي جاءت غير واضحة في النسخة المصورة (مثل سنة وفاة البخاري بالهجري) فبقيت خارج الورقة بدل أن تُخمَّن. والأسئلة الزائدة عن حاجة هذه الورقة من الوحدة الأولى محفوظة في بنك الأسئلة للنموذج الثاني.",
        "note": "لا توجد ورقة نموذج رسمية للتربية الدينية الإسلامية في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب «التربية الدينية الإسلامية» للصف الثالث الثانوي المنشور في فولدر StudentBook (النسخة المطبوعة تحمل تاريخ ٢٠١٩/٢٠٢٠م)، والورقة تغطي الوحدات الثلاث الأولى بتوزيع ١٥ و١٥ و١٤ سؤالاً: الوحدة الأولى «دروس وعبر» (وصايا لقمان الحكيم، الدعوة إلى الله، دروس من غزوات الرسول)، والثانية «الإسلام والتنوع» (من السنن الكونية، فضل الصلاة، الملائكة وجوهر الإيمان)، والثالثة «التسامح في الإسلام» (جزاء الابتلاء، قبول الآخر، الإمام البخاري). وكل سؤال من سطر يمكن الإشارة إليه في صفحته، والأحاديث منقولة كما هي مطبوعة مع ذكر من رواها كما ورد في الكتاب، ولم تُنقل آية أو حديث بصيغة غير مطابقة للصفحة؛ وحيث كان نص الآية غير واضح في النسخة المصورة سُئل عن معناها أو موضعها بدل نقل نص مشوَّه. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": 1
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "isl-sec3-m2",
        "title": "نموذج ٢ — تربية دينية إسلامية (بأسلوب الوزارة)",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Islamic_religion_Sec3.pdf",
        "skipped": "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم تُضمَّن أسئلة التلاوة والتجويد ورسم المصحف، ولا الأسئلة التي تُحتمل أكثر من إجابة أو التي مردّها الرأي، ولا الأنصبة التفصيلية للميراث التي لم تُقرأ أرقامها بثقة من النسخة المصورة، فبقيت خارج الورقة بدل أن تُخمَّن.",
        "note": "لا توجد ورقة نموذج رسمية للتربية الدينية الإسلامية في فولدر نماذج الوزارة، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب «التربية الدينية الإسلامية» للصف الثالث الثانوي المنشور في فولدر StudentBook (النسخة المطبوعة تحمل تاريخ ٢٠١٩/٢٠٢٠م)، والورقة تغطي الوحدات الثلاث الأخيرة بتوزيع ١٥ و١٥ و١٤ سؤالاً: الوحدة الرابعة «منزلة العقل في الإسلام» (الإسلام وعالم الغيب، أساليب الرسول في الدعوة، الإسلام وتحرير العقل)، والخامسة «التكافل في الإسلام» (فقه التكافل، التكافل في الميراث، سماحة الإسلام في احتساب الزكاة)، والسادسة «الإسلام والعفة» (سورة النور، من قصص الأنبياء في تحقيق العفة، صيانة الأعراض). وكل سؤال من سطر يمكن الإشارة إليه في صفحته، والأحاديث منقولة كما هي مطبوعة مع ذكر من رواها كما ورد في الكتاب، ولم تُنقل آية أو حديث بصيغة غير مطابقة للصفحة؛ وحيث كان نص الآية غير واضح في النسخة المصورة سُئل عن معناها أو موضعها. ولا يتكرر أي سؤال مع النموذج الأول. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": 1
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 44,
        "marks": 44,
        "estimateMinutes": 65
    },
    {
        "id": "chem-sec3-ar2",
        "title": "نموذج الوزارة ٢ — كيمياء",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_2.pdf",
        "skipped": "الأسئلة ٢٣ و٢٤ و٢٥ و٢٧ و٢٨ و٢٩ و٣٠ و٣٢ و٤٣ لم تُضمَّن: صيغها وبياناتها مطبوعة برموز سفلية وجداول داخل الصورة خرجت مشوهة في الملف، فنشرها كنص يغيّر معناها. والأسئلة ١٣ و١٩ و٣٤ منشورة بغير درجة لأن الاختيارات المطبوعة تحتمل أكثر من إجابة صحيحة أو لا تحتوي الإجابة الصحيحة.السؤالان المقاليان أُضيفا في قسم الأسئلة المقالية.",
        "note": "ورقة الوزارة الاسترشادية الثانية للكيمياء — الترم الأول. الورقة تتكون من ٤٤ سؤال اختيار من متعدد ثم سؤالين مقاليين (٤٥ و٤٦). أرقام الأسئلة هنا هي أرقام الورقة الأصلية نفسها. الإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة، وكل شرح مبني على حساب أو على نص المقرر. أُضيف السؤالان المقاليان (45 و46) إلى الورقة في قسم «ثالثًا: الأسئلة المقالية — كل سؤال من درجتين» بدرجتين لكل سؤال، وإجابتهما النموذجية ومعايير تصحيحهما من إعداد دودة الكتب وليست منشورة من الوزارة.",
        "sections": [
            {
                "title": "أولاً: أسئلة الاختيار من متعدد",
                "marks": 1
            },
            {
                "title": "ثالثًا: الأسئلة المقالية — كل سؤال من درجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 37,
        "marks": 32,
        "estimateMinutes": 75
    },
    {
        "id": "statistics-sec3-ar2",
        "title": "نموذج الوزارة ٢ — إحصاء",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_2.pdf",
        "skipped": "الأسئلة ٢ و٤ و١٩ و٢٣ لم تُضمَّن لأنها تعتمد على أشكال مرسومة (شكل انتشار وتمثيلات صندوقية) لا يمكن نقلها في صيغة نصية. والسؤال ٦ منشور بغير درجة لأن القيمة الصحيحة ٥/٦ غير موجودة في الاختيارات المطبوعة، والسؤال ٢٥ منشور بغير درجة لتعارض حسابنا مع مفتاح النموذج الإنجليزي في قراءة جدول الساق والورقة.السؤالان المقاليان أُضيفا في قسم الأسئلة المقالية.",
        "note": "ورقة الوزارة الاسترشادية الثانية للإحصاء (الشعبة الأدبية) — الترم الأول. الزمن في ترويسة الورقة ثلاث ساعات. الأسئلة العشرة الأولى بدرجة لكل سؤال، والأسئلة من ١١ إلى ٣٣ بدرجتين لكل سؤال، والسؤالان ٣٤ و٣٥ مقاليان خارج الورقة. أرقام الأسئلة هنا هي أرقام الورقة الأصلية نفسها. الإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة. أُضيف السؤالان المقاليان (34 و35) إلى الورقة في قسم «ثالثًا: الأسئلة المقالية — كل سؤال من درجتين» بدرجتين لكل سؤال، وإجابتهما النموذجية ومعايير تصحيحهما من إعداد دودة الكتب وليست منشورة من الوزارة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) — درجة لكل سؤال",
                "marks": 1
            },
            {
                "title": "ثانيًا: الأسئلة الموضوعية (اختيار من متعدد) — درجتان لكل سؤال",
                "marks": 2
            },
            {
                "title": "ثالثًا: الأسئلة المقالية — كل سؤال من درجتين",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 27,
        "estimateMinutes": 65
    },
    {
        "id": "prep-3-combined-m1",
        "title": "نموذج ١ — امتحان مجمع متعدد التخصصات (الصف الثالث الإعدادي) — بأسلوب الوزارة",
        "subject": "امتحان مجمع متعدد التخصصات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://moe.gov.eg/media/lyxk0vqz/3prep_model1.pdf",
        "skipped": "اللغة العربية: لم يُضمَّن سؤال من دروس «الألف اللينة» (ص٢٩) و«صيغ المبالغة» و«الهمزة» لأن صفحاتها لم تُقرأ بثقة كافية في هذه الجلسة. | الرياضيات: أُسقطت الأسئلة التي تعتمد على أشكال أو رموز هندسية لم تُقرأ من الصورة بثقة.",
        "note": "الورقة على غرار نموذج الوزارة الرسمي المنشور للصف الثالث الإعدادي (النموذج الأول، امتحان مجمع متعدد التخصصات، الترم الأول ٢٠٢٦/٢٠٢٧): ٣٥ سؤالًا من نوع اختيار من متعدد موزعة على المواد الأساسية، والزمن ساعتان كما هو مطبوع في ترويسة النموذج. الورقة الرسمية لا تطبع درجات ولا مجموعًا، فلم تُضف أي درجة إلى أي سؤال هنا. نصوص الأسئلة والخيارات مكتوبة من كتاب الطالب المدرسي للصف الثالث الإعدادي (الترم الأول)، وكل سؤال في حقل «why» يشير إلى الوحدة والدرس والصفحة المطبوعة التي ورد فيها ما يبنى عليه السؤال وجوابه؛ وليست الأسئلة منقولة من النموذج الرسمي ولا منسوبة إلى الوزارة. الترقيم يبدأ من جديد داخل كل مادة كما في الورقة الرسمية (عربي ١-١٠، إنجليزي ١-٦، دراسات ١-٥، رياضيات ١-٨، علوم ١-٦).",
        "sections": [
            {
                "title": "أولاً: اللغة العربية",
                "marks": null
            },
            {
                "title": "ثانياً: اللغة الأجنبية الأولى",
                "marks": null
            },
            {
                "title": "ثالثاً: الدراسات الاجتماعية",
                "marks": null
            },
            {
                "title": "رابعاً: الرياضيات",
                "marks": null
            },
            {
                "title": "خامساً: العلوم",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 35,
        "marks": 35,
        "estimateMinutes": 55
    },
    {
        "id": "prep-3-combined-m2",
        "title": "نموذج ٢ — امتحان مجمع متعدد التخصصات (الصف الثالث الإعدادي) — بأسلوب الوزارة",
        "subject": "امتحان مجمع متعدد التخصصات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://moe.gov.eg/media/oflionad/3prep_model2.pdf",
        "skipped": "الرياضيات: أُسقطت الأسئلة التي تعتمد على أشكال هندسية مرسومة أو قراءة من الحاسبة، لأنها لا تُضبط بلا الشكل أو الآلة.",
        "note": "الورقة على غرار نموذج الوزارة الرسمي المنشور للصف الثالث الإعدادي (النموذج الثاني، امتحان مجمع متعدد التخصصات، الترم الأول ٢٠٢٦/٢٠٢٧): ٣٥ سؤالًا من نوع اختيار من متعدد موزعة على المواد الأساسية، والزمن ساعتان كما هو مطبوع في ترويسة النموذج. الورقة الرسمية لا تطبع درجات ولا مجموعًا، فلم تُضف أي درجة إلى أي سؤال هنا. نصوص الأسئلة والخيارات مكتوبة من كتاب الطالب المدرسي للصف الثالث الإعدادي (الترم الأول)، وكل سؤال في حقل «why» يشير إلى الوحدة والدرس والصفحة المطبوعة التي ورد فيها ما يبنى عليه السؤال وجوابه؛ وليست الأسئلة منقولة من النموذج الرسمي ولا منسوبة إلى الوزارة.",
        "sections": [
            {
                "title": "أولاً: اللغة العربية",
                "marks": null
            },
            {
                "title": "ثانياً: اللغة الأجنبية الأولى",
                "marks": null
            },
            {
                "title": "ثالثاً: الدراسات الاجتماعية",
                "marks": null
            },
            {
                "title": "رابعاً: الرياضيات",
                "marks": null
            },
            {
                "title": "خامساً: العلوم",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 35,
        "marks": 35,
        "estimateMinutes": 55
    },
    {
        "id": "primary-6-combined-m1",
        "title": "نموذج ١ — امتحان مجمع متعدد التخصصات (الصف السادس الابتدائي) — بأسلوب الوزارة",
        "subject": "امتحان مجمع متعدد التخصصات",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://moe.gov.eg/media/yw3luooo/6prim_model1.pdf",
        "skipped": "العلوم: أُسقطت الأسئلة التي تحتاج قراءة شكل تجربة أو مقياس من صورة، فبقيت الأسئلة المبنية على نص الدرس وشكل نسب مكونات الهواء (ص٩). | الرياضيات: أُسقطت الأسئلة التي تحتاج قراءة جدول أو شكل بلا نص يشرحه، فبقيت الأسئلة المبنية على نصوص الدرس وأمثلته المحلولة (ص١–٣). | الدراسات الاجتماعية: اقتصرت الأسئلة على أول درسين في الوحدة الأولى، ولم يُبنَ سؤال على خرائط أو صور بدون نص مطبوع.",
        "note": "الورقة على غرار النموذج الرسمي المنشور للصف السادس الابتدائي (النموذج الأول، امتحان مجمع متعدد التخصصات، الترم الأول ٢٠٢٦/٢٠٢٧): ٣٠ سؤالًا من نوع اختيار من متعدد موزعة على المواد الأساسية بالعدد الذي يطبعه النموذج (عربي ١٠، إنجليزي ٥، دراسات ٤، رياضيات ٧، علوم ٤)، والزمن ساعتان كما هو مطبوع في ترويسة النموذج. الورقة الرسمية لا تطبع درجات ولا مجموعًا، فلم تُضف أي درجة. ترقيم الأسئلة يبدأ من جديد داخل كل مادة كما في النموذج الأصلي. نصوص الأسئلة والخيارات مكتوبة من كتب الطالب المدرسية للصف السادس الابتدائي (الترم الأول)، وكل سؤال في حقل «why» يشير إلى الوحدة والدرس والصفحة المطبوعة التي ورد فيها ما يبنى عليه السؤال وجوابه؛ وليست الأسئلة منقولة من النموذج الرسمي ولا منسوبة إلى الوزارة.",
        "sections": [
            {
                "title": "أولاً: اللغة العربية",
                "marks": null
            },
            {
                "title": "ثانياً: اللغة الإنجليزية",
                "marks": null
            },
            {
                "title": "ثالثاً: الدراسات الاجتماعية",
                "marks": null
            },
            {
                "title": "رابعاً: الرياضيات",
                "marks": null
            },
            {
                "title": "خامساً: العلوم",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 30,
        "estimateMinutes": 45
    },
    {
        "id": "primary-6-combined-m2",
        "title": "نموذج ٢ — امتحان مجمع متعدد التخصصات (الصف السادس الابتدائي) — بأسلوب الوزارة",
        "subject": "امتحان مجمع متعدد التخصصات",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://moe.gov.eg/media/yw3luooo/6prim_model1.pdf",
        "skipped": "العلوم: اقتصرت الأسئلة على صفحة التدرب ص١١ من كتاب العلوم، وأُسقطت أي أسئلة تحتاج شكلًا أو قياسًا من صورة. | الرياضيات: أُسقطت الأسئلة التي تحتاج قراءة شكل أو مخطط شجري من صورة، فبقيت الأسئلة المبنية على نصوص الدرس وجدوله وأمثلته. | الدراسات الاجتماعية: بُنيت الأسئلة على درسين فقط (المناخ ص٢٤، وعوامله ص٢٥)، ولم يُبنَ سؤال على خرائط أو صور بلا نص مطبوع. | اللغة العربية: أُسقطت أسئلة النصوص القرائية التي تحتاج قراءة نص طويل من صورة، فبقيت أسئلة القواعد والإملاء المطبوعة بوضوح.",
        "note": "الورقة على غرار النموذج الرسمي المنشور للصف السادس الابتدائي (النموذج الأول، امتحان مجمع متعدد التخصصات، الترم الأول ٢٠٢٦/٢٠٢٧) في الشكل: ٣٠ سؤالًا من نوع اختيار من متعدد موزعة على المواد الأساسية بالعدد الذي يطبعه النموذج (عربي ١٠، إنجليزي ٥، دراسات ٤، رياضيات ٧، علوم ٤)، والزمن ساعتان كما هو مطبوع في ترويسة النموذج. الورقة الرسمية لا تطبع درجات ولا مجموعًا، فلم تُضف أي درجة. ترقيم الأسئلة يبدأ من جديد داخل كل مادة كما في النموذج الأصلي. الأسئلة مكتوبة من كتب الطالب المدرسية للصف السادس الابتدائي (الترم الأول) ومن دروس لم تُستخدم في النموذج الأول، وكل سؤال في حقل «why» يشير إلى الوحدة والدرس والصفحة المطبوعة التي ورد فيها ما يبني عليه السؤال وجوابه؛ وليست الأسئلة منقولة من النموذج الرسمي ولا منسوبة إلى الوزارة.",
        "sections": [
            {
                "title": "أولاً: اللغة العربية",
                "marks": null
            },
            {
                "title": "ثانياً: اللغة الإنجليزية",
                "marks": null
            },
            {
                "title": "ثالثاً: الدراسات الاجتماعية",
                "marks": null
            },
            {
                "title": "رابعاً: الرياضيات",
                "marks": null
            },
            {
                "title": "خامساً: العلوم",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 30,
        "estimateMinutes": 45
    },
    {
        "id": "prep-3--arabic--spec-paper-1",
        "title": "اللغة العربية - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "اللغة العربية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات مادة اللغة العربية للصف الثالث الإعدادي (الفصل الدراسي الأول 2026/2027) المنشور في مكتبة مواصفات الورقة الامتحانية بموقع الوزارة: 27 سؤالًا - 40 درجة - ساعتان ونصف - 12 سؤال اختيار من متعدد بدرجة واحدة لكل سؤال (12 درجة، 30%) و15 سؤالًا مقاليًّا (28 درجة، 70%). الدرجات والزمن والتوزيع كلها مطبوعة في الجدول، ولم يُضف إليها شيء. النصوص المطبوعة (نص القراءة الأول والثاني، ونص النثر، وأبيات الشعر الثلاثة) مأخوذة كما هي من كتاب اللغة العربية للصف الثالث الإعدادي مع ذكر صفحتها، وأسئلتها منقولة عن معناها المطبوع؛ أما قطعة النحو وفقرة الإملاء وجملتا الخط فهي من صياغة هذه الورقة، وقواعدها من دروس الكتاب المذكورة في (why) لكل سؤال. الأسئلة المقالية لا تُصحَّح آليًّا: يُعرض لكل منها إجابة نموذجية، ولا تُحسب في الدرجة. الورقة ليست من إصدار الوزارة، ولم تُنشر بأي حال.",
        "sections": [
            {
                "title": "أولًا: التعبير: الوظيفي (إجباري)",
                "marks": 3
            },
            {
                "title": "تابع التعبير: الإبداعي (اختياري)",
                "marks": 4
            },
            {
                "title": "القراءة: نص (1) في حدود خمسة أسطر",
                "marks": 6
            },
            {
                "title": "تابع القراءة: نص (2) في حدود خمسة أسطر",
                "marks": 5
            },
            {
                "title": "النصوص: (أ) النثر (إجباري) في حدود ثلاثة أسطر",
                "marks": 5
            },
            {
                "title": "تابع: النصوص: (ب) الشعر (إجباري) في حدود ثلاثة أبيات",
                "marks": 5
            },
            {
                "title": "النحو",
                "marks": 8
            },
            {
                "title": "الخط",
                "marks": 2
            },
            {
                "title": "الإملاء",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 27,
        "marks": 12,
        "estimateMinutes": 170
    },
    {
        "id": "prep-3--social-studies--spec-paper-1",
        "title": "الدراسات الاجتماعية - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الدراسات الاجتماعية للصف الثالث الإعدادي (الفصل الدراسي الأول 2026/2027) المنشور في مكتبة مواصفات الورقة الامتحانية بموقع الوزارة، الصفحة السادسة من ملف المواصفة: 24 سؤالًا - 40 درجة - ساعتان - 12 سؤال اختيار من متعدد بدرجة واحدة (12 درجة، 30%) و12 سؤالًا مقاليًّا قصيرًا (28 درجة، 70%)، بواقع 10 درجات لكل وحدة. والجدول يطبع: «تقسم الدرجة 40÷2=20 درجة، مع تطبيق القرارات الوزارية المنظمة لذلك»، كما يطبع أن الورقة «بوكليت (ورقة الأسئلة هي ورقة الإجابة)». وتوزيع المستويات المعرفية في الجدول 35% فهم و35% تطبيق و30% مستويات عليا؛ وقد وُزِّعت الأسئلة عليها بحيث تكون الدرجات 14 فهمًا و14 تطبيقًا و12 مستويات عليا.",
        "sections": [
            {
                "title": "الوحدة الأولى: الملامح الطبيعية والحضارية لقارات العالم الجديد",
                "marks": 10
            },
            {
                "title": "الوحدة الثانية: مصر في عصر «محمد علي» وخلفائه",
                "marks": 10
            },
            {
                "title": "الوحدة الثالثة: النظم البيئية في قارات العالم الجديد",
                "marks": 10
            },
            {
                "title": "الوحدة الرابعة: الحركة الوطنية في مواجهة الاحتلال البريطاني",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 12,
        "estimateMinutes": 140
    },
    {
        "id": "prep-3--english--spec-paper-1",
        "title": "اللغة الإنجليزية - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "اللغة الإنجليزية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": "لا شيء محذوف: المواصفة ليس فيها سؤال استماع في ورقة الصف الثالث (قسم الاستماع ٣ درجات مذكور في ورقة الصف الأول فقط، ص٤)، والورقة المطبوعة للصف الثالث تبدأ بالقراءة ص٨، فلم نضف سؤال استماع.",
        "note": "ورقة استرشادية بُنيت على مواصفة اللغة الإنجليزية للصف الثالث الإعدادي، الفصل الدراسي الأول 2026/2027، الصفحتان ٨ و٩ من ملف المواصفة: الدرجة ٣٠، الزمن ساعتان. القسم A القراءة ١٥ درجة: ٥ أسئلة اختيار من متعدد في المفردات (٥ درجات)، ثم نص قرائي غير مقرر من ١٤٠ إلى ١٦٠ كلمة عليه سؤالان اختيار من متعدد وأربعة أسئلة مفتوحة (٦ درجات)، ثم قسم القصة سؤالان اختيار من متعدد وسؤالان مفتوحان (٤ درجات). القسم B الكتابة ١٥ درجة: إعادة كتابة ٣ جمل (٣ درجات)، إكمال ٣ جمل بالصيغة الصحيحة (٣ درجات)، إكمال حوار بأربعة فراغات (٤ درجات)، وكتابة نص من ١١٠ كلمات على الأقل (٥ درجات). مجموع الدرجات ٣٠ كما تطبع المواصفة. المفردات والقواعد كلها من كتاب الطالب (الوحدات ١–٦) بأرقام صفحاتها، ونص القراءة كتبناه من مفردات المقرر كما تشترط المواصفة ص٣ أن القطعة لا تُؤخذ من كتاب المقرر، وقسم القصة مبني على قصة المقرر The School Garden Project. الحوار في السؤال ٦ وموضوع الكتابة في السؤال ٧ مفتوحان ويُقيَّمان على معايير المواصفة نفسها.",
        "sections": [
            {
                "title": "A. Reading — 1. Choose the correct answer (5 marks)",
                "marks": 5
            },
            {
                "title": "A. Reading — 2. Read the text and answer (6 marks)",
                "marks": 6
            },
            {
                "title": "A. Reading — 3. Story: The School Garden Project (4 marks)",
                "marks": 4
            },
            {
                "title": "B. Writing — 4. Rewrite the sentences (3 marks)",
                "marks": 3
            },
            {
                "title": "B. Writing — 5. Complete with the correct form (3 marks)",
                "marks": 3
            },
            {
                "title": "B. Writing — 6. Complete the dialogue (4 marks)",
                "marks": 4
            },
            {
                "title": "B. Writing — 7. Write a text of 110 words (5 marks)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 23,
        "marks": 9,
        "estimateMinutes": 155
    },
    {
        "id": "prep-3--french-2--spec-paper-1",
        "title": "اللغة الفرنسية (لغة ثانية) - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": "لا شيء محذوف: كل عناصر المواصفة موجودة (٦+٢+٨+٤+١٢+٨ = ٤٠).",
        "note": "ورقة استرشادية بُنيت على ورقة المواصفة الرسمية للغة الفرنسية لغة ثانية، الصف الثالث الإعدادي، الفصل الدراسي الأول 2026/2027، الصفحتان ٥ و٦: ٤٠ درجة، الزمن ساعة ونصف، بوكليت. القسم الأول القراءة ١٦ درجة: نص غير مقرر (منشور في حقل document) + ٣ أسئلة « Oui / Non » بجملة كاملة (٣×٢=٦) + سؤالان بجملة كاملة (٢×١=٢) + ٤ جمل تُكمل بمفردات من نفس المجال اللغوي (٤×٢=٨). القسم الثاني ١٦ درجة: تصريف فعلين في الزمن المناسب (٢×٢=٤) + ٦ أسئلة اختيار من متعدد (٦×٢=١٢). القسم الثالث ٨ درجات: ٤ جمل تُكمل (٤×٢=٨). المجموع ٤٠ كما تطبع المواصفة. الأسئلة كلها من كتاب الطالب Ensemble للصف الثالث الإعدادي (الوحدات ١–٦) وبأرقام صفحاتها: الوحدة ١ ص٢٠، الوحدة ٢ ص٣٤، الوحدة ٣ ص٥٢، الوحدة ٤ ص٧٠، الوحدة ٥ ص٨٦، الوحدة ٦ ص١٠٠.",
        "sections": [
            {
                "title": "I- Compréhension — A) Réponds par « Oui » ou « Non » d'après le document, par une phrase complète (6 points)",
                "marks": 6
            },
            {
                "title": "I- Compréhension — B) Réponds aux questions suivantes par une phrase complète (2 points)",
                "marks": 2
            },
            {
                "title": "I- Compréhension — 2) Complète les phrases avec des mots du même bagage linguistique (8 points)",
                "marks": 8
            },
            {
                "title": "II- Exercices de langue — A) Conjugue les verbes entre parenthèses au temps convenable (4 points)",
                "marks": 4
            },
            {
                "title": "II- Exercices de langue — B) Choisis la bonne réponse (12 points)",
                "marks": 12
            },
            {
                "title": "III- Complète les phrases suivantes (8 points)",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 21,
        "marks": 12,
        "estimateMinutes": 160
    },
    {
        "id": "prep-3--islamic-religion--spec-paper-1",
        "title": "التربية الدينية الإسلامية - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول (3) لمواصفة امتحان التربية الدينية الإسلامية للصف الثالث الإعدادي (بوكليت) المنشور في مكتبة مواصفات الورقة الامتحانية بموقع الوزارة، الصفحتان 13 و14: 20 بندًا - 40 درجة - ساعة ونصف، بدرجات البنود كما هي مطبوعة (العقائد 10، القرآن الكريم 11، العبادات 7، السير والشخصيات 6، قيم وأخلاق 6). في الجدول المطبوع تعارض: صف مجموع الدرجات يطبع تذكر 8 وفهم 12 وتطبيق 12 ومستويات عليا 8، بينما مجموع خلايا البنود نفسها يعطي 8 و15 و9 و8؛ وقد اتبعت درجات البنود لأن مجموعها 40 ويطابق مجموع كل مقرر. الأسئلة موزعة على وحدات الفصل الدراسي الثلاث: كل مقرر من المقررات الخمسة يأخذ بنودًا من الوحدات الثلاث، ولا مقرر منها مادته في وحدة واحدة؛ فالعقائد: البندان 1 و3 من الوحدة الأولى، والبند 2 من الثانية، والبند 4 من الثالثة. والقرآن الكريم: البندان 5 و8 من الأولى، والبندان 6 و9 من الثانية، والبند 7 من الثالثة. والعبادات: البندان 10 و13 من الأولى، والبند 11 من الثانية، والبند 12 من الثالثة. والسير والشخصيات: البندان 14 و17 من الأولى، والبند 15 من الثانية، والبند 16 من الثالثة. وقيم وأخلاق: البند 18 من الأولى، والبند 19 من الثانية، والبند 20 من الثالثة. وترقيم الصفحات المذكور في كل بند هو ترقيم الكتاب المطبوع.",
        "sections": [
            {
                "title": "العقائد",
                "marks": 10
            },
            {
                "title": "القرآن الكريم",
                "marks": 11
            },
            {
                "title": "العبادات",
                "marks": 7
            },
            {
                "title": "السير والشخصيات",
                "marks": 6
            },
            {
                "title": "قيم وأخلاق",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 130
    },
    {
        "id": "prep-3--math--spec-paper-1",
        "title": "الرياضيات - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "الرياضيات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان الرياضيات للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027، صفحة 10 من ملف المواصفة، وعلى النموذج التوضيحي في الصفحتين 11 و12. الورقة في مجموعتين: 9 مفردات اختيار من متعدد بدرجة واحدة لكل مفردة (9 درجات)، ثم 8 مفردات مقالية (21 درجة) موزعة كما في النموذج: 3 أسئلة بدرجتين ثم 5 أسئلة بثلاث درجات؛ فالمجموع 30 درجة. وصفوف المحتوى في الجدول: الأعداد والعمليات عليها 4 درجات (مفردتان اختيار من متعدد ومفردة مقالية)، الجبر 10 درجات (مفردتان اختيار من متعدد و3 مفردات مقالية)، الهندسة 12 درجة (4 مفردات اختيار من متعدد و3 مفردات مقالية)، الإحصاء 4 درجات (مفردة اختيار من متعدد ومفردة مقالية). وصف مستويات التعلم في الجدول متوافق مع مجموع خلاياه: الفهم 4 مفردات اختيار من متعدد بـ4 درجات و3 مفردات مقالية بـ8 درجات (12 درجة = 40%)، والتطبيق 4 مفردات اختيار من متعدد بـ4 درجات و3 مفردات مقالية بـ8 درجات (12 درجة = 40%)، وحل المشكلات مفردة اختيار من متعدد بدرجة ومفردتان مقاليتان بـ5 درجات (6 درجات = 20%)؛ ولا تعارض في الجدول. وخلية المستوى في صف المفردة المقالية لمحتوى الأعداد متروكة فارغة في الجدول، وقد وضعتُها فهم لأن صف مجموع مستويات التعلم يحسب للمقالي في الفهم 3 مفردات بـ8 درجات، وهي لا تكتمل إلا بها. الزمن غير مطبوع في النموذج (خانة «الزمن: ……» فارغة)، ووضعتُ 120 دقيقة كقيمة افتراضية لا كنص مطبوع. الأسئلة موزعة على وحدات الفصل الأربع: الأعداد (الوحدة الأولى)، الجبر (الثانية)، الهندسة (الثالثة)، الإحصاء (الرابعة)، وكل مجموعة من مجموعات الورقة تأخذ مفردات من كل وحدة لها مفردات في تلك المجموعة في الجدول: مجموعة الاختيار من متعدد تغطي الوحدات الأربع، ومجموعة الدرجتين تغطي الوحدات الأولى والثانية والثالثة (فالإحصاء ليس لها في الجدول مفردة مقالية بدرجتين)، ومجموعة الثلاث درجات تغطي الوحدات الثانية والثالثة والرابعة (فالأعداد ليس لها في الجدول مفردة مقالية بثلاث درجات). وترقيم الصفحات المذكور في كل مفردة هو ترقيم الكتاب المطبوع.",
        "sections": [
            {
                "title": "الأعداد والعمليات عليها",
                "marks": 4
            },
            {
                "title": "الجبر",
                "marks": 10
            },
            {
                "title": "الهندسة",
                "marks": 12
            },
            {
                "title": "الإحصاء",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-3--science--spec-paper-1",
        "title": "العلوم - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "العلوم",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفة الكراسة الامتحانية لمادة العلوم للصف الثالث الإعدادي بالمرحلة الإعدادية لطلاب التعليم العام، الفصل الدراسي الأول، للعام الدراسي 2026/2027م، وهي الصفحة التاسعة والأخيرة من ملف المواصفة (إجمالي أوراق المواصفة: 9 ورقات). زمن الاختبار المطبوع في رأس الجدول: ساعتان (120 دقيقة). الجدول يحدد 26 مفردة بـ40 درجة: 12 مفردة اختيار من متعدد بدرجة واحدة لكل مفردة (12 درجة = 30%)، و14 مفردة مقال قصير بدرجتين لكل مفردة (28 درجة = 70%)؛ والورقة في مجموعتين على هذا الترتيب: أولاً 12 مفردة اختيار من متعدد، وثانياً 14 مفردة مقالية. وتوزيع الدرجات على وحدات الفصل كما في الجدول: التفاعلات الكيميائية وآثارها البيئية 13 درجة (5 مفردات اختيار من متعدد و4 مقالية، 32%)، والكهربية والمغناطيسية 11 درجة (5 و3، 28%)، وتنوع الصفات في الكائنات الحية 8 درجات (2 و3، 20%)، وتأريخ كوكب الأرض 8 درجات (0 و4، 20%). وتوزيع مستويات التعلم كما في الجدول: فهم 16 درجة (6 مفردات اختيار من متعدد و5 مقالية، 40%)، وتطبيق 16 درجة (4 و6، 40%)، وعليا 8 درجات (2 و3، 20%). وصفوف الجدول تتفق كلها مع صف المجموع ولا يوجد فيها تعارض. ويلاحظ أن خانة الوحدة الرابعة (تأريخ كوكب الأرض) في صف الاختيار من متعدد فارغة في الجدول، فجاءت مفرداتها الأربع كلها مقالية، كما أن مفردات المجموعة الأولى (اختيار من متعدد) موزعة على الوحدات الثلاث الأولى فقط، وهذا ما يقرره الجدول نفسه. والمفردات موزعة على الوحدات الأربع وعلى كل دروس الفصل، وكل زوج من الصفوف المقالية يأخذ مفرداته من الوحدتين اللتين يحددهما الجدول (13-14 من الثانية والثالثة، 15-16 من الأولى والرابعة، 17-18 من الثانية والرابعة، 19-20 من الأولى والثالثة، 21-22 من الأولى والرابعة، 23-24 من الأولى والرابعة، 25-26 من الثانية والثالثة)، والمستوى المعرفي لكل مفردة هو المستوى الذي يخصصه لها صفها في الجدول. ملاحظة مطبوعة في المواصفة: في الكراسة الامتحانية «البوكليت» للصف الثالث الإعدادي توضع المفردات الاختيارية بحيث تُترك مسافة محددة وكافية أسفل كل مفردة ليدون فيها الطالب إجابته، وأن عدد المفردات الواردة بالجدول 26 مفردة، منها 12 مفردة اختيار من متعدد «فقط»، و14 مفردة من نوع المقال القصير. وتحسب درجة الفصل الدراسي الأول بخارج قسمة الدرجة التي يحصل عليها الطالب ÷ 2 (40 ÷ 2 = 20 درجة)، أي أن درجة الفصل 20 درجة. كل مفردة مأخوذة من صفحة مطبوعة في كتاب العلوم للصف الثالث الإعدادي (ترم أول)، ومرجع الصفحة والوحدة والدرس مثبت في خانة why لكل مفردة، ولم تُحذف أي مفردة من الجدول.",
        "sections": [
            {
                "title": "التفاعلات الكيميائية وآثارها البيئية",
                "marks": 13
            },
            {
                "title": "الكهربية والمغناطيسية",
                "marks": 11
            },
            {
                "title": "تنوع الصفات في الكائنات الحية",
                "marks": 8
            },
            {
                "title": "تأريخ كوكب الأرض",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 26,
        "marks": 12,
        "estimateMinutes": 160
    },
    {
        "id": "prep-3--art-education--spec-paper-1",
        "title": "التربية الفنية - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "التربية الفنية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": "عدد 1 — 2 درجة: سؤال الثقافة الفنية (2 درجة، أربع جزئيات اختيار من متعدد بنصف درجة): لا يوجد كتاب مدرسي مطبوع لمادة التربية الفنية للصف الثالث الإعدادي في مكتبة الوزارة، فلا توجد صفحة مطبوعة تُبنى منها الجزئيات.",
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة التربية الفنية للصف الثالث الإعدادي، الفصل الدراسي الأول، العام الدراسي 2026/2027م (صفحة 6 من 6، إجمالي أوراق المواصفة 6 ورقات)، وعلى جدول محاور منهج المادة للصف الثالث الإعدادي في الصفحة 5 من الملف نفسه. الجدول يحدد خمسة أسئلة: الثقافة الفنية (إجباري) سؤال ثقافي من درجتين يشمل أربع جزئيات اختيار من متعدد بنصف درجة لكل جزئية، والتعبير الفني (إجباري) سؤال فني من 3 درجات، والتصميم الفني (اختياري) سؤال فني من 2.5 درجة، والتذوق الفني (اختياري) سؤال فني من 2.5 درجة، والأشغال الفنية (اختياري) سؤال فني من 2.5 درجة. والجدول لا يطبع مجموعًا ولا زمنًا، فمجموع درجات المفردات المطبوعة هنا 12.5 درجة، والمجموع في الورقة 10.5 درجة بعد إسقاط سؤال الثقافة. وسؤال الثقافة الفنية (درجتان) لم يُبنَ: لا يوجد كتاب مدرسي مطبوع لمادة التربية الفنية للصف الثالث الإعدادي في مكتبة الوزارة (فهرس الكتب الرسمي للصف الثالث الإعدادي لا يتضمن المادة)، فلا توجد صفحة مطبوعة يمكن الرجوع إليها لبناء جزئياته، فأُسقط بعدد وسبب كما هو مثبت في خانة skipped، ولم تُخترع له أسئلة. وتعارض واحد في المواصفة: الملاحظة المطبوعة تقول إن التوزيع 70% موضوعي (تعبير فني / تصميم فني / تذوق فني / الأشغال الفنية) و30% أسئلة اختيار من متعدد في الثقافة الفنية، لكن درجات المفردات المطبوعة تعطي 10.5 درجة للأسئلة الفنية مقابل درجتين للثقافة؛ وبُنيت الورقة على درجات المفردات المطبوعة كما هي. وكل سؤال فني مأخوذ من محور ودرس مطبوعين في جدول محاور المنهج (ص5)، ومرجع كل سؤال في خانة why بالصف والدرس والمحور، ومعايير التصحيح في modelAnswer هي نصوص خانة «يراعى فيه» المطبوعة في جدول المواصفة، وليست إجابة نموذجية مرسومة. والملاحظة المطبوعة في المواصفة تقول إن درجة الطالب تُحسب على أساس اختبار نهاية الفصل الدراسي الأول (50%) من الدرجة الأصلية زائد اختبار نهاية الفصل الدراسي الثاني (50%) من الدرجة الأصلية.",
        "sections": [
            {
                "title": "التعبير الفني",
                "marks": 3
            },
            {
                "title": "التصميم الفني",
                "marks": 2.5
            },
            {
                "title": "التذوق الفني",
                "marks": 2.5
            },
            {
                "title": "الأشغال الفنية",
                "marks": 2.5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 4,
        "marks": 0,
        "estimateMinutes": 40
    },
    {
        "id": "prep-3--industry-skills--spec-paper-1",
        "title": "مهارات الصناعة وريادة الأعمال - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة (مهارات الصناعة وريادة الأعمال) للصف الثالث الإعدادي، الفصل الدراسي الأول، العام الدراسي 2026/2027م، وهو الجدول العملي في الصفحة 10 من ملف المواصفة. المادة عملية: المواصفة تنص على أن الطالب يمتحن (امتحان عملي) ويخصص له 20 درجة في نهاية كل فصل دراسي طبقًا للقرار الوزاري رقم (137) لسنة 2024. الجدول يحدد 40 مفردة بـ20 درجة: 12 مفردة موضوعية بـ6 درجات، و28 سؤالًا عمليًا بـ14 درجة، وكل مفردة نصف درجة. والمستويات كما في الجدول: تذكر درجتان (مفردة موضوعية و3 أسئلة عملية)، وفهم 4 درجات (2 و6)، وتطبيق 6 درجات (4 و8)، ومستويات عليا 8 درجات (5 و11)، أي 10% و20% و30% و40%. وكل وحدة 10 درجات: الوحدة الأولى (مهارات الصناعات الخشبية) 6 مفردات موضوعية بـ3 درجات و14 سؤالًا عمليًا بـ7 درجات، والوحدة الثانية (مهارات دهانات المنتجات الخشبية) مثلها. وتعارض واحد في الجدول: خلايا صف الأسئلة العملية في الوحدة الثانية تجمع 6.5 درجة (1 + 1 + 2 + 2.5) والمطبوع في خانة مجموعه 7 درجات، بينما صف المجموع العام يجمع 20 درجة بالضبط؛ وبُنيت الورقة على صف المجموع العام وعلى درجة المفردة المطبوعة (نصف درجة)، ولم يُغيَّر مستوى أي مفردة. ولا يوجد كتاب مدرسي مطبوع لمادة مهارات الصناعة وريادة الأعمال للصف الثالث الإعدادي في مكتبة الوزارة (فهرس الكتب الرسمي للصف الثالث الإعدادي لا يتضمن المادة)، فمرجع كل مفردة هو صفحة المواصفة المطبوعة (ص10) مع الوحدة والنشاط أو ناتج التعلم المطبوع، ولم تُخترع صفحة كتاب. وأسئلة المجموعة الثانية كلها تمارين عملية على الأنشطة المطبوعة نفسها: تصنيع كرسي خشبي قابل للطي، وعمل رف خشبي مكون من ثلاثة استاند، واستخدام فن الأركت في تفريغ عبارات وطنية، وعمل قاعدة أكواب مطعمة بالصدف، وعمل برواز خشبي باستخدام الحفر، وتكسية سطح منضدة بالقشرة الخشبية، ودهان سطح منضدة بالورنيش، ودهان رف زينة خشبي بدهان اللاكيه، ودهان سطح صندوق خشبي بدهان اللاكيه. ومعايير التصحيح في modelAnswer هي نواتج التعلم المطبوعة في الصفحة نفسها وليست إجابات نموذجية مصنوعة. ولم يُسقط أي سؤال من الجدول.",
        "sections": [
            {
                "title": "الوحدة الأولى: مهارات الصناعات الخشبية",
                "marks": 10
            },
            {
                "title": "الوحدة الثانية: مهارات دهانات المنتجات الخشبية",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--computer--spec-paper-1",
        "title": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة الكمبيوتر وتكنولوجيا المعلومات والاتصالات للصف الثالث الإعدادي، الفصل الدراسي الأول، العام الدراسي 2026/2027م، والجدول في الصفحتين 8 و9 من ملف المواصفة (إجمالي أوراق المواصفة 11 ورقة). المواصفة تنص على أن درجة اختبار نهاية الفصل الدراسي للصف الثالث الإعدادي (10) عشرة درجات، والجدول يحدد 40 مفردة بهذه الدرجات، أي ربع درجة لكل مفردة. وصفوف المجموع المطبوعة في الجدول تعطي: التذكر 4 مفردات بدرجة واحدة (10%)، والفهم 10 مفردات بـ2.5 درجة (25%)، والتطبيق 12 مفردة بـ3 درجات (30%)، ومستويات عليا 14 مفردة بـ3.5 درجة (35%)؛ والمجموع 40 مفردة و10 درجات، وقد بُنيت الورقة على صف المجموع هذا بالحرف. وخانات الصفوف الوسطى في الجدول متداخلة عند القراءة (أرقام المفردات والدرجات داخل كل مستوى)، ولم يُعتمد عليها في توزيع الدرجات؛ المعتمد هو صف المجموع المطبوع ودرجة المفردة الواحدة، وهذا هو ما يفسر أي فرق بين مجموع خلايا صف وما يظهر في الورقة. والمفردات موزعة على الوحدتين وكل دروس الفصل التسعة: التفكير الحاسوبي وحل المشكلات، وخوارزميات الذكاء الاصطناعي، والسلاسل النصية والقوائم في لغة Python، والدوال ذات المعاملات، ومعالجة أخطاء مدخلات المستخدم، والتنبؤ باستخدام نموذج الذكاء الاصطناعي، والذكاء الاصطناعي وحقوق الملكية الفكرية، والوعي السيبراني والألعاب الإلكترونية الخطرة، والذكاء الاصطناعي والتزييف العميق. وكل مفردة مأخوذة من صفحة مطبوعة في كتاب الكمبيوتر وتكنولوجيا المعلومات والاتصالات للصف الثالث الإعدادي (ترم أول)، ومرجعها بالدرس والصفحة في خانة why. والورقة تجمع بين مفردات اختيار من متعدد ومفردات إنتاج إجابة، كما في أعمدة نوع المفردة بالجدول. والزمن غير مطبوع في المواصفة، فحقل الزمن متروك بدون قيمة. ولم تُسقط أي مفردة من الجدول.",
        "sections": [
            {
                "title": "الوحدة الأولى: الذكاء الاصطناعي ولغات البرمجة",
                "marks": 6.25
            },
            {
                "title": "الوحدة الثانية: الذكاء الاصطناعي والأمن السيبراني",
                "marks": 3.75
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--french-1--spec-paper-1",
        "title": "Français (1ère langue étrangère) - 3ème année préparatoire - 1er semestre - Épreuve modèle selon la spécification ministérielle",
        "subject": "اللغة الفرنسية - لغة أولى",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle, non éditée par le ministère. Le tableau de la 3ème année préparatoire (1ère langue) imprime : total 60 points, durée 2h (120 minutes), et demande une épreuve sous forme de livret (يراعى أن يكون الامتحان على شكل بوكليت) : livret = oui. Barème comme imprimé : 1ère question Compréhension 24 (A : 4 questions ouvertes 4x4=16 ; B : 4 Q.C.M. 4x2=8, deux synonymes et deux antonymes du lexique du document) ; 2ème question Exercices de langue 24 (A : 7 questions de grammaire 7x2=14 ; B : 5 Q.C.M. de conjugaison 5x2=10) ; 3ème question Expression 12 (A : deux phrases avec deux expressions 2x1,5=3 ; B : situations, deux à traiter sur trois 2x1,5=3 ; C : deux sujets, un à choisir 6). 24+24+12 = 60, vérifié section par section. Nombre de questions : 4+4+7+5+1+1+1 = 23 (la question A de l'expression porte deux phrases ; la question des situations et celle des deux sujets sont chacune un item où l'élève choisit). LE LIVRE : c'est « Pourquoi pas ! 3 », le livre que le tableau nomme pour la 1ère langue (Livre de l'élève, niveau 3). Les numéros de page sont les pages imprimées de cette édition (page PDF = page imprimée + 1). Le document de la 1ère question est la « Charte de l'environnement » du Module 1 (p. 17) : présentation et articles 1 à 4 : 112 mots de texte (128 si on compte le titre et le renvoi à la loi), donc dans la fourchette imprimée de 110 à 120 mots ; c'est un document du livre, pas un texte inventé, pour pouvoir citer la page de chaque réponse. Toutes les questions portent sur les Modules 1 à 3 (premier semestre) et chaque question cite sa page dans le livre : p. 11 (subjonctif présent, point de vue, forum), p. 13 (temps du passé), p. 14 (connecteurs), p. 15 (conditionnel présent), p. 17 (la charte), p. 19 (rédiger une charte). SOURCE OCR : le manuel est un scan dont la couche texte est inutilisable (colonnes mélangées) ; j'ai donc lu les pages par OCR à 300 et 400 dpi avec le modèle français. Sur la page du document (p. 17), les deux lectures donnent le même texte et aucune phrase n'est ambiguë : rien n'est deviné. Sur les pages de grammaire (p. 11, 13, 14, 15) les encadrés sont lisibles ; seuls les en-têtes décoratifs et les titres d'activité sortent en charabia et ne sont pas utilisés. Aucune page nécessaire n'a été laissée de côté. Les réponses modèles des questions ouvertes et des sujets d'expression sont de moi.",
        "sections": [
            {
                "title": "1ère question : Compréhension (document non vu)",
                "marks": 24
            },
            {
                "title": "2ème question : Exercices de langue",
                "marks": 24
            },
            {
                "title": "3ème question : Expression",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-3--german-1--spec-paper-1",
        "title": "اللغة الألمانية (لغة أولى) - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "اللغة الألمانية - لغة أولى",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": "لا شيء محذوف من المواصفة: كل عناصرها موجودة (١٦ + ١٤ + ١٠ + ٢٠ = ٦٠).",
        "note": "ورقة استرشادية بُنيت على ورقة المواصفة الرسمية للغة الألمانية لغة أولى، الصف الثالث الإعدادي، الفصل الدراسي الأول 2026/2027، الصفحتان ٣ و٤: المستوى A2، ٦٠ درجة، ساعتان. القسم الأول فهم النص ١٦ درجة: نص من ١٤ سطراً فيه فراغان + ٤ أسئلة W-Fragen (٤×٢=٨) + سؤالان في المرادف والمتضاد (٢×٢=٤) + سؤالان لاختيار الكلمة الناقصة (٢×٢=٤). القسم الثاني القواعد ١٤ درجة: ٧ جمل تُحوَّل حسب ما بين القوسين (٧×٢). القسم الثالث نص بفراغات ١٠ درجات: ٥ فراغات و٦ كلمات معطاة (٥×٢). القسم الرابع التعبير ٢٠ درجة: موضوع من موضوعين، ١٠ أسطر أو ١٠٠ كلمة، ويُقيَّم على بنود المواصفة الستة (المحتوى ٥، المفردات ٤، القواعد ٤، التماسك ٣، الإملاء ٢، التعبير ٢). المجموع ٦٠ كما تطبع المواصفة. ملاحظة: كتاب الطالب للغة الألمانية للصف الثالث الإعدادي غير منشور في مكتبة الوزارة الإلكترونية ولا على خادمها بأي تسمية جرّبناها، لذلك لم تُذكر أرقام صفحات كتاب في هذه الورقة، والأسئلة مبنيّة على المواصفة نفسها وعلى مفردات وقواعد مستوى A2 المقررة في الصف الثالث الإعدادي.",
        "sections": [
            {
                "title": "I. Texterfassung — A) Beantworte die 4 W-Fragen zum Text (8 Punkte)",
                "marks": 8
            },
            {
                "title": "I. Texterfassung — B) Synonym und Antonym (4 Punkte)",
                "marks": 4
            },
            {
                "title": "I. Texterfassung — C) Das fehlende Wort im Text (4 Punkte)",
                "marks": 4
            },
            {
                "title": "II. Grammatik — Formuliere die Sätze um (14 Punkte)",
                "marks": 14
            },
            {
                "title": "III. Lückentext — Ergänze die 5 Lücken (10 Punkte)",
                "marks": 10
            },
            {
                "title": "IV. Aufsatz — Schreibe einen Text (20 Punkte)",
                "marks": 20
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 17,
        "marks": 8,
        "estimateMinutes": 135
    },
    {
        "id": "prep-3--german-2--spec-paper-1",
        "title": "Deutsch (zweite Fremdsprache) - 3. Klasse Vorbereitungsschule - 1. Halbjahr - Modellprüfung nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_prep_all.pdf",
        "skipped": null,
        "note": "Modellprüfung 1, nicht offiziell, auf der gedruckten Spezifikation der 3. Klasse Vorbereitungsschule (Seite 5 von Germany_prep_all.pdf): « Punkte: 40 », « Zeit: 90 Minuten », « Inhalt: Lektionen (9&10) vom Lehrbuch (Ping Pong 1/3) ». Die Spezifikation druckt: 1. Texterfassung 12 (A: 3 Multiple-Choice-Fragen mit je 4 Distraktoren, 3x2 = 6; B: 3 Fragen beantworten, 3x2 = 6); 2. Grammatik 14 (A: 3 Multiple-Choice-Fragen, 3x2 = 6; B: 4 Sätze/Lücken, 4x2 = 8); 3. Schreiben 8 (4x2: 4 richtige Sätze aus den angegebenen Wörtern, das Verb wird konjugiert, höchstens 4 Wörter); 4. Dialogergänzung 6 (3 Lücken, 3x2). 6+6+6+8+8+6 = 40, abschnittsweise geprüft; Zahl der Items: 3+3+3+4+4+3 = 20. Die gedruckten Prozentsätze (30+35+20+15) ergeben 100 %. Die Spezifikation druckt das Wort « booklet » nicht, also kein Booklet. TEXTE: beide Texte sind für diese Prüfung geschrieben (74 und 63 Wörter), weil die Spezifikation kein Buchtext vorgibt; ihnen wird keine Buchseite zugeordnet. KEINE SEITENZAHLEN: im Ordner 2026/2027 der Ministeriumsbibliothek für die 3. Klasse Vorbereitungsschule liegen keine Schülerbücher für Deutsch, Italienisch oder Spanisch (nur Arabisch, Englisch 1. und 2. Fremdsprache, Mathematik, Naturwissenschaften, Gesellschaftskunde, Informatik, Religion, Medien, Theater). Deshalb zitiert jeder Item den gedruckten Lehrplan der Spezifikation selbst (trennbare Verben; Modalverben können und müssen; gehen und fahren; temporale Präpositionen am/im/um mit « wann »; lokale Präpositionen in/auf/zu/nach mit « wohin »; das Datum als Ordinalzahl; die Pronomen es und man) und keine erfundene Seite. Die Lösungen sind von mir.",
        "sections": [
            {
                "title": "1. Texterfassung - A) Drei Multiple-Choice-Fragen (3x2)",
                "marks": 6
            },
            {
                "title": "1. Texterfassung - B) Drei Fragen beantworten (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatik - A) Drei Multiple-Choice-Fragen (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatik - B) Vier Lücken ergänzen (4x2)",
                "marks": 8
            },
            {
                "title": "3. Schreiben - Vier Sätze aus den angegebenen Wörtern bilden (4x2)",
                "marks": 8
            },
            {
                "title": "4. Dialogergänzung - Drei Lücken (3x2)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 150
    },
    {
        "id": "prep-3--italian--spec-paper-1",
        "title": "Italiano (seconda lingua straniera) - Terza classe preparatoria - Primo semestre - prova modello secondo la specifica ministeriale",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_Prep_all.pdf",
        "skipped": null,
        "note": "Prova modello 1, non ufficiale, sulla specifica stampata della terza classe preparatoria (pagina 5 di Italy_Prep_all.pdf): « Punto totale : 40 », « Durata dell'esame : 1.30 ore », « Libro Girotondo 1 (Percorso 4) da p 106 fino a p 143 ». La specifica stampa: 1. Comprensione 12 (A: 3 domande a scelta multipla fra 4 risposte, 3x2 = 6; B: 3 domande da rispondere, 3x2 = 6); 2. Grammatica 14 (A: 3 frasi a scelta multipla, 3x2 = 6; B: 4 frasi da completare con la coniugazione giusta o un aggettivo interrogativo, 4x2 = 8); 3. Riordinamento 8 (4x2: 4 gruppi di parole disordinate, il verbo va coniugato); 4. Completare il dialogo 6 (3 lacune, 3x2). 6+6+6+8+8+6 = 40, controllato sezione per sezione; numero di item: 3+3+3+4+4+3 = 20. Le percentuali stampate (30+35+20+15) fanno 100 %. La specifica non stampa la parola « booklet », quindi nessun booklet. TESTI: tutti e due i testi sono scritti per questa prova (67 e 62 parole), perché la specifica non indica un testo del libro; nessuna pagina del libro è attribuita a loro. NESSUNA PAGINA INVENTATA: nel dossier 2026/2027 della biblioteca del ministero per la terza classe preparatoria non ci sono libri di tedesco, italiano o spagnolo (ci sono solo arabo, inglese prima e seconda lingua, matematica, scienze, studi sociali, informatica, religione, media, teatro). Per questo ogni item cita gli obiettivi stampati nella specifica (possessivi; « Che bello! »; chiedere e dare informazioni sulla vita quotidiana; articoli determinativi singolari; indirizzo, numero di telefono, classe; presente indicativo dei verbi irregolari dovere e volere; l'ora; venire e andare; verbi riflessivi al singolare; invitare con « volere ») e non una pagina inventata. Le soluzioni sono mie.",
        "sections": [
            {
                "title": "1. Comprensione - A) Tre domande a scelta multipla (3x2)",
                "marks": 6
            },
            {
                "title": "1. Comprensione - B) Tre domande da rispondere (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatica - A) Tre frasi a scelta multipla (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatica - B) Quattro frasi da completare (4x2)",
                "marks": 8
            },
            {
                "title": "3. Riordinamento - Quattro frasi da riordinare (4x2)",
                "marks": 8
            },
            {
                "title": "4. Completare il dialogo - Tre frasi (3x2)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 150
    },
    {
        "id": "prep-3--spanish--spec-paper-1",
        "title": "اللغة الإسبانية (لغة ثانية) - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "اللغة الإسبانية - لغة ثانية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": "لا شيء محذوف من المواصفة: كل عناصرها موجودة (١٢ + ١٤ + ٨ + ٦ = ٤٠).",
        "note": "ورقة استرشادية بُنيت على مواصفة اللغة الإسبانية لغة ثانية للصف الثالث الإعدادي، الفصل الدراسي الأول 2026/2027، الصفحة ٥ من ملف المواصفة: ٤٠ درجة، ٩٠ دقيقة، والمنهج كتاب Ele Actual A1 الدرسان ٩ و١٠. القسم الأول فهم القراءة ١٢ درجة: نص + ٣ أسئلة اختيار من متعدد (٣×٢) + ٣ أسئلة مباشرة (٣×٢). القسم الثاني القواعد ١٤ درجة: ٣ اختيار من متعدد (٣×٢) + ٤ جمل تُكمل بأداة استفهام أو بتصريف فعل (٤×٢). القسم الثالث ٨ درجات: ٤ جمل مبعثرة تُرتَّب (٤×٢). القسم الرابع ٦ درجات: حوار بثلاث فراغات (٣×٢). المجموع ٤٠ كما تطبع المواصفة. وكل سؤال مبني على أهداف المواصفة نفسها: التعبير عن الأذواق والتفضيلات، ضمائر المفعول غير المباشر، también/tampoco، وصف الحي، السؤال عن الوقت والمواعيد، الطقس وllover/nevar، والتفريق بين es/está/hay/tiene، والكميات، والفرق بين muy وmucho. ملاحظة: كتاب الطالب Ele Actual A1 غير منشور في مكتبة الوزارة الإلكترونية ولا على خادمها، فلم تُذكر أرقام صفحات كتاب لكل سؤال، وإنما أرقام الدرسين كما تنص المواصفة.",
        "sections": [
            {
                "title": "I. Comprensión — a. Elige la respuesta correcta (6 puntos)",
                "marks": 6
            },
            {
                "title": "I. Comprensión — b. Responde a las preguntas (6 puntos)",
                "marks": 6
            },
            {
                "title": "II. Gramática — a. Elige la respuesta correcta (6 puntos)",
                "marks": 6
            },
            {
                "title": "II. Gramática — b. Completa las frases (8 puntos)",
                "marks": 8
            },
            {
                "title": "III. Formar frases — Escribe las palabras en orden (8 puntos)",
                "marks": 8
            },
            {
                "title": "IV. Completar el diálogo (6 puntos)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 18,
        "marks": 12,
        "estimateMinutes": 130
    },
    {
        "id": "prep-3--chinese--spec-paper-1",
        "title": "اللغة الصينية (لغة ثانية) - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة على مواصفات الوزارة (استرشادية)",
        "subject": "اللغة الصينية - لغة ثانية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": "لا شيء محذوف من المواصفة: كل عناصرها موجودة (١٢ + ١٤ + ٨ + ٦ = ٤٠).",
        "note": "ورقة استرشادية بُنيت على مواصفة اللغة الصينية لغة أجنبية ثانية للصف الثالث الإعدادي، الفصل الدراسي الأول 2026/2027، الصفحة ٤ من ملف المواصفة: ٤٠ درجة، ساعة ونصف، والمنهج كتاب «你好汉语» (١٢ درساً) ويُمتحن الطالب في كل ما دُرس في الفصل الأول. القسم الأول قطعة فهم ١٢ درجة: نص لم يُسبق دراسته وفي حدود الثروة اللغوية، عليه ٣ أسئلة اختيار من متعدد (٣×٢) و٣ أسئلة إكمال أو بنعم/لا (٣×٢). القسم الثاني القواعد ١٤ درجة: ٣ اختيار من متعدد (٣×٢) + ٤ جمل تُكمل بأداة استفهام أو بالفعل المناسب (٤×٢). القسم الثالث ٨ درجات: ٤ جمل مبعثرة تُرتَّب (٤×٢). القسم الرابع ٦ درجات: حوار بثلاثة فراغات (٣×٢). المجموع ٤٠ كما تطبع المواصفة. والأسئلة مبنيّة على أهداف الصف الثالث المنصوص عليها في المواصفة: عيد الربيع الصيني والأعياد المصرية، التواصل اليومي مع الزملاء، الفصول والطقس، السؤال عن رقم الهاتف والرد عليه، ودعوة الآخرين إلى المنزل أو الطعام. ملاحظة: كتاب «你好汉语» غير منشور في مكتبة الوزارة الإلكترونية ولا على خادمها، فلم تُذكر أرقام صفحات كتاب، وإنما نطاق المنهج (١٢ درساً) كما تنص المواصفة. ولأن الصينية لا تصرّف فيها الأفعال، جاءت أسئلة الإكمال بأدوات الاستفهام وبالفعل المناسب كما تسمح المواصفة.",
        "sections": [
            {
                "title": "I. فهم القطعة — أ) اختر الإجابة الصحيحة (6 درجات)",
                "marks": 6
            },
            {
                "title": "I. فهم القطعة — ب) أجب عن الأسئلة (6 درجات)",
                "marks": 6
            },
            {
                "title": "II. القواعد — أ) اختر الإجابة الصحيحة (6 درجات)",
                "marks": 6
            },
            {
                "title": "II. القواعد — ب) أكمل الجمل (8 درجات)",
                "marks": 8
            },
            {
                "title": "III. ترتيب الجمل (8 درجات)",
                "marks": 8
            },
            {
                "title": "IV. إكمال الحوار (6 درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 18,
        "marks": 12,
        "estimateMinutes": 130
    },
    {
        "id": "sec-2--english--spec-paper-1",
        "title": "English (first foreign language) - Second Year Secondary - Term 1 - model paper on the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper, not issued by the ministry. Printed table: 30 marks, 3 hours (180 minutes). Sections as printed: A Vocabulary and Structure, B Reading 7, C Translation 4, D The Novel 3, E Writing 8. The table prints A as '(14 Marks)', but its own two items are 2 + 6 = 8, and 8+7+4+3+8 = 30, the printed total, so I used 8 and note the misprint here. Question count, 30: 2 (multiple response, half a mark per correct option) + 12 (half a mark each) + 7 + 2 translation + 3 novel + 3 rewrite + 1 writing task; marks 2+6+7+4+3+3+5 = 30. The table does not print the word booklet. The two multiple-response items have five options and two correct answers: the five options are in the options field and the two correct ones are given by their positions in the answer field (and repeated in the model answer). The reading passage is the book's own text (p.62), not an invented one, so every answer has a page. Page numbers are the book's printed pages.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 8
            },
            {
                "title": "B. Reading",
                "marks": 7
            },
            {
                "title": "C. Translation",
                "marks": 4
            },
            {
                "title": "D. The Novel",
                "marks": 3
            },
            {
                "title": "E. Writing",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 120
    },
    {
        "id": "sec-2--english-2--spec-paper-1",
        "title": "English (second foreign language) - Second Year Secondary - Term 1 - model paper on the ministry specification",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper, not issued by the ministry. Printed table: 40 marks, Two hours (120 minutes). Items as printed: 10 MCQ (5 vocabulary, 5 structure) at 1 mark; 5 blanks from a word box at 1 mark; 5 sentences with the correct form at 2 marks; a 100-110 word text with 5 MCQ at 1 mark; a 100-110 word text with 5 open questions at 1 mark; one paragraph of ten sentences at 5 marks. Question count, 31: 10+5+5+5+5+1, marks 10+5+10+5+5+5 = 40. Two printed inconsistencies, noted here: the table heads section B '(20 marks)' but its own two items are 5+5 = 10, and 25+10+5 = 40, the printed total, so I used 10; and its items are numbered 1,2,3,5,4,6 out of order, so this paper numbers them 1 to 31 in the order they are answered. The two reading texts are the book's own texts (pp.21 and 34) of about 75-80 words each, not invented ones, because every answer must have a page; the table asks for 100-110 words, so they are shorter than printed. No multiple-response items in this paper.",
        "sections": [
            {
                "title": "A: Vocabulary & Structure",
                "marks": 25
            },
            {
                "title": "B: Reading",
                "marks": 10
            },
            {
                "title": "C: Writing",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 15,
        "estimateMinutes": 180
    },
    {
        "id": "sec-3--pure-math--spec-paper-1",
        "title": "الرياضيات البحتة — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_1.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج الاسترشادي الرسمي الأول (الرياضيات البحتة، الشعبة العلمية – رياضيات) المنشور على مستودع الوزارة، والرابط مثبت في حقل sourceUrl. النموذج يعلن الزمن (ساعتان) ويعلن درجة كل سؤال في عنوان كل قسم: أولاً ١٠ أسئلة اختيار من متعدد بدرجة لكل سؤال، ثانياً ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثالثاً سؤالان مقاليان بدرجتين لكل سؤال، فالمجموع ٣٠ درجة — وهذا هو المصدر الوحيد للدرجات هنا ولم تُخترع. أسئلة الورقة جديدة على مقرر الصف الثالث الثانوي (الأعداد المركبة، نظرية ذات الحدين، المتجهات والهندسة الفراغية، التفاضل والتكامل، القطاعات المخروطية، المتتابعات، حساب المثلثات، الاحتمال) ومقيَّسة على توزيع النموذج نفسه. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال درجة واحدة (١٠ أسئلة، ١٠ درجات)",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال درجتان (٨ أسئلة، ١٦ درجة)",
                "marks": 16
            },
            {
                "title": "ثالثاً: الأسئلة المقالية — كل سؤال درجتان (سؤالان، ٤ درجات)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 26,
        "estimateMinutes": 45
    },
    {
        "id": "sec-2--italian--spec-paper-1",
        "title": "Italiano (seconda lingua straniera) - Seconda classe secondaria - Primo semestre - modello sulla specifica del ministero",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_sec_1_2.pdf",
        "skipped": null,
        "note": "Modello di prova, non edito dal ministero. La tabella stampa: 30 punti, 1.30 ore (90 minuti), programma Progetto italiano Junior 2, unità 1-3. Punteggi come stampati: I. Comprensione della lettura 12 (testo 1: 4 domande a scelta multipla 4x1 = 4; testo 2: 4 domande aperte 4x2 = 8), II. Situazioni quotidiane 5 (5x1), III. Grammatica 6 (6x1), IV. Produzione scritta 7 (a. e-mail 3 punti, b. tema di 20-25 parole 4 punti). Totale 12+5+6+7 = 30. Numero di domande: 4+4+5+6+2 = 21. La tabella non stampa la parola booklet. I due testi sono testi del libro (p.18), non inventati, perché ogni risposta deve avere una pagina: il primo ha circa 75 parole, il secondo circa 35, e la tabella chiede '80 parole al massimo' per ogni testo. Le risposte modello delle domande aperte sono mie.",
        "sections": [
            {
                "title": "I. Comprensione della lettura",
                "marks": 12
            },
            {
                "title": "II. Situazioni quotidiane",
                "marks": 5
            },
            {
                "title": "III. Grammatica",
                "marks": 6
            },
            {
                "title": "IV. Produzione scritta",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--applied-math--spec-paper-1",
        "title": "الرياضيات التطبيقية — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الرياضيات التطبيقية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_2.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج الاسترشادي الرسمي الثاني للرياضيات التطبيقية، وهو النموذج المنشور الوحيد للمادة على مستودع الوزارة (الرابط في sourceUrl). النموذج يعلن الزمن ساعتين، ويعلن درجة كل سؤال في عنوان كل قسم: ١٠ أسئلة اختيار من متعدد بدرجة، ٨ أسئلة اختيار من متعدد بدرجتين، سؤالان مقاليان بدرجتين، فالمجموع ٣٠ درجة. الأسئلة جديدة على مقرر الصف الثالث الثانوي (الاستاتيكا والحركة في خط مستقيم وقوانين نيوتن والدفع والتصادم والشغل والطاقة)، وكل الأرقام محسوبة ومراجعة، وقيمة عجلة الجاذبية ١٠ م/ث² معلنة في نص كل سؤال يحتاجها. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال درجة واحدة (١٠ أسئلة، ١٠ درجات)",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال درجتان (٨ أسئلة، ١٦ درجة)",
                "marks": 16
            },
            {
                "title": "ثالثاً: الأسئلة المقالية — كل سؤال درجتان (سؤالان، ٤ درجات)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 26,
        "estimateMinutes": 45
    },
    {
        "id": "sec-2--french-1--spec-paper-1",
        "title": "Français (première langue) - 2ème année secondaire - 1er semestre - modèle sur le tableau de spécification du ministère",
        "subject": "اللغة الفرنسية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Modèle de papier, non édité par le ministère. Le tableau imprime : 30 points, 2h½ (150 minutes). Barème : Q1 A) Compréhension écrite 10 (1ère partie 6 Q.C.M. x1 = 6 ; 2ème partie 2x1 = 2 ; 3ème partie 2x1 = 2), Q1 B) Vocabulaire 5 (5x1), Q2 Exercices de langue 6 (6x1), Q3 Lecture suivie 3 (1,5 + 1,5), Q5 Expression 6. Total 15+6+3+6 = 30, vérifié. Nombre de questions : 6+2+2+5+6+2+1 = 24. Le tableau annonce « un texte suivi de 9 questions » mais ses trois parties donnent 10 questions (6+2+2) : j'ai suivi les parties et le barème. SOURCE OCR : le livre est un scan sans couche de texte ; le texte de la page 14, la liste de vocabulaire de la page 9, la grammaire de la page 13 et les pages 6 et 10 du roman ont été lus par OCR (modèle français), puis relus. Aucune page n'a été utilisée quand l'OCR était illisible. Le roman du livre de lecture est « La Tulipe Noire » d'Alexandre Dumas, alors que le tableau nomme « Deux ans de vacances » : c'est le roman que les élèves ont réellement dans la bibliothèque, donc les deux questions de lecture suivie portent sur lui, et le décalage est signalé ici. Les réponses modèles sont de moi. PREUVE : le livre de lecture publié par le ministère pour cette classe (bibliothèque électronique, « Premiere_langue_francaise_STORY_Sec2_Tr1.pdf ») porte sur sa couverture : « La Tulipe Noire – Alexandre Dumas – Deuxième année secondaire – Première langue – CLE International ». Le tableau de spécification nomme « Deux ans de vacances » ; c'est une erreur du tableau, le roman réellement distribué aux élèves est La Tulipe Noire, et les questions portent sur lui.",
        "sections": [
            {
                "title": "Q1 A) Compréhension écrite - 1ère partie (Q.C.M.)",
                "marks": 6
            },
            {
                "title": "Q1 A) Compréhension écrite - 2ème partie (synonymes + Q.C.M.)",
                "marks": 2
            },
            {
                "title": "Q1 A) Compréhension écrite - 3ème partie (antonymes + Q.C.M.)",
                "marks": 2
            },
            {
                "title": "Q1 B) Vocabulaire",
                "marks": 5
            },
            {
                "title": "Q2 Exercices de langue",
                "marks": 6
            },
            {
                "title": "Q3 Lecture suivie",
                "marks": 3
            },
            {
                "title": "Q5 Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 19,
        "estimateMinutes": 80
    },
    {
        "id": "sec-3--biology--spec-paper-1",
        "title": "الأحياء — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_AR_3_Secondary_1.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج التدريبي الرسمي الأول للأحياء (الرابط في sourceUrl). ترويسة النموذج تعلن درجة كل سؤال في عنوان كل قسم: ٣٢ سؤال اختيار من متعدد بدرجة لكل سؤال، و١٢ سؤال اختيار من متعدد بدرجتين، وسؤالان مقاليان بدرجتين، فالمجموع ٦٠ درجة، والدرجات من النموذج وليست مخترعة. النموذج لا يذكر زمناً للامتحان فتُرك حقل الزمن فارغاً. الأسئلة جديدة على مقرر الفصل الدراسي الأول (الدعامة والحركة، التنسيق الهرموني، التكاثر، المناعة، DNA، تخليق البروتين، الأحياء وعلوم الأرض) ومبنية على كتاب الطالب، وفي حقل why لكل سؤال الفصل الذي جاء منه السؤال مع صفحة بداية الفصل.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال من درجة واحدة (٣٢ سؤالاً، ٣٢ درجة)",
                "marks": 32
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال من درجتين (١٢ سؤالاً، ٢٤ درجة)",
                "marks": 24
            },
            {
                "title": "ثالثاً: الأسئلة المقالية — كل سؤال من درجتين (سؤالان، ٤ درجات)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 56,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--arabic--spec-paper-1",
        "title": "اللغة العربية — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "اللغة العربية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_1.pdf",
        "skipped": null,
        "note": "النموذج الاسترشادي الرسمي (Arabic_3Secondary_1.pdf) لا ينشر درجات ولا زمناً: لا درجة لكل سؤال ولا مجموع ولا زمن مكتوب؛ لذلك تُركت الدرجات والزمن فارغة هنا بدل اختراعها. الهيكل مقلَّد من النموذج: ٥٥ سؤالاً، أربعة وخمسون منها اختيار من متعدد والآخر سؤال تعبير، موزعة على القراءة والفهم والأدب والنصوص والبلاغة والنحو والتعبير. النصان القرائيان مكتوبان لهذه الورقة وليسا منقولين، وكل سؤال في الأدب والبلاغة والنحو مبني على مقرر الصف الثالث الثانوي. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: القراءة والفهم — النص الأول (١٥ سؤالاً)",
                "marks": null
            },
            {
                "title": "أولاً: القراءة والفهم — النص الثاني (١٠ أسئلة)",
                "marks": null
            },
            {
                "title": "ثانياً: الأدب والنصوص (١٠ أسئلة)",
                "marks": null
            },
            {
                "title": "ثالثاً: البلاغة (٨ أسئلة)",
                "marks": null
            },
            {
                "title": "رابعاً: النحو (١١ سؤالاً)",
                "marks": null
            },
            {
                "title": "خامساً: التعبير (سؤال واحد)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 55,
        "marks": 54,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--chemistry--spec-paper-1",
        "title": "الكيمياء — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج الاسترشادي الرسمي الثاني للكيمياء المنشور على مستودع الوزارة (الرابط في sourceUrl). النموذج يعرض ٤٤ سؤال اختيار من متعدد ثم سؤالين مقاليين، ولا ينشر درجات لكل سؤال ولا زمناً مكتوباً، لذلك تُركت الدرجات والزمن فارغة بدل اختراعها. أسئلة الورقة جديدة على مقرر الصف الثالث الثانوي (العناصر الانتقالية، الاتزان والأحماض والقواعد، الكيمياء الكهربية، الكيمياء العضوية، سرعة التفاعل) وكل إجابة محسوبة أو مستندة إلى قاعدة كيميائية مقررة. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — ٤٤ سؤالاً",
                "marks": null
            },
            {
                "title": "ثانياً: الأسئلة المقالية — سؤالان",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--geography--spec-paper-1",
        "title": "الجغرافيا — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الجغرافيا السياسية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_1.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج الاسترشادي الرسمي الأول للجغرافيا المنشور على مستودع الوزارة (الرابط في sourceUrl). النموذج يعرض ٤٤ سؤال اختيار من متعدد ثم سؤالين مقاليين (٤٥ و٤٦)، ولا ينشر درجة لكل سؤال ولا زمناً، فتُركت الدرجات والزمن فارغة بدل اختراعها. أسئلة الورقة جديدة على مقرر الصف الثالث الثانوي (قارات العالم ومواردها، السكان والعمران، الموارد والصناعة والنقل والتجارة، النظام العالمي الجديد والعولمة، السياحة والتنمية)، وهي معلومات جغرافية مقررة. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — ٤٤ سؤالاً",
                "marks": null
            },
            {
                "title": "ثانياً: الأسئلة المقالية — سؤالان",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--history--spec-paper-1",
        "title": "التاريخ — الصف الثالث الثانوي — ورقة على هيكل الاختبار الاسترشادي الرسمي",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من الاختبار الاسترشادي الرسمي الثاني لمادة التاريخ (نوفمبر ٢٠٢٥–٢٠٢٦) المنشور على مستودع الوزارة (الرابط في sourceUrl). الاختبار كله أسئلة اختيار من متعدد (٤٦ سؤالاً) بتعليمات «اختر الإجابات الصحيحة فيما يأتي»، ولا ينشر درجة لكل سؤال ولا زمناً، فتُركت الدرجات والزمن فارغة بدل اختراعها. أسئلة الورقة جديدة على مقرر الصف الثالث الثانوي (مصر في العصر العثماني والحملة الفرنسية، محمد علي وبناته، الاحتلال البريطاني والحركة الوطنية، ثورة ١٩١٩ ودستور ١٩٢٣ ومعاهدة ١٩٣٦، ثورة ١٩٥٢ وما بعدها). أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "اختر الإجابات الصحيحة فيما يأتي (٤٦ سؤالاً)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-2--german-2--spec-paper-1",
        "title": "Deutsch (zweite Fremdsprache) - 2. Klasse Sekundarstufe - 1. Semester - Modellprüfung nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Modellprüfung, nicht vom Ministerium herausgegeben. Die Tabelle für die 2. Klasse Sekundarstufe druckt: 30 Punkte, 1,5 Stunden (90 Minuten), Stoff Lektionen L5/L6/L7 (A,B,C) aus Schritte international A1/2. Punkte wie gedruckt: I. Texterfassung 12 (Text 1: 4 MCQ x1 = 4; Text 2: 4 offene Fragen x2 = 8), II. Alltagssituationen 5 (5x1), III. Grammatik 6 (6x1), IV. Schriftlicher Ausdruck 7 (E-Mail A 3 + Aufsatz B 4). 12+5+6+7 = 30, pro Abschnitt nachgerechnet. Fragenzahl: 4+4+5+6+2 = 21. Die Tabelle schreibt bei II „Wähle die zwei richtigen Antworten aus!“, beschreibt aber darunter 5 MCQs mit je einer richtigen Antwort; ich habe eine richtige Antwort pro Frage genommen und nenne hier den Widerspruch. Text 1 ist laut Tabelle auf höchstens 90 Wörter begrenzt; der Text hier hat etwa 70. QUELLE OCR: Das Lehrbuch ist ein Scan ohne Textebene. Gelesen wurden die Seiten 10-13, 28-33 und 48-53 mit 300 dpi und dem deutschen OCR-Modell. Benutzbar waren vor allem S. 33 (Perfekt-Bericht) und S. 53 (Informationsbroschüre Stephansdom); S. 30, 31, 32, 50, 51, 52 trugen die Grammatik. S. 28, 48 und 49 sind fast nur Bilder. Qualität: auf den zwei benutzten Textseiten waren etwa 7 Wörter falsch erkannt (z. B. „Steiil“ statt „Steffl“, „Dawer: cu.“ statt „Dauer: ca.“, „15.0 Uhr“ statt „15.00 Uhr“, „Karatckurs“, „sicben“), alle aus dem Zusammenhang eindeutig und korrigiert; keine Seite war unbrauchbar, und keine Antwort stützt sich auf eine unklare Stelle. Beide Lesetexte sind echte Lehrbuchtexte (S. 53 und S. 33), nichts erfunden, damit jede Antwort eine gedruckte Seite hat. Die Modellantworten der offenen Aufgaben sind von mir formuliert.",
        "sections": [
            {
                "title": "I. Texterfassung",
                "marks": 12
            },
            {
                "title": "II. Alltagssituationen",
                "marks": 5
            },
            {
                "title": "III. Grammatik",
                "marks": 6
            },
            {
                "title": "IV. Schriftlicher Ausdruck",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--statistics--spec-paper-1",
        "title": "الإحصاء — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج الاسترشادي الرسمي الثاني للإحصاء (الشعبة الأدبية) المنشور على مستودع الوزارة (الرابط في sourceUrl). النموذج يعلن الزمن (ثلاث ساعات) ويعلن درجة كل سؤال في عنوان كل قسم: ١٠ أسئلة اختيار من متعدد بدرجة، ٢٣ سؤال اختيار من متعدد بدرجتين (١١–٣٣)، وسؤالان مقاليان بدرجتين (٣٤ و٣٥)، فالمجموع ٦٠ درجة — والدرجات والزمن من النموذج وليست مخترعة. أسئلة الورقة جديدة على مقرر الصف الثالث الثانوي (الارتباط والانحدار، الاحتمال والتوزيعات، التوزيع الطبيعي، المتغير العشوائي، الإحصاء الوصفي، فترات الثقة)، وكل حساب فيها مراجع. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال درجة واحدة (١٠ أسئلة، ١٠ درجات)",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال درجتان (٢٣ سؤالاً، ٤٦ درجة)",
                "marks": 46
            },
            {
                "title": "ثالثاً: الأسئلة المقالية — كل سؤال درجتان (سؤالان، ٤ درجات)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 35,
        "marks": 56,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--physics--spec-paper-1",
        "title": "الفيزياء — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_AR_3_Secondary_1.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج التدريبي الرسمي الأول للفيزياء (النسخة العربية ممسوحة، وقرأت هيكلها من النسخة الإنجليزية المطابقة Physics_EN_3_Secondary_1.pdf المنشورة على المستودع نفسه، والرابط في sourceUrl). ترويسة النموذج تعلن درجة كل سؤال: أولاً ٣٢ سؤال اختيار من متعدد بدرجة، ثانياً ١٢ سؤال اختيار من متعدد بدرجتين، ثالثاً سؤالان مقاليان بدرجتين، فالمجموع ٦٠ درجة، والدرجات من النموذج وليست مخترعة. النموذج لا يذكر زمناً فتُرك حقل الزمن فارغاً. أسئلة الورقة جديدة على مقرر الفصل الدراسي الأول (الكهربية والمكثفات، المغناطيسية والحث، التيار المتردد، الفيزياء الحديثة والظاهرة الكهروضوئية)، وكل قيمة عددية محسوبة ومراجعة. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال من درجة واحدة (٣٢ سؤالاً، ٣٢ درجة)",
                "marks": 32
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) — كل سؤال من درجتين (١٢ سؤالاً، ٢٤ درجة)",
                "marks": 24
            },
            {
                "title": "ثالثاً: الأسئلة المقالية — كل سؤال من درجتين (سؤالان، ٤ درجات)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 56,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--french-2--spec-paper-1",
        "title": "Français (2ème langue étrangère) - 2ème année secondaire - 1er semestre - Épreuve modèle selon la spécification ministérielle",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle, non publiée par le ministère. Le tableau imprime : 30 points, 1h.½ (90 minutes), deux documents non vus de 70 à 80 mots. Points comme imprimés : Q1 A 4 questions ouvertes x2 = 8, Q1 B 4 Q.C.M. x1 = 4, Q2 Situations 5x1 = 5, Q3 Grammaire 6x1 = 6, Q4 Production écrite A mail 3 + B sujet écrit 4 = 7. 12+5+6+7 = 30, vérifié section par section. Nombre de questions : 4+4+5+6+2 = 21. Le tableau ne précise pas de bوكليت. SOURCE : le manuel Club@dos plus 2 a une couche de texte (pas d'OCR) ; les deux documents sont deux pages entières du Magazine@dos.plus de l'unité 4, prises telles quelles : p. 70 « L'architecture en France » (94 mots) et p. 71 « L'architecture en Égypte » (103 mots). Le manuel ne contient aucun document de 70 à 80 mots : ce sont les deux textes suivis les plus longs, et je donne ici leur longueur réelle (94 et 103 mots) au lieu de couper le texte imprimé. Les questions portent uniquement sur ce qui est imprimé dans ces deux pages ; les réponses des questions ouvertes sont rédigées par moi.",
        "sections": [
            {
                "title": "Q1 A) Compréhension écrite - questions ouvertes",
                "marks": 8
            },
            {
                "title": "Q1 B) Compréhension écrite - Q.C.M.",
                "marks": 4
            },
            {
                "title": "Q2 Situations",
                "marks": 5
            },
            {
                "title": "Q3 Grammaire",
                "marks": 6
            },
            {
                "title": "Q4 Production écrite",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--applied-math--spec-paper-1",
        "title": "تطبيقات الرياضيات — الصف الثاني الثانوي (علمي) — ورقة على جدول المواصفات الرسمي",
        "subject": "تطبيقات الرياضيات",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "جدول المواصفات الرسمي منشور: «جدول مواصفة الورقة الامتحانية لمادة تطبيقات الرياضيات للصف الثاني الثانوي للقسم العلمي — التعليم العام — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧»، وهو الجدول (٣) في الصفحة ٩ من ورقة مواصفات الرياضيات (الرابط في sourceUrl). الهيكل منقول حرفياً: ١٥ مفردة موضوعية بدرجة واحدة (١٥ درجة) + ٦ أسئلة مقالية (ثلاثة بدرجتين وثلاثة بثلاث درجات = ١٥ درجة) = ٢١ سؤالاً و٣٠ درجة. وتوزيع الفرعين من الجدول: الاستاتيكا ١٨ درجة (١٠ مفردات موضوعية + ٣ أسئلة مقالية)، الهندسة والقياس ١٢ درجة (٥ مفردات موضوعية + ٣ أسئلة مقالية). الزمن ساعتان، منصوص عليه في الصفحة ٥ من ورقة المواصفات. ويُسمح باستخدام الآلة الحاسبة. كل سؤال جديد على مقرر الفصل الدراسي الأول وليس منقولاً من النماذج، وكل سؤال منسوب في حقل why إلى الفرع وناتج التعلم. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب غير متاحة لي.",
        "sections": [
            {
                "title": "الاستاتيكا (١٠ مفردات موضوعية + ٣ أسئلة مقالية، ١٨ درجة)",
                "marks": 18
            },
            {
                "title": "الهندسة والقياس (٥ مفردات موضوعية + ٣ أسئلة مقالية، ١٢ درجة)",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--arabic--spec-paper-1",
        "title": "اللغة العربية — الصف الثاني الثانوي — ورقة على مواصفات الورقة الامتحانية الرسمية",
        "subject": "اللغة العربية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_sec_1_2.pdf",
        "skipped": null,
        "note": "ورقة المواصفات الرسمية لهذا الصف منشورة: «مواصفات امتحان مادة اللغة العربية — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧»، الجدول (٢) في الصفحتين ٤ و٥، والرابط في sourceUrl. الزمن ثلاث ساعات ومجموع الدرجات ٦٠، وكلاهما منشور في الجدول نفسه وليس مخترعاً. الهيكل مقلَّد من الجدول سؤالاً بسؤال: ٤٠ سؤالاً = ٢٩ سؤال اختيار من متعدد + ١١ سؤالاً مقالياً، ودرجات المقال ٣٠ (٥٠٪) ودرجات الاختيار ٣٠ (٥٠٪) كما في الجدول. تعارض داخلي في الجدول نُقل كما هو ولم يُخفَ: الجدول يطبع مجموع قسم الأدب (٤) وأسئلته ١+٢+٢=٥، ومجموع الورقة المطبوع ٦٠، فاتُّبع مجموع الأسئلة (٥) لأن مجموع الورقة لا يستقيم إلا به؛ كذلك يقول الجدول «٣٠ سؤال اختيار من متعدد = ٣٠ درجة» والعدد الفعلي للأسئلة الاختيارية في الجدول ٢٩ سؤالاً (لأن السؤال ٢٦ بدرجتين). النصوص القرائية كلها مكتوبة لهذه الورقة ولم تُنقل من كتاب مقرر، والبلاغة على نص شعري بأربعة أبيات والنحو على قطعة أدبية بستة أسطر كما يحدد الجدول. السؤال ١١ مخصص لقصة «وا إسلاماه» كما ينص الجدول. أسئلة الأدب مبنية على الشعر والنثر في العصر العباسي وفق توزيع منهج الصف الثاني الثانوي، وأسئلة النحو على الأسماء الخمسة والممنوع من الصرف والنعت، والبلاغة على الاستعارة والطباق. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب غير متاحة لي.",
        "sections": [
            {
                "title": "أولاً: القراءة — النص المعلوماتي (٦ أسئلة، ٨ درجات)",
                "marks": 8
            },
            {
                "title": "تابع القراءة — النص الأدبي (٥ أسئلة، ٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص — النص الشعري (٦ أسئلة، ٧ درجات)",
                "marks": 7
            },
            {
                "title": "تابع النصوص — النص النثري (٧ أسئلة، ٨ درجات)",
                "marks": 8
            },
            {
                "title": "الأدب (٣ أسئلة، ٥ درجات)",
                "marks": 5
            },
            {
                "title": "البلاغة (٣ أسئلة، ٥ درجات)",
                "marks": 5
            },
            {
                "title": "النحو (٨ أسئلة، ١٠ درجات)",
                "marks": 10
            },
            {
                "title": "التعبير الوظيفي (سؤال واحد، ٣ درجات)",
                "marks": 3
            },
            {
                "title": "التعبير الإبداعي (سؤال واحد، ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 40,
        "marks": 30,
        "estimateMinutes": 155
    },
    {
        "id": "sec-2--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الثاني الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًّا من جدول الصف الثاني الثانوي في ملف المواصفة (ص٤): ٢١ بندًا، ٣٠ درجة، الزمن ساعة ونصف. السؤال الأول (نصوص من الكتاب المقدس وأقوال الآباء) سبع جزئيات بعشر درجات: موضوعيتان تذكر (درجة لكل منهما)، ومقال فهم (درجتان)، وموضوعيتان تطبيق (درجة لكل منهما)، ومقال مستويات عليا (درجتان)، ومقال تذكر (درجتان). والسؤال الثاني (العقيدة والعبادة) خمس جزئيات بتسع درجات: موضوعية تذكر (درجة)، وموضوعيتان فهم (درجتان لكل منهما)، وموضوعية تطبيق (درجتان)، ومقال مستويات عليا (درجتان). والسؤال الثالث (العقيدة والعبادة) خمس جزئيات بثماني درجات: مقال فهم (درجتان)، ومقال تطبيق (درجتان)، ومقال مستويات عليا (درجتان)، وموضوعية تذكر (درجة)، وموضوعية تطبيق (درجة). والسؤال الرابع (العقيدة وتاريخ الكنيسة) أربع جزئيات بثلاث درجات: موضوعيتان تطبيق (درجة واحدة لهما، أي نصف درجة لكل جزئية كما في الجدول)، وموضوعية فهم (درجة)، ومقال تطبيق (درجة). المستويات المعرفية كما نصّت المواصفة: تذكر ٢٠٪ (٦ درجات)، فهم ٣٠٪ (٩ درجات)، تطبيق ٣٠٪ (٩ درجات)، مستويات عليا ٢٠٪ (٦ درجات). المصدر: كتاب التربية الدينية المسيحية — الصف الثاني الثانوي — الفصل الدراسي الأول — الوحدة الأولى (العقيدة): الصفات الإلهية للسيد المسيح، تدبير الخلاص، استحالة تحريف الكتاب المقدس، قانون الإيمان؛ والوحدة الثانية (تاريخ الكنيسة): مدرسة الإسكندرية اللاهوتية، الأنبا أنطونيوس أبو الرهبان. ملاحظة المواصفة: تصحح الورقة من ٣٠ درجة وتضاف ٧٠ درجة أعمال سنة، ثم تحسب درجة الطالب وفق المعادلة: درجة الطالب × النهاية العظمى للمادة (٤٠) ÷ ١٠٠.",
        "sections": [
            {
                "title": "السؤال الأول: نصوص من الكتاب المقدس وأقوال الآباء — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: العقيدة والعبادة (قانون الإيمان) — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: العقيدة والعبادة (استحالة تحريف الكتاب المقدس) — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: العقيدة وتاريخ الكنيسة — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-2--citizenship--spec-paper-1",
        "title": "المواطنة وحقوق الإنسان — الصف الثاني الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "المواطنة وحقوق الإنسان",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Nat_Edu_sec_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًّا من جدول المواصفات (الصفحتان ٢ و٣ من ملف المواصفة): ١١ جزئية، ٣٠ درجة، الزمن ساعة ونصف، والسؤال الأول سبع جزئيات موضوعية (اختيار من متعدد) بمجموع ١٥ درجة (٦ جزئيات × درجتين + جزئية × ٣ درجات)، والسؤال الثاني أربع جزئيات مقال قصير بمجموع ١٥ درجة (٣ جزئيات × ٤ درجات + جزئية × ٣ درجات). المستويات المعرفية كما نصّت المواصفة: الفهم ٤٠٪ (١٢ درجة) والتطبيق ٤٠٪ (١٢ درجة) والمستويات العليا ٢٠٪ (٦ درجات)، والتوزيع بين الفصلين: جزئيات الفهم الست موزعة ٤ على الفصل الأول وجزئيتان على الفصل الثاني، وجميع جزئيات التطبيق والمستويات العليا من الفصلين الأول والثاني وفق نصّ الجدول. المصدر: كتاب المواطنة وحقوق الإنسان — الصف الثاني الثانوي — الفصل الدراسي الأول. ملاحظة المواصفة: تصحح الورقة من ٣٠ درجة وتُقسم الدرجة على ٤ لتصبح ٧٫٥ درجات.",
        "sections": [
            {
                "title": "السؤال الأول: سبع جزئيات موضوعية (اختيار من متعدد) — الفصلان الأول والثاني (١٥ درجة)",
                "marks": 15
            },
            {
                "title": "السؤال الثاني: أربع جزئيات مقال قصير — الفصلان الأول والثاني (١٥ درجة)",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 11,
        "marks": 15,
        "estimateMinutes": 50
    },
    {
        "id": "sec-2--geography--spec-paper-1",
        "title": "الجغرافيا — الصف الثاني الثانوي — ورقة على مواصفة الامتحان الرسمية",
        "subject": "جغرافيا التنمية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Geography_sec_2.pdf",
        "skipped": null,
        "note": "ورقة المواصفات الرسمية لهذا الصف منشورة: «مواصفة امتحان مادة الجغرافيا — الصف الثاني الثانوي — العام الدراسي ٢٠٢٦/٢٠٢٧»، جدول مواصفات الصف الثاني الثانوي العام في الصفحة ٣ (والجدول المطابق لطلاب المنازل والسجون في الصفحة ٤)، والرابط في sourceUrl. الهيكل منقول حرفياً: ١٨ سؤالاً، منها ٦ أسئلة مقالية (ثلاثة بثلاث درجات = ٩ وثلاثة بدرجتين = ٦) و١٢ سؤال اختيار من متعدد (تسعة بدرجة = ٩ وثلاثة بدرجتين = ٦)، فالمجموع ٣٠ درجة، والنسبة ٥٠٪ مقالي و٥٠٪ موضوعي كما تنص المواصفة. الزمن ساعتان، منصوص عليه في المواصفة. وتوزيع الوحدتين من الجدول: الوحدة الأولى ٣٠٪ (٩ درجات)، الوحدة الثانية ٧٠٪ (٢١ درجة)؛ وتوزيع المستويات فهم ٤٠٪ وتطبيق ٤٠٪ ومستويات عليا ٢٠٪. كل سؤال جديد على مقرر الفصل الدراسي الأول وليس منقولاً من النماذج، وكل سؤال منسوب في حقل why إلى الوحدة والموضوع وناتج التعلم. المعلومة الإثرائية لم تُستخدم في الأسئلة كما تشترط المواصفة. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب غير متاحة لي.",
        "sections": [
            {
                "title": "الوحدة الأولى: مدخل إلى جغرافية التنمية (٦ أسئلة، ٩ درجات)",
                "marks": 9
            },
            {
                "title": "الوحدة الثانية: جغرافية التنمية وموارد البيئة (١٢ سؤالاً، ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 15,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--history--spec-paper-1",
        "title": "التاريخ — الصف الثاني الثانوي — ورقة على مواصفة الامتحان الرسمية",
        "subject": "التاريخ",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/History_sec_1_2.pdf",
        "skipped": null,
        "note": "ورقة المواصفات الرسمية لهذا الصف منشورة: «مواصفة امتحان مادة التاريخ — الصف الأول والثاني الثانوي — فصل دراسي أول ٢٠٢٦/٢٠٢٧»، وجدول الصف الثاني الثانوي في الصفحة ٤، والرابط في sourceUrl. الهيكل منقول حرفياً: ١٨ سؤالاً، منها ٦ أسئلة مقالية (ثلاثة بثلاث درجات = ٩ وثلاثة بدرجتين = ٦) و١٢ سؤال اختيار من متعدد (تسعة بدرجة = ٩ وثلاثة بدرجتين = ٦)، فالمجموع ٣٠ درجة. الزمن ساعتان، منصوص عليه في المواصفة (ساعة ونصف للصف الأول وساعتان للصف الثاني). وتوزيع الوحدتين من الجدول: الوحدة الأولى ٥٥٪ (١٧ درجة) والثانية ٤٥٪ (١٣ درجة)؛ والمستويات فهم ٤٠٪ وتطبيق ٤٠٪ ومستويات عليا ٢٠٪. محتوى الوحدتين كما ورد في الجدول: حضارات شبه الجزيرة قبيل الإسلام، ظهور الإسلام، دعائم بناء الدولة الإسلامية، الأخطار التي واجهت الدولة في المدينة؛ ثم الدولة عقب وفاة النبي ﷺ والفتوحات في عصور الخلفاء الراشدين والأمويين والعباسيين. كل سؤال جديد وليس منقولاً من النماذج، وكل سؤال منسوب في حقل why إلى الوحدة والموضوع وناتج التعلم. التواريخ المذكورة هي المتعارف عليها في المقرر (الهجرة ٦٢٢م، بدر ٢هـ/٦٢٤م، اليرموك ٦٣٦م، فتح مصر ٢٠هـ/٦٤١م، الأندلس ٩٢هـ/٧١١م، صقلية ٢١٢هـ/٨٢٧م). أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب غير متاحة لي.",
        "sections": [
            {
                "title": "الوحدة الأولى: الحضارة العربية وظهور الإسلام (١٠ أسئلة، ١٧ درجة)",
                "marks": 17
            },
            {
                "title": "الوحدة الثانية: الفتوحات الإسلامية وانتشار الإسلام (٨ أسئلة، ١٣ درجة)",
                "marks": 13
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 15,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف الثاني الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًّا من جدول (٢) في ملف المواصفة (ص٤): ٢١ بندًا، ٣٠ درجة، الزمن ساعة ونصف. السؤال الأول (القرآن الكريم) سبع جزئيات بعشر درجات: جزئيتان موضوعيتان تذكر (درجة لكل منهما)، وجزئية مقال فهم (درجتان)، وجزئيتان موضوعيتان تطبيق (درجة لكل منهما)، وجزئية مقال مستويات عليا (درجتان)، وجزئية مقال تذكر (درجتان). والسؤال الثاني (الحديث الشريف) خمس جزئيات بتسع درجات: موضوعية تذكر (درجة)، وموضوعيتان فهم (درجتان لكل منهما)، وموضوعية تطبيق (درجتان)، ومقال مستويات عليا (درجتان). والسؤال الثالث (التهذيب والبحوث) خمس جزئيات بثماني درجات: مقال فهم (درجتان)، ومقال تطبيق (درجتان)، ومقال مستويات عليا (درجتان)، وموضوعية تذكر (درجة)، وموضوعية تطبيق (درجة). والسؤال الرابع (السيرة النبوية) أربع جزئيات بثلاث درجات: موضوعيتان تطبيق (درجة واحدة لهما، أي نصف درجة لكل جزئية كما في الجدول)، وموضوعية فهم (درجة)، ومقال تطبيق (درجة). المستويات المعرفية كما نصّت المواصفة: تذكر ٢٠٪ (٦ درجات)، فهم ٣٠٪ (٩ درجات)، تطبيق ٣٠٪ (٩ درجات)، مستويات عليا ٢٠٪ (٦ درجات). المصدر: كتاب التربية الدينية الإسلامية — الصف الثاني الثانوي — الفصل الدراسي الأول — الوحدات الثلاث: الإيمان والحياة، وعالم الغيب، والتخطيط والنجاح. ملاحظة المواصفة: تصحح الورقة من ٣٠ درجة وتضاف ٧٠ درجة أعمال سنة، ثم تحسب درجة الطالب وفق المعادلة: درجة الطالب × النهاية العظمى للمادة (٤٠) ÷ ١٠٠.",
        "sections": [
            {
                "title": "السؤال الأول: القرآن الكريم — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: الحديث الشريف — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: التهذيب والبحوث — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: السيرة النبوية — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-2--physics--spec-paper-1",
        "title": "الفيزياء — الصف الثاني الثانوي — ورقة على مواصفات الورقة الامتحانية الرسمية",
        "subject": "الفيزياء",
        "year": "sec-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Physics_sec_2.pdf",
        "skipped": null,
        "note": "ورقة المواصفات الرسمية لهذا الصف منشورة: «مواصفات الورقة الامتحانية لمقرر مادة الفيزياء للصف الثاني الثانوي (الحادي عشر) للتعليم العام — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧»، والرابط في sourceUrl. تنص الورقة على أن الدرجة النهائية ٦٠ درجة، وأن أسئلة الاختيار من متعدد ٢١ سؤالاً بنسبة ٧٠٪ (٤٢ درجة، درجتان لكل سؤال)، وأن الأسئلة المقالية القصيرة ٦ أسئلة بنسبة ٣٠٪ (١٨ درجة، ٣ درجات لكل سؤال)؛ فالمجموع ٢٧ سؤالاً و٦٠ درجة، وهذا هو هيكل الورقة هنا. توزيع الدرجات على الفصول مأخوذ من نسب المحتوى المنشورة في الجدول: الفصل الأول ١٠٪ (٦)، الثاني ١٥٪ (٩)، الثالث ١٠٪ (٦)، الرابع ١٥٪ (٩)، الخامس ٢٥٪ (١٥)، السادس ٢٥٪ (١٥). لم تُذكر في ورقة المواصفات مدة زمنية للامتحان، فتُرك حقل الزمن فارغاً ولم يُخترع. أسئلة الورقة جديدة على مقرر الفصل الدراسي الأول (القياس الفيزيائي، الحركة الخطية، القوة والحركة، خواص الموائع المتحركة والساكنة، قوانين الغازات) وليست منقولة من النماذج المنشورة، وكل سؤال في حقل why منسوب إلى الفصل وناتج التعلم الذي يقيسه. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب غير متاحة لي.",
        "sections": [
            {
                "title": "الفصل الأول: القياس الفيزيائي ووحدات القياس (٣ أسئلة، ٦ درجات)",
                "marks": 6
            },
            {
                "title": "الفصل الثاني: الحركة في خط مستقيم (٤ أسئلة، ٩ درجات)",
                "marks": 9
            },
            {
                "title": "الفصل الثالث: القوة والحركة (٣ أسئلة، ٦ درجات)",
                "marks": 6
            },
            {
                "title": "الفصل الرابع: خواص الموائع المتحركة (٤ أسئلة، ٩ درجات)",
                "marks": 9
            },
            {
                "title": "الفصل الخامس: خواص الموائع الساكنة (٧ أسئلة، ١٥ درجة)",
                "marks": 15
            },
            {
                "title": "الفصل السادس: قوانين الغازات (٦ أسئلة، ١٥ درجة)",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 27,
        "marks": 42,
        "estimateMinutes": 90
    },
    {
        "id": "sec-2--psychology--spec-paper-1",
        "title": "علم النفس والاجتماع — الصف الثاني الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "علم النفس والاجتماع",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Psychology_sec_2.pdf",
        "skipped": null,
        "note": "ورقة المواصفات الرسمية لهذا الصف منشورة: «جدول مواصفات الورقة الامتحانية في مادة علم النفس والاجتماع — الصف الثاني الثانوي العام — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧» (المركز القومي للامتحانات)، والرابط في sourceUrl. الهيكل منقول حرفياً: ٣٠ درجة، والزمن ساعتان، والنسبة ٥٠٪ أسئلة موضوعية (١٥ درجة) و٥٠٪ مقال قصير (١٥ درجة). فعلم النفس: السؤال الأول ٧ جزئيات موضوعية بدرجة لكل جزئية (٧ درجات) والسؤال الثاني ٤ جزئيات مقالية بدرجتين (٨ درجات) = ١٥. وعلم الاجتماع: السؤال الثالث ٨ جزئيات موضوعية بدرجة (٨ درجات) والسؤال الرابع ٤ جزئيات مقالية (٢+٢+١+٢ = ٧ درجات) = ١٥. والمجموع ٢٣ جزئية. أسماء الموضوعات ومستوياتها (فهم/تطبيق/مستويات عليا) لكل جزئية مأخوذة من جدول المواصفات نفسه، وأسماء الموضوعات نفسها مأخوذة من فهرس كتاب الطالب المدرسي «علم النفس والاجتماع — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧» (الوحدة الأولى: أساسيات فهم علم النفس؛ الوحدة الثانية: الدوافع والانفعالات في حياتنا اليومية؛ وعلم الاجتماع: الوحدة الأولى تعريف علم الاجتماع ورواده ومنهجية دراسته، والوحدة الثانية البناء الاجتماعي والتنشئة الاجتماعية والضبط الاجتماعي)، وأرقام صفحات الموضوعات المذكورة في حقل why هي أرقام صفحات الفهرس نفسه. كل سؤال جديد وليس منقولاً من الكتاب أو النماذج نصاً. أرقام صفحات الكتاب مذكورة لأن نسخة الكتاب متاحة، أما ما لم يظهر في الفهرس فلم يُنسب إلى صفحة.",
        "sections": [
            {
                "title": "أولاً: علم النفس — السؤال الأول: سبع جزئيات موضوعية (٧ درجات)",
                "marks": 7
            },
            {
                "title": "أولاً: علم النفس — السؤال الثاني: أربع جزئيات مقالية (٨ درجات)",
                "marks": 8
            },
            {
                "title": "ثانياً: علم الاجتماع — السؤال الثالث: ثماني جزئيات موضوعية (٨ درجات)",
                "marks": 8
            },
            {
                "title": "ثانياً: علم الاجتماع — السؤال الرابع: أربع جزئيات مقالية (٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 15,
        "estimateMinutes": 105
    },
    {
        "id": "sec-2--pure-math--spec-paper-1",
        "title": "الرياضيات البحتة — الصف الثاني الثانوي (علمي) — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات البحتة",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "جدول المواصفات الرسمي منشور: «جدول مواصفة الورقة الامتحانية لمادة الرياضيات البحتة للصف الثاني الثانوي للقسم العلمي — التعليم العام — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧»، وهو الجدول (٢) في الصفحة ٨ من ورقة مواصفات الرياضيات (الرابط في sourceUrl)، والجدول مطابق للجدول (١) الخاص بالرياضيات العامة لأدبي في الصفحة ٧. الهيكل منقول حرفياً: ١٥ مفردة موضوعية بدرجة واحدة (١٥ درجة) + ٦ أسئلة مقالية (ثلاثة بدرجتين وثلاثة بثلاث درجات = ١٥ درجة) = ٢١ سؤالاً و٣٠ درجة. وتوزيع الفروع من الجدول: الدوال الحقيقية ٩ درجات (٤ موضوعية + سؤالان مقاليان)، الأسس واللوغاريتمات ٦ درجات (٤ موضوعية + سؤال مقالي)، النهايات ١٠ درجات (٥ موضوعية + سؤالان مقاليان)، قانون الجيب وجيب التمام ٥ درجات (٢ موضوعيتان + سؤال مقالي). الزمن ساعتان، منصوص عليه في الصفحة ٥ من ورقة المواصفات: «زمن الإجابة ساعتان لكل ورقة امتحانية للرياضيات البحتة وتطبيقات الرياضيات». ويُسمح باستخدام الآلة الحاسبة كما تنص المواصفات. كل سؤال جديد على مقرر الفصل الدراسي الأول وليس منقولاً من النماذج، وكل سؤال منسوب في حقل why إلى الفرع وناتج التعلم في جدول المواصفات. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب غير متاحة لي.",
        "sections": [
            {
                "title": "الجبر — الدوال الحقيقية (٤ مفردات موضوعية + سؤالان مقاليان، ٩ درجات)",
                "marks": 9
            },
            {
                "title": "الجبر — الأسس واللوغاريتمات (٤ مفردات موضوعية + سؤال مقالي، ٦ درجات)",
                "marks": 6
            },
            {
                "title": "التفاضل — النهايات (٥ مفردات موضوعية + سؤالان مقاليان، ١٠ درجات)",
                "marks": 10
            },
            {
                "title": "حساب المثلثات — قانون الجيب وجيب التمام (٢ مفردتان موضوعيتان + سؤال مقالي، ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--arabic--spec-paper-1",
        "title": "اللغة العربية — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "اللغة العربية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول (١) في ملف المواصفة: أربعون سؤالًا في أربعين بندًا مرقّمًا، مجموعها ٦٠ درجة، والزمن ثلاث ساعات (نصّت عليه المواصفة). وتوزيع فروع المادة كما في الجدول: القراءة (النص المعلوماتي ٦ أسئلة/٨ درجات، والنص الأدبي ٥ أسئلة/٧ درجات، ومنها سؤالا قصة عنترة بن شداد)، والنصوص (الشعري ٦ أسئلة/٧ درجات، والنثري ٧ أسئلة/٨ درجات)، والأدب (سؤالان/٣ درجات)، والبلاغة (٤ أسئلة/٧ درجات)، والنحو (٨ أسئلة/١٠ درجات)، والتعبير (الوظيفي ٣ درجات والإبداعي ٧ درجات)؛ فكانت الورقة ١١ سؤالًا مقاليًّا بـ٣٠ درجة و٢٩ سؤال اختيار من متعدد بـ٣٠ درجة، أي ٥٠٪ لكل نوع كما نصّت المواصفة. وفي الجدول المطبوع ملاحظتان: (١) خانة مجموع درجات البلاغة مطبوع فيها (٥) بينما مجموع درجات أسئلتها الأربعة ٢+١+١+٣ = ٧، وقد أُخذ بالمجموع الفعلي للأسئلة لأنه يوافق مجموع الورقة المطبوع ٦٠ درجة. (٢) صف المستويات في أسفل الجدول يذكر فهم ٢٨ وتطبيق ٢٠ ومستويات عليا ١٢ بنسب ٤٦٪ و٣٢٪ و٢٢٪، لكن مجموع خانات المستويات في صفوف الأسئلة نفسها ٣٨ و٨ و١٤، وقد سارت الورقة على ما في صفوف الأسئلة لأنه نصيب كل سؤال بعينه. (٣) حاشية الجدول تقول «٣٠ سؤال اختيار من متعدد» بينما الأسئلة المرقّمة في الجدول ٢٩ سؤال اختيار من متعدد و١١ مقالًا في ٤٠ بندًا، وهو ما بُنيت عليه الورقة. أما النصوص: فالنص الشعري (د) هو أبيات عنترة بن شداد المقررة في كتاب الطالب ص١١ (الوحدة الأولى، الدرس الثاني: شباب تسامى للعلا)، وهي منقولة كما في الكتاب؛ والنصوص (أ) و(ب) و(ج) نصوص استرشادية كُتبت لتكون مادةً للأسئلة في موضوعات المواصفة (نص معلوماتي ٢٠٠-٣٠٠ كلمة، ونص أدبي ١٠٠-٢٠٠ كلمة، وقطعة نثرية في حدود عشرة أسطر)، ويمكن للمعلم أن يستبدل بها نصوصًا من الكتاب المدرسي. وأسئلة قصة عنترة موضوعة على النحو الذي وصفته المواصفة (درس مستفاد، وملمح من ملامح شخصية)، لأن نسخة القصة لم تكن بين ملفات الكتب التي أمكن الوصول إليها. المصدر: كتاب اللغة العربية (الضفّ) — الصف الأول الثانوي — الفصل الدراسي الأول، وأرقام الصفحات المذكورة هنا منقولة من فهرس الكتاب نفسه: الوحدة الأولى «قيم عربية» ص٣-٢٤، والوحدة الثانية «التسامح والسلام» ص٢٩-٥٠، والوحدة الثالثة «العلم والأخلاق» ص٥٥-٧٦. وتصحيح الورقة من ٦٠ درجة، ثم تُحسب الدرجة النهائية في ضوء النهاية العظمى طبقًا للقرار الوزاري رقم ٢٣٤ لسنة ٢٠٢٥ (تصحح الورقة من ٦٠، وتقسم على ٢، ثم تضاف ٧٠ درجة أعمال سنة لتصبح الدرجة ١٠٠).",
        "sections": [
            {
                "title": "القراءة: النص المعلوماتي — ستة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "تابع القراءة: النص الأدبي وقصة عنترة بن شداد — خمسة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص: النص الشعري — ستة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص: النص النثري — سبعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الأدب — سؤالان (٣ درجات)",
                "marks": 3
            },
            {
                "title": "البلاغة — أربعة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النحو — ثمانية أسئلة (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "التعبير: الوظيفي والإبداعي — سؤالان (١٠ درجات)",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 40,
        "marks": 30,
        "estimateMinutes": 155
    },
    {
        "id": "sec-1--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًّا من جدول الصف الأول الثانوي في ملف المواصفة (ص٥): ٢١ بندًا، ٣٠ درجة، الزمن ساعة ونصف. السؤال الأول (نصوص من الكتاب المقدس وأقوال الآباء) سبع جزئيات بعشر درجات: موضوعيتان تذكر (درجة لكل منهما)، ومقال تذكر (درجتان)، ومقال فهم (درجتان)، وموضوعيتان تطبيق (درجة لكل منهما)، ومقال مستويات عليا (درجتان). والسؤال الثاني (العقيدة والعبادة) خمس جزئيات بتسع درجات: موضوعية تذكر (درجة)، وموضوعيتان فهم (درجتان لكل منهما)، وموضوعية تطبيق (درجتان)، ومقال مستويات عليا (درجتان). والسؤال الثالث (العقيدة والعبادة) خمس جزئيات بثماني درجات: مقال فهم (درجتان)، ومقال تطبيق (درجتان)، ومقال مستويات عليا (درجتان)، وموضوعية تذكر (درجة)، وموضوعية تطبيق (درجة). والسؤال الرابع (العقيدة وتاريخ الكنيسة) أربع جزئيات بثلاث درجات: موضوعيتان تطبيق (نصف درجة لكل جزئية كما في الجدول)، وموضوعية فهم (درجة)، ومقال تطبيق (درجة). المستويات المعرفية كما نصّت المواصفة: تذكر ٢٠٪ (٦ درجات)، فهم ٣٠٪ (٩ درجات)، تطبيق ٣٠٪ (٩ درجات)، مستويات عليا ٢٠٪ (٦ درجات). الأسئلة موزعة على وحدتي الفصل الدراسي الأول في الكتاب: الوحدة الأولى (العقيدة: الله واحد مثلث الأقانيم ص٢، طبيعة السيد المسيح له المجد ص١٠، تدبير الخلاص ص٢٠، سر الإفخارستيا ص٢٩، الوحي في الكتاب المقدس ص٣٦)، والوحدة الثانية (العبادة). المصدر: كتاب التربية الدينية المسيحية — الصف الأول الثانوي — الفصل الدراسي الأول (نسخة كتاب الطالب المنشورة على سيرفر الوزارة، ١٦٠ صفحة، مصورة بلا طبقة نصية، وقد قُرئت صفحاتها صورًا؛ والصفحة المطبوعة = صفحة الملف − ٤). ملاحظة المواصفة: تصحح الورقة من ٣٠ درجة ثم تضاف ٧٠ درجة أعمال سنة للتصحيح من ١٠٠ درجة، ويشترط للنجاح حصول الطالب على ربع الدرجة الامتحانية.",
        "sections": [
            {
                "title": "السؤال الأول: نصوص من الكتاب المقدس وأقوال الآباء — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: العقيدة والعبادة — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: العقيدة والعبادة — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: العقيدة وتاريخ الكنيسة — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-1--history--spec-paper-1",
        "title": "التاريخ — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "التاريخ",
        "year": "sec-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/History_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفة للصف الأول الثانوي في ملف المواصفة (ص٣): ١٥ سؤالًا، ٣٠ درجة، والجدول لا يذكر زمنًا مطبوعًا للورقة، لذلك تُركت خانة الزمن فارغة ولم يُخترع لها رقم. الوحدة الأولى (مدخل لدراسة حضارة مصر والعالم القديم) ٢٥٪ = ٨ درجات: فهم ٤، تطبيق ٣، عليا ١. والوحدة الثانية (حضارة مصر القديمة الفرعونية) ٧٥٪ = ٢٢ درجة: فهم ١١، تطبيق ٩، عليا ٢. وإجمالي المستويات في المواصفة: فهم ١٥، تطبيق ١٢، عليا ٣، ولا يوجد مستوى تذكر في هذا الجدول. شكل الأسئلة: خمسة أسئلة مقالية بثلاث درجات لكل سؤال (١٥ درجة)، وعشرة أسئلة موضوعية (٥ أسئلة بدرجة + ٥ أسئلة بدرجتين = ١٥ درجة). الأسئلة موزعة على دروس الوحدتين: الحضارة والتاريخ ص٧، ومصادر دراسة الحضارات ص١١، والحياة الاقتصادية ص٢٦، والحياة السياسية والإدارية ص٣٥، والحياة الاجتماعية ص٤٥، والحياة الدينية ص٥٢، والحياة الثقافية والفكرية ص٥٦. المصدر: كتاب التاريخ — الصف الأول الثانوي — الفصل الدراسي الأول (نسخة كتاب الطالب المنشورة على سيرفر الوزارة، ١٧١ صفحة، مصورة بلا طبقة نصية، وقد قُرئت صفحاتها صورًا؛ ترقيم الصفحات المطبوعة = ترقيم ملف الـPDF ناقص ٩). ملاحظة: الوحدتان الثالثة والرابعة في الكتاب تقعان خارج الفصل الدراسي الأول، فلم يُسأل عنهما.",
        "sections": [
            {
                "title": "الوحدة الأولى: مدخل لدراسة حضارة مصر والعالم القديم — أربعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الوحدة الثانية: حضارة مصر القديمة الفرعونية — أحد عشر سؤالًا (٢٢ درجة)",
                "marks": 22
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 15,
        "estimateMinutes": 65
    },
    {
        "id": "sec-1--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًّا من جدول (١) للصف الأول الثانوي في ملف المواصفة (ص٤): ٢١ بندًا، ٣٠ درجة، الزمن ساعة ونصف. السؤال الأول (القرآن الكريم) سبع جزئيات بعشر درجات: موضوعيتان تذكر (درجة لكل منهما)، ومقال تذكر (درجتان)، ومقال فهم (درجتان)، وموضوعيتان تطبيق (درجة لكل منهما)، ومقال مستويات عليا (درجتان). والسؤال الثاني (الحديث الشريف) خمس جزئيات بتسع درجات: موضوعية تذكر (درجة)، وموضوعيتان فهم (درجتان لكل منهما)، وموضوعية تطبيق (درجتان)، ومقال مستويات عليا (درجتان). والسؤال الثالث (التهذيب والبحوث) خمس جزئيات بثماني درجات: مقال فهم (درجتان)، ومقال تطبيق (درجتان)، ومقال مستويات عليا (درجتان)، وموضوعية تذكر (درجة)، وموضوعية تطبيق (درجة). والسؤال الرابع (السيرة النبوية) أربع جزئيات بثلاث درجات: موضوعيتان تطبيق (نصف درجة لكل جزئية كما في الجدول)، وموضوعية فهم (درجة)، ومقال تطبيق (درجة). المستويات المعرفية كما نصّت المواصفة: تذكر ٢٠٪ (٦ درجات)، فهم ٣٠٪ (٩ درجات)، تطبيق ٣٠٪ (٩ درجات)، مستويات عليا ٢٠٪ (٦ درجات). الأسئلة موزعة على وحدات الفصل الدراسي الأول الثلاث: الوحدة الأولى (إيمان وإحسان: الإيمان بالله الواحد الأحد ص٧، النظافة من الإيمان ص١١، حكمة الرسول ﷺ ورحمته ص١٧)، والوحدة الثانية (نظرات حول الزواج في الإسلام، ص٢٦)، والوحدة الثالثة (الإسلام والعمل الصالح: الاستعداد ليوم القيامة بالعمل الصالح ص٥٠). المصدر: كتاب التربية الدينية الإسلامية — الصف الأول الثانوي — الفصل الدراسي الأول (نسخة كتاب الطالب المنشورة على سيرفر الوزارة، ١١٢ صفحة، مصورة بلا طبقة نصية، وقد قُرئت صفحاتها صورًا). ملاحظة المواصفة: تصحح الورقة من ٣٠ درجة ثم تضاف ٧٠ درجة أعمال سنة للتصحيح النهائي من ١٠٠ درجة، ويشترط للنجاح حصول الطالب على ربع الدرجة الامتحانية.",
        "sections": [
            {
                "title": "السؤال الأول: القرآن الكريم — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: الحديث الشريف — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: التهذيب والبحوث — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: السيرة النبوية — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-1--programming-ai--spec-paper-1",
        "title": "البرمجة والذكاء الاصطناعي — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "البرمجة والذكاء الاصطناعي",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ai_program_sec_1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الورقة الامتحانية للصف الأول الثانوي في ملف المواصفة (ص٧): ٣٠ بندًا، ٣٠ درجة، والزمن ساعة واحدة (نصّت عليه المواصفة في ص٤)، والأسئلة ٥٠٪ مقالي و٥٠٪ موضوعي، فجاءت الورقة ١٥ درجة موضوعية و١٥ درجة مقالية. توزيع المحاور كما في الجدول: المحور الأول (ما هي المعلومات؟ والقوانين والحقوق في مجتمع المعلومات) ٦ بنود بـ٨ درجات، والمحور الثاني (التهديدات والتدابير المضادة في أمن المعلومات) ٩ بنود بـ٧ درجات، والمحور الثالث (التناظري والرقمي) ٩ بنود بـ٨ درجات، والمحور الرابع (مكونات الكمبيوتر) ٦ بنود بـ٧ درجات. والمستويات كما في الجدول: تذكر ١٠٪ = ٣ درجات، فهم ٢٥٪ = ٧٫٥ درجة، تطبيق ٣٠٪ = ٩ درجات، حل مشكلات ٣٥٪ = ١٠٫٥ درجة؛ ولأن هذه النسب تُنتج أنصاف درجات، فبعض البنود في الورقة بدرجة كاملة أو نصف درجة أو أكثر، تمامًا كما وردت أنصاف الدرجات في جدول المواصفة نفسه. الأسئلة موزعة على دروس الفصل الدراسي الأول: الوحدة الأولى (ص٨، ص١٢)، والوحدة الثانية (ص١٧، ص٢١)، والوحدة الثالثة (ص٣٤، ص٣٨، ص٤١، ص٤٤، ص٤٥)، والوحدة السادسة (ص٦٢، ص٦٤، ص٦٨، ص٧٠)، والوحدة السابعة (ص٩٧، ص١٠٣، ص١٠٤). المصدر: كتاب البرمجة والذكاء الاصطناعي — الصف الأول الثانوي — الفصل الدراسي الأول (نسخة كتاب الطالب المنشورة على سيرفر الوزارة، ٢١٨ صفحة، وأرقام الصفحات المذكورة هنا منقولة من فهرس الكتاب). ملاحظة: جدول المواصفة يجمع موضوعين في صف واحد (ما هي المعلومات؟ والقوانين والحقوق في مجتمع المعلومات) بـ٦ بنود و٨ درجات، فجاءت أسئلة هذا المحور موزعة على الموضوعين معًا. والورقة تصحح من ٣٠ درجة ثم تُحسب الدرجة النهائية في ضوء النهاية العظمى طبقًا للقرار الوزاري رقم ٢٣٤ لسنة ٢٠٢٥.",
        "sections": [
            {
                "title": "المحور الأول: ما هي المعلومات؟ والقوانين والحقوق في مجتمع المعلومات — ستة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "المحور الثاني: التهديدات والتدابير المضادة في أمن المعلومات — تسعة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المحور الثالث: التناظري والرقمي — تسعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "المحور الرابع: مكونات الكمبيوتر — ستة أسئلة (٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 130
    },
    {
        "id": "sec-1--pure-math--spec-paper-1",
        "title": "الرياضيات — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًّا من جدول (١) للصف الأول الثانوي في ملف المواصفة (ص٦): ٢١ سؤالًا، ٣٠ درجة، والزمن ثلاث ساعات (نصّت عليه المواصفة في ص٤: «زمن الإجابة ثلاث ساعات»)، ويُنص في الورقة على السماح باستخدام الآلة الحاسبة. الورقة ١٥ مفردة موضوعية بدرجة واحدة لكل مفردة، و٦ أسئلة مقالية (٣ أسئلة بدرجتين و٣ أسئلة بثلاث درجات) = ١٥ درجة. توزيع المجالات كما في الجدول: الجبر والدوال ٩ درجات (٤ مفردات موضوعية + سؤالان مقاليان)، وحساب المثلثات ٦ درجات (٣ مفردات موضوعية + سؤال مقالي)، والتشابه ٧ درجات (٥ مفردات موضوعية + سؤال مقالي)، ونظريات التناسب في المثلث ٨ درجات (٣ مفردات موضوعية + سؤالان مقاليان). والمستويات كما في الجدول: فهم ٤٠٪ = ١٢ درجة، تطبيق ٤٠٪ = ١٢ درجة، حل المشكلات ٢٠٪ = ٦ درجات. الأسئلة موزعة على دروس الفصل الدراسي الأول الأربع وحدات: الجبر والعلاقات والدوال (ص٤، ١٠، ١٤، ٢٧)، والتشابه (ص٣٢، ٣٦، ٤٥، ٥٢)، ونظريات التناسب في المثلث (ص٦٢، ٧٢)، وحساب المثلثات (ص٨٢، ٩٠، ٩٥). المصدر: كتاب الرياضيات — الصف الأول الثانوي — الفصل الدراسي الأول (نسخة كتاب الطالب المنشورة على سيرفر الوزارة، ١٢١ صفحة، مصورة، وأرقام الصفحات المذكورة هنا منقولة من فهرس الكتاب). ملاحظة: كل حساب في الورقة أعيد حسابه من أوله، وتحققت كل الاختيارات لا الصحيح منها فقط؛ وتصحح الورقة من ٣٠ درجة، وتُضرب درجة الطالب في (١٠٠/٣٠) للوصول إلى ١٠٠ درجة كما نصّت المواصفة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الجبر والعلاقات والدوال — ستة أسئلة (٩ درجات)",
                "marks": 9
            },
            {
                "title": "الوحدة الرابعة: حساب المثلثات — أربعة أسئلة (٦ درجات)",
                "marks": 6
            },
            {
                "title": "الوحدة الثانية: التشابه — ستة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثالثة: نظريات التناسب في المثلث — خمسة أسئلة (٨ درجات)",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--philosophy-logic--spec-paper-1",
        "title": "الفلسفة والمنطق — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "الفلسفة والمنطق",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/philosophy_sec_1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الورقة الامتحانية في ملف philosophy_sec_1.pdf (مجلد General_education على سيرفر الوزارة): ٢١ جزئية في أربعة أسئلة، مجموعها ٣٠ درجة، والزمن ساعة ونصف (منها ١٥ دقيقة لقراءة الورقة ومراجعتها). السؤال الأول: ثماني جزئيات اختيار من متعدد بدرجة لكل جزئية (٨ درجات) على الوحدة الأولى «الفلسفة»، خمس منها على الفصل الأول وثلاث على الفصل الثاني. والسؤال الثاني: ثلاث جزئيات مقال قصير (٧ درجات)، جزئيتان تطبيق بدرجتين لكل منهما وجزئية مستويات عليا بثلاث درجات. والسؤال الثالث: سبع جزئيات اختيار من متعدد بدرجة لكل جزئية (٧ درجات) على الوحدة الثانية «المنطق»، ثلاث على الفصل الأول وأربع على الفصل الثاني. والسؤال الرابع: ثلاث جزئيات مقال قصير (٨ درجات) تطبيق: جزئية بدرجتين وجزئيتان بثلاث درجات لكل منهما. والمستويات كما في المواصفة: فهم ٥٠٪ وتطبيق ٤٠٪ ومستويات عليا ١٠٪؛ فجاءت الورقة ١٥ درجة فهمًا و١٢ تطبيقًا و٣ مستويات عليا، و١٥ درجة مقالية و١٥ موضوعية (٥٠٪ لكل نوع). المصدر: philosophy_sec_1.pdf من مجلد التعليم العام، ومكتوب في صفحاته كلها «الصف الأول الثانوي»، وفهرس الوزارة بيسجّله تحت الصف الثاني الثانوي في بعض النسخ. المحتوى مبني على كتاب الطالب: كتاب الفلسفة والمنطق — الصف الأول الثانوي — الفصل الدراسي الأول (كتاب الطالب، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧): الوحدة الأولى «الفلسفة» ص١ (الفصل الأول: التفكير الإنساني ص١، الفصل الثاني: الفلسفة وطبيعة الموقف الفلسفي ص٢١)، والوحدة الثانية «المنطق» ص٤٧ (الفصل الأول: مبادئ المنطق — الحدود والقضايا ص٤٧، الفصل الثاني: الاستدلال، تعريفه وأنواعه ص٨١). وتصحيح الورقة من ٣٠ درجة، والدرجة الكبرى للفصل الدراسي الأول ١٠٠ درجة (٤٠ أعمال سنة + ٣٠ اختبار شهرين + ٣٠ اختبار الفصل) طبقًا للمواصفة والقرار الوزاري ٢٣٤ لسنة ٢٠٢٥.",
        "sections": [
            {
                "title": "السؤال الأول: الوحدة الأولى (الفلسفة) — اختيار من متعدد، ثماني جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني: الوحدة الأولى (الفلسفة) — مقال قصير، ثلاث جزئيات (٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الثالث: الوحدة الثانية (المنطق) — اختيار من متعدد، سبع جزئيات (٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الرابع: الوحدة الثانية (المنطق) — مقال قصير، ثلاث جزئيات (٨ درجات)",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--philosophy-logic--book-index-paper-1",
        "title": "الفلسفة والمنطق — الصف الثاني الثانوي — ورقة على فهرس الكتاب المدرسي (لا توجد مواصفة وزارية منشورة)",
        "subject": "الفلسفة والمنطق",
        "year": "sec-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": null,
        "skipped": null,
        "note": "الورقة مبنية على فهرس كتاب الطالب نفسه (أسماء الموضوعات وترتيبها وصفحاتها المطبوعة)، لأن مادة الفلسفة والمنطق للصف الثاني الثانوي لا مواصفة وزارية منشورة لها في فهرس مواصفات الورقة الامتحانية للفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. ولذلك تُركت الدرجات والزمن فارغين بلا أرقام مخترعة، ويعرض الموقع للطالب عدد الإجابات الصحيحة بدل حساب درجة. والأسئلة موزعة على موضوعات الكتاب السبعة، لكل موضوع ثلاثة أسئلة (سؤالان اختيار من متعدد وسؤال مقالي)، ومجموعها ٢١ سؤالًا. المصدر: كتاب الفلسفة والمنطق — الصف الثاني الثانوي — الفصل الدراسي الأول (كتاب الطالب، وزارة التربية والتعليم): الوحدة الأولى «الفلسفة والحياة» ص١ (طبيعة الموقف الفلسفي ص٢، الفلسفة والدين والعلم ص٧، فلسفة الأخلاق ماهيتها ومذاهبها ص١٢، الفلسفة السياسية مفهومها وموضوعاتها ص٢٠)، والوحدة الثانية «مبادئ التفكير المنطقي» ص٢٩ (مبادئ علم المنطق: الحدود والقضايا ص٣٠، الاستدلال والحجج المنطقية ص٣٩، المغالطات الصورية وغير الصورية ص٤٩).",
        "sections": [
            {
                "title": "الموضوع الأول: طبيعة الموقف الفلسفي (ص٢)",
                "marks": null
            },
            {
                "title": "الموضوع الثاني: الفلسفة والدين والعلم (ص٧)",
                "marks": null
            },
            {
                "title": "الموضوع الثالث: فلسفة الأخلاق — ماهيتها ومذاهبها (ص١٢)",
                "marks": null
            },
            {
                "title": "الموضوع الرابع: الفلسفة السياسية — مفهومها وموضوعاتها (ص٢٠)",
                "marks": null
            },
            {
                "title": "الموضوع الأول: مبادئ علم المنطق — الحدود والقضايا (ص٣٠)",
                "marks": null
            },
            {
                "title": "الموضوع الثاني: الاستدلال والحجج المنطقية (ص٣٩)",
                "marks": null
            },
            {
                "title": "الموضوع الثالث: المغالطات الصورية وغير الصورية (ص٤٩)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 14,
        "estimateMinutes": 90
    },
    {
        "id": "prep-2--agricultural-skills--spec-paper-1",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الثاني الإعدادي — ورقة على مواصفات الوزارة",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "المواصفة المطبوعة لهذه المادة لا تحتوي جدول توزيع أسئلة كباقي المواد؛ الذي فيها: امتحان عملي للصفين الأول والثاني الإعدادي بـ٣٠ درجة (ص٢)، وزمن الإجابة ساعة واحدة للامتحان العملي (ص٢، البند ٢ من نظام الامتحان)، وجدول محاور منهج الصف الثاني الإعدادي (ص٣) بمجالين فقط: «نباتات الزينة والمشاتل الإنتاجية» و«الألبان». فقُسّمت الدرجات على المجالين بحسب اتساع محاور كل مجال كما هي مطبوعة (١٨ + ١٢)، ولم يُخترع أي جدول توزيع غير موجود. والنهاية العظمى للمادة ٢٠ درجة، ودرجة الطالب = (متوسط درجة الطالب × ٢٠) ÷ ١٠٠ كما نصّت ص٢. ولا يوجد كتاب طالب للمادة على سيرفر الوزارة (جُرِّبت صيغ الأسماء المعتادة في جذري ٢٠٢٦ و٢٠٢٦/٢٠٢٧ وكلها ٤٠٤)، فبُنيت المفردات على محاور المنهج ونواتج التعلم المطبوعة في ص٣ (خدمة الأشجار والشجيرات والأسيجة، المسطحات الخضراء، متخطيط اللاندسكيب، اللبن الرايب والزبادي والزبادي اليوناني ومعاييرها)، وكل سؤال في why يشير إلى صفحة المواصفة والمجال وناتج التعلم. ومفردات المجالين إنتاجية في معظمها وتُقيَّم بمعايير موزعة على درجات السؤال كما في modelAnswer، لأن الامتحان في الأصل عملي. | أسماء الوحدات والدروس في why مأخوذة بالحرف من بنك farm2p-t1 (الوحدة الأولى: نباتات الزينة والمشاتل الإنتاجية، الوحدة الثانية: الألبان)؛ المواصفة بتسمّي المجال بس، والتوزيع على الدروس بناءً على موضوع السؤال.",
        "sections": [
            {
                "title": "القسم الأول: مجال نباتات الزينة والمشاتل الإنتاجية (١٨ درجة)",
                "marks": 18
            },
            {
                "title": "القسم الثاني: مجال الألبان (١٢ درجة)",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 10,
        "estimateMinutes": 60
    },
    {
        "id": "prep-2--art-education--spec-paper-1",
        "title": "التربية الفنية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الفنية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التربية الفنية المطبوع للصفين الأول والثاني الإعدادي (ص٥): خمسة أسئلة — الثقافة الفنية ٨ درجات (أربع جزئيات لكل منها درجتان)، والتعبير الفني ١٠ درجات، والتصميم الفني ٦ درجات، والتذوق الفني ٦ درجات، والأشغال الفنية ٦ درجات؛ والمجموع ٣٦ درجة. والأسئلة من الثاني إلى الخامس اختيارية كما وردت في الجدول (عمود نوع السؤال: إجباري/اختياري)، والأول إجباري. الزمن غير مذكور في جدول المواصفة فتُرك null ولم يُخترع. ولا يوجد كتاب طالب للتربية الفنية على سيرفر الوزارة (جُرِّبت صيغ الأسماء المعتادة في جذري ٢٠٢٦ و٢٠٢٦/٢٠٢٧ وكلها ٤٠٤)، فبُنيت المفردات على وصف كل سؤال في الجدول نفسه (العناصر واللون والملمس والمنظور والتكوين في التعبير الفني، والمساحة والخط الزخرفي في التصميم، وأساليب التذوق ومقارنة الأعمال والتراث في التذوق الفني، والتشكيل والإخراج في الأشغال)، وكل سؤال في why يشير إلى صفحة المواصفة والسؤال ووصفه. وأسئلة التعبير والتصميم والأشغال إنتاجية تُصحَّح بمعايير موزعة على درجات السؤال كما في modelAnswer. | مفيش بنك للتربية الفنية في إعدادي ٢ على الموقع (البنك الفني الموجود art3p-t1 لإعدادي ٣ بس)، فحقل why بيفضل على المواصفة ومحاورها من غير أي اسم درس مخترع. والزمن ١٢٠ دقيقة بنصّ المواصفة (ص٢): «زمن الإجابة ساعتان طبقاً للقرار الوزارى ٣٧٧ بتاريخ ١٠/١٠/٢٠١٧».",
        "sections": [
            {
                "title": "السؤال الأول (إجباري): الثقافة الفنية — أربع جزئيات اختيار من متعدد (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (إجباري): التعبير الفني (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثالث (اختياري): التصميم الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (اختياري): التذوق الفني — ثلاث جزئيات اختيار من متعدد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس (اختياري): الأشغال الفنية (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 14,
        "estimateMinutes": 40
    },
    {
        "id": "prep-2--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة التربية الدينية المسيحية للصف الثاني الإعدادي (ص١١): خمسة أسئلة، كل سؤال ٦ درجات وثلاثة بنود (١٥ بندًا، ٣٠ درجة)، والزمن ساعة ونصف كما في عنوان الجدول. وتوزيع المستويات كما في صف المجاميع: تذكر ٦ (٢٠٪)، فهم ٩ (٣٠٪)، تطبيق ٩ (٣٠٪)، مستويات عليا ٦ (٢٠٪). وتفصيل البنود كما في الجدول: السؤال الأول (عقائد) متعدد تذكر ٢ + متعدد فهم ٢ + مقال تطبيق ٢؛ الثاني (محفوظات) متعدد تذكر ٢ + مقال فهم ٢ + مقال تطبيق ٢؛ الثالث (عبادات) متعدد فهم ٢ + متعدد فهم ٢ + مقال مستويات عليا ٢؛ الرابع (شخصيات كتابية وتاريخية) متعدد فهم ١ + مقال تطبيق ٣ + مقال مستويات عليا ٢؛ الخامس (قيم وأخلاق) مقال تطبيق ٢ + مقال مستويات عليا ٢ + مقال تذكر ٢. ولا يوجد كتاب طالب للمادة على سيرفر الوزارة (جُرِّبت صيغ الأسماء المعتادة في جذري ٢٠٢٦ و٢٠٢٦/٢٠٢٧ وكلها ٤٠٤)، فبُنيت المفردات على مجالات المادة الخمسة ونواتج التعلم المطبوعة في صص١-٣ من المواصفة نفسها (العقيدة: الثالوث والتجسد والفداء ورعاية الله؛ المحفوظات: حفظ الآيات وفهمها وتطبيقها؛ العبادات: المعمودية وحلول الروح القدس والصلاة والصوم؛ الشخصيات الكتابية والتاريخية؛ القيم والأخلاق)، وكل سؤال في why يشير إلى صفحة المواصفة والسؤال والبند والمستوى. ملاحظة على المواصفة: ملف المواصفة على السيرفر باسم Christian_prep_all.pdf (بشرطة واحدة) وليس Christian__prep_all.pdf، وقد كان يُظن سابقًا أنه غير موجود. وطبقًا للقرار الوزاري ١٣٧ لسنة ٢٠٢٤: تُصحّح الورقة من ٣٠ ثم تُضاف ٧٠ درجة أعمال سنة، ثم درجة الطالب × ٤٠ ÷ ١٠٠. | أسئلة الورقة مبنية على محاور المواصفة الخمسة (عقائد، محفوظات، عبادات، شخصيات كتابية، قيم وأخلاق) وهي مش دروس من الكتاب، وبنك christ2p-t1 بيسمّي فصول الكتاب بأسماء تانية (الختان والهيكل والمجوس، موسى والخروج، توبة أغسطينوس، المحفوظات: متى ٦: ٣٤…). عشان كده مفيش اسم درس اتغيّر ومفيش درس اتخترع. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: عقائد (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: محفوظات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: عبادات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: شخصيات كتابية وتاريخية (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: قيم وأخلاق (٦ درجات — ٣ بنود)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 11,
        "estimateMinutes": 100
    },
    {
        "id": "prep-2--family-management--spec-paper-1",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التقييم العملي لمادة مهارات إدارة الأسرة وريادة الأعمال للصفين الأول والثاني الإعدادي (ص٨): سؤال واحد إجباري عملي مكوَّن من جزئين — الجزء الأول سؤال نظري مرتبط بالشق العملي ٥ درجات، والجزء الثاني للتطبيق العملي ٢٥ درجة؛ والمجموع ٣٠ درجة. والجزء النظري هنا خمس جزئيات موضوعية (درجة لكل جزئية) والجزء التطبيقي ثلاث مهام (١٠ + ١٠ + ٥) تُقيَّم بمعايير موزعة على درجاتها كما في modelAnswer. الزمن غير مذكور في جدول المواصفة فتُرك null ولم يُخترع. ولا يوجد كتاب طالب للمادة على سيرفر الوزارة (جُرِّبت صيغ الأسماء المعتادة في جذري ٢٠٢٦ و٢٠٢٦/٢٠٢٧ وكلها ٤٠٤)، فبُنيت المفردات على موضوعات المادة كما يسميها الجدول (نظري مرتبط بالشق العملي + تطبيق عملي في إدارة الأسرة وريادة الأعمال)، وكل سؤال في why يشير إلى صفحة المواصفة والجزء الذي ينتمي إليه. | مفيش بنك لإدارة الأسرة في إعدادي ٢ على الموقع (البنوك الموجودة fam4/fam5/fam6 للصفوف الأعلى)، فحقل why بيفضل على جدول المواصفة (ص٨) من غير أي اسم درس مخترع. والزمن ٦٠ دقيقة كما في جدول التقييم العملي (ص٤): «زمن التقييم العملي … ساعة».",
        "sections": [
            {
                "title": "الجزء الأول: سؤال نظري مرتبط بالشق العملي (٥ درجات)",
                "marks": 5
            },
            {
                "title": "الجزء الثاني: التطبيق العملي (٢٥ درجة)",
                "marks": 25
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 5,
        "estimateMinutes": 40
    },
    {
        "id": "prep-2--ict--spec-paper-1",
        "title": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة الكمبيوتر وتكنولوجيا المعلومات والاتصالات للصف الثاني الإعدادي (ص٧): ٢٤ مفردة و٢٤ درجة، درجة لكل مفردة، موزعة على أربع مجموعات بحسب عمود درجة المحتوى في الجدول: ٥ + ٧ + ٦ + ٦ = ٢٤. المجموعة الأولى: الوحدة الأولى الدرسان الأول والثاني (٥ درجات: تذكر ١ اختيار + فهم ١ اختيار + تطبيق ٢ إنتاج + عليا ١ اختيار). المجموعة الثانية: الوحدة الأولى الدرسان الثالث والرابع (٧ درجات: تذكر ١ + فهم ٢ + تطبيق ٢ + عليا ٢، كلها إنتاج إجابة). المجموعة الثالثة: الوحدة الثانية الدروس الأول والثاني والثالث (٦ درجات: تذكر ١ اختيار + فهم ٢ اختيار + تطبيق ١ اختيار + عليا ٢ إنتاج). المجموعة الرابعة: الوحدة الثانية الدرس الرابع (٦ درجات: تذكر ١ + فهم ١ + تطبيق ٢ + عليا ٢، كلها إنتاج إجابة). والمستويات كما في صفوف المجاميع: تذكر ٤ (١٠٪)، فهم ٦ (٢٥٪)، تطبيق ٧ (٣٠٪)، مستويات عليا ٧ (٣٥٪). الزمن غير مذكور في جدول المواصفة فتُرك null ولم يُخترع. ولا يوجد كتاب طالب للمادة على سيرفر الوزارة، فبُنيت المفردات على الوحدتين ودروسهما الثمانية كما هي مطبوعة في الجدول، وكل سؤال في why يذكر صفحة المواصفة والمجموعة والمستوى. تصحيح: نسخة سابقة من هذه الورقة قسّمت الدرجات ١٠ و١٤ بحجة تعارض في الجدول، والقراءة الصحيحة أن الجدول أربع مجموعات مجموعها ٢٤ بلا تعارض، وهذه النسخة هي المعتمدة. | أسماء الوحدات والدروس في why مأخوذة بالحرف من بنك ict2p-t1، وتوزيع الأسئلة على الدروس بناءً على موضوع كل سؤال: أسئلة الأنظمة الذكية لدرس «الأنظمة الذكية وتأثيرها على التغيرات المناخية»، وأسئلة الأمن لدرس «التهديدات السيبرانية المتقدمة»، وأسئلة البيانات لدرس «البيانات الضخمة» (والدرس المخصص للعلاقة بالذكاء الاصطناعي لسؤال العلاقة)، وأسئلة HTML/التصميم لـ«مبادئ تصميم واجهات احترافية شيقة للمواقع الإلكترونية»، وCSS لـ«تنسيق صفحات الويب»، وتخطيط الموقع لـ«مشروعي الرقمي لمدرستي»، وأدوات التوليد لـ«إنشاء موقعك الإلكتروني بمساعدة الذكاء الاصطناعي». والزمن ٦٠ دقيقة بنصّ المواصفة (ص٣): «وزمن الإجابة ساعة واحدة».",
        "sections": [
            {
                "title": "المجموعة الأولى: الوحدة الأولى — الدرسان الأول والثاني (٥ درجات)",
                "marks": 5
            },
            {
                "title": "المجموعة الثانية: الوحدة الأولى — الدرسان الثالث والرابع (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المجموعة الثالثة: الوحدة الثانية — الدروس الأول والثاني والثالث (٦ درجات)",
                "marks": 6
            },
            {
                "title": "المجموعة الرابعة: الوحدة الثانية — الدرس الرابع (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 7,
        "estimateMinutes": 180
    },
    {
        "id": "prep-2--industry-skills--spec-paper-1",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من «الجدول العملي» في مواصفة مهارات الصناعة وريادة الأعمال للصف الثاني الإعدادي (ص٧): ٤٠ مفردة بإجمالي ٢٠ درجة، كل مفردة بنصف درجة (١/٢ درجة كما في الجدول)، منها ١٢ مفردة موضوعية (٦ درجات) و٢٨ مفردة عملية (١٤ درجة)، والوحدتان: «مهارات الحفر على الخشب ومهارات الأركت» و«مهارات تكنولوجيا الأعمال الصحية»، ولكل وحدة ٢٠ مفردة بـ١٠ درجات. والمستويات كما في صف المجاميع: تذكر ٢ درجة (١٠٪)، فهم ٤ (٢٠٪)، تطبيق ٦ (٣٠٪)، مستويات عليا ٨ (٤٠٪). وتوزيع المفردات على الوحدتين مأخوذ من صف المجاميع المطبوع في الجدول: ٤٠ مفردة و٢٠ درجة، منها ١٢ مفردة موضوعية (٦ درجات) و٢٨ مفردة عملية (١٤ درجة)، ولكل وحدة ٢٠ مفردة بـ١٠ درجات (٦ موضوعية و١٤ عملية)، والمستويات ٢/٤/٦/٨ كما في صف المجاميع والنسب ١٠٪/٢٠٪/٣٠٪/٤٠٪. الزمن غير مذكور في هذا الجدول فتُرك null ولم يُخترع. ولا يوجد كتاب طالب للمادة على سيرفر الوزارة (جُرِّبت صيغ الأسماء المعتادة في جذري ٢٠٢٦ و٢٠٢٦/٢٠٢٧ وكلها ٤٠٤)، فبُنيت المفردات على عنواني الوحدة ومحتواهما كما هما مطبوعان (الحفر على الخشب والأركت: التثبيت والإزميل والصنفرة واتجاه العرق والسلامة؛ الأعمال الصحية: السيفون والصمامات والوصلات والجلدات وقياس المواسير واختبار الصرف)، وكل سؤال في why يشير إلى صفحة المواصفة والوحدة والمستوى. | أسماء الوحدات والدروس في why مأخوذة بالحرف من بنك ind2p-t1 (الوحدة الأولى: مهارات الحفر على الخشب والأركت، الوحدة الثانية: مهارات تكنولوجيا الأعمال الصحية)؛ المواصفة بتسمّي الوحدة بس، والتوزيع على الدروس (أولًا/ثانيًا/ثالثًا) بناءً على نوع السؤال: مفهوم وأدوات، أنشطة تطبيقية، إنتاج وتقييم.",
        "sections": [
            {
                "title": "الوحدة الأولى: مهارات الحفر على الخشب ومهارات الأركت — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الأولى: مهارات الحفر على الخشب ومهارات الأركت — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثانية: مهارات تكنولوجيا الأعمال الصحية — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الثانية: مهارات تكنولوجيا الأعمال الصحية — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-2--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول (٢) في المواصفة: خمسة أسئلة في فروع المادة الخمسة، لكل سؤال ثلاثة بنود بـ٦ درجات، والمجموع ٣٠ درجة، والزمن ساعة ونصف. وتوزيع البنود كما في الجدول: السؤال الأول (عقائد) تذكر متعدد ٢ + فهم مقال ٢ + مستويات عليا مقال ٢؛ والثاني (القرآن) تذكر متعدد ٢ + فهم مقال ٢ + تطبيق مقال ٢؛ والثالث (عبادات) فهم متعدد ٢×٢ + مستويات عليا مقال ٢؛ والرابع (السير والشخصيات) فهم متعدد ١ + تطبيق مقال ٣ + مستويات عليا مقال ٢؛ والخامس (قيم وأخلاق) تطبيق مقال ٢ + مستويات عليا مقال ٢ + تذكر مقال ٢. ومجموع المستويات في الورقة: تذكر ٦ وفهم ٩ وتطبيق ٧ ومستويات عليا ٨ = ٣٠ درجة، وهو ما تجمعه خانات صفوف الجدول. وفي الجدول صف مجموع مطبوع يقول تذكر ٦ وفهم ٩ وتطبيق ٩ ومستويات عليا ٦ بنسب ٢٠٪ و٣٠٪ و٣٠٪ و٢٠٪، وهو يخالف مجموع الصفوف، فسارت الورقة على ما في صفوف الأسئلة لأنها نصيب كل سؤال بعينه. المحتوى مبني على كتاب الطالب: كتاب التربية الدينية الإسلامية — الصف الثاني الإعدادي — الفصل الدراسي الأول (كتاب الطالب، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧): الوحدة الأولى «بناء المجتمع المسلم» (من أسماء الله: الغني ص٦، سورة المنافقون ص٩، التفخيم والترقيق ص١٢، يُسر الإسلام في الصلاة ص١٤، أعمال الرسول في المدينة ص١٨، السيدة فاطمة الزهراء ص٢١، المسلم مهذب النفس ص٢٥)، الوحدة الثانية «العفة والسماحة» (الإيمان بالقضاء والقدر ص٣١، سورة الجمعة ١-٨ ص٣٥، أحكام النون الساكنة والتنوين: الإظهار والإدغام ص٣٨، الصلوات ذوات الأسباب ص٤٠، المواطنة في مدينة الرسول ص٤٣، أم المؤمنين عائشة ص٤٨، المسلم عفيف اللسان ص٥١)، الوحدة الثالثة «التوحيد» (التوحيد أساس الحرية ص٥٧، سورة الجمعة ٩-١١ ص٦٠، الإقلاب والإخفاء ص٦٣، من أحكام الصيام ص٦٥، أحداث السنتين السابعة والثامنة للهجرة ص٦٩، أم المؤمنين أم سلمة ص٧٢، المسلم متسامح مع الآخر ص٧٥). وتصحيح الورقة من ٣٠ درجة ثم تُضاف ٧٠ درجة أعمال سنة لتصبح درجة الطالب ١٠٠ طبقًا للمواصفة والقرار الوزاري ١٣٧ بتاريخ ١٢/٨/٢٠٢٤. | أسماء الدروس في why مأخوذة بالحرف من بنك isl2p-t1. سؤال واحد (رقم ٣، التوحيد أساس الحرية) سيبناه باسم الكتاب لأن بنك الموقع بيسمّي درس الوحدة الثالثة «العقيدة: التوحيد أساس الأخوة» — يحتاج مراجعة عند مسؤول الموقع. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: العقائد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: القرآن الكريم والتفسير والتجويد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: العبادات (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: السير والشخصيات (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: القيم والأخلاق (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 9,
        "estimateMinutes": 110
    },
    {
        "id": "prep-2--math--spec-paper-1",
        "title": "الرياضيات — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة الرياضيات للصف الثاني الإعدادي: الورقة مجموعتان؛ الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة (٩ درجات)، والثانية ٨ مفردات مقالية (٢١ درجة: ثلاث مفردات بدرجتين وخمس بثلاث درجات)، والمجموع ١٧ مفردة و٣٠ درجة. والزمن ساعتان، كما نصّت الضوابط العامة في المواصفة («زمن الإجابة ساعتان للورقة الامتحانية»). وتوزيع المحاور كما في الجدول: الأعداد والعمليات عليها ٩ درجات (اختيار: فهم ١ + تطبيق ١؛ مقالي: فهم ٣ وتطبيق ٢ وحل مشكلات ٢)، والجبر ٥ درجات (اختيار: فهم ١ + تطبيق ١؛ مقالي: فهم ٣)، والهندسة والقياس ١١ درجة (اختيار: فهم ١ + تطبيق ١ + حل مشكلات ١؛ مقالي: فهم ٢ وتطبيق ٣ وحل مشكلات ٣)، والبيانات والإحصاء والاحتمال ٥ درجات (اختيار: فهم ١ + تطبيق ١؛ مقالي: تطبيق ٣). والمستويات كما في الجدول: فهم ١٢ (٤٠٪)، تطبيق ١٢ (٤٠٪)، حل مشكلات ٦ (٢٠٪). وكل حسابات الورقة أُعيد حسابها من أول وجديد وتحققت من كل اختيار لا من الإجابة وحدها. المحتوى مبني على كتاب الطالب: كتاب الرياضيات — الصف الثاني الإعدادي — الفصل الدراسي الأول (كتاب الطالب، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧): الوحدة الأولى «الأعداد والعمليات عليها» (الأعداد الحقيقية ص٢، الفترات والعمليات عليها ص٨، العمليات على الأعداد الحقيقية ص١٤، قوانين الجذور التربيعية والتكعيبية ص٢٠، قوانين الأسس ص٢٥)، الوحدة الثانية «الجبر» (التحليل بإخراج العامل المشترك الأكبر ص٣٣، تحليل ثلاثية الحدود ص٣٩، تحليل الحالات الخاصة ص٤٦، التحليل بالتقسيم ص٥٣)، الوحدة الثالثة «الهندسة» (التطابق ص٦٢، نظرية فيثاغورس وعكسها ص٧٠، تطبيقات التوازي ص٧٨، متوسطات المثلث ص٨٣، المثلث المتساوي الساقين ص٨٩، الزوايا الداخلية والخارجية للمضلع ص٩٧)، الوحدة الرابعة «الإحصاء» (الجدول التكراري المتجمع الصاعد ص١٠٦، مقاييس النزعة المركزية للجدول التكراري ذي المجموعات ص١١٢). ودرجة الطالب النهائية ١٠٠ درجة (٣٠ امتحان نهاية الفصل + ٧٠ أعمال سنة) طبقًا للمواصفة والقرار الوزاري ١٣٧ لسنة ٢٠٢٤.",
        "sections": [
            {
                "title": "المجموعة الأولى: أسئلة اختيار من متعدد (٩ مفردات — ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: أسئلة مقالية (٨ مفردات — ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-2--music--spec-paper-1",
        "title": "التربية الموسيقية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الموسيقية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التربية الموسيقية المطبوع للصفين الأول والثاني الإعدادي (ص٦): ثلاثة أسئلة — الأول: تذوق وتاريخ موسيقي ٥ + عزف ٥ = ١٠ درجات، والثاني: صولفيج وتدريب سمع ٥ + تمرين إيقاعي ٥ + تمرين صولفائي ٥ = ١٥ درجة، والثالث: تدريب صوت ٥ + غناء سلم أو نشيد ٥ + أداء تمرين حركي ٥ = ١٥ درجة؛ والمجموع ٤٠ درجة، وكل الجزئيات بدرجة واحدة لكل جزئية كما في الجدول. والجدول يصف السؤال الأول بأنه نظري يُطرح شفويًّا، والثاني والثالث بأنهما عمليان تطبيقيان؛ وهذه الورقة تعرضها مكتوبة حتى تُعرض على الموقع، فجزء التذوق والتاريخ خُمس جزئيات موضوعية يمكن تصحيحها آليًّا، وأجزاء العزف والصولفيج والإيقاع والصوت والغناء والحركة مهام أداء يقيّمها المعلم وفق المعايير المذكورة في modelAnswer. الزمن غير مذكور في جدول المواصفة فتُرك null ولم يُخترع. ولا يوجد كتاب طالب للتربية الموسيقية على سيرفر الوزارة (جُرِّبت صيغ الأسماء المعتادة في جذري ٢٠٢٦ و٢٠٢٦/٢٠٢٧ وكلها ٤٠٤)، فبُنيت مفردات الجزء النظري على أساسيات المقرر المذكورة في الجدول (التذوق والتاريخ الموسيقي) وعلى أساسيات النظرية الموسيقية العامة، وكل سؤال في why يشير إلى صفحة المواصفة والسؤال وجزئه. وللعلم: في الصفحة نفسها جدول منفصل للصف الثالث الإعدادي بدرجات مختلفة، وهو ليس موضع هذه الورقة. | مفيش بنك للتربية الموسيقية في الموقع، فحقل why بيفضل على جدول المواصفة (ص٦) ومحاوره من غير أي اسم درس مخترع. | أُعيد بناء الورقة على ٣٠ درجة بقرار المالك (الجدول المشترك للأول والثاني الإعدادي مجموعه ٤٠ درجة على ثلاثة أسئلة ١٠+١٥+١٥، وورقة أولى إعدادي أُعيد بناؤها على ٣٠، فسارت ورقة تانية إعدادي على نفس الهيكل: ثلاثة أسئلة × ١٠ درجات، ٥ مفردات موضوعية بدرجة + ٥ أسئلة أداء بخمس درجات). وللوصول إلى ٣٠ مع الحفاظ على أجزاء الأسئلة الثلاثة، استُغني عن بندين زائدين على هيكل الـ٣٠: بند «تدريب السمع» (كان ضمن السؤال الثاني) وبند «تدريب الصوت/الإحماء» (كان ضمن السؤال الثالث)؛ والجزء الإيقاعي والصولفائي في السؤال الثاني والغناء والتمرين الحركي في الثالث باقيين كما هي.",
        "sections": [
            {
                "title": "السؤال الأول: أ. التذوق والتاريخ الموسيقي (شفوي) ٥ درجات + ب. العزف ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: تمرين إيقاعي ٥ درجات + تمرين صولفائي ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثالث: غناء سلم أو نشيد ٥ درجات + أداء تمرين حركي ٥ درجات",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 5,
        "estimateMinutes": 60
    },
    {
        "id": "prep-2--science--spec-paper-1",
        "title": "العلوم — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "العلوم",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة العلوم للصف الثاني الإعدادي: أربعة أسئلة، كل سؤال جزئيتان؛ (أ) موضوعي مفردتان بدرجة لكل مفردة (٢ درجات)، و(ب) مقالي أربع مفردات بدرجة لكل مفردة (٤ درجات)؛ فالمجموع ٨ جزئيات و٢٤ مفردة و٢٤ درجة، وهي درجة الامتحان التحريري، والزمن ساعتان. ونوع الأسئلة كما في الجدول: موضوعي ٣٠٪ (٨ درجات) ومقالي ٧٠٪ (١٦ درجة). والمستويات كما في صف المجموع: فهم ١٠ درجات (٤٠٪) وتطبيق ١٠ (٤٠٪) ومستويات عليا ٤ (٢٠٪). وتوزيع الوحدات كما في صف المجموع: الأولى ١٠ درجات (٤٠٪)، الثانية ٦ (٢٥٪)، الثالثة ٥ (٢٠٪)، الرابعة ٣ (١٥٪). وفي الجدول المطبوع أن خانات توزيع الوحدات والمستويات في صفوف الأسئلة لا تجمع لهذه القيم، فسارت الورقة على صف المجموع والنسب المعلنة. والمحتوى مبني على كتاب الطالب: كتاب العلوم — الصف الثاني الإعدادي — الفصل الدراسي الأول (كتاب الطالب، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧): الوحدة الأولى «المادة والطاقة» (حالات المادة ص٢، تغير حالات المادة ص١٠، الطاقة الداخلية ودرجة الحرارة ص٢١، طرق انتقال الحرارة ص٣٠)، الوحدة الثانية «المادة والتفاعلات الكيميائية» (التفاعلات الكيميائية ص٤٠، المعادلة الكيميائية ص٤٩، كيمياء التغذية ص٥٧)، الوحدة الثالثة «تدفق الطاقة في عمليتي البناء الضوئي والتنفس الخلوي» (البناء الضوئي ص٦٥، التنفس الخلوي ص٧٥)، الوحدة الرابعة «العمليات الجيولوجية» (تغير سطح الأرض ص٨٣، تكوين المعادن والتربة ص٩١). والدرجة النهائية للفصل ١٠٠ درجة (تحريري ٢٤ + عملي ٦ + اختبارات شهرية ٣٠ + أعمال سنة ٤٠) طبقًا للمواصفة.",
        "sections": [
            {
                "title": "السؤال الأول: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 8,
        "estimateMinutes": 170
    },
    {
        "id": "prep-2--social-studies--spec-paper-1",
        "title": "الدراسات الاجتماعية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الدراسات الاجتماعية للصف الثاني الإعدادي: أربعة أسئلة متنوعة، مجموعها ٣٠ درجة، والزمن ساعتان (نصّت المواصفة على أن زمن امتحان المرحلة الإعدادية للصفوف الثلاثة ساعتان). ونسبة الأسئلة كما في المواصفة: ٣٠٪ موضوعي (اختيار من متعدد) = ٩ درجات، و٧٠٪ مقالي قصير = ٢١ درجة. وتوزيع الوحدات كما في الجدول: الأولى ٦ درجات (٢١٪)، الثانية ١١ (٣٤٪)، الثالثة ٨ (٢٦٪)، الرابعة ٥ (١٩٪)؛ فجاء سؤال لكل وحدة بدرجاتها. والمستويات كما في صف المجموع: فهم ١١ درجة (٣٥٪)، تطبيق ومهارات ١١ (٣٥٪)، مستويات عليا ٨ (٣٠٪). المحتوى مبني على كتاب الطالب: كتاب الدراسات الاجتماعية — الصف الثاني الإعدادي — الفصل الدراسي الأول (كتاب الطالب، وزارة التربية والتعليم ٢٠٢٦/٢٠٢٧): الوحدة الأولى «الملامح الطبيعية لقارتي آسيا وأوروبا» (موقع ومظاهر سطح القارتين ص٨، المعادن ومصادر الطاقة ص١٦)، الوحدة الثانية «الحضارات القديمة في قارة آسيا وعلاقتها بمصر» (الشرق الأدنى ص٢٨، بلاد اليمن القديم ص٣٦، الشرق الأقصى ص٤٢، الحضارة الإسلامية ص٤٨)، الوحدة الثالثة «النظم البيئية في قارتي آسيا وأوروبا» (نظم الغابات ص٥٨، الحشائش والصحاري ص٦٤، النظم المائية ص٧٠)، الوحدة الرابعة «الحضارات القديمة في قارة أوروبا وعلاقتها بمصر» (الحضارة اليونانية ص٨٢، الحضارة الرومانية ص٨٨). والورقة مصممة على صورة بوكليت كما نصّت المواصفة.",
        "sections": [
            {
                "title": "السؤال الأول: الوحدة الأولى — الملامح الطبيعية لقارتي آسيا وأوروبا (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: الوحدة الثانية — الحضارات القديمة في قارة آسيا وعلاقتها بمصر (١١ درجة)",
                "marks": 11
            },
            {
                "title": "السؤال الثالث: الوحدة الثالثة — النظم البيئية في قارتي آسيا وأوروبا (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: الوحدة الرابعة — الحضارات القديمة في قارة أوروبا وعلاقتها بمصر (٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 19,
        "marks": 9,
        "estimateMinutes": 115
    },
    {
        "id": "prep-1--agricultural-skills--spec-paper-1",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الأول الإعدادي — ورقة تدريبية (المادة تُقيَّم تقييمًا مستمرًّا في هذا الصف)",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — مهارات الزراعة وريادة الأعمال (Agricultural_Skills_prep_all.pdf، ص٤). المواصفة تنص على أن الصفين الأول والثاني الإعدادي يُقيَّمان **تقييمًا مستمرًّا** لا بامتحان تحريري: السلوك والحضور ١٠٪ · كراسة الواجب ١٠٪ · الاختبارات الشهرية ٣٠٪ · الاختبارات الأسبوعية ٢٠٪ (٧٠ درجة) + الأنشطة التعاونية ٣٠ درجة. أما الـ٣٠ درجة وزمن الساعة الواحدة فهي لامتحان **الصف الثالث** الإعدادي العملي. فالورقة دي ورقة تدريبية على محتوى منهج الصف الأول (مجال نباتات الزينة والمشاتل الإنتاجية، ومجال الألبان) وليست ورقة على جدول مواصفة، ومفيش زمن امتحان رسمي لهذا الصف.",
        "sections": [
            {
                "title": "القسم الأول: مجال نباتات الزينة والمشاتل الإنتاجية (١٥ درجة)",
                "marks": 15
            },
            {
                "title": "القسم الثاني: مجال الألبان (١٥ درجة)",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 12,
        "marks": 12,
        "estimateMinutes": 70
    },
    {
        "id": "prep-1--art-education--spec-paper-1",
        "title": "التربية الفنية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الفنية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التربية الفنية المطبوع للصفين الأول والثاني الإعدادي (ص٥): خمسة أسئلة، الثقافة الفنية ٨ درجات (أربع جزئيات لكل منها درجتان)، والتعبير الفني ١٠، والتصميم الفني ٦، والتذوق الفني ٦، والأشغال الفنية ٦، والمجموع ٣٦ درجة. والسؤال الأول إجباري والباقي اختياري كما في عمود نوع السؤال بالجدول. الزمن غير مذكور في الجدول فتُرك null ولم يُخترع. ولا يوجد كتاب طالب للتربية الفنية على سيرفر الوزارة، فبُنيت المفردات على وصف كل سؤال في الجدول نفسه، وبمحتوى مناسب للصف الأول الإعدادي (عناصر العمل الفني واللون والخط والملمس والمنظور في الثقافة والتذوق، والتعبير والتصميم والأشغال كأسئلة إنتاج تُقيَّم بمعايير موزعة على درجات السؤال). السؤال الرابع (التذوق الفني) سؤال فني تحليلي مفتوح بست درجات، زي ما وصفته المواصفة، مش اختيار من متعدد. والزمن ١٢٠ دقيقة بنصّ المواصفة (ص٢): «زمن الإجابة ساعتان طبقاً للقرار الوزارى ٣٧٧ بتاريخ ١٠/١٠/٢٠١٧».",
        "sections": [
            {
                "title": "السؤال الأول (إجباري): الثقافة الفنية — أربع جزئيات اختيار من متعدد (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (إجباري): التعبير الفني (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثالث (اختياري): التصميم الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (اختياري): التذوق الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس (اختياري): الأشغال الفنية (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 8,
        "estimateMinutes": 45
    },
    {
        "id": "prep-1--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "الورقة منقولة حرفيًا من جدول مواصفة التربية الدينية المسيحية للصف الأول الإعدادي (ص١٠): خمسة مجالات (عقائد، محفوظات، عبادات، شخصيات كتابية وتاريخية، قيم وأخلاق) ولكل مجال ٣ بنود بـ٦ درجات، والمجموع ١٥ بندًا بـ٣٠ درجة، والزمن المطبوع في رأس الجدول ساعة ونصف (٩٠ دقيقة). وتوزيع المستويات كما في صف المجاميع: تذكر ٦ درجات، فهم ٩، تطبيق ٩، مستويات عليا ٦. ونوع كل بند ومستواه ودرجته مأخوذة بندًا بندًا من الجدول (مثلًا: عقائد = متعدد تذكر ٢ + متعدد فهم ٢ + مقال تطبيق ٢، وشخصيات كتابية = متعدد فهم ١ + مقال تطبيق ٣ + مقال عليا ٢). ولا يوجد كتاب طالب للمادة على سيرفر الوزارة، فبُنيت المفردات على مجالات ونواتج التعلم المطبوعة في ص٢ و٣ (وحدة الله مثلث الأقانيم، الخلق ورعاية الله، المحفوظات والآيات الذهبية، يوم الخمسين والصلاة، قدرة الله المعجزية في سير الشخصيات، الرهبنة، الصداقة وقبول الآخر وطاعة الوالدين)، وكل سؤال في why يذكر صفحة المواصفة والمجال والمستوى. الأسئلة المقالية مصحوبة بإجابة نموذجية، وتُقبل الإجابات الصحيحة المكافئة. | أسئلة الورقة مبنية على محاور المواصفة (عقائد، محفوظات، عبادات، شخصيات، قيم) ومش مربوطة بفصول بنك chr1p-t1، فمفيش اسم درس اتغيّر ومفيش ربط متفرض. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "أولًا: عقائد (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "ثانيًا: محفوظات (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "ثالثًا: عبادات (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "رابعًا: شخصيات كتابية وتاريخية (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "خامسًا: قيم وأخلاق (٣ بنود — ٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 11,
        "estimateMinutes": 100
    },
    {
        "id": "prep-1--family-management--spec-paper-1",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التقييم العملي للصفين الأول والثاني الإعدادي (ص٨): سؤال واحد إجباري عملي مكوَّن من جزئين، الجزء الأول نظري مرتبط بالشق العملي ٥ درجات، والجزء الثاني تطبيق عملي ٢٥ درجة، والمجموع ٣٠ درجة. والجزء النظري خمس جزئيات موضوعية بدرجة لكل جزئية، والجزء التطبيقي ثلاث مهام (١٠ + ١٠ + ٥) تُقيَّم بمعايير موزعة على درجاتها. الزمن غير مذكور في الجدول فتُرك null ولم يُخترع. ولا يوجد كتاب طالب للمادة على سيرفر الوزارة، فبُنيت المفردات على موضوعات المادة كما يسميها الجدول (نظري مرتبط بالشق العملي وتطبيق عملي)، وبمحتوى مناسب للصف الأول الإعدادي (تنظيم الوقت، النظافة والسلامة المنزلية، الغذاء المتوازن، الادخار)، وكل سؤال في why يشير إلى صفحة المواصفة والجزء. زمن التقييم العملي ساعة واحدة، كما في جدول «توزيع الدرجات وزمن التقييم العملي للصف الأول والثاني الإعدادي» (ص٤). ملاحظة: الجدول المطبوع يذكر ٣٠ درجة وساعة فقط، وتقسيم ٥ نظري + ٢٥ عملي هو اجتهاد في الورقة ومحتاج مراجعة على جدول المحاور.",
        "sections": [
            {
                "title": "الجزء الأول: سؤال نظري مرتبط بالشق العملي (٥ درجات)",
                "marks": 5
            },
            {
                "title": "الجزء الثاني: التطبيق العملي (٢٥ درجة)",
                "marks": 25
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 5,
        "estimateMinutes": 40
    },
    {
        "id": "prep-1--ict--spec-paper-1",
        "title": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات الكمبيوتر وتكنولوجيا المعلومات والاتصالات لأولى إعدادي (ص٦ من أوراق المواصفة): أربع مجموعات بإجمالي ٢٤ درجة، موزعة على دروس الكتاب. والمفردات مربوطة الآن بكتاب الطالب الفعلي (تكنولوجيا المعلومات والاتصالات — الصف الأول الإعدادي — ت١، ICT_ARABIC_Prp1_TR1.pdf) بدروس الفصل الأول العشرة: التكنولوجيا الخضراء، التحول الرقمي، أنظمة التشغيل، تثبيت وإزالة البرامج والأجهزة الملحقة، البريد الإلكتروني، الحوسبة السحابية، جوجل ميت وإدارة المشروع، تصميم قواعد البيانات، النماذج والاستعلامات. وكل سؤال في why يذكر الدرس ورقم الصفحة من فهرس الكتاب ومستواه. زمن الإجابة ساعة واحدة، نصّت عليه المواصفة في ص٣ («وزمن الإجابة ساعة واحدة»).",
        "sections": [
            {
                "title": "المجموعة الأولى: الدروس الأول والثاني والثالث (٥ درجات)",
                "marks": 5
            },
            {
                "title": "المجموعة الثانية: الدرس الرابع — تثبيت وإزالة البرامج والأجهزة الرقمية الملحقة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المجموعة الثالثة: الدروس الخامس والسادس والسابع (٦ درجات)",
                "marks": 6
            },
            {
                "title": "المجموعة الرابعة: الدرسان الثامن والتاسع (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 7,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--industry-skills--spec-paper-1",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الأول الإعدادي — ورقة تدريبية على محتوى كتاب الطالب",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Prepratory/Prepratory1/Term1/StudentBook/Industry_Preparatory1_Tr1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من «الجدول العملي» في مواصفة مهارات الصناعة وريادة الأعمال للصف الأول الإعدادي (ص٤): ٤٠ مفردة بإجمالي ٢٠ درجة، كل مفردة بنصف درجة، منها ١٢ مفردة موضوعية (٦ درجات) و٢٨ مفردة عملية (١٤ درجة)، ولكل وحدة ٢٠ مفردة بـ١٠ درجات (٦ موضوعية و١٤ عملية). والمستويات كما في صف المجاميع: تذكر ٢ (١٠٪)، فهم ٤ (٢٠٪)، تطبيق ٦ (٣٠٪)، مستويات عليا ٨ (٤٠٪). الزمن غير مذكور في الجدول ولا في نظام الامتحان (ص٣ يذكر ٢٠ درجة فقط) فتُرك null ولم يُخترع. المفردات مربوطة الآن بكتاب الطالب الفعلي (مهارات الصناعة وريادة الأعمال — الصف الأول الإعدادي — الفصل الدراسي الأول، Industry_Preparatory1_Tr1.pdf) بدروس وحدتيه: الأخشاب الطبيعية في البيئات المختلفة (الأخشاب، التعاشيق الخشبية، فن الأركت)، والسباكة والوعي المائي (الوعي المائي وترشيد الاستهلاك، السباكة الصحية والخامات والأدوات، الأنشطة والممارسات العملية). وكل سؤال في why يذكر الوحدة والدرس ورقم الصفحة من فهرس الكتاب المطبوع ومستواه، ودرجته من الجدول العملي.",
        "sections": [
            {
                "title": "الوحدة الأولى: الأخشاب الطبيعية في البيئات المختلفة — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الأولى: الأخشاب الطبيعية في البيئات المختلفة — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثانية: الوعي المائي وترشيد استهلاك المياه — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الثانية: الوعي المائي وترشيد استهلاك المياه — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول (١) مواصفة التربية الدينية الإسلامية لأولى إعدادي (ص١١): خمسة أسئلة كل منها ٦ درجات و٣ بنود (عقائد، القرآن الكريم، عبادات، السير والشخصيات، قيم وأخلاق) = ٣٠ درجة، والزمن ساعة ونصف كما في الجدول. المفردات مربوطة الآن بكتاب الطالب الفعلي (التربية الدينية الإسلامية — الصف الأول الإعدادي — الفصل الدراسي الأول، Islamic_Tr1_Pr1.pdf) بدروس وحداته الثلاث: أسماء الله الحسنى (المُغيث، الكريم)، وسورة التحريم والطلاق، وصلاة الجنازة ورُخَص الطهارة وأحكام الصلاة، وسيرة النبي ﷺ مع الوحي ويوسف في قصر العزيز، والرحمة والسلام والآداب الإسلامية. وكل سؤال في why يذكر الوحدة والدرس ورقم الصفحة من فهرس الكتاب المطبوع، ومستواه وموضعه في جدول المواصفة. استُبدلت المفردات التي كانت خارج الكتاب (أركان الإيمان، الإيمان باليوم الآخر، سورة الفاتحة، آية الصبر من البقرة) بمفردات من دروس الكتاب. الأسئلة المقالية مصحوبة بإجابة نموذجية، وتُقبل الإجابات الصحيحة المكافئة. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: عقائد (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: القرآن الكريم (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: عبادات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: السير والشخصيات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: قيم وأخلاق (٦ درجات — ٣ بنود)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 11,
        "estimateMinutes": 100
    },
    {
        "id": "prep-1--pure-math--spec-paper-1",
        "title": "الرياضيات — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Math_Prep1_T1.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات الرياضيات لأولى إعدادي (ص٥): ٩ مفردات اختيار من متعدد (٩ درجات) + ٨ مفردات مقالية (٢١ درجة: ثلاث بدرجتين وخمس بثلاث درجات) = ٣٠ درجة، والزمن ساعتان. أُعيد بناء المفردات على كتاب الطالب الفعلي (الرياضيات — الصف الأول الإعدادي — الفصل الدراسي الأول) بعد العثور عليه على سيرفر الوزارة، وتوزعت على الوحدات الأربع: الأعداد والعمليات عليها (التناسب، المجموعات، العمليات على الأعداد الصحيحة، الأعداد النسبية)، والجبر (التعبيرات والصيغ، المعادلات الخطية)، والإحصاء (تنظيم البيانات، الوسط الحسابي، القطاعات الدائرية)، والهندسة والقياس (الزوايا، المثلث، الأشكال الرباعية، المضلعات). وكل سؤال في why يذكر الوحدة والدرس ورقم الصفحة من فهرس الكتاب المطبوع ومستواه. الإصدار السابق كان فيه مفردات عن المكعب ومتوازي المستطيلات وحجمهما ومساحة سطحه، وهي ليست في منهج الفصل الأول لهذا الصف، فاستُبدلت. وكل العمليات الحسابية أُعيد حسابها وتحققت من كل اختيار. المواصفة (ص٦) مش مطبوع فيها زمن للامتحان، فسيبناه من غير زمن بدل التخمين.",
        "sections": [
            {
                "title": "المجموعة الأولى: اختيار من متعدد (٩ مفردات — ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: مقالي (٨ مفردات — ٢١ درجة: ٣ مفردات بدرجتين و٥ مفردات بثلاث درجات)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-1--music--spec-paper-1",
        "title": "التربية الموسيقية — الصف الأول الإعدادي — ورقة تدريبية (امتحان المادة شفوي وعملي)",
        "subject": "التربية الموسيقية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — التربية الموسيقية للصفين الأول والثاني الإعدادي (Music_edu_prep_all.pdf، ص٦): ٣٠ درجة، والسؤال الواحد ١٠ درجات (جزءان × ٥). وامتحان المادة **شفوي وعملي**: السؤال الأول نظري يُطرح شفويًّا (تذوق وتاريخ + عزف)، والثاني والثالث عملي تطبيقي (تمرين إيقاعي وصولفائي، غناء وأداء حركي). الورقة دي **ورقة تدريبية** على محتوى المقرر، مش ورقة امتحان تحريري، ومفيش زمن مطبوع في المواصفة.",
        "sections": [
            {
                "title": "السؤال الأول: أ. التذوق والتاريخ الموسيقي (شفوي) ٥ درجات + ب. العزف ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: تمرين إيقاعي ٥ درجات + تمرين صولفائي ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثالث: غناء سلم أو نشيد ٥ درجات + أداء تمرين حركي ٥ درجات",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 5,
        "estimateMinutes": 60
    },
    {
        "id": "prep-1--science--spec-paper-1",
        "title": "العلوم — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "العلوم",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Science_Prep1_T1.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات العلوم لأولى إعدادي (ص٧): أربعة أسئلة كل منها ٦ درجات = ٢٤ درجة، وكل سؤال: أ) مفردتان موضوعيتان + ب) أربع مفردات مقالية، والزمن ساعتان كما في الجدول. أُعيد بناء المفردات على كتاب الطالب الفعلي (العلوم — الصف الأول الإعدادي — الفصل الدراسي الأول) بعد العثور عليه على سيرفر الوزارة، وتوزعت على الوحدات الأربع: المادة (تركيب الذرة، الجدول الدوري، المادة وخصائصها، الروابط الكيميائية)، ومجالات القوى (الكهربية، المغناطيسية، الجاذبية)، والكائنات الحية (الخلايا، الصفات العامة، الميكروبات)، ونظام (الأرض - الشمس - القمر) (الأرض والنظام الشمسي، كسوف القمر). وكل سؤال في why يذكر الوحدة والدرس ورقم الصفحة من فهرس الكتاب المطبوع، ومستواه وموضعه في جدول المواصفة. الإصدار السابق من هذه الورقة كان مستندًا إلى نواتج التعلم فقط لأن الكتاب لم يكن معروفًا، وقد استُبدل بالكامل.",
        "sections": [
            {
                "title": "السؤال الأول (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 8,
        "estimateMinutes": 170
    },
    {
        "id": "prep-1--social-studies--spec-paper-1",
        "title": "الدراسات الاجتماعية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الدراسات الاجتماعية للصف الأول الإعدادي (ص٤): أربعة أسئلة، موضوعي (اختيار من متعدد) ٣٠٪ ومقالي قصير ٧٠٪، والمجموع ٣٠ درجة، ووُضع كل سؤال في وحدة من الوحدات الأربع بدرجاتها المطبوعة: الأولى ٨، الثانية ٧، الثالثة ١٠، الرابعة ٥. والمستويات كما في الجدول: التذكر والفهم ٣٥٪ (١١ درجة)، التطبيق والمهارة ٣٠٪ (٨ درجات)، مستويات عليا ٣٥٪ (١١ درجة). والمحتوى مبني على وحدات المنهج ودروسه الاثني عشر كما هي مطبوعة في الجدول (إفريقيا: الموقع والكشوف ومظاهر السطح ونهر النيل، الدولة القديمة والوسطى والحديثة، نظم الغابات والحشائش والصحاري والنظم المائية، انتشار الإسلام ودور مصر الحضاري)، وكل سؤال في why يذكر الوحدة والدرس والمستوى. الزمن غير مذكور في هذا الجدول فتُرك null ولم يُخترع، والملاحظة المطبوعة تنص أن الامتحان في صورة بوكليت مع ترك مسافات للإجابة. ولا يوجد كتاب طالب للدراسات الاجتماعية للصف الأول الإعدادي على سيرفر الوزارة (جُرِّبت صيغ الأسماء المعتادة في جذري ٢٠٢٦ و٢٠٢٦/٢٠٢٧ وكلها ٤٠٤)، فلم تُذكر أرقام صفحات كتاب. أُعيد ربط استشهادات كل المفردات بكتاب الطالب الفعلي (الدراسات الاجتماعية — أولى إعدادي — ت١، المنشور على سيرفر الوزارة) بعد العثور عليه: الوحدة والدورس وأرقام الصفحات من فهرس الكتاب المطبوع (ص٨، ١٤، ٢٠، ٣٠، ٣٦، ٤٢، ٥٣، ٦٠، ٦٨، ٨٠، ٨٨). والمفردة (٨) كانت عن أثر المناخ على توزيع السكان، وهي ليست في دروس الوحدة الأولى، فاستُبدلت بمفردة من درس نهر النيل والحضارات القديمة. | سؤال واحد (رقم ٥، الكشوف الجغرافية الأوروبية) مش تابع لأي درس في بنك soc1p-t1 (دروسه: قارة إفريقيا (الموقع والكشوف الجغرافية)، مظاهر سطح قارة إفريقيا، نهر النيل والحضارات القديمة في إفريقيا) فسيبناه باسم الكتاب.",
        "sections": [
            {
                "title": "الوحدة الأولى: الملامح الطبيعية لقارة إفريقيا وحضاراتها القديمة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الوحدة الثانية: الحضارة المصرية القديمة وعلاقتها بحضارات إفريقيا (٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثالثة: النظم البيئية في قارة إفريقيا (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "الوحدة الرابعة: علاقة مصر بإفريقيا خلال العصور الوسطى (٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 9,
        "estimateMinutes": 180
    },
    {
        "id": "sec-1--english-2--spec-paper-1",
        "title": "English (Second Foreign Language) - First Year Secondary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper, not issued by the ministry. The First Year Secondary table for English as a second foreign language prints: 30 marks, one hour and a half (90 minutes). A. Vocabulary and Structure 15: ten multiple-choice questions with four options, five vocabulary and five structure, half a mark each (5); a short text of 80-90 words with five deleted words and a box of five words, one mark for each gap (5); five sentences to complete with the correct form of the word in brackets, one mark each (5). B. Reading 10: one text of 80-90 words with five multiple-choice questions (5) and one text of 80-90 words with five open-ended questions (5); each set tests the main idea once, specific details three times and inference once, as the table requires. C. Writing 5: one paragraph of eight sentences (two marks for relevance, one for vocabulary, two for writing conventions). 15+10+5 = 30, checked section by section. Question count, 31: 10 + 5 + 5 + 5 + 5 + 1. The table does not print the word booklet. TWO PRINTED INCONSISTENCIES, recorded and not corrected: the table numbers the reading items «5» before «4», so I kept the ministry order of the components and numbered the items 1-31 in paper order; and the reading section prints 10 marks although each of its two questions carries 5. SOURCES: every vocabulary, structure and writing item comes from the Term 1 student book (Units 1-3) and names its page: p.8 (greetings, introductions), p.10 (verb to be: am/is/are), p.20 (daily routine words: breakfast, brush, routine), p.22 (Present Simple affirmative and negative), p.37 (Unit 3 words: proud, honest, project, student; Do/Does questions), p.42 (Present Simple questions), p.4 (healthy habits: exercise, water, sleep). READING TEXTS: the general rules printed with this specification say the reading text must NOT be taken from the course book, so both texts are unseen texts written for this paper, 83 and 81 words, using the vocabulary of Units 1-3. No book page is claimed for them. The model answers to the gap, form, reading and writing items are mine.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 15
            },
            {
                "title": "B. Reading",
                "marks": 10
            },
            {
                "title": "C. Writing",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 10,
        "estimateMinutes": 180
    },
    {
        "id": "sec-1--french-1--spec-paper-1",
        "title": "Français (première langue étrangère) - Première année secondaire - Premier semestre - Épreuve modèle selon le tableau de spécification",
        "subject": "اللغة الفرنسية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle, non officielle. Le tableau de la 1ère année secondaire, langue française 1ère langue, imprime : 30 points, durée 2h½ (150 minutes). Q1 A) Compréhension écrite : un texte non vu d'environ 20 lignes suivi de 9 questions, en trois parties : 6 Q.C.M. à 4 choix (6 points), 2 questions de synonymes en Q.C.M. (2 points), 2 questions d'antonymes en Q.C.M. (2 points). Q1 B) Vocabulaire : 5 Q.C.M. à 4 choix sur des mots du manuel (5 points). Total de la question 1 : 15 points (50 %). Q2 Exercices de langue : 6 Q.C.M. à 4 choix (6 points, 20 %). Q3 Lecture suivie : un passage du roman « Deux ans de vacances » suivi de deux questions ouvertes, une simple et une en deux parties (1,5 + 1,5 = 3 points, 10 %). Q5 Expression : une production de 80 à 100 mots (6 points : 4 au contenu, 2 à la langue, 20 %). 15+6+3+6 = 30, vérifié section par section ; nombre d'items, 24 : 10 + 5 + 6 + 2 + 1. Le tableau n'imprime pas le mot « booklet ». TROIS INCOHÉRENCES IMPRIMÉES, enregistrées et non corrigées : le tableau annonce « un texte suivi de 9 questions » mais ses trois parties donnent 6 + 2 + 2 = 10 items, et j'ai suivi les points (10 items, 10 points) qui, eux, totalisent bien 30 ; le tableau passe de « Question no 3 » à « Question no 5 » sans question 4 ; et le barème de l'expression (4 + 2) est imprimé avec des fourchettes de mots et d'erreurs qui ne changent pas le total de 6. SOURCES : chaque item de vocabulaire, de langue et d'expression vient du manuel « Nouveau Champion 1 » (Livre de l'élève, 1ère année secondaire, 2026-2027) et cite sa page : p.10 (lexique du forum : tourisme de masse), p.12 (l'imparfait et le passé composé), p.28 (lexique de l'écotourisme : écotourisme, recycler, respect de l'environnement), p.29 (l'obligation et l'interdiction : il faut / on doit / on ne doit pas), p.36 (lexique du voyage de demain : énergies propres, tourisme durable), p.37 (le futur simple et l'expression du but), p.51 (le comparatif et le superlatif). TEXTE DE COMPRÉHENSION : les règles générales imprimées avec ce tableau interdisent de prendre le texte dans le manuel, donc le texte sur Siwa est un texte non vu écrit pour cette épreuve (environ 170 mots, lexique des unités 1 et 2) ; aucune page du manuel ne lui est attribuée. LECTURE SUIVIE : passage du roman « Deux ans de vacances » (Jules Verne), livret de lecture de la 1ère année secondaire, page imprimée 8, chapitre I ; le texte est reproduit tel qu'il est imprimé, sans les astérisques de renvoi au vocabulaire. Les corrigés des questions ouvertes et de l'expression sont de moi.",
        "sections": [
            {
                "title": "A. Compréhension écrite et vocabulaire",
                "marks": 15
            },
            {
                "title": "B. Exercices de langue",
                "marks": 6
            },
            {
                "title": "C. Lecture suivie",
                "marks": 3
            },
            {
                "title": "D. Expression écrite",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 21,
        "estimateMinutes": 60
    },
    {
        "id": "sec-1--french-2--spec-paper-1",
        "title": "Français (deuxième langue étrangère) - Première année secondaire - Premier semestre - Épreuve modèle selon le tableau de spécification",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle, non officielle. Le tableau de la 1ère année secondaire, français 2ème langue, imprime : 30 points, durée 1h½ (90 minutes). Q1 Compréhension écrite 12 : deux documents non vus de 70 à 80 mots, pas un dialogue ; A) un document écrit suivi de 4 questions ouvertes introduites par des mots interrogatifs simples (4 × 2 = 8 points) ; B) un document écrit suivi de 4 Q.C.M. à 4 choix (4 × 1 = 4 points). Q2 Situations : 5 Q.C.M. à 4 choix sur la vie quotidienne (5 points). Q3 Grammaire : 6 Q.C.M. à 4 choix (6 points). Q4 Production écrite 7 : A) répondre par deux phrases complètes à un e-mail qui contient deux questions (3 points : 2 au contenu, 1 à la langue) ; B) rédiger un texte de 20 à 25 mots à partir de deux éléments donnés (4 points : 2 au contenu, 1 aux éléments, 1 à la langue). 12+5+6+3+4 = 30, vérifié section par section ; nombre d'items, 21 : 4 + 4 + 5 + 6 + 1 + 1. Les pourcentages imprimés (40 + 16 + 20 + 10 + 14) font bien 100 %. Le tableau n'imprime pas le mot « booklet ». SOURCES : chaque item de situation, de grammaire et de production vient du manuel « Club@dos Plus 1 » (Livre de l'élève, 1ère année secondaire, Difusión/EMDL) et cite sa page : p.14 (le verbe être), p.18 (les nombres et les couleurs), p.28 (les verbes en -er au présent), p.37 (les articles définis), p.46 (les adjectifs possessifs), p.59 (la négation ne… pas), p.36 (Aide-Mémoire : saluer, dire l'âge, dire la date d'anniversaire, exprimer ses goûts). DOCUMENTS : les deux documents de compréhension écrite sont des documents non vus écrits pour cette épreuve (72 et 73 mots) ; aucune page du manuel ne leur est attribuée. Les corrigés des questions ouvertes et de la production écrite sont de moi.",
        "sections": [
            {
                "title": "A. Compréhension écrite",
                "marks": 12
            },
            {
                "title": "B. Situations",
                "marks": 5
            },
            {
                "title": "C. Grammaire",
                "marks": 6
            },
            {
                "title": "D. Production écrite",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--italian--spec-paper-1",
        "title": "Italiano (lingua straniera seconda) - Primo anno secondario - Primo semestre - Prova modello secondo il tableau di specificazione",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_sec_1_2.pdf",
        "skipped": null,
        "note": "Prova modello, non ufficiale. Il tableau del primo anno secondario per l'italiano lingua seconda stampa: 30 punti, durata 1.30 ore (90 minuti), programma: Progetto italiano Junior 1, unità 1-3. I. Comprensione della lettura 12: due testi non visti di 80 parole al massimo (e-mail, post, ecc.); il primo testo è seguito da 4 domande a scelta multipla fra quattro risposte (4 × 1 = 4 punti), il secondo da 4 domande aperte (4 × 2 = 8 punti). II. Situazioni quotidiane 5: 5 situazioni con una domanda a scelta fra quattro risposte (5 × 1 = 5 punti). III. Grammatica 6: 6 frasi a scelta multipla fra quattro risposte (6 × 1 = 6 punti). IV. Produzione scritta 7: a) rispondere a un'e-mail che comprende due domande con una frase completa (3 punti); b) scrivere un tema di 20-25 parole usando gli elementi dati (4 punti). 12+5+6+3+4 = 30, verificato sezione per sezione; numero di item, 21: 4 + 4 + 5 + 6 + 1 + 1. Le percentuali stampate (40 + 16 + 20 + 10 + 14) fanno 100 %. Il tableau non stampa la parola « booklet ». UN'INCOERENZA STAMPATA, registrata e non corretta: il tableau dice « scrivi un tema da 20 a 25 parole usando tre elementi dati » e poi, nella stessa riga e nei criteri di correzione, « usando i due elementi dati » con ½ punto per ogni elemento; ho seguito i due elementi e i criteri di correzione. FONTI: ogni item di situazione, grammatica e produzione viene dal libro « Progetto italiano Junior 1 » (libro di classe e quaderno degli esercizi, Edilingua) e cita la sua pagina: p.11 (saluti, nazionalità, il verbo essere), p.13 (l'articolo determinativo), p.15 (il verbo avere, chiamarsi, nome ed età), p.20 (fare conoscenza: « Sei nuova, no? »), p.22 (il presente indicativo regolare delle tre coniugazioni), pp.19-24 (unità 3: la scuola e i compagni). TESTI: i due testi di comprensione sono testi non visti scritti per questa prova (64 e 70 parole); nessuna pagina del libro è attribuita a loro. I corrigendi delle domande aperte e della produzione scritta sono miei.",
        "sections": [
            {
                "title": "A. Comprensione della lettura",
                "marks": 12
            },
            {
                "title": "B. Situazioni quotidiane",
                "marks": 5
            },
            {
                "title": "C. Grammatica",
                "marks": 6
            },
            {
                "title": "D. Produzione scritta",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--english--spec-paper-1",
        "title": "English (First Foreign Language) - First Year Secondary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper, not issued by the ministry. The First Year Secondary table prints: 30 marks, 2 hours and a half (150 minutes). A. Vocabulary and Structure 8: two multiple-response questions with five options each, half a mark for each correct option (1 + 1 = 2), plus twelve multiple-choice questions at half a mark each (6), of which 6 vocabulary, 4 structure and 2 writing skills. B. Reading 7: an unseen passage of 200-220 words with seven multiple-choice questions at one mark each. C. Translation 4: English into Arabic 2 and Arabic into English 2. D. Novel 3: three open-ended questions at one mark each. E. Writing 8: three rewriting items at one mark each (3) and one writing task of 120-150 words (5). 8+7+4+3+8 = 30, checked section by section. Question count, 30: 2 + 12 + 7 + 2 + 3 + 3 + 1. The table does not print the word booklet. SOURCES: every vocabulary and structure item, and every writing-skills item, comes from the Term 1 student book (Units 1-3) and names its page: p.12 and p.13 (Unit 1 reading and vocabulary), p.17 (past simple and past continuous), p.22 (essay structure, thesis statement, topic sentence), p.31 (modal verbs), p.38 (Unit 3 vocabulary), p.42 (conditionals), p.99-100 (the novel section: The Old Man and the Sea). READING PASSAGE: the general rules printed with this specification say the reading passage must NOT be taken from the course book, so this one is an unseen text written for this paper, about 210 words, using the vocabulary of Units 1-3 (heritage, volunteers, labels, honest). It is not a book text and no book page is claimed for it. The model answers to the translation, novel, rewriting and writing items are mine.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 8
            },
            {
                "title": "B. Reading",
                "marks": 7
            },
            {
                "title": "C. Translation",
                "marks": 4
            },
            {
                "title": "D. The Novel",
                "marks": 3
            },
            {
                "title": "E. Writing",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 120
    },
    {
        "id": "sec-1--spanish--spec-paper-1",
        "title": "Español (lengua extranjera segunda) - Primer año secundario - Primer semestre - Examen modelo según el tableau de especificaciones",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modelo, no oficial. El tableau del primer año secundario, español lengua segunda, imprime: 30 puntos, hora y media (90 minutos), manual ¿Vale? Volumen 1, unidades 1-3. I. Comprensión de lectura 12: dos textos no vistos de 80 palabras como máximo (el primero un correo electrónico, el segundo un anuncio); el texto 1 con 4 preguntas de opción múltiple (4 × 1 = 4 puntos) y el texto 2 con 4 preguntas abiertas con partículas interrogativas (4 × 2 = 8 puntos). II. Situaciones cotidianas 5 (5 × 1 = 5 puntos). III. Gramática 6 (6 × 1 = 6 puntos). IV. Expresión escrita 7: a) responder con frases completas a dos preguntas de un correo (3 puntos); b) escribir de 20 a 25 palabras usando los dos elementos entre paréntesis (4 puntos). 12+5+6+3+4 = 30, comprobado sección por sección; número de ítems, 21: 4 + 4 + 5 + 6 + 1 + 1. Los porcentajes impresos (40 + 16 + 20 + 10 + 14) suman 100 %. El tableau no imprime la palabra «booklet». UNA INCOHERENCIA IMPRESA, registrada y no corregida: en los criterios de corrección de la expresión escrita b), la estructura gramatical y ortográfica vale «un punto» en el título pero la tabla pone «De 0-3 errores: 2 punto» cuando el máximo del apartado es 1 punto; he respetado el total de 4 puntos. FUENTES: cada ítem de situación, gramática y expresión viene del manual «¿Vale? Volumen 1» (Instituto Cervantes de El Cairo, Ministerio de Educación, curso primero) y cita la unidad y la actividad impresas: Unidad 1, actividad 19 («¿Cómo te llamas?», «¿Y de apellido?», «¿Cuántos años tienes?»), Unidad 1, actividad 21 («Mira cómo saludamos los españoles»: «Buenos días», «Hola, ¿qué tal?»), y los contenidos gramaticales de la Unidad 1 impresos en su página de contenidos (ser, presente regular, interrogativos dónde/cómo, numerales cardinales). AVISO IMPORTANTE SOBRE LAS PÁGINAS: el ejemplar del manual en la biblioteca del ministerio es un escaneo sin números de página legibles (ni al pie ni en la cabecera), así que ningún ítem cita un número de página inventado; cada uno cita la unidad y la actividad, que es la referencia impresa que el escaneo sí permite verificar. TEXTOS: los dos textos de comprensión son textos no vistos escritos para este examen (68 y 73 palabras); no se les atribuye ninguna página del manual. Las soluciones de las preguntas abiertas y de la expresión escrita son mías.",
        "sections": [
            {
                "title": "A. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "B. Situaciones cotidianas",
                "marks": 5
            },
            {
                "title": "C. Gramática",
                "marks": 6
            },
            {
                "title": "D. Expresión escrita",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "primary-6--science--spec-paper-1",
        "title": "العلوم — الصف السادس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "العلوم",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prim_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Science_Primary6_T1.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًا من جدول مواصفات العلوم للصف السادس الابتدائي (ص٨): أربعة أسئلة كل منها ٥ درجات، وكل سؤال: أ) مفردة/مفردتان موضوعيتان + ب) مقال قصير (٤ أو ٣ مفردات)، فالمجموع ٢٠ مفردة (٦ موضوعية و١٤ مقالية) بـ٢٠ درجة، وتوزيع المستويات كما في الجدول: فهم ١٠ (٥٠٪)، تطبيق ٨ (٤٠٪)، مستويات عليا ٢ (١٠٪) — ولا يوجد مستوى تذكر في هذا الجدول. الزمن: الجدول لا يذكر زمن الورقة، لكن صف «درجة الامتحان التحريري» يبني عليها معامل ٣، والزمن المطبوع في مواصفات المرحلة الابتدائية ساعتان، فذُكر ساعتان. المفردات مربوطة بكتاب الطالب الفعلي (العلوم — الصف السادس الابتدائي — ت١) عبر فصوله العشرة: شروط الاحتراق، التنفس، الهضم، الدورة الدموية والإخراج، البناء الضوئي، انتقال الماء في النبات، السلسلة الغذائية، السلاسل الغذائية في مصر، خصائص المحاليل، تفاعل المحاليل مع الفلزات. وكل سؤال في why يذكر الفصل ورقم الصفحة من فهرس الكتاب ومستواه وموضعه في الجدول. الأسئلة المقالية مصحوبة بإجابة نموذجية، وتُقبل الإجابات الصحيحة المكافئة.",
        "sections": [
            {
                "title": "السؤال الأول (٥ درجات): أ) موضوعي (مفردة) + ب) مقال قصير (أربع مفردات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني (٥ درجات): أ) موضوعي (مفردة) + ب) مقال قصير (أربع مفردات)",
                "marks": 5
            },
            {
                "title": "السؤال الثالث (٥ درجات): أ) موضوعي (مفردتان) + ب) مقال قصير (ثلاث مفردات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع (٥ درجات): أ) موضوعي (مفردتان) + ب) مقال قصير (ثلاث مفردات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 6,
        "estimateMinutes": 150
    },
    {
        "id": "sec-1--german-2--spec-paper-1",
        "title": "Deutsch (zweite Fremdsprache) - 1. Klasse Sekundarstufe - 1. Halbjahr - Modellprüfung nach der Prüfungsspezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Modellprüfung, nicht offiziell. Die Spezifikation für die 1. Klasse Sekundarstufe, Deutsch als zweite Fremdsprache, druckt: 30 Punkte, eineinhalb Stunden (90 Minuten), Stoff: Schritte international A1/1, Lektionen 1-2. I. Texterfassung 12: zwei Texte mit nicht mehr als 80 Wörtern; Text 1 mit 4 MC-Fragen (4 × 1 = 4 Punkte), Text 2 mit 4 vielfältigen Fragen (4 × 2 = 8 Punkte). II. Alltagssituationen 5 (5 × 1 = 5 Punkte). III. Grammatik 6 (6 × 1 = 6 Punkte). IV. Schriftlicher Ausdruck 7: A) Antwort auf eine kurze E-Mail mit zwei W-Fragen in zwei ganzen Sätzen (3 Punkte); B) 20-25 Wörter zu einem Thema mit zwei Inhaltspunkten (4 Punkte). 12+5+6+3+4 = 30, abschnittsweise geprüft; Zahl der Items, 21: 4 + 4 + 5 + 6 + 1 + 1. Die gedruckten Prozentsätze (40 + 16 + 20 + 10 + 14) ergeben 100 %. Die Spezifikation druckt das Wort «booklet» nicht. EINE GEDRUCKTE INKOHÄRENZ, festgehalten und nicht korrigiert: die Überschrift von Abschnitt II lautet «Wähle die zwei richtigen Antworten aus!», die Beschreibung darunter verlangt aber 5 MC-Fragen mit je einer richtigen Antwort; ich habe die Beschreibung und die Punkte (5 × 1) befolgt. QUELLEN: jeder Item der Alltagssituationen, der Grammatik und des schriftlichen Ausdrucks stammt aus dem Kursbuch «Schritte international A1/1» (Schulbuchausgabe Ägypten) und nennt seine gedruckte Seite: S.15 (Grammatik: W-Frage und Aussage, Konjugation von kommen / heißen / sprechen / sein, Präposition «aus», und die «Wichtigen Wendungen»: Begrüßung, Abschied, nach dem Namen fragen), S.24 (Lektion 2: «Er ist verheiratet. Er hat zwei Kinder»), S.25 (Lektion 2: «Wichtige Wendungen» – Befinden, andere vorstellen, nach Adresse und Telefonnummer fragen, nach Kindern fragen), S.8-15 (Lektion 1: Name, Herkunft, Sprachen), S.18-25 (Lektion 2: Familie und Freunde). TEXTE: beide Texte der Texterfassung sind nicht gesehene Texte, für diese Prüfung geschrieben (57 und 59 Wörter); ihnen wird keine Kursbuchseite zugeordnet. DAS KURSBUCH IST EIN REINER SCAN: die Seitenzahlen sind im Scan lesbar (z. B. «acht 8 LEKTION 1», «fünfundzwanzig 25 LEKTION 2»), der Text wurde mit deutscher OCR bei 300 dpi gelesen. Die Lösungen der offenen Fragen und des schriftlichen Ausdrucks sind von mir.",
        "sections": [
            {
                "title": "A. Texterfassung",
                "marks": 12
            },
            {
                "title": "B. Alltagssituationen",
                "marks": 5
            },
            {
                "title": "C. Grammatik",
                "marks": 6
            },
            {
                "title": "D. Schriftlicher Ausdruck",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "primary-6--social-studies--spec-paper-1",
        "title": "الدراسات الاجتماعية — الصف السادس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الدراسات الاجتماعية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prim_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Social_Studies_Primary6_T1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من مواصفات الدراسات الاجتماعية للسادس الابتدائي (جدول ص٦ + ضوابط ص٣): أربعة أسئلة يجيب عنها الطالب جميعًا (٨+٧+٨+٧ = ٣٠ درجة)، وكل سؤال (أ) موضوعي و(ب) مقال، والزمن المطبوع في الضوابط ساعة ونصف. وتوزيع الدرجات على الوحدات كما في الجدول: الوحدة الأولى ١١، الثانية ١٠، الثالثة ٩، وتوزيع المستويات كما في صف المجاميع: تذكر ٤ (١٥٪)، فهم ١٢ (٤٠٪)، تطبيق ١٠ (٣٠٪)، مستويات عليا ٤ (١٥٪). وفي الورقة مفردة لقياس مهارة قراءة الخريطة كما تشترط الضوابط. المفردات مربوطة بكتاب الطالب الفعلي (الدراسات الاجتماعية — العالم العربي... وطن يجمعنا — السادس الابتدائي — ت١) بدروس وحداته الثلاث وأرقام صفحات الفهرس. ملاحظة: جدول المواصفة يذكر للوحدة الثالثة خمسة دروس منها «التجارة في وطننا العربي»، وكتاب الطالب في هذا الفصل فيه أربعة دروس للوحدة نفسها، فبُنيت المفردات على دروس الكتاب المطبوعة وأرقام صفحاته.",
        "sections": [
            {
                "title": "السؤال الأول (٨ درجات): أ) موضوعي (٤ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (٧ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 7
            },
            {
                "title": "السؤال الثالث (٨ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٥ مفردات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع (٧ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 13,
        "estimateMinutes": 180
    },
    {
        "id": "primary-6--math--spec-paper-1",
        "title": "الرياضيات — الصف السادس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prim_1_2_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Math_Primary6_T1.pdf",
        "skipped": null,
        "note": "الكراسة على جدول المواصفات الرسمي (ص١٨): مجموعتان — ٩ مفردات اختيار من متعدد بدرجة لكل مفردة، و٧ مفردات مقالية بثلاث درجات لكل مفردة، فالمجموع ٣٠ درجة، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠ كما هو مطبوع في الضوابط. وتوزيع المجالات كما في الجدول: الحس العددي والعمليات ٩، الجبر ١٢، الإحصاء وتحليل البيانات ٩. ومستويات التفكير: التذكر ٤، التبرير البسيط ١٩، التبرير الممتد والمركب ٧. ملاحظة على التوزيع: الجدول يطبع للتذكر ٤ وللتبرير البسيط ٢٠ وللممتد ٦، لكن خلايا مجال الجبر فيه (٢ / ٨ / ٢) لا يمكن تحقيقها حسابيًا بمفردات درجاتها ١ و٣ فقط، فأقرب توزيع ممكن هو ٢ / ٧ / ٣، ومن ثم جاء إجمالي التبرير البسيط ١٩ والممتد ٧ مع الالتزام بإجمالي ٣٠ درجة وبتوزيع المجالات كما هو. الزمن: لم يُطبع زمن في جدول الرياضيات، فاعتُمد ٩٠ دقيقة قياسًا على بقية مواد الصف السادس المطبوعة (ساعة ونصف). المفردات مربوطة بوحدات كتاب الطالب الفعلي (Math Techbook — السادس الابتدائي — ت١): قابلية القسمة والعوامل والمضاعفات، الأعداد النسبية وخط الأعداد، المقادير الجبرية، ترتيب العمليات والأسس، المتغيرات التابعة والمستقلة، مقاييس النزعة المركزية والانتشار.",
        "sections": [
            {
                "title": "المجموعة الأولى: مفردات اختيار من متعدد (٩ مفردات × درجة واحدة = ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: مفردات مقالية (٧ مفردات × ٣ درجات = ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 85
    },
    {
        "id": "primary-6--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف السادس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Primary/Primary6/Term1/StudentBook/islamic_prim6_tr1.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًا من جدول المواصفات (ص٧): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في الجدول: العقائد ٣ بنود/٥ درجات، القرآن الكريم ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، السير والشخصيات ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة، فهم ٥ بنود/٩ درجات، تطبيق ٣ بنود/٤ درجات، مستويات عليا بندان/درجتان. وأنواع البنود كما في الجدول: ٩ بنود موضوعية و١١ بندًا مقاليًا، ودرجات المقالي ١ أو ٢ أو ٣ كما هو مطبوع. كل بند مربوط بدرس من كتاب الطالب الفعلي (التربية الدينية الإسلامية — السادس الابتدائي — ت١) وبالصفحة المطبوعة في فهرسه، ودروسه هي: الإيمان باليوم الآخر، سورة المعارج، أحكام الاستعاذة والبسملة، الحج، غزوة حنين، أبو هريرة، الرفق بالحيوان، الإيمان بالبعث والنشور، سورة الحاقة، أحكام الميم الساكنة، أركان الحج، حصار الطائف، الإمام أبو حنيفة، الاجتهاد في العلم، الإيمان بالحساب والجزاء، سورة القلم، آداب الحج، غزوة تبوك، الإمام مالك بن أنس، التقوى.",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — القرآن الكريم (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — السير والشخصيات (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "primary-6--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف السادس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/Christian_Education_Primary6_T1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفات الرسمي (ص٩): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في الجدول: العقائد ٣ بنود/٥ درجات، المحفوظات ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، شخصيات كتابية وتاريخية ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة، فهم ٥ بنود/٩ درجات، تطبيق ٣ بنود/٤ درجات، مستويات عليا بندان/درجتان. وأنواع البنود كما في الجدول: ٩ بنود موضوعية و١١ بندًا مقاليًا، ودرجات المقالي ١ أو ٢ أو ٣ كما هو مطبوع. كل بند مربوط بدرس من كتاب الطالب الفعلي (التربية الدينية المسيحية — السادس الابتدائي — ت١) وبالصفحة المطبوعة في فهرسه، ودروسه: الله واحد مثلث الأقانيم، متى ٥: ٤٢-٤٨، قوة الصلاة والصوم، حياة اليشع النبي، القديس مارمرقس الرسول، الرفق بالحيوان — حمار بلعام، وحدة الكتاب المقدس، مت ٦: ٤-٨، كيف نطلب في صلاتنا — عرس قانا الجليل، حياة إرميا النبي، سمعان الشيخ، الاجتهاد في العلم — ديديموس، التوبة، إشعياء النبي، الأخوة — لعازر ومريم ومرثا، التقوى — الأنبا بيشوي.",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — المحفوظات (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — شخصيات كتابية وتاريخية (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "sec-2--spanish-2--spec-paper-1",
        "title": "Español (lengua extranjera segunda) - Segundo año secundario - Primer semestre - Examen modelo según el tableau de especificaciones",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modelo, no oficial. El tableau del segundo año secundario, español lengua segunda, imprime: 30 puntos, hora y media (90 minutos), manual ¿Vale? Volumen 2, unidades 7-10 en el primer semestre, y que en la comprensión de lectura se leen dos textos no vistos de 90 palabras como máximo: el primero un correo electrónico, el segundo un anuncio «o cualquier tipo de los textos estudiados en el libro escolar», con no más de 3 palabras nuevas. I. Comprensión de lectura 12 (texto 1: 4 preguntas de opción múltiple, 4x1 = 4; texto 2: 4 preguntas abiertas, 4x2 = 8). II. Situaciones cotidianas 5 (5x1). III. Gramática 6 (6x1). IV. Expresión escrita 7 (a: 3, b: 4). 12+5+6+7 = 30, comprobado sección por sección. Número de ítems: 4+4+5+6+2 = 21. El tableau no imprime la palabra «booklet». LOS DOS TEXTOS: escritos para el examen, como el tableau pide («textos no vistos»), sobre los tipos de texto estudiados en el libro: el primero adapta el texto de la dieta mediterránea de la Unidad 8, el segundo adapta el programa de viaje de la Unidad 10 (libro, p.55). Longitud: 79 y 72 palabras, dentro del máximo de 90. Las preguntas se contestan solo con lo que dice el texto. Las secciones B, C y D citan la unidad y sus contenidos impresos del manual. Las soluciones de las preguntas abiertas y de la expresión escrita son mías.",
        "sections": [
            {
                "title": "A. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "B. Situaciones cotidianas",
                "marks": 5
            },
            {
                "title": "C. Gramática",
                "marks": 6
            },
            {
                "title": "D. Expresión escrita",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "prep-2--italian--spec-paper-1",
        "title": "Italiano (lingua straniera seconda) - Seconda preparatoria - Primo semestre - Prova modello secondo il tableau di specificazione",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_Prep_all.pdf",
        "skipped": null,
        "note": "Prova modello, non ufficiale. Il tableau della seconda preparatoria, italiano lingua seconda, stampa: 30 punti, durata 1.30 ore (90 minuti), libro «Finestre sull'Italia 1». 1. Comprensione 12: un testo seguito da 6 domande diverse, 3 a scelta multipla fra quattro risposte (3 × 2 = 6 punti) e 3 domande con risposta sì o no (3 × 2 = 6 punti). 2. Grammatica 6: A) 3 frasi a scelta multipla (3 × 1 = 3 punti); B) 3 frasi da completare con la coniugazione giusta del verbo o con l'aggettivo possessivo (3 × 1 = 3 punti). 3. Riordinamento 6: 3 frasi con parole disordinate da rimettere in ordine (3 × 2 = 6 punti). 4. Completare 6: un dialogo con 3 frasi da completare con la domanda o con la risposta (3 × 2 = 6 punti). 12+6+6+6 = 30, verificato sezione per sezione; numero di item, 18: 6 + 6 + 3 + 3. Il tableau non stampa la parola « booklet ». UN'INCOERENZA STAMPATA, registrata e non corretta: il tableau indica il libro « Finestre sull'Italia 1 (.................. unità) » lasciando vuoto il numero delle unità del primo semestre; gli obiettivi elencati nello stesso tableau (pronomi soggetto, presente regolare, articoli, numeri 40-80, corpo umano, animali domestici, giorni e mesi, possessivi, preposizioni articolate, verbi riflessivi, dovere) corrispondono alle unità 1-4 del manuale (Tempo libero e interessi, Ti piace lo sport?, Gatto o cane?, A che ora ti svegli?), e su queste è costruita la prova. FONTI: ogni item di grammatica, riordinamento e dialogo viene dal manuale « Finestre sull'Italia 1 » (unità 1-4) e cita l'unità e il contenuto grammaticale impressi nel tableau e nel manuale, non un numero di pagina. TESTO: il testo di comprensione è un testo non visto scritto per questa prova (82 parole), con il lessico delle unità 1-4; non gli è attribuita nessuna pagina del manuale. Le soluzioni delle domande sì/no, del riordinamento, del completamento e del dialogo sono mie.",
        "sections": [
            {
                "title": "1. Comprensione",
                "marks": 12
            },
            {
                "title": "2. Grammatica",
                "marks": 6
            },
            {
                "title": "3. Riordinamento",
                "marks": 6
            },
            {
                "title": "4. Completare il dialogo",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 9,
        "estimateMinutes": 130
    },
    {
        "id": "prep-2--english--spec-paper-1",
        "title": "English (First Foreign Language) - Second Year Preparatory - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/English_language_prep2_t1.pdf",
        "skipped": "قسم القصة (السؤال ٥ — ٣ درجات) غير مضمَّن: الجدول يطلب ثلاثة أسئلة مقالية على القصة المقررة، وكتاب الطالب للصف الثاني الإعدادي الترم الأول (English for Preparatory Schools — Year Two — Term 1) قائمة محتوياته في ص٢ فيها ست وحدات ومراجعتان فقط، ولا قسم قصة فيها، ولا يوجد كتاب قصة لهذا الصف في مكتبة المنصة. فالورقة تحمل ٢٧ من ٣٠ درجة، ولم تُخترع أسئلة قصة.",
        "note": "Model paper, not issued by the ministry. The Second Year Preparatory table prints: 30 marks, two hours. A. Listening 3: a listening text of 60-70 words with three open-ended questions (1 mark each). B. Reading 16: four multiple-choice vocabulary questions (4); an unseen text of 60-70 words with four deletions and a box of five words (4); an unseen text of 90-110 words with two multiple-choice questions at half a mark (1) and four open-ended questions at one mark (4); and the story questions (3). C. Writing 11: four rewriting items with the word in brackets (4); a dialogue of three exchanges with three deletions (3); a text of not less than 100 words (4). 3+16+11 = 30 in the table. THE PAPER CARRIES 27 OF THE 30 IN THE TABLE: the story section (question 5, 3 marks) is left out because the Term 1 student book has no story section at all (its contents page lists six units and two reviews only) and no separate story book for this grade is published in the library; inventing story questions was not an option. See the skipped field. Everything else is complete: 3 + 4 + 4 + 5 + 4 + 3 + 4 = 27, checked section by section; item count 25. SOURCES: the vocabulary and structure items come from the Term 1 student book «English 1» for the second preparatory year (units 1-3: Gen Alpha, My Digital Footprint, Facing Challenges) and cite the unit and the skill list printed in the book's self-reflection pages, because the copy in the library is a scan with no reliable printed page numbers in the extracted text: Unit 1 vocabulary (generation, digital native, trend, emoji, meme, screen time) and the present continuous; Unit 2 vocabulary (privacy, password, digital footprint), prefixes, synonyms and antonyms, and the present simple passive. LISTENING: the table asks for a listening text of 60-70 words; the script (65 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud, since a paper file cannot carry audio. TEXTS: the two reading texts and the dialogue are unseen texts written for this paper (Unit 2 vocabulary, 63 and 98 words); no book page is claimed for them. All model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 13
            },
            {
                "title": "C. Writing",
                "marks": 11
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 25,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--english--spec-paper-1",
        "title": "English (First Foreign Language) - First Year Preparatory - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf",
        "skipped": "The story section (question 5, 3 marks) is not included: the table asks for three open-ended questions on the set story, and no set story for the first preparatory year exists in the 2026/2027 library (the book list for this grade holds only English 1, English 2, Arabic and Japanese student books). The paper therefore carries 27 of the table's 30 marks.",
        "note": "Model paper, not issued by the ministry. The First Year Preparatory table prints: 30 marks, two hours. A. Listening 3: a listening text of 60-70 words with three sentences, each carrying one deletion (1 mark each). B. Reading 16: four multiple-choice vocabulary questions (4); an unseen text of 60-70 words with four deletions and a box of five words (4); an unseen text of 90-110 words with two multiple-choice questions at half a mark (1) and four open-ended questions at one mark (4); and the story questions (3). C. Writing 11: four rewriting items with the word in brackets (4); a dialogue of three exchanges with three deletions (3); a text of not less than 90 words (4, marked on relevance, vocabulary and spelling, punctuation, and grammar). 3+16+11 = 30 in the table. The paper carries all 30 marks: the story questions (3) are included as a separate set of questions that accept any accurate answer from the story the class studied, because no single set story is printed for this grade.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 16
            },
            {
                "title": "C. Writing",
                "marks": 11
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 28,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "primary-6--english--spec-paper-1",
        "title": "English (First Foreign Language) - Sixth Year Primary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Sixth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 70 words followed by four sentences for True/False, half a mark each. B. Reading 11: four multiple-choice questions on vocabulary and structure (2, half a mark each); an unseen text of 60-70 words with four deletions and a box of five words (2, half a mark each); an unseen text of 90-100 words with two multiple-choice questions (1) and three open-ended questions at two marks (6) = 7. C. Writing 17: two sentences with the correct form of the words in brackets (4, two marks each); two scrambled statements of not less than six words (2, one mark each); two statements to punctuate, two missing marks each (4); a text of not less than 60 words using two guiding elements (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+11+17 = 30, checked section by section and against the printed total; item count 24. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary six (English, first term, with the British Council): Unit 1 «Amazing places in Egypt» (present simple; souvenirs, ancient sites, coral reefs, marine life), Unit 2 «Our Nature» (present continuous; weeds, hibiscus, basil, habitat, environment) and Unit 3 «Community Builders» (can / can't - able to; paramedic, architect, water engineer, mechanic, tailor). The book's Scope and Sequence is the printed source of these lists. The copy in the library is an image scan with no reliable page numbers in the extracted text, so the items cite the unit and the printed list instead of a page number. LISTENING: the table asks for a text of about 70 words; the script (68 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (63 and 92 words); no book page is claimed for them, and the table asks for unseen texts here. All model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 11
            },
            {
                "title": "C. Writing",
                "marks": 17
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 3,
        "estimateMinutes": 180
    },
    {
        "id": "primary-5--english--spec-paper-1",
        "title": "English (First Foreign Language) - Fifth Year Primary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Fifth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 60 words followed by four sentences for True/False, half a mark each. B. Reading 11: four multiple-choice questions on vocabulary and structure (2, half a mark each); an unseen text of 50-60 words with four deletions and a box of five words (2, half a mark each); an unseen text of 80-90 words with two multiple-choice questions (1) and three open-ended questions at two marks (6) = 7. C. Writing 17: two sentences with the correct form of the words in brackets (4, two marks each); two scrambled statements of not less than six words (2, one mark each); two statements to punctuate, two missing marks each (4); a text of not less than 40 words using three guiding elements (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+11+17 = 30, checked section by section and against the printed total; item count 24. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary five (English, first term, 113 pages, with a readable text layer). The book's printed Scope and Sequence gives, for Unit 1 «Food, Nature, and Culture», the vocabulary crocodile, hunt, water weeds, insects, trunk, crown, care for, selfish, shade, branch, recipe, flyer and adverbs of frequency as the language in use; for Unit 2 «My Healthy Body», fit, mental health, stressed, lungs, muscles, organ, blood, vessels, oxygen, nutrients and the indefinite articles and quantifiers (some, any); for Unit 3 «When Nature Changes», storm, flood, drought, wildfire, heatwave, safely, peaceful, leaped, pond, well, flies and the past simple. Items are drawn from those printed lists (pages 3-4 of the book). LISTENING: the table asks for a text of about 60 words; the script (59 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (60 and 84 words); the table asks for unseen texts here, so no book page is claimed for them. All model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 11
            },
            {
                "title": "C. Writing",
                "marks": 17
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 3,
        "estimateMinutes": 180
    },
    {
        "id": "primary-5--science--spec-paper-1",
        "title": "العلوم — الصف الخامس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "العلوم",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prim_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Primary/Primary5/Term1/StudentBook/Science_AR_prim5_TR1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفات (ص٦): أربعة أسئلة يجيب عنها الطالب جميعًا، كل سؤال ٥ درجات = (أ) موضوعي + (ب) مقال قصير، فالمجموع ٢٠ درجة في الامتحان التحريري ثم تُضرب في المعامل (٣) = ٦٠ درجة. وعدد المفردات كما في الجدول: ٢٠ مفردة (٦ موضوعية + ١٤ مقالية)، وتوزيعها على الأسئلة: الأول والثاني مفردة موضوعية واحدة و٤ مقالية، والثالث والرابع مفردتان موضوعيتان و٣ مقالية. ومستويات التفكير كما في صف النسب: فهم ٥٠٪ (١٠ درجات)، تطبيق ٤٠٪ (٨ درجات)، مستويات عليا ١٠٪ (درجتان). وتوزيع درجات الفصول كما في صف التوزيع: الأول ٣، الثاني ٢، الثالث ٣، الرابع ٢، الخامس ٢، السادس ٢، السابع ٢، الثامن ٢، التاسع ٢. الزمن: غير مطبوع في جدول العلوم، فاعتُمد ١٢٠ دقيقة (ساعتان) قياسًا على ورقة العلوم للسادس الابتدائي. المفردات مربوطة بفصول كتاب الطالب الفعلي (العلوم — الخامس الابتدائي — ت١) وأرقام صفحاتها في الفهرس: العظام والعضلات، التغيرات في الفصول، شروط الإنبات، شروط النمو، من الزهرة إلى الثمرة، نمو الإنسان والتكاثر، نمو الحيوانات وتكاثرها، تغيرات الطقس، دورة الماء.",
        "sections": [
            {
                "title": "السؤال الأول (٥ درجات): أ) موضوعي (مفردة واحدة بدرجة) + ب) مقال قصير (٤ مفردات، درجة لكل مفردة)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني (٥ درجات): أ) موضوعي (مفردة واحدة بدرجة) + ب) مقال قصير (٤ مفردات، درجة لكل مفردة)",
                "marks": 5
            },
            {
                "title": "السؤال الثالث (٥ درجات): أ) موضوعي (مفردتان بدرجة لكل مفردة) + ب) مقال قصير (٣ مفردات، درجة لكل مفردة)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع (٥ درجات): أ) موضوعي (مفردتان بدرجة لكل مفردة) + ب) مقال قصير (٣ مفردات، درجة لكل مفردة)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 6,
        "estimateMinutes": 150
    },
    {
        "id": "primary-5--social-studies--spec-paper-1",
        "title": "الدراسات الاجتماعية — الصف الخامس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الدراسات الاجتماعية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prim_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/Social_studies_prim5_t1.pdf",
        "skipped": null,
        "note": "الهيكل من ضوابط الورقة المطبوعة (ص٣ من ملف المواصفات): أربعة أسئلة يجيب عنها الطالب جميعًا (٨+٧+٨+٧ = ٣٠ درجة)، وكل سؤال (أ) موضوعي و(ب) مقال، والزمن ساعة ونصف، ومفردة تقيس قراءة الخريطة. وتوزيع الدرجات على الوحدات كما في جدول الخامس (ص٥): الوحدة الأولى ١٢، الثانية ١٠، الثالثة ٨. ومستويات التفكير كما في الجدول: تذكر ٤ (١٥٪)، فهم ١٢ (٤٠٪)، تطبيق ١٠ (٣٠٪)، مستويات عليا ٤ (١٥٪). المفردات مربوطة بدروس كتاب الطالب الفعلي (الدراسات الاجتماعية — الخامس الابتدائي — ت١): موقع مصر الفلكي، مظاهر سطح مصر، مناخ مصر، النباتات الطبيعية والحيوانات البرية، عوامل قيام الحضارة المصرية القديمة، حياة المصري القديم في عصور ما قبل التاريخ وفي العصور التاريخية، مصر في عصري البطالمة والرومان، الثروة المعدنية ومصادر الطاقة، موارد المياه، المشروعات القومية (رؤية مصر للمستقبل). وأرقام صفحات الكتاب لم تُذكر لأن فهرس الكتاب لم يُقرأ بعد؛ الاستشهاد بالوحدة والدرس كما هما في الكتاب.",
        "sections": [
            {
                "title": "السؤال الأول (٨ درجات): أ) موضوعي (٤ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (٧ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 7
            },
            {
                "title": "السؤال الثالث (٨ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٥ مفردات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع (٧ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 13,
        "estimateMinutes": 180
    },
    {
        "id": "primary-5--math--spec-paper-1",
        "title": "الرياضيات — الصف الخامس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prim_1_2_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Primary/Primary5/Term1/StudentBook/Math_AR_prim5_TR1.pdf",
        "skipped": null,
        "note": "الهيكل حرفيًا من ص١٦: مجموعتان من الأسئلة، الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة، والثانية ٧ مفردات مقالية بثلاث درجات لكل مفردة، والمجموع ٣٠ درجة تُصحح ثم تضرب في ٢ لتصبح ٦٠ درجة. المجالان من ص١٥-١٦: الأعداد والعمليات ٢٤ درجة (١٢ مفردة: ٦ اختيار + ٦ مقالية) ووزنه ٨٠٪، والجبر ٦ درجات (٤ مفردات: ٣ اختيار + مقالية واحدة) ووزنه ٢٠٪. ومستويات التفكير كما في الجدول: التذكر ٥ (١٥٪)، التبرير البسيط ١٩ (٦٥٪)، التبرير الممتد والمركب ٦ (٢٠٪). الزمن: المواصفة المطبوعة لا تنص على زمن للورقة، فوُضع ٩٠ دقيقة (ساعة ونصف) ليتساوى مع بقية مواد الصف الخامس؛ ولو ورد زمن رسمي يُعدَّل. كل مفردة مربوطة بوحدة ودرس وصفحة مطبوعة من كتاب الطالب (الرياضيات — الخامس الابتدائي — ت١): الوحدة ١ القيمة المكانية للأعداد العشرية وحسابها (ص٣-٤٠)، الوحدة ٢ العلاقات بين الأعداد (ص٤٤-٦٢)، الوحدة ٣ ضرب الأعداد الصحيحة (ص٦٥-٧٨)، الوحدة ٤ القسمة على أعداد صحيحة (ص٨١-٨٩)، الوحدة ٥ الضرب والقسمة مع الكسور العشرية (ص٩٢-١١٠)، الوحدة ٦ التعبيرات العددية والأنماط (ص١٢١-١٢٧).",
        "sections": [
            {
                "title": "المجموعة الأولى: اختر الإجابة الصحيحة (٩ مفردات × درجة واحدة = ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: إنتاج الإجابة (٧ مفردات × ٣ درجات = ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 85
    },
    {
        "id": "primary-5--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف الخامس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Primary/Primary5/Term1/StudentBook/islamic_prim5_tr1.pdf",
        "skipped": null,
        "note": "الهيكل منقول حرفيًا من جدول المواصفات (ص٦): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في عمود «المجموع» لكل سؤال: العقائد ٣ بنود/٥ درجات، القرآن الكريم ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، السير والشخصيات ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة (٥٠٪)، فهم ٥ بنود/٩ درجات (٣٠٪)، تطبيق ٣ بنود/٤ درجات (١٠٪)، مستويات عليا بندان/درجتان (١٠٪). وأنواع البنود: ٩ بنود موضوعية و١١ بندًا مقاليًا، بدرجات المقالي ١ أو ٢ أو ٣ كما في الجدول. كل بند مربوط بدروس كتاب الطالب الفعلي (التربية الدينية الإسلامية — الخامس الابتدائي — ت١، الوحدة الأولى «الإيمان والسلام»): الإيمان بالكتب السماوية (ص٧)، سورة الإنسان (ص١١)، رمضان شهر الصيام (ص٢٠)، صلح الحديبية وأبو ذر الغفاري (ص٢٤-٣١)، حق الجار (ص٣٢). ملاحظة على الجدول المطبوع: خلايا بعض الأسئلة (الثاني والثالث والرابع والخامس) لا تجمع حسابيًا إلى عمود «المجموع» الخاص بها، فأُخذ بعمود المجموع لكل سؤال وبصف مجاميع المستويات (٢٠ بندًا/٣٠ درجة) لأنهما المتسقان، ووُزّعت درجات البنود ١/٢/٣ داخل كل سؤال بما يحقق مجموع السؤال.",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — القرآن الكريم (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — السير والشخصيات (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "primary-5--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الخامس الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Primary/Primary5/Term1/StudentBook/CHR_Prim5_Tr1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفات (ص٨): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف (كما هو مطبوع)، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في الجدول: العقائد ٣ بنود/٥ درجات، المحفوظات ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، شخصيات كتابية وتاريخية ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة، فهم ٥ بنود/٩ درجات، تطبيق ٣ بنود/٤ درجات، مستويات عليا بندان/درجتان. وأنواع البنود كما في خلايا الجدول: ٩ بنود موضوعية و١١ بندًا مقاليًا. كل بند مربوط بدروس كتاب الطالب الفعلي (التربية الدينية المسيحية — الخامس الابتدائي — ت١، الوحدة الأولى «الطاعة والبركة»): الملائكة (ص٧)، الموعظة على الجبل مت ٥: ١-١٦، الكنيسة في العهد القديم: فلك نوح (ص١٨)، داود (١) الراعي الصغير (ص٢٣)، السامرية: لقاء عند البئر (ص٢٧)، حق الجار: إيليا والأرملة (ص٣١). ودرس المحفوظات استُشهد له بالإصحاح والآيات (مت ٥: ١-١٦) لأن عنوان الدرس في الكتاب هو نفسه النص الكتابي.",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — المحفوظات (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — شخصيات كتابية وتاريخية (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "primary-4--english--spec-paper-1",
        "title": "English (First Foreign Language) - Fourth Year Primary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Fourth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 50 words followed by four sentences for True/False, half a mark each. B. Reading 13: six multiple-choice questions, three on vocabulary and three on structures (3, half a mark each); an unseen text of 40-50 words with four deletions and a box of five words (2, half a mark each); an unseen text of 70-80 words with two multiple-choice questions at one mark (2) and three open-ended questions at two marks (6) = 8. C. Writing 15: four sentences with the correct form of the words in brackets (4, one mark each); two statements to punctuate, two missing marks each (4); a paragraph of four sentences of not less than 20 words using three guiding words (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+13+15 = 30, checked section by section and against the printed total; item count 26. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary four. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 3-5) by unit instead of a lesson page: Unit 1 «The Five Senses» (present simple affirmative; taste, smell, hear, touch, senses, energy, sharp mind), Unit 2 «My Community» (present simple negative and questions; sugarcane, community, neighbour, trash bin, traffic, tour guide), Unit 3 «Animals In Our World» (vet, bear, guide, endangered, safe), Unit 4 «Egypt - My Homeland» (Pyramids, tourists, Khan El Khalili Bazaar) and Unit 5 «A Day At Work» (superlative adjectives). LISTENING: the table asks for a text of about 50 words; the script (50 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (45 and 76 words); the table asks for unseen texts here, so no book page is claimed for them. All model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 13
            },
            {
                "title": "C. Writing",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 26,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "primary-3--english--spec-paper-1",
        "title": "English (First Foreign Language) - Third Year Primary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: every component the table prints is present, and the three pictures of exercise 4 are supplied as real PNG drawings in the images map.",
        "note": "Model paper, not issued by the ministry. The Third Year Primary table prints: 30 marks, one hour and a half. A. Listening 6: four words with four missing letters for sounds the learners have studied, one mark and a half each. B. Reading 12: six multiple-choice questions with three options each, three on vocabulary and three on structures (3, half a mark each); a dialog of 20-30 words with two deletions and a box of three words (1, half a mark each); three pictures with a scrambled word under each, one mark each (3); an unseen text of 50-60 words with two multiple-choice questions (1) and two open-ended questions at two marks (4) = 5. C. Writing 12: two scrambled sentences of about six words each (1, half a mark each); two statements to punctuate, two missing marks each (4); a paragraph of three sentences of not less than 15 words using three guiding words (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 6+12+12 = 30, checked section by section and against the printed total; item count 24. ONE CONTRADICTION IN THE TABLE, stated here: exercise 7 is headed four marks but says one mark each for two statements. Following the printed section total and the printed grand total, each statement carries two marks; otherwise the writing section would be 10 instead of the printed 12 and the paper 28 instead of 30. SOURCES: the sounds and the vocabulary come from the Term 1 student book for primary three. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 4-5) by unit instead of a lesson page: Unit 1 «Let's Learn Together!» (verb to be; greetings: good morning, I'm fine, see you later; digraph «wh» = /w/: what, whale, white), Unit 2 «My Family and I» (possessive pronouns; family and jobs vocabulary: grandmother, uncle, cousin, baker, pilot, farmer; digraph «ph» = /f/: phone, elephant, graph), Unit 3 «New Adventures» (prepositions of place; house, museum, supermarket, park, library, train station; digraph «ck» = /k/: duck, neck, truck). LISTENING: the table gives words with missing letters rather than a listening text; the words here are whale, phone, duck and elephant, and the teacher reads each word aloud. TEXTS: the dialog, the unscrambled words and the reading text are written for this paper (23 and 58 words); the table asks for an unseen text here, so no book page is claimed for it. PICTURES: exercise 4 of the table asks the learner to look at three pictures and unscramble the word under each. The three pictures are supplied as real PNG drawings in the paper's images map (prim3en-fig-cat, prim3en-fig-fish, prim3en-fig-book), and each of the three items carries its key in the image field. All model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 6
            },
            {
                "title": "B. Reading",
                "marks": 12
            },
            {
                "title": "C. Writing",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 4,
        "estimateMinutes": 170
    },
    {
        "id": "primary-2--english--spec-paper-1",
        "title": "English (First Foreign Language) - Second Year Primary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "primary-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped. Every component the table prints is present, and each picture it asks for is supplied as a real PNG drawing in the images map.",
        "note": "Model paper, not issued by the ministry. The Second Year Primary table prints: 30 marks, one hour and a half. A. Listening 3: three groups of two words, with a picture for each group; the learner circles the word heard, one mark each. B. Reading 6: three sentences to match with three pictures (3, one mark each); three sentences with one deletion each and a box of three words (3, one mark each). C. Writing 21: four pictures with a word under each and one missing letter (8, two marks each); four pictures with two given words to write one simple sentence (8, two marks each); one sentence of four to five words to copy in clear handwriting (5). 3+6+21 = 30, checked section by section and against the printed total; item count 18. SOURCES: the words, sounds and structures come from the Term 1 student book for primary two. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 4-5) by unit instead of a lesson page: Unit 1 «Let's Get Started!» (Hello, I'm Ali. What's your name? This is a chair. That is a desk.; classroom objects: teacher, chair, desk, eraser, book, ruler, bag, window, door, board, pencil case; short vowels /æ/, /e/, /ɪ/ in cat, hat, cap, pen, ten, red, zip, big, pin), Unit 2 «Colors, Shapes, and Numbers 1-20» (This is a red circle. What colour is this? How many pencils do you have?; short /ɒ/, short /ʌ/, long /eɪ/ in dog, box, fox, sun, cup, bun, cake, lake, snake), Unit 3 «Classroom Actions and Routines» (I read a book. What do you do? I draw. Stand up. Open your book.; write, draw, read, colour, clean, play, sit, stand, raise, open, close, sing) and Unit 4 «My Family» (Who's this? This is my sister.; mother, father, sister, brother, grandmother). LISTENING: the table asks for three groups of two words to circle; the groups here are cat / hat, pen / ten, book / look, and the teacher reads one word from each group. PICTURES: the table builds exercises 1, 2, 4 and 5 on pictures. Every picture is supplied as a real PNG drawing in the paper's images map, and each item that needs a picture carries its key in the image field: prim2en-fig-cat, prim2en-fig-pen, prim2en-fig-book, prim2en-fig-red-circle, prim2en-fig-bag, prim2en-fig-sun, prim2en-fig-boy-read, prim2en-fig-girl-draw, prim2en-fig-sister. Exercise 2 keeps the table's matching form: the three sentences are printed inside each of its three items, and each item shows one picture to match. All model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 6
            },
            {
                "title": "C. Writing",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 0,
        "estimateMinutes": 180
    },
    {
        "id": "primary-4--science--spec-paper-1",
        "title": "العلوم — الصف الرابع الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "العلوم",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prim_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Science_Ar_prim4_t1.pdf",
        "skipped": null,
        "note": "أُعيد بناء الورقة بالكامل على النسخة المعتمدة ٢٠٢٦/٢٠٢٧ من كتاب العلوم للصف الرابع الابتدائي (Science_Ar_prim4_t1.pdf) — نفس فصول البنك الحي science4-t1 الثمانية: الطبيعة من حولنا / كيف تنمو الحشرات؟ / كيف تنمو النباتات؟ / خصائص الضوء / خصائص الصوت / قوة الرياح / قوة المطاط / التربة والماء والحياة في مصر. النسخة السابقة كانت مبنية على طبعة ٢٠٢٦ (Science_AR_prim4_TR1.pdf) وفيها أسئلة عن الطاقة والتصادم لا وجود لها في الكتاب المعتمد، فحُذفت كلها. الهيكل من جدول المواصفة (ص٤): أربعة أسئلة، كل سؤال ٥ درجات (أ) موضوعي و(ب) مقال قصير، والمجموع ٢٠ درجة (٦ موضوعية + ١٤ مقالية) ثم تُضرب ×٣ = ٦٠ درجة، وتوزيع المستويات: فهم ١٠، تطبيق ٨، مستويات عليا ٢. أسماء الفصول والدروس في why منقولة حرفيًا من البنك الحي science4-t1، بدون رقم صفحة لأن البنك يذكر نطاق صفحات لكل فصل (فصول ١-٤: ص٦-٦٥، فصول ٥-٨: ص٦٨-٩٩) لا لكل درس، ولم أشأ أن أخترع أرقامًا. الزمن ١٢٠ دقيقة بحسب المتعارف عليه، لأن جدول المواصفة لا ينص على زمن.",
        "sections": [
            {
                "title": "السؤال الأول (٥ درجات): أ) موضوعي (مفردة واحدة) + ب) مقال قصير (٤ مفردات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني (٥ درجات): أ) موضوعي (مفردة واحدة) + ب) مقال قصير (٤ مفردات)",
                "marks": 5
            },
            {
                "title": "السؤال الثالث (٥ درجات): أ) موضوعي (مفردتان) + ب) مقال قصير (٣ مفردات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع (٥ درجات): أ) موضوعي (مفردتان) + ب) مقال قصير (٣ مفردات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 6,
        "estimateMinutes": 150
    },
    {
        "id": "primary-4--social-studies--spec-paper-1",
        "title": "الدراسات الاجتماعية — الصف الرابع الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الدراسات الاجتماعية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prim_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Social_studies_prim4_t1.pdf",
        "skipped": null,
        "note": "الهيكل من ضوابط الورقة المطبوعة (ص٣ من ملف المواصفات): أربعة أسئلة يجيب عنها الطالب جميعًا (٨+٧+٨+٧ = ٣٠ درجة)، وكل سؤال (أ) موضوعي و(ب) مقال، والزمن ساعة ونصف، ومفردة تقيس قراءة الخريطة (المفردة ٩: استخدام خريطة المدينة للوصول إلى مكان). وتوزيع الدرجات على الوحدات كما في جدول الرابع (ص٤): الوحدة الأولى ٩، الثانية ١٠، الثالثة ١١ (٣٠٪ / ٣٣٪ / ٣٧٪). ومستويات التفكير كما في الجدول: تذكر ٤ (١٥٪)، فهم ١٢ (٤٠٪)، تطبيق ومهارة ١٠ (٣٠٪)، مستويات عليا ٤ (١٥٪). المفردات مربوطة بدروس كتاب الطالب الفعلي (الدراسات الاجتماعية — الرابع الابتدائي — ت١): الأماكن والاتجاهات من حولنا، الخريطة في حياتنا، تطور الخريطة، مصادر جمع المعلومات، كيف تبدو مدينتنا، تطور مدينتنا، الأماكن الخدمية في مدينتنا، مدينتنا في المستقبل، أين تقع محافظتي؟، علم وطننا مصر، مصر على خريطة العالم، تضاريس أرضنا الجميلة، ثروات مصر الطبيعية والبشرية، المعالم التاريخية في مصر. وأرقام صفحات الكتاب لم تُذكر لأن فهرس كتاب الرابع لم يُقرأ بعد؛ الاستشهاد بالوحدة والدرس كما هما في الكتاب.",
        "sections": [
            {
                "title": "السؤال الأول (٨ درجات): أ) موضوعي (٤ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (٧ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 7
            },
            {
                "title": "السؤال الثالث (٨ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٥ مفردات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع (٧ درجات): أ) موضوعي (٣ مفردات) + ب) مقال (٤ مفردات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 13,
        "estimateMinutes": 180
    },
    {
        "id": "primary-4--math--spec-paper-1",
        "title": "الرياضيات — الصف الرابع الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prim_1_2_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/Math_Ar_prim4_t1.pdf",
        "skipped": null,
        "note": "الهيكل حرفيًا من ص١٤: مجموعتان، الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة، والثانية ٧ مفردات مقالية بثلاث درجات لكل مفردة، والمجموع ٣٠ درجة تُصحح ثم تُضرب في ٢ لتصبح ٦٠ درجة. المجالان من ص١٣-١٤: الأعداد والعمليات عليها ٢١ درجة (١١ مفردة: ٦ اختيار + ٥ مقالية) ووزنها ٧٠٪، والقياس ٩ درجات (٥ مفردات: ٣ اختيار + ٢ مقالية) ووزنه ٣٠٪. ومستويات التفكير كما في الجدول: التذكر ٥ (١٥٪)، التبرير البسيط ١٩ (٦٥٪)، التبرير الممتد والمركب ٦ (٢٠٪). الزمن: المواصفة المطبوعة لا تنص على زمن للورقة، فوُضع ٩٠ دقيقة (ساعة ونصف) ليتساوى مع بقية مواد الصف؛ ولو ورد زمن رسمي يُعدَّل. وكل مفردة مربوطة بوحدة ودرس وصفحة مطبوعة من كتاب الطالب (الرياضيات — الرابع الابتدائي — ت١): الوحدة ١ القيمة المكانية (ص٣-٢٠)، الوحدة ٢ استراتيجيات الجمع والطرح (ص٢٤-٣٥)، الوحدة ٣ مفاهيم القياس (ص٤٠-٥٦)، الوحدة ٤ المساحة والمحيط (ص٥٩-٦٦)، الوحدة ٥ عملية الضرب كعلاقة (ص٧١-٨٣).",
        "sections": [
            {
                "title": "المجموعة الأولى: اختر الإجابة الصحيحة (٩ مفردات × درجة واحدة = ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: إنتاج الإجابة (٧ مفردات × ٣ درجات = ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 85
    },
    {
        "id": "primary-4--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف الرابع الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Primary/Primary4/Term1/StudentBook/islamic_prim4_tr1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفات (ص٥): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في عمود «المجموع»: العقائد ٣ بنود/٥ درجات، القرآن الكريم ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، السير والشخصيات ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة (٥٠٪)، فهم ٥ بنود/٩ درجات (٣٠٪)، تطبيق ٣ بنود/٤ درجات (١٠٪)، مستويات عليا بندان/درجتان (١٠٪). وأنواع البنود: ٩ بنود موضوعية و١١ بندًا مقاليًا بدرجات ١ أو ٢ أو ٣ كما في الجدول. وكل بند مربوط بدروس كتاب الطالب الفعلي (التربية الدينية الإسلامية — الرابع الابتدائي — ت١): الإيمان بالرسل (ص٨)، سورة الانفطار وأحكام لام (أل) (ص١٢ و١٧)، الزكاة وشروطها وأنواعها (ص١٩ و٤٨ و٧٧)، بناء المسجد النبوي وأبو أيوب الأنصاري (ص٢٣ و٢٦)، المؤاخاة وعبد الرحمن بن عوف (ص٥١ و٥٤)، وثيقة المدينة وعثمان بن عفان (ص٨٠ و٨٣)، إكرام الضيف (ص٢٩)، الاعتماد على النفس (ص٥٨)، السخاء (ص٨٧). ملاحظة على الجدول المطبوع: خلايا بعض الأسئلة لا تجمع حسابيًا إلى عمود «المجموع» الخاص بها، فاعتُمد عمود المجموع وصف مجاميع المستويات (٢٠ بندًا/٣٠ درجة).",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — القرآن الكريم (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — السير والشخصيات (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "primary-4--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الرابع الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Primary/Primary4/Term1/StudentBook/CHR_prim4_tr1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفات (ص٧): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف كما هو مطبوع، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في الجدول: العقائد ٣ بنود/٥ درجات، المحفوظات ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، شخصيات كتابية وتاريخية ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة، فهم ٥ بنود/٩ درجات، تطبيق ٣ بنود/٤ درجات، مستويات عليا بندان/درجتان. وأنواع البنود كما في خلايا الجدول: ٩ بنود موضوعية و١١ بندًا مقاليًا. وكل بند مربوط بدروس كتاب الطالب الفعلي (التربية الدينية المسيحية — الرابع الابتدائي — ت١، الوحدة الأولى «محبة الآخرين»): تدبير الخلاص — بشارة الملاك لزكريا (ص٧)، تسبحة العذراء (لو ١: ٤٦-٥٣) ص١١، يارب علمنا أن نصلي (ص١٥)، يشوع بن نون (ص١٩)، العذراء وأليصابات (ص٢٣)، ضيافة الغرباء — أليشع والمرأة الشونمية (ص٢٨)، ومعها من الوحدة الثانية: قوة الصلاة — إيليا والمطر، ودبورة وباراق. ودرس المحفوظات استُشهد له بالإصحاح والآيات (لوقا ١: ٤٦-٥٣) لأن عنوان الدرس في الكتاب هو نفسه النص الكتابي.",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — المحفوظات (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — شخصيات كتابية وتاريخية (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "primary-3--math--spec-paper-1",
        "title": "الرياضيات — الصف الثالث الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prim_1_2_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Math_Ar_prim3_t1.pdf",
        "skipped": null,
        "note": "الهيكل حرفيًا من ص١٢: مجموعتان، الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة، والثانية ٧ مفردات مقالية بثلاث درجات لكل مفردة، والمجموع ٣٠ درجة تُصحح ثم تُضرب في ٢ لتصبح ٦٠ درجة. المجالات من ص١٠-١٢: الأعداد والعمليات عليها ٢١ درجة (١١ مفردة: ٦ اختيار + ٥ مقالية) ووزنها ٧٠٪، والقياس ٦ درجات (٤ مفردات: ٣ اختيار + مقالية) ووزنه ٢٠٪، والإحصاء ٣ درجات (مفردة مقالية واحدة) ووزنه ١٠٪. ومستويات التفكير كما في الجدول: التذكر ٥ (١٥٪)، التبرير البسيط ١٩ (٦٥٪)، التبرير الممتد والمركب ٦ (٢٠٪). ملاحظة: صف الإحصاء في الجدول المطبوع يعطي مفردة واحدة بثلاث درجات موزعة ١/١/١ على مستويات التفكير، وهو غير قابل للتحقيق في مفردة واحدة، فجُعلت مفردة الإحصاء على مستوى التذكر ووُزّعت باقي المستويات داخل مجالي الأعداد والقياس بحيث تبقى مجاميع الجدول كما هي (٥ / ١٩ / ٦ و٢١ / ٦ / ٣). الزمن: المواصفة لا تنص على زمن، فوُضع ٩٠ دقيقة (ساعة ونصف) ليتساوى مع بقية مواد الصف. وكل مفردة مربوطة بفصل ودرس وصفحة مطبوعة من كتاب الطالب (الرياضيات — الثالث الابتدائي — ت١): ١ قواعد الضرب ص٨، ٢ الوقت والمدة الزمنية ص٢٠، ٣ القسمة ص٣٢، ٤ الجمع والطرح ص٤٤، ٥ الطول ص٥٤، ٦ تنظيم البيانات ص٦٢، ٧ الحساب الذهني ص٧٦، ٨ القسمة مع الباقي ص٨٢، ٩ أعداد أكبر من ١٠٠٠ ص٩٢، ١٠ الضرب الرأسي ص١٠٦.",
        "sections": [
            {
                "title": "المجموعة الأولى: اختر الإجابة الصحيحة (٩ مفردات × درجة واحدة = ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: إنتاج الإجابة (٧ مفردات × ٣ درجات = ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 85
    },
    {
        "id": "primary-3--islamic-education--spec-paper-1",
        "title": "التربية الدينية الإسلامية — الصف الثالث الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Islamic_religion_prim3_t1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفات (ص٤): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في عمود «المجموع»: العقائد ٣ بنود/٥ درجات، القرآن الكريم ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، السير والشخصيات ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة (٥٠٪)، فهم ٥ بنود/٩ درجات (٣٠٪)، تطبيق ٣ بنود/٤ درجات (١٠٪)، مستويات عليا بندان/درجتان (١٠٪). وأنواع البنود: ٩ بنود موضوعية و١١ بندًا مقاليًا بدرجات ١ أو ٢ أو ٣ كما في الجدول. وكل بند مربوط بدروس كتاب الطالب الفعلي (التربية الدينية الإسلامية — الثالث الابتدائي — ت١): أركان الإيمان (ص٨)، سورة الغاشية (ص١٢)، صلاة الجمعة (ص١٧)، عام الحزن ونبي الله زكريا (ص١٩ و٢٢)، الثقة بالله (ص٢٥)، بين الإسلام والإيمان (ص٣١)، سورة الأعلى (ص٣٥)، صلاة العيدين (ص٣٩)، رحلة الطائف ونبي الله عيسى (ص٤٣ و٤٨)، المحبة (ص٥٢)، الإيمان بالله (ص٥٩)، شروط صحة الصلاة (ص٦٧)، الإسراء والمعراج وأبو بكر الصديق (ص٧٢ و٧٧)، الصداقة (ص٨٠). ملاحظة على الجدول المطبوع: خلايا بعض الأسئلة لا تجمع حسابيًا إلى عمود «المجموع» الخاص بها، فاعتُمد عمود المجموع وصف مجاميع المستويات (٢٠ بندًا/٣٠ درجة).",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — القرآن الكريم (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — السير والشخصيات (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "primary-3--christian-education--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الثالث الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prim_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary3/Term1/StudentBook/Cristian_religion_prim3_t1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفات (ص٦): ٢٠ بندًا على ٣٠ درجة، والزمن ساعة ونصف كما هو مطبوع، ثم تُضرب الدرجة في ٢ لتصبح من ٦٠. وتوزيع المحتوى كما في الجدول: العقائد ٣ بنود/٥ درجات، المحفوظات ٤ بنود/٨ درجات، العبادات ٤ بنود/٥ درجات، شخصيات كتابية وتاريخية ٥ بنود/٧ درجات، القيم والأخلاق ٤ بنود/٥ درجات. وتوزيع المستويات كما في صف المجاميع: تذكر ١٠ بنود/١٥ درجة، فهم ٥ بنود/٩ درجات، تطبيق ٣ بنود/٤ درجات، مستويات عليا بندان/درجتان. وأنواع البنود: ٩ بنود موضوعية و١١ بندًا مقاليًا. وكل بند مربوط بدروس كتاب الطالب الفعلي (التربية الدينية المسيحية — الثالث الابتدائي — ت١، الوحدة الأولى «تدبير الخلاص لنا»): آدم وحواء (تكوين ٢-٣) ص٦، بعض الآيات الذهبية (يوحنا ٣: ١٦) ص١٠، التناول — خميس العهد ص١٣، حياة يوسف الصديق (١) ص١٩، الرعاة والمجوس ص٢٢، الثقة بالله — دانيال في جب الأسود ص٢٧. وأرقام الصفحات المذكورة هي صفحات ورود الدرس في نسخة الكتاب المطبوعة التي بحوزتي؛ ولم تُقرأ أرقام الصفحات المطبوعة المطبوعة أسفل الصفحات لكل درس، فاعتُمد موضع الدرس في الكتاب مع الإصحاح والآيات.",
        "sections": [
            {
                "title": "السؤال الأول — العقائد (٣ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الثاني — المحفوظات (٤ بنود / ٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثالث — العبادات (٤ بنود / ٥ درجات)",
                "marks": 5
            },
            {
                "title": "السؤال الرابع — شخصيات كتابية وتاريخية (٥ بنود / ٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الخامس — القيم والأخلاق (٤ بنود / ٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 9,
        "estimateMinutes": 125
    },
    {
        "id": "primary-2--math--spec-paper-1",
        "title": "الرياضيات — الصف الثاني الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "primary-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prim_1_2_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary2/Term1/StudentBook/Math_Ar_prim2_t1.pdf",
        "skipped": null,
        "note": "الهيكل حرفيًا من ص٩: مجموعتان، الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة، والثانية ٧ مفردات مقالية بثلاث درجات لكل مفردة، والمجموع ٣٠ درجة تُصحح ثم تُضرب في ٢ لتصبح ٦٠ درجة. المجالات: الأعداد والعمليات عليها ٢١ درجة (١١ مفردة: ٦ اختيار + ٥ مقالية) ووزنها ٧٠٪، والقياس ٦ درجات (٤ مفردات: ٣ اختيار + مقالية) ووزنه ٢٠٪، والإحصاء ٣ درجات (مفردة مقالية واحدة) ووزنه ١٠٪. ومستويات التفكير كما في الجدول: التذكر ٥ (١٥٪)، التبرير البسيط ١٩ (٦٥٪)، التبرير الممتد والمركب ٦ (٢٠٪). ملاحظة: صف الإحصاء في الجدول المطبوع يعطي مفردة واحدة بثلاث درجات موزعة ١/١/١ على مستويات التفكير، وهو غير قابل للتحقيق في مفردة واحدة، فجُعلت مفردة الإحصاء على مستوى التذكر ووُزّعت باقي المستويات داخل مجالي الأعداد والقياس بحيث تبقى مجاميع الجدول كما هي (٥ / ١٩ / ٦ و٢١ / ٦ / ٣). الزمن: المواصفة لا تنص على زمن، فوُضع ٩٠ دقيقة ليتساوى مع بقية مواد الصف. وكل مفردة مربوطة بفصل وصفحة مطبوعة من كتاب الطالب (الرياضيات — الثاني الابتدائي — ت١): ١ الرسوم البيانية والجداول ص٦، ٢ الجمع الرأسي ص١٨، ٣ الطرح الرأسي ص٣٣، ٤ الوقت والمدة الزمنية ص٥٠، ٥ وحدات الطول ص٥٨، ٦ أعداد أكبر من ١٠٠ ص٧٠، ٧ وحدات السعة ص١٠٠، ٨ الجمع والطرح الرأسي ص١١٦، ٩ طرق الحساب الذهني ص١٢٦.",
        "sections": [
            {
                "title": "المجموعة الأولى: اختر الإجابة الصحيحة (٩ مفردات × درجة واحدة = ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: إنتاج الإجابة (٧ مفردات × ٣ درجات = ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 85
    },
    {
        "id": "primary-1--english--spec-paper-1",
        "title": "English (First Foreign Language) - First Year Primary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "primary-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: every component the table prints is present, and each picture it asks for is supplied as a real PNG drawing in the images map.",
        "note": "Model paper, not issued by the ministry. The First Year Primary table prints: 30 marks, one hour and a half. A. Listening 3: three groups of two words, with a clear picture for each group; the learner circles the word heard, one mark each. B. Reading 6: three pictures and three words to match (3, one mark each); three pictures with one word under each, tick if it matches and cross if it does not (3, one mark each). C. Writing 21: four pictures to count and write the number (8, two marks each); four pictures with a word under each missing one letter (8, two marks each); one sentence of three to four words to copy in clear handwriting (5). 3+6+21 = 30, checked section by section and against the printed total; item count 18. SOURCES: the words, sounds and structures come from the Term 1 student book for primary one. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 3-4) by unit instead of a lesson page: Unit 1 «Welcome to My School» (What's your name? Hello! Goodbye! This is a ... I can see ...; bag, pencil, book, teacher, board, friends; letters Tt and Ii), Unit 2 «The Garden of Colors and Shapes» (What's this? This is a ... The grass is green. The sky is blue. The flower is red.; grass, flower, tree, sky, bird, butterfly, circle, square, triangle; letters Ss and Aa) and Unit 4 «My Body and My Senses» (I have 1 nose. I can see with my eyes.; letters Rr, Ee, Cc, Kk, Mm). LISTENING: the table asks for three groups of two words to circle; the groups here are cat / hat, pen / ten and bag / bat, and the teacher reads one word from each group. PICTURES: every picture the table asks for is supplied as a real PNG drawing in the images map (prim1en-fig-cat, prim1en-fig-pen, prim1en-fig-bag, prim1en-fig-tree, prim1en-fig-flower, prim1en-fig-sun, prim1en-fig-count-2-apples, prim1en-fig-count-3-balls, prim1en-fig-count-4-pencils, prim1en-fig-count-5-stars), and each item carries its key in the image field. All model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 6
            },
            {
                "title": "C. Writing",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 0,
        "estimateMinutes": 180
    },
    {
        "id": "primary-1--math--spec-paper-1",
        "title": "الرياضيات — الصف الأول الابتدائي — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "primary-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prim_1_2_3_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary1/Term1/StudentBook/Math_Ar_prim1_t1.pdf",
        "skipped": null,
        "note": "الهيكل حرفيًا من ص٦: مجموعتان، الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة، والثانية ٧ مفردات مقالية بثلاث درجات لكل مفردة، والمجموع ٣٠ درجة تُصحح ثم تُضرب في ٢ لتصبح ٦٠ درجة. المجالات كما في الجدول: الأعداد والعمليات عليها ٢١ درجة (١١ مفردة: ٦ اختيار + ٥ مقالية)، والقياس ٥ درجات (٣ مفردات: ٢ اختيار + مقالية)، والإحصاء ٤ درجات (مفردتان: اختيار + مقالية). ومستويات التفكير كما في الجدول: التذكر ٥ (١٥٪)، التبرير البسيط ١٩ (٦٥٪)، التبرير الممتد والمركب ٦ (٢٠٪). ملاحظة: صف الإحصاء يعطي ١/٢/١ على مستوى المفردتين، ومجموع درجاته ٤ موزعة على مفردة اختيار بدرجة ومفردة مقالية بثلاث درجات، وهو غير قابل للتحقيق بالحرف، فجُعلت مفردة الإحصاء المقالية على مستوى التبرير الممتد والمركب ومفردة الاختيار على التذكر (١/٠/٣)، ووُزّعت باقي المستويات داخل مجالي الأعداد والقياس بحيث تبقى مجاميع الجدول كما هي (٥ / ١٩ / ٦ و٢١ / ٥ / ٤). الزمن: المواصفة لا تنص على زمن، فوُضع ٩٠ دقيقة ليتساوى مع بقية مواد الصف. وكل مفردة مربوطة بفصل وصفحة مطبوعة من كتاب الطالب (الرياضيات — الأول الابتدائي — ت١): ١ الأعداد حتى ١٠ ص٦، ٢ ما هو الموقع؟ ص٣٢، ٣ الجمع ص٣٦، ٤ الطرح ص٤٤، ٥ مقارنة الأطوال ص٥٤، ٦ تمثيل البيانات ص٦٠، ٧ الأعداد الأكبر من ١٠ ص٧٢، ٨ قراءة الساعة ص٨٦، ٩ العمليات التي تتضمن ٤ أعداد ص٨٨.",
        "sections": [
            {
                "title": "المجموعة الأولى: اختر الإجابة الصحيحة (٩ مفردات × درجة واحدة = ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: إنتاج الإجابة (٧ مفردات × ٣ درجات = ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 85
    },
    {
        "id": "prep-3--english--spec-paper-1-v2",
        "title": "اللغة الإنجليزية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "اللغة الإنجليزية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": "لا شيء محذوف: المواصفة ليس فيها سؤال استماع في ورقة الصف الثالث (قسم الاستماع ٣ درجات مذكور في ورقة الصف الأول فقط، ص٤)، والورقة المطبوعة للصف الثالث تبدأ بالقراءة ص٨، فلم نضف سؤال استماع.",
        "note": "ورقة استرشادية بُنيت على مواصفة اللغة الإنجليزية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٨ و٩ من ملف المواصفة): الدرجة ٣٠، الزمن ساعتان. A. Reading ١٥ درجة: خمسة أسئلة اختيار من متعدد في المفردات (٥) · نص غير مقرر من ١٤٠ إلى ١٦٠ كلمة عليه سؤالان اختيار من متعدد وأربعة أسئلة مفتوحة (٦) · القصة: سؤالان اختيار من متعدد وسؤالان مفتوحان أحدهما مهارة تفكير ناقد (٤). B. Writing ١٥ درجة: إعادة صياغة ثلاثة جمل بالكلمة المعطاة (٣) · إكمال ثلاث جمل بالصيغة الصحيحة (٣) · إكمال حوار بأربع جزئيات محذوفة (٤) · كتابة نص لا يقل عن ١١٠ كلمات (٥ درجات: ملاءمة الأفكار، المفردات، القواعد، الإملاء، الترقيم). مواصفة اللغة الإنجليزية لا تحدد نسبًا للمستويات المعرفية، فالمستوى المثبت لكل سؤال هو تصنيف أمين لمهارته (فهم للاستيعاب، تطبيق للقواعد والصياغة، عليا للاستنتاج والتفكير الناقد وإنتاج النص). ونص القراءة غير المقرر (١٥٠ كلمة تقريبًا، عن سوء الفهم بين أخوين) مرفق في teacherScript.",
        "sections": [
            {
                "title": "A. Reading — Vocabulary",
                "marks": 5
            },
            {
                "title": "A. Reading — Unseen Text",
                "marks": 6
            },
            {
                "title": "A. Reading — Story",
                "marks": 4
            },
            {
                "title": "B. Writing — Rewriting",
                "marks": 3
            },
            {
                "title": "B. Writing — Word Forms",
                "marks": 3
            },
            {
                "title": "B. Writing — Dialogue",
                "marks": 4
            },
            {
                "title": "B. Writing — Production",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 23,
        "marks": 7,
        "estimateMinutes": 170
    },
    {
        "id": "prep-3--industry-skills--spec-paper-1-v2",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية (الجدول العملي) لمادة مهارات الصناعة وريادة الأعمال للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٩ و١٠ من ملف المواصفة): المجموع ٢٠ درجة (النهاية العظمى للمادة كما بالقرار ١٣٧ لسنة ٢٠٢٤): ١٢ مفردة موضوعية (٦ درجات) و٢٨ سؤالًا عمليًّا (١٤ درجة)، وكل مفردة نصف درجة. توزيع المستويات: تذكر ١٠٪ (١ موضوعية + ٣ عملية = درجتان) · فهم ٢٠٪ (٢ موضوعية + ٦ عملية = ٤ درجات) · تطبيق ٣٠٪ (٤ موضوعية + ٨ عملية = ٦ درجات) · عليا ٤٠٪ (٥ موضوعية + ١١ عملية = ٨ درجات). الوحدتان: مهارات الصناعات الخشبية (أعمال النجارة) ١٠ درجات · مهارات دهانات المنتجات الخشبية ١٠ درجات. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "الوحدة الأولى: مهارات الصناعات الخشبية (أعمال النجارة)",
                "marks": 10
            },
            {
                "title": "الوحدة الثانية: مهارات دهانات المنتجات الخشبية",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--islamic-religion--spec-paper-1-v2",
        "title": "التربية الدينية الإسلامية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفة امتحان التربية الدينية الإسلامية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ١٣ و١٤ من ملف المواصفة، بوكليت): ٢٠ بندًا بمجموع ٤٠ درجة موزعة على المقررات: العقائد ١٠ · القرآن الكريم ١١ · العبادات ٧ · السير والشخصيات ٦ · قيم وأخلاق ٦. توزيع المستويات: تذكر ٨ · فهم ١٢ · تطبيق ١٢ · عليا ٨ (٢٠٪/٣٠٪/٣٠٪/٢٠٪). الزمن: ساعة ونصف (٩٠ دقيقة) طبقًا للمواصفة.",
        "sections": [
            {
                "title": "العقائد",
                "marks": 10
            },
            {
                "title": "القرآن الكريم",
                "marks": 11
            },
            {
                "title": "العبادات",
                "marks": 7
            },
            {
                "title": "السيرة والشخصيات",
                "marks": 6
            },
            {
                "title": "قيم وأخلاق",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 130
    },
    {
        "id": "sec-3--applied-math--spec-paper-1-v2",
        "title": "الرياضيات التطبيقية — الصف الثالث الثانوي — النموذج الأول على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الرياضيات التطبيقية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_1.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الأول للرياضيات التطبيقية (Applid_Math_AR_3Secondary_1.pdf، ٦ صفحات). ترويسة الملف: «نموذج استرشادي (١) لامتحان شهادة إتمام الدراسة الثانوية العامة ٢٠٢٥/٢٠٢٦ م — المادة: الرياضيات التطبيقية (الشعبة العلمية رياضيات) — الزمن: ساعتان». الهيكل: أولاً ١٠ أسئلة اختيار من متعدد بدرجة لكل سؤال، ثانياً ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان بدرجتين لكل سؤال، والمجموع ٣٠ درجة. الزمن (١٢٠ دقيقة) والدرجات منقولة من ترويسة الملف وعناوين أقسامه. أسئلة الورقة مكتوبة لهذه الورقة على مقرر الصف الثالث الثانوي (الاستاتيكا: محصلة القوى واتزان الأجسام والعزوم، والديناميكا: الحركة بعجلة منتظمة وقوانين نيوتن والاحتكاك والشغل والطاقة) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجة واحدة»",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجتان»",
                "marks": 16
            },
            {
                "title": "الأسئلة المقالية (كل سؤال درجتان)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 18,
        "estimateMinutes": 45
    },
    {
        "id": "sec-3--chemistry--spec-paper-1-v2",
        "title": "الكيمياء — الصف الثالث الثانوي — النموذج الأول على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_1.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الأول للكيمياء (Chemistry_AR_3_Secondary_1.pdf، ١١ صفحة). ترويسة الملف «النموذج الاسترشادي الأول (كيمياء ٢٠٢٦)» فقط، ولا يطبع زمناً ولا درجة لكل سؤال ولا مجموع درجات، فتُركت الدرجات والزمن فارغة بدل اختراعها. الهيكل: ٤٤ سؤال اختيار من متعدد (من ١ إلى ٤٤) ثم عنوان «أسئلة مقالية» وفيه سؤالان (٤٥ و٤٦)، ولا يطبع الملف أي عنوان لقسم أسئلة الاختيار، فعنوان هذا القسم صياغة وصفية مني. أسئلة الورقة مكتوبة لهذه الورقة على مقرر الصف الثالث الثانوي (العناصر الانتقالية، الاتزان الكيميائي، الكيمياء الكهربية، التحليل الكيميائي، والكيمياء العضوية) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أسئلة الاختيار من متعدد (٤٤ سؤالاً)",
                "marks": null
            },
            {
                "title": "أسئلة مقالية",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--history--spec-paper-2",
        "title": "التاريخ — الصف الثالث الثانوي — ورقة على هيكل الاختبار الاسترشادي الرسمي",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من الاختبار الاسترشادي الرسمي الثاني لمادة التاريخ (نوفمبر ٢٠٢٥–٢٠٢٦) المنشور على مستودع الوزارة (الرابط في sourceUrl). الاختبار كله أسئلة اختيار من متعدد (٤٦ سؤالاً) بتعليمات «اختر الإجابات الصحيحة فيما يأتي»، ولا ينشر درجة لكل سؤال ولا زمناً، فتُركت الدرجات والزمن فارغة بدل اختراعها. أسئلة الورقة جديدة على مقرر الصف الثالث الثانوي (مصر في العصر العثماني والحملة الفرنسية، محمد علي وبناته، الاحتلال البريطاني والحركة الوطنية، ثورة ١٩١٩ ودستور ١٩٢٣ ومعاهدة ١٩٣٦، ثورة ١٩٥٢ وما بعدها). أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "اختر الإجابات الصحيحة فيما يأتي (٤٦ سؤالاً)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--statistics--spec-paper-1-v2",
        "title": "الإحصاء — الصف الثالث الثانوي — النموذج الأول على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_1.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الأول للإحصاء (Statistics_AR__3_Secondary_1.pdf، ٨ صفحات). ترويسة الملف: «نموذج استرشادي (١) لامتحان شهادة إتمام الدراسة الثانوية العامة ٢٠٢٥/٢٠٢٦ م — المادة: الإحصاء (الشعبة الأدبية) — الزمن: ثلاث ساعات». الهيكل: قسم «أولاً: الأسئلة الموضوعية (الاختيار من متعدد) (كل سؤال درجة واحدة)» وفيه ٣٣ سؤالاً، ثم قسم «ثالثاً: الأسئلة المقالية (كل سؤال درجتان)» وفيه سؤالان، والمجموع ٣٧ درجة. الملف الرسمي يرقي قسميه «أولاً» ثم «ثالثاً» ولا يوجد فيه قسم «ثانياً» أصلاً، فنُقل العنوانان كما هما دون تصحيح. الزمن (١٨٠ دقيقة) والدرجات منقولة من ترويسة الملف وعناوين أقسامه. أسئلة الورقة مكتوبة لهذه الورقة على مقرر الصف الثالث الثانوي (الارتباط والانحدار، مقاييس التشتت، الاحتمالات، التوزيعات الاحتمالية والتوزيع الطبيعي، التقدير بفترات الثقة، ومعامل ارتباط الرتب) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجة واحدة»",
                "marks": 33
            },
            {
                "title": "ثالثاً: الأسئلة المقالية (كل سؤال درجتان)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 35,
        "marks": 33,
        "estimateMinutes": 70
    },
    {
        "id": "prep-3--christian-religion--spec-paper-1",
        "title": "التربية الدينية المسيحية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/Christian_religion_Prep3_T1.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفة امتحان التربية الدينية المسيحية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ١٢ و١٣ من ملف المواصفة، بوكليت): ٢٠ بندًا بمجموع ٤٠ درجة موزعة على المقررات: العقائد ١٠ · المحفوظات ١١ · العبادات ٧ · شخصيات كتابية وتاريخية ٦ · قيم وأخلاق ٦. توزيع المستويات: تذكر ٨ · فهم ١٢ · تطبيق ١٢ · عليا ٨ (٢٠٪/٣٠٪/٣٠٪/٢٠٪). الزمن: ساعة ونصف (٩٠ دقيقة). وتُقسم الدرجة النهائية على ٢ وتُصحح من ٢٠ درجة طبقًا للقرار الوزاري رقم ٣٦٠ لسنة ٢٠١٨ كما في المواصفة.",
        "sections": [
            {
                "title": "العقائد",
                "marks": 10
            },
            {
                "title": "المحفوظات",
                "marks": 11
            },
            {
                "title": "العبادات",
                "marks": 7
            },
            {
                "title": "شخصيات كتابية وتاريخية",
                "marks": 6
            },
            {
                "title": "قيم وأخلاق",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 10,
        "estimateMinutes": 140
    },
    {
        "id": "primary-4--arabic--spec-paper-1",
        "title": "اللغة العربية - الصف الرابع الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٤) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ الرَّابِعِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٤) فِي صَفْحَةِ ١٣ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf. الْجَدْوَلُ يَضَعُ الدَّرَجَاتِ عَلَى مِقْيَاسِ ٣٠ ثُمَّ يُضَاعِفُهَا، فَالْمَجْمُوعُ الْمَطْبُوعُ ٦٠ دَرَجَةً: ٣٠ × ٢ = ٦٠، وَقَدْ وُزِّعَتْ عَلَى ١٨ سُؤَالًا فِي الْوَرَقَةِ كَمَا يَأْتِي: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (نَصّ أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (نَصّ مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِيرُ الْكِتَابِيّ ٥ (٣+١+١) = ٣٠، ثُمَّ × ٢ = ٦٠. الزَّمَنُ الْمَطْبُوعُ: سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). نُصُوصُ الْقِرَاءَةِ وَالنَّشِيدِ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «طَرِيقُ السَّعَادَةِ» لِصَالِحٍ السُّوَيْسِيِّ الْقَيْرَوَانِيِّ ص٨٩، وَ«أَفْعَالٌ صَغِيرَةٌ وَنَتَائِجُ كَبِيرَةٌ» ص١١٩ (مَطْلَعُ النَّصِّ)، وَنَشِيدُ «فِي الْبُسْتَانِ» لِإِبْرَاهِيمَ عُمَرَ عَيَّادٍ ص١٣٣. نَصُّ الِاسْتِمَاعِ «كُلٌّ مِثَالُهُ حُلْم» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ. لَا صُوَرَ فِي هَذِهِ الْوَرَقَةِ؛ لِأَنَّ الْجَدْوَلَ لَا يَشْتَرِطُ بُنْدَ صُورَةٍ فِي هَذَا الصَّفِّ.\n\nإجمالي الدرجات المطبوع في الجدول: ٣٠ درجة × ٢ = ٦٠ درجة، والزمن ١٥٠ دقيقة.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 30,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--chemistry--spec-paper-1",
        "title": "الكيمياء — الصف الثاني الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "الكيمياء",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/chemistry_sec_2.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Chemistry_Arabic_2_Secondary_TR1.pdf",
        "skipped": null,
        "note": "بُنيت على جدول المواصفة الرسمي (ص٤ من ملف المواصفة، نسخة التعليم العام) وعلى بنك chem2s-t1 (٢٩١ سؤالًا، ١٩ درسًا، ٣ أبواب). الأسئلة الموضوعية من البنك بأرقام صفحات الكتاب المطبوعة في خانة why؛ الأسئلة المقالية الخمسة مكتوبة على محتوى الدروس نفسها بإجابات نموذجية، وكل مقالي من جزئيتين (درجة + درجتان) كما ينص الجدول. لا توجد أرقام صفحات للأسئلة المقالية لأنها من صياغة الورقة لا من سؤال بنكي. توزيع المستويات مطابق للجدول: فهم ١٢، تطبيق ١٢، عليا ٦.\n\nالمواصفة: جدول مواصفة امتحان الكيمياء للصف الثاني الثانوي (التعليم العام) — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧: ١٥ سؤالًا، ٣٠ درجة، الزمن ساعتان، ثم تُضرب الدرجة في المعامل ٥/٣ لتصبح ١٨ درجة. خمسة أسئلة اختيار من متعدد بدرجة واحدة وخمسة بدرجتين (١٥ درجة = ٥٠%)، وخمسة أسئلة مقالية بثلاث درجات لكل سؤال، كل سؤال من جزئيتين إحداهما بدرجة والأخرى بدرجتين (١٥ درجة = ٥٠%). توزيع الدرجات على الأبواب: الباب الأول ٩، الباب الثاني ٩، الباب الثالث ١٢. توزيع المستويات: فهم ١٢ درجة (٤٠%)، تطبيق ١٢ درجة (٤٠%)، مستويات عليا ٦ درجات (٢٠%).\n\nإجمالي درجات الورقة كما هو مطبوع: 30.",
        "sections": [
            {
                "title": "الحساب الكيميائي (الباب الأول)",
                "marks": 9
            },
            {
                "title": "بنية الذرة (الباب الثاني)",
                "marks": 9
            },
            {
                "title": "الجدول الدوري وتصنيف العناصر (الباب الثالث)",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 15,
        "estimateMinutes": 65
    },
    {
        "id": "sec-1--integrated-science--spec-paper-1",
        "title": "العلوم المتكاملة — الصف الأول الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "العلوم المتكاملة",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Integrated_science_sec_1.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry1/Term1/StudentBook/integratedscience_ARABIC_1_Secondary_TR1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٣٠، الزمن ساعتان، الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧ (تعليم عام). جدول المواصفة الرسمي (ص٥ من الملف): ١٥ سؤالًا — خمسة اختيار من متعدد بدرجة واحدة وخمسة بدرجتين (١٥ درجة = ٥٠%)، وخمسة أسئلة مقالية بثلاث درجات لكل سؤال، كل سؤال من جزئيتين إحداهما بدرجة والأخرى بدرجتين (١٥ درجة = ٥٠%). توزيع الدرجات: الوحدة الأولى ١٧ درجة، الوحدة الثانية ١٣ درجة. توزيع المستويات: فهم ١٥ درجة (٥٠%)، تطبيق ١٢ درجة (٤٠%)، مستويات عليا ٣ درجات (١٠%). الأسئلة الموضوعية مأخوذة من بنك sci1s-t1 (٦٠١ سؤالًا، ١٤ درسًا) بأسماء دروسه الحرفية، والأسئلة المقالية الخمسة مكتوبة على محتوى الدروس نفسها بإجابات نموذجية.",
        "sections": [
            {
                "title": "الوحدة الأولى: النظام البيئي المائي — ١٧ درجة",
                "marks": 17
            },
            {
                "title": "الوحدة الثانية: الغلاف الجوي — ١٣ درجة",
                "marks": 13
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 15,
        "estimateMinutes": 65
    },
    {
        "id": "sec-2--general-math--spec-paper-1",
        "title": "الرياضيات العامة — الصف الثاني الثانوي (أدبي) — ورقة على جدول المواصفات الرسمي",
        "subject": "الرياضيات العامة",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/General_Mathematics_ARABIC_Sec2_Tr1.pdf",
        "skipped": null,
        "note": "مواصفات امتحان الرياضيات (الرياضيات العامة) — الصف الثاني الثانوي، القسم الأدبي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (الجدول ٢/أولاً، ص٧). الزمن ثلاث ساعات والمجموع ٣٠ درجة: ١٥ مفردة موضوعية و٦ أسئلة مقالية (٣ بدرجتين و٣ بثلاث درجات). الأقسام ودرجاتها كما في الجدول: الدوال الحقيقية ٩ · الأسس واللوغاريتمات ٦ · النهايات ١٠ · حساب المثلثات ٥. نسب المستويات المطبوعة: فهم ٤٠٪ · تطبيق ٤٠٪ · حل مشكلات ٢٠٪.",
        "sections": [
            {
                "title": "الدوال الحقيقية — ٩ درجات",
                "marks": 9
            },
            {
                "title": "الأسس واللوغاريتمات — ٦ درجات",
                "marks": 6
            },
            {
                "title": "النهايات — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "حساب المثلثات — ٥ درجات",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "prep-3--german--spec-paper-1",
        "title": "اللغة الألمانية (لغة ثانية) — الصف الثالث الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_prep_all.pdf",
        "skipped": "جدول المواصفة موجود (ص٥ من Germany_prep_all.pdf)، والناقص هو كتاب الطالب — مفيش كتاب منشور للصف الثالث الإعدادي ٢٠٢٦/٢٠٢٧.",
        "note": "البنك والورقة قيد الإعداد — جدول المواصفة موجود، وكتاب الطالب مش منشور للصف الثالث الإعدادي ٢٠٢٦/٢٠٢٧.",
        "sections": [],
        "totalMarks": null,
        "document": false,
        "questionCount": 0,
        "marks": 0,
        "estimateMinutes": 15
    },
    {
        "id": "prep-2--arabic--spec-paper-1",
        "title": "اللغة العربية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "اللغة العربية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Arabic_language_prep2_t1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، الزمن ساعتان ونصف، الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي (ص٨-١٠ من ملف مواصفات اللغة العربية للمرحلة الإعدادية): ٣١ سؤالًا — ١٨ سؤالًا موضوعيًا (١٨ درجة = ٣٠%) و١٣ سؤالًا مقاليًا (٤٢ درجة = ٧٠%)، وفي الجدول صفَّان للمستويات: صف الدرجات في رأس الجدول (تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · مستويات عليا ١٣ = ٦٠ درجة، ١١٪/٢٠٪/٤٧٪/٢٢٪)، وصف عدد الأسئلة في أسفل الجدول (٧ · ١٠ · ٩ · ٤ ومجموعه ٣٠)؛ والورقة تطابق صف الدرجات بالحرف (٧/١٢/٢٨/١٣)، وعدد أسئلتها ٣١ كما في عمود الأسئلة، فلا يبقى فرق في الدرجات ولا في عدد الأسئلة، وإنما صف الأسئلة في الجدول نفسه لا يجمع لهذه الأرقام. الأقسام ودرجاتها كما في الجدول: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. نص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات المنهج، ومكتوبة كلها في الحقول المخصصة (teacherScript وpassage) لأن المواصفة تحدد عدد الأسطر لا النصوص نفسها. أما النصوص الشعرية فمن كتاب الطالب نفسه: بيتان من قصيدة «مصر التي في خاطري» (ص٤٥-٤٦)، وقائلها أحمد رامي كما في بطاقة الشاعر المطبوعة في الكتاب — وبنك المادة ar2p-118 يذكر أحمد رامي مطابقًا لبطاقة الشاعر في الكتاب. والبيت مطبوع في نص السؤال نفسه حتى تقف الورقة بنفسها.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "primary-5--arabic--spec-paper-1",
        "title": "اللغة العربية - الصف الخامس الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٥) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ الْخَامِسِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٥) فِي صَفْحَةِ ١٤ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf، وَعُنْوَانُ الْجَدْوَلِ نَفْسُهُ يُصَرِّحُ بِالصَّفِّ الْخَامِسِ. الْمَجْمُوعُ: ٣٠ دَرَجَةً مَطْبُوعَةً تُضْرَبُ ×٢ لِتَصْحِيحِ الدَّرَجَةِ مِنْ ٦٠ (حَسَبَ قَرَارِ ١٣٦ بِتَارِيخِ ٢٠٢٤/٨/١٢ الْمَطْبُوعِ أَسْفَلَ الْجَدْوَلِ)، وَالزَّمَنُ الْمَطْبُوعُ سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). التَّوْزِيعُ فِي مِقْيَاسِ ٣٠: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِير ٥ (٣+١+١) = ٣٠، ثُمَّ ×٢ = ٦٠. نُصُوصُ الْقِرَاءَةِ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «لَمْ أُلَوِّثْ مَاءَ النَّهْرِ» ص١٠-١١، وَ«بَطَلُ كُلِّ الْمُشْكِلَاتِ» ص٢٤. أَمَّا الْأَنَاشِيدُ فَالْمَنْقُولُ فِي حَقْلِ النَّصِّ هُوَ مَطْلَعُ نَشِيدِ «حِكَايَةُ عَطَاءٍ» لِأَحْمَدَ شَوْقِي ص٣٩: الْبَيْتَانِ الْأَوَّلَانِ (النِّيلُ الْعَذْبُ هُوَ الْكَوْثَرْ / وَالْجَنَّةُ شَاطِئُهُ الْأَخْضَرْ، رَيَّانُ الصَّفْحَةِ وَالْمَنْظَرْ / مَا أَبْهَى الْخُلْدَ وَمَا أَنْظَرْ). وَقَدْ تُرِكَتْ بَقِيَّةُ الْأَبْيَاتِ خَارِجَ الْوَرَقَةِ لِأَنَّ تَرْتِيبَ الشَّطْرَيْنِ فِي عَمُودَيِ الصَّفْحَةِ لَمْ يَثْبُتْ حَرْفًا بِحَرْفٍ مِنَ الْمَسْحِ، وَلَا يُصْلَحُ الشِّعْرُ بِالتَّخْمِينِ. وَأَسْئِلَةُ الْأَنَاشِيدِ مَبْنِيَّةٌ عَلَى الْبَيْتَيْنِ وَعَلَى مُفْرَدَاتِ النَّصِّ الْمَطْبُوعَةِ مَعَهُ. نَصُّ الِاسْتِمَاعِ «سِرُّ الْحَيَاةِ» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 18,
        "estimateMinutes": 105
    },
    {
        "id": "prep-1--arabic--spec-paper-1",
        "title": "اللغة العربية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي",
        "subject": "اللغة العربية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، الزمن ساعتان ونصف، الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي (ص٧ من ملف مواصفات اللغة العربية للمرحلة الإعدادية): ٣١ سؤالًا — ١٨ سؤالًا موضوعيًا (١٨ درجة = ٣٠%) و١٣ سؤالًا مقاليًا (٤٢ درجة = ٧٠%)، والمستويات: تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · مستويات عليا ١٣، مطابقة لصفوف الجدول ورأسه. الأقسام ودرجاتها كما في الجدول: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. نص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات المنهج، ومكتوبة كلها في الحقول المخصصة (teacherScript وpassage) لأن المواصفة تحدد عدد الأسطر لا النصوص نفسها. أما النصوص الشعرية فمن كتاب الطالب نفسه: بيتان من قصيدة «وجه الوطن» (ص٤١)، وقائلها فاروق جويدة كما في بطاقة الشاعر المطبوعة في الكتاب (ص٤٠). وأسئلة النصوص الشعرية أُعيدت صياغتها لتقف بنفسها دون الإحالة إلى أبيات غير مطبوعة.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "primary-6--arabic--spec-paper-1",
        "title": "اللغة العربية - الصف السادس الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٥) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ السَّادِسِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٦) فِي صَفْحَةِ ١٥ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf، وَعُنْوَانُ الْجَدْوَلِ يُصَرِّحُ بِالصَّفِّ السَّادِسِ. الْمَجْمُوعُ: ٣٠ دَرَجَةً مَطْبُوعَةً تُضْرَبُ ×٢ لِتَصْحِيحِ الدَّرَجَةِ مِنْ ٦٠ (قَرَارُ ١٣٦ بِتَارِيخِ ٢٠٢٤/٨/١٢)، وَالزَّمَنُ سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). التَّوْزِيعُ فِي مِقْيَاسِ ٣٠: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِير ٥ (٣+١+١) = ٣٠، ثُمَّ ×٢ = ٦٠. النُّصُوصُ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «كَنْزٌ لَا يُقَدَّرُ بِثَمَنٍ» ص١٠، وَ«اصْنَعْ قَرَارَكَ» ص٢٥، وَنَصُّ «إِلَى الشَّبَابِ» لِإِبْرَاهِيمَ نَاجِي ص٤٠ كَامِلًا (سِتَّةُ أَبْيَاتٍ). نَصُّ الِاسْتِمَاعِ «سَمَرُ تُطَوِّرُ نَفْسَهَا» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 18,
        "estimateMinutes": 105
    },
    {
        "id": "primary-6--ict--spec-paper-1",
        "title": "تكنولوجيا المعلومات والاتصالات — الصف السادس الابتدائي — ورقة على مواصفة الوزارة الرسمية (٦٠ درجة)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "primary-6",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary6/Term1/StudentBook/ICT_ARABIC_Prim6_TR1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ درجة كما في مواصفة الوزارة لمادة تكنولوجيا المعلومات والاتصالات للمرحلة الابتدائية (Ict_4_5_6.pdf، ص٥-٦): امتحان نهاية الفصل الدراسي ٦٠ درجة، ونوع الأسئلة اختيار من متعدد وصح وخطأ، والمستويات تذكر وفهم وتطبيق وحل مشكلات. المواصفة لا تحدد عددًا للأسئلة ولا جدول توزيع لكل سؤال، فالتوزيع المختار هنا: ٢٠ سؤالًا اختيار من متعدد (٤٠ درجة) + ١٠ أسئلة صح وخطأ (٢٠ درجة)، بواقع درجتين لكل سؤال، على دروس الوحدة الأولى (شبكات الكمبيوتر · التكنولوجيا المستقبلية · التكنولوجيا المتطورة لذوي الاحتياجات الخاصة · أدوات البحث الرقمي · كيف تعمل أنظمة تشغيل الأجهزة · أنا مصمم مواقع إنترنت) والوحدة الثانية (عالم الألعاب الإلكترونية · حماية بياناتي الرقمية · كن بطل الأمن السيبراني · التداول المالي الإلكتروني · الحوسبة السحابية · تطبيقات التخزين السحابي). أسئلة الاختيار من متعدد من بنك المادة ict6-t1 (ص٨-٢٧ و٢٩-٥٧ من كتاب الطالب)، وأسئلة صح وخطأ مكتوبة على نفس دروس الكتاب، وكل سؤال مذكور في حقل why باسم درسه ومستواه.",
        "sections": [
            {
                "title": "اختيار من متعدد (٢٠ سؤالًا — ٤٠ درجة)",
                "marks": 40
            },
            {
                "title": "صح وخطأ (١٠ أسئلة — ٢٠ درجة)",
                "marks": 20
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 60,
        "estimateMinutes": 45
    },
    {
        "id": "primary-5--ict--spec-paper-1",
        "title": "تكنولوجيا المعلومات والاتصالات — الصف الخامس الابتدائي — ورقة على مواصفة الوزارة الرسمية (٦٠ درجة)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "primary-5",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary5/Term1/StudentBook/ICT_ARABIC_Prim5_TR1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ درجة كما في مواصفة الوزارة لمادة تكنولوجيا المعلومات والاتصالات للمرحلة الابتدائية (Ict_4_5_6.pdf، ص٥-٦): امتحان نهاية الفصل الدراسي ٦٠ درجة، ونوع الأسئلة اختيار من متعدد وصح وخطأ، والمستويات تذكر وفهم وتطبيق وحل مشكلات. المواصفة لا تحدد عددًا للأسئلة ولا جدول توزيع لكل سؤال، فالتوزيع المختار: ٢٠ سؤالًا اختيار من متعدد (٤٠ درجة) + ١٠ أسئلة صح وخطأ (٢٠ درجة)، بواقع درجتين لكل سؤال، على دروس الوحدة الأولى (الأجهزة الملحقة بالحاسب الآلي · الشبكات وأنواعها · أنظمة التواصل الذكية · مشكلات الاتصال بالإنترنت وخطوات حلها · الملفات الرقمية وكيفية التعامل معها · مشاركة المعلومات: متى وأين وكيف؟) والوحدة الثانية (أساليب حماية البيانات والمعلومات · إدارة كلمات المرور · طرق التعامل مع المواقع الإلكترونية الاحتيالية · حقوق النشر · الأمن الوقائي وانتقاء المصادر الرقمية · توثيق المعلومات). أسئلة الاختيار من متعدد من بنك المادة ict5-t1 على كتاب الطالب، وأسئلة صح وخطأ مكتوبة على نفس دروس الكتاب، وكل سؤال مذكور في حقل why باسم درسه ومستواه.",
        "sections": [
            {
                "title": "اختيار من متعدد (٢٠ سؤالًا — ٤٠ درجة)",
                "marks": 40
            },
            {
                "title": "صح وخطأ (١٠ أسئلة — ٢٠ درجة)",
                "marks": 20
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 60,
        "estimateMinutes": 45
    },
    {
        "id": "primary-4--ict--spec-paper-1",
        "title": "تكنولوجيا المعلومات والاتصالات — الصف الرابع الابتدائي — ورقة على مواصفة الوزارة الرسمية (٦٠ درجة)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "primary-4",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_4_5_6.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Primary/Primary4/Term1/StudentBook/ICT_ARABIC_Prim4_TR1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ درجة كما في مواصفة الوزارة لمادة تكنولوجيا المعلومات والاتصالات للمرحلة الابتدائية (Ict_4_5_6.pdf، ص٥-٦): امتحان نهاية الفصل الدراسي ٦٠ درجة، ونوع الأسئلة اختيار من متعدد وصح وخطأ، والمستويات تذكر وفهم وتطبيق وحل مشكلات. المواصفة لا تحدد عددًا للأسئلة ولا جدول توزيع لكل سؤال، فالتوزيع المختار: ٢٠ سؤالًا اختيار من متعدد (٤٠ درجة) + ١٠ أسئلة صح وخطأ (٢٠ درجة)، بواقع درجتين لكل سؤال، على دروس الوحدة الأولى (أدوات الاستكشافات العلمية · أجهزة الحاسب ومكوناتها · أنظمة التشغيل · التكنولوجيا المساعدة · المشكلات التكنولوجية الشائعة وحلولها · مصادر جمع البيانات وتحليلها) والوحدة الثانية (الحماية من مخاطر شبكة الإنترنت · الاستخدام الصحيح والأخلاقي لتكنولوجيا المعلومات · عمليات البحث على شبكة الإنترنت · الجهات المسئولة عن حل مشكلات الإنترنت · الأمان الرقمي · مشروع تطبيقي). أسئلة الاختيار من متعدد من بنك المادة ict4-t1 على كتاب الطالب، وأسئلة صح وخطأ مكتوبة على نفس دروس الكتاب، وكل سؤال مذكور في حقل why باسم درسه ومستواه.",
        "sections": [
            {
                "title": "اختيار من متعدد (٢٠ سؤالًا — ٤٠ درجة)",
                "marks": 40
            },
            {
                "title": "صح وخطأ (١٠ أسئلة — ٢٠ درجة)",
                "marks": 20
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 60,
        "estimateMinutes": 45
    },
    {
        "id": "sec-2--geography--spec-paper-1-v2",
        "title": "جغرافيا التنمية — الصف الثاني الثانوي — ورقة على جدول المواصفات الرسمي",
        "subject": "جغرافيا التنمية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Geography_sec_2.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry2/Term1/StudentBook/Geography_Sec2_Tr1.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — الفصل الدراسي الأول — الصف الثاني الثانوي (Geography_sec_2.pdf، ص٤). ٣٠ درجة · ١٢٠ دقيقة · ١٨ سؤالًا: ١٢ اختيار من متعدد (٩×١ + ٣×٢) و٦ مقالية (٣×٣ + ٣×٢). الوحدتان: مدخل إلى جغرافية التنمية ٩ · موارد البيئة ٢١. المستويات: فهم ١٢ · تطبيق ١٢ · عليا ٦.",
        "sections": [
            {
                "title": "الوحدة الأولى: مدخل إلى جغرافية التنمية",
                "marks": 9
            },
            {
                "title": "الوحدة الثانية: جغرافية التنمية: موارد البيئة",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 15,
        "estimateMinutes": 80
    },
    {
        "id": "prep-2--french-1--spec-paper-1",
        "title": "Français (1ère langue étrangère) - 2ème année préparatoire - 1er semestre - Épreuve modèle selon la spécification ministérielle",
        "subject": "اللغة الفرنسية-لغة أجنبية أولى",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_Prep_all.pdf",
        "skipped": null,
        "note": "الورقة مبنية على جدول المواصفات المنشور لسنة ٢٠٢٦/٢٠٢٧ (صفحة ٥ من French_1_Prep_all.pdf): درجة كلية ٣٠، زمن ساعتان، بدون نص بوكليت على الجدول. توزيع الدرجات كما في الجدول: سؤال الفهم ١٢ (٤ أسئلة مفتوحة ٤×٢ + ٤ اختيار من متعدد ٤×١)، تمارين اللغة ١٢ (٥ اختيار من متعدد ٥×١ + ٤ «افعل كما هو مطلوب» ٤×١ + ٣ تصريف ٣×١)، التعبير ٦ (موقفان من ثلاثة ٢×١ + موضوع واحد من موضوعين ٤). المجموع ١٢+١٢+٦ = ٣٠. الجدول يطلب «نص غير مقروء» من ١٠٠ إلى ١١٠ كلمات مرتبط بالمحتوى اللغوي للكتاب، فالنص هنا مكتوب للامتحان (104 كلمة) ولم أنسبه لصفحة في الكتاب. الإجابات النموذجية للأسئلة المفتوحة موجودة في modelAnswer.",
        "sections": [
            {
                "title": "1ère question : Compréhension (document non vu)",
                "marks": 12
            },
            {
                "title": "2ème question : Exercices de langue",
                "marks": 12
            },
            {
                "title": "3ème question : Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 22,
        "marks": 9,
        "estimateMinutes": 145
    },
    {
        "id": "prep-2--french-2--spec-paper-1",
        "title": "Français (2ème langue étrangère) - 2ème année préparatoire - 1er semestre - Épreuve modèle selon la spécification ministérielle",
        "subject": "اللغة الفرنسية-لغة أجنبية ثانية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_Prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول المواصفات المنشور ٢٠٢٦/٢٠٢٧ (صفحة ٤ من French_2_Prep_all.pdf): درجة كلية ٣٠، زمن ساعة ونصف، والجدول بينص إن الإجابة في نفس ورقة الأسئلة، ومفيش عليه نص بوكليت. التوزيع كما هو مطبوع: فهم ١٢ (سؤالان مغلقان بنعم/لا ٢×١ + سؤالان بأدوات استفهام ٢×١ + أربع جمل تُكمَل بكلمتين ٤×٢)، تمارين لغة ١٢ (٤ اختيار من متعدد ٤×٢ + سؤالا تصريف ٢×٢)، تعبير ٦ (ثلاث جمل تُكمَل ٣×٢). المجموع ١٢+١٢+٦ = ٣٠. الجدول يطلب نصاً من ٤٠ إلى ٥٠ كلمة، فالنص المكتوب ٤٠ كلمة ولم يُنسب لصفحة في الكتاب. الجدول بيذكر أيضاً أن الدرجة النهائية تُعادل بقرار وزاري ١٣٧ لسنة ٢٠٢٥ (٥٠٪) — ده يخص التصحيح مش شكل الورقة، والدرجة المطبوعة ٣٠ هي المعتمدة.",
        "sections": [
            {
                "title": "1ère question : La compréhension",
                "marks": 12
            },
            {
                "title": "2ème question : Exercices de langue",
                "marks": 12
            },
            {
                "title": "3ème question : Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 8,
        "estimateMinutes": 135
    },
    {
        "id": "prep-2--german-2--spec-paper-1",
        "title": "Deutsch (2. Fremdsprache) - 2. Klasse Vorbereitungsschule - 1. Semester - Musterprüfung nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول المواصفات المنشور ٢٠٢٦/٢٠٢٧ للصف الثاني الإعدادي، اللغة الألمانية لغة أجنبية ثانية (صفحة ٤ من Germany_prep_all.pdf): **٣٠ درجة، ٩٠ دقيقة**، محتوى الترم Lektionen 5&6 من كتاب Ping Pong 1/2. التوزيع كما هو مطبوع: Texterfassung ١٢ (٣ اختيار من متعدد ٣×٢ + ٣ أسئلة نعم/لا ٣×٢)، Grammatik ٦ (٣ اختيار من متعدد ٣×١ + ٣ جمل ٣×١)، Schreiben ٦ (٣ جمل تُبنى من كلمات معطاة، الفعل مصرّف، والجملة لا تزيد عن ٤ كلمات، ٣×٢)، Dialogergänzung ٦ (حوار بثلاث فراغات ٣×٢). المجموع ١٢+٦+٦+٦ = ٣٠، والنسب المطبوعة ٤٠+٢٠+٢٠+٢٠ = ١٠٠٪. الجدول مش بينص على طول نص القراءة ولا على بوكليت، فالنص قصير بمستوى الدرس (Lektionen 5&6) وهو نص أصلي مكتوب للامتحان ومش منسوب لصفحة في الكتاب.",
        "sections": [
            {
                "title": "1. Texterfassung",
                "marks": 12
            },
            {
                "title": "2. Grammatik",
                "marks": 6
            },
            {
                "title": "3. Schreiben",
                "marks": 6
            },
            {
                "title": "4. Dialogergänzung",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 110
    },
    {
        "id": "prep-2--spanish-2--spec-paper-1",
        "title": "Español (2ª lengua extranjera) - 2º curso preparatorio - 1er semestre - Examen modelo según la especificación ministerial",
        "subject": "اللغة الإسبانية-لغة أجنبية ثانية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول المواصفات المنشور ٢٠٢٦/٢٠٢٧ للصف الثاني الإعدادي، الإسبانية لغة أجنبية ثانية (صفحة ٤ من Spanish_prep_all.pdf): برنامج Ele Actual A1، الدروس ٥-٦، **٣٠ درجة، ٩٠ دقيقة**، مفيش نص بوكليت. التوزيع كما هو مطبوع: فهم القراءة ١٢ (٣ اختيار من متعدد ٣×٢ + ٣ أسئلة sí/no ٣×٢)، القواعد ٦ (٣ اختيار من متعدد ٣×١ + ٣ جمل بفراغات ٣×١)، تكوين جمل من كلمات مبعثرة ٦ (٣×٢، والفعل مصرّف، والجملة لا تزيد عن ٤ كلمات)، إكمال حوار ٦ (٣×٢). المجموع ١٢+٦+٦+٦ = ٣٠ ✓ والنسب ٤٠+٢٠+٢٠+٢٠ = ١٠٠٪ ✓ الجدول مش بيحدد طول نص القراءة ولا نوعه، فالنص نص أصلي قصير عن الأسرة والمتجر بمستوى الدروس ٥-٦ ومذكور في `note` إنه مش من الكتاب.",
        "sections": [
            {
                "title": "I. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "II. Gramática",
                "marks": 6
            },
            {
                "title": "III. Formar frases",
                "marks": 6
            },
            {
                "title": "IV. Completar el diálogo",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 16,
        "marks": 9,
        "estimateMinutes": 110
    },
    {
        "id": "sec-3--pure-math--spec-paper-2",
        "title": "الرياضيات البحتة — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الثاني",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا توجد ورقة مواصفات منشورة للصف الثالث الثانوي؛ الهيكل مأخوذ من النموذج الاسترشادي الرسمي الثاني للرياضيات البحتة (الشعبة العلمية رياضيات) المنشور على مستودع الوزارة، والرابط في sourceUrl. النموذج يذكر الزمن «ساعتان» فمكتوب كما هو، ويعلن درجة كل سؤال في ترويسة كل قسم: أولاً ١٠ أسئلة اختيار من متعدد بدرجة (١٠)، ثانياً ٨ أسئلة اختيار من متعدد بدرجتين (١٦)، ثالثاً سؤالان مقاليان بدرجتين (٤)، فالمجموع ٣٠ درجة و٢٠ سؤالاً. الدرجات والزمن من النموذج وليست مخترعة. أسئلة الورقة جديدة على مقرر الفصل الدراسي الأول (الأعداد المركبة، نظرية ذات الحدين، المتجهات والهندسة الفراغية، النهايات والاتصال والاشتقاق، التكامل)، وكل إجابة محسوبة ومراجعة. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) \"كل سؤال درجة واحدة\"",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) \"كل سؤال درجتين\"",
                "marks": 16
            },
            {
                "title": "ثالثاً: الأسئلة المقالية \"كل سؤال درجتين\"",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 18,
        "estimateMinutes": 45
    },
    {
        "id": "sec-3--arabic--spec-paper-2",
        "title": "اللغة العربية — الصف الثالث الثانوي — النموذج الثاني على هيكل النموذج الاسترشادي الرسمي",
        "subject": "اللغة العربية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_2.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور لهذه المادة في مكتبة الوزارة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الثاني (Arabic_3Secondary_2.pdf) لا على جدول مواصفات. النموذج الرسمي لا ينشر زمناً ولا درجات: لا زمن مكتوب ولا درجة لكل سؤال ولا مجموع؛ لذلك تُركت الدرجات والزمن فارغة بدل اختراعها. الهيكل مقلَّد من النموذج: ٥٥ سؤالاً، أربعة وخمسون منها اختيار من متعدد والآخر سؤال تعبير. النموذج الرسمي لا يطبع عناوين أقسام مطبوعة أصلاً، والأقسام الستة هنا تجميعي أنا لأسئلة النموذج بحسب موضوعها (قراءة وفهم بنصين، أدب ونصوص، بلاغة وتحليل، نحو، تعبير) وليست عناوين منقولة من الملف. النصان القرائيان مكتوبان لهذه الورقة وليسا منقولين، والأبيات الشعرية المنقولة أبيات قديمة من المتنبي، وكل سؤال في الأدب والبلاغة والنحو مبني على مقرر الصف الثالث الثانوي. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: القراءة والفهم — النص الأول (٧ أسئلة)",
                "marks": null
            },
            {
                "title": "أولاً: القراءة والفهم — النص الثاني (٧ أسئلة)",
                "marks": null
            },
            {
                "title": "ثانياً: الأدب والنصوص (١٢ سؤالاً)",
                "marks": null
            },
            {
                "title": "ثالثاً: البلاغة والتحليل الأدبي (٩ أسئلة)",
                "marks": null
            },
            {
                "title": "رابعاً: النحو (١٧ سؤالاً)",
                "marks": null
            },
            {
                "title": "خامساً: التعبير (٣ أسئلة)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 55,
        "marks": 54,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--french-1--official-model-2",
        "title": "Français (langue étrangère première) - 3ème année secondaire - Modèle ministériel officiel n° 2 (2025-2026)",
        "subject": "اللغة الفرنسية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/French_1_3_Secondar_2.pdf",
        "skipped": null,
        "note": "ده **ملف الوزارة نفسه** (النموذج الاسترشادي الثاني، لغة فرنسية أولى، ثالثة ثانوي) — منقول بالكامل: ٤٢ سؤالاً، بنفس شكل النموذج الأول. **مافيش ترويسة درجات ولا زمن مطبوعين** في الملف، فـ totalMarks و minutes و marks متروكين null ومش مخترعين. الأقسام زي ما هي مطبوعة: «أولاً – الأسئلة الموضوعية» = ١-٣٩ (نص ١ « Mbappé »: ١-١٠، نص ٢ « Ma Planète »: ١١-٢٠، II: ٢١-٢٨، III: ٢٩-٣٩)، و«ثانياً – الأسئلة المقالية» = ٤٠-٤١ (رواية Monte Cristo) و٤٢ (تعبير ٨٠-١٠٠ كلمة). الإجابات الـ٣٩ محسوبة عندنا لأن ملف الوزارة ما بينشرش نموذج إجابة — معلّمة بكده في why. سؤال ٤١ (نصيحة Monte-Cristo لمورسيرف) إجابته محتاجة تأكيد من نص الرواية قبل النشر.",
        "sections": [
            {
                "title": "أولا – الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            },
            {
                "title": "ثانيا – الأسئلة المقالية",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 42,
        "marks": 39,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--applied-math--spec-paper-2",
        "title": "الرياضيات التطبيقية — الصف الثالث الثانوي — النموذج الثاني على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الرياضيات التطبيقية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_2.pdf",
        "skipped": null,
        "note": "المواصفة مأخوذة من النموذج الاسترشادي الرسمي الثاني (Applid_Math_AR_3Secondary_2.pdf) لأنه لا يوجد جدول مواصفات منشور للمادة. النموذج الرسمي يذكر الزمن (ساعتان) ويحدد درجات الأسئلة: أولاً ١٠ أسئلة اختيار من متعدد بدرجة لكل سؤال، ثانياً ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثالثاً سؤالان مقاليان بدرجتين لكل سؤال؛ فالمجموع ٣٠ درجة وعدد الأسئلة ٢٠، وقد نُقلت هذه الأرقام كما هي. عناوين الأقسام منقولة بالحرف من الملف الرسمي. أسئلة الورقة مكتوبة لهذه الورقة على مقرر الرياضيات التطبيقية (الاستاتيكا والحركة) للشعبة العلمية رياضيات، وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجة واحدة»",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجتان»",
                "marks": 16
            },
            {
                "title": "ثالثاً: الأسئلة المقالية (كل سؤال درجتان)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 18,
        "estimateMinutes": 45
    },
    {
        "id": "sec-3--english-1--official-model-1",
        "title": "English (First Foreign Language) - Third Secondary - Official ministry model 1 (2025-2026)",
        "subject": "اللغة الإنجليزية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_1.pdf",
        "skipped": null,
        "note": "ده **ملف الوزارة نفسه** (Practice Test (1)، إنجليزي لغة أولى، ثالثة ثانوي) — منقول بالكامل: ٤٢ سؤالاً. **الدرجات مطبوعة في الملف على شكل عناوين أقسام**، مش ترويسة: «أسئلة موضوعية بدرجة واحدة» للأسئلة ١-٢٧، و«أسئلة موضوعية بدرجتين» للأسئلة ٢٨-٣٩، و«أسئلة مقالية بدرجتين» للأسئلة ٤٠-٤١، و«أسئلة مقالية بخمسة درجات» للسؤال ٤٢. فالمجموع المحسوب من المطبوع = ٢٧×١ + ١٢×٢ + ٢×٢ + ١×٥ = **٦٠ درجة** (مش مخترعة — دي حاصل ضرب العناوين المطبوعة في عدد الأسئلة). **الزمن مش مطبوع** في الملف فـ minutes = null. الإجابات محسوبة عندنا (مافيش نموذج إجابة منشور)، وسؤالان ١٧ و١٩ إجابتهما معلّمة بأنها محتاجة تأكيد. الأسئلة ٣٦-٣٧ ترجمة عربي (البدائل منقولة من صورة الصفحة ٨ لتصحيح تشويه استخراج النص العربي)، و٣٨-٣٩ ترجمة إنجليزي.",
        "sections": [
            {
                "title": "أسئلة موضوعية بدرجة واحدة",
                "marks": 27
            },
            {
                "title": "أسئلة موضوعية بدرجتين",
                "marks": 24
            },
            {
                "title": "أسئلة مقالية بدرجتين",
                "marks": 4
            },
            {
                "title": "أسئلة مقالية بخمسة درجات",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 42,
        "marks": 51,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--english-1--official-model-2",
        "title": "English (First Foreign Language) - Third Secondary - Official ministry model 2 (2025-2026)",
        "subject": "اللغة الإنجليزية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/English_language1_3_Secondary_2.pdf",
        "skipped": null,
        "note": "ده **ملف الوزارة نفسه** (Practice Test (2)، إنجليزي لغة أولى، ثالثة ثانوي) — منقول بالكامل: ٤٢ سؤالاً. **الدرجات مطبوعة كعناوين أقسام**: «أسئلة موضوعية بدرجة واحدة» ١-٢٧ (٢٧)، «أسئلة موضوعية بدرجتين» ٢٨-٣٩ (١٢×٢ = ٢٤)، «أسئلة مقالية بدرجتين» ٤٠-٤١ (٢×٢ = ٤)، «أسئلة مقالية بخمس درجات» ٤٢ (٥). المجموع = **٦٠ درجة** محسوبة من المطبوع. **الزمن مش مطبوع** → minutes = null. الإجابات محسوبة عندنا. الأسئلة ١٠ و٢٩ و٣٨ إجاباتها معلّمة بأنها محتاجة تأكيد (بدائل ناقصة أو مكررة في الأصل). ٣٦-٣٧ ترجمة عربي (البدائل منقولة من صورة الصفحة ٨)، ٣٨-٣٩ ترجمة إنجليزي. ملاحظة: أسماء الأسئلة المقالية في الملف مكتوبة «اسئله» بإملاء مبسط — سيبناهم بالشكل القياسي في أسماء الأقسام.",
        "sections": [
            {
                "title": "أسئلة موضوعية بدرجة واحدة",
                "marks": 27
            },
            {
                "title": "أسئلة موضوعية بدرجتين",
                "marks": 24
            },
            {
                "title": "أسئلة مقالية بدرجتين",
                "marks": 4
            },
            {
                "title": "أسئلة مقالية بخمس درجات",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 42,
        "marks": 51,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--physics--spec-paper-2",
        "title": "الفيزياء — الصف الثالث الثانوي — النموذج الثاني على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الثاني (Physics_AR_3_Secondary_2.pdf، ٢٦ صفحة). النموذج الرسمي لا يذكر زمناً في أي صفحة (الغلاف يحمل اسم النموذج والعام فقط)، فتُرك الزمن فارغاً بدل اختراعه؛ أما الدرجات فهي منصوصة في عناوين الأقسام نفسها: أولاً ٣٢ سؤال اختيار من متعدد بدرجة لكل سؤال (٣٢ درجة)، ثانياً ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال (٢٤ درجة)، ثالثاً سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات)، فالمجموع ٦٠ درجة وعدد الأسئلة ٤٦. عناوين الأقسام منقولة بالحرف من الملف الرسمي. الأسئلة مكتوبة لهذه الورقة على مقرر الفيزياء للصف الثالث الثانوي (الكهربية التيارية والمغناطيسية والحث والفيزياء الحديثة والإلكترونيات) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجة واحدة»",
                "marks": 32
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجتين»",
                "marks": 24
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال من درجتين»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--german-2--official-model-1",
        "title": "Deutsch (Zweite Fremdsprache) - Dritte Sekundarstufe - Offizielle Musteprüfung 1 (2025-2026)",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Deutschl_anguage_3_Secondary_1.pdf",
        "skipped": null,
        "note": "ده **ملف الوزارة نفسه** (Musterprüfung (1)، ألماني لغة ثانية، ثالثة ثانوي) — منقول بالكامل: ٤٢ سؤالاً. **مافيش درجات ولا زمن مطبوعين** في الملف (لا ترويسة ولا عناوين درجات) → كل الدرجات و totalMarks و minutes = null. الأقسام زي ما هي مطبوعة: Texterfassung (نص ١: ١-٦)، Texterfassung (نص ٢: ٧-١٢)، Grammatik (١٣-٣٤)، Übersetzung (٣٥-٣٩)، Die Novelle «Die Welle» (٤٠-٤١)، Schriftlicher Ausdruck (٤٢). استخراج النص بيخرّب أرقام أسئلة الترجمة (بيطلع ٥٧ و٥٦ و٥٣ و٥٩ بدل ٣٥-٣٩) — راجعت الصفحات ٩-١١ بالصورة والترقيم الصح ٣٥-٣٩. الأسئلة ٣٥-٣٩ بدائلها عربي وألماني منقولة من صور الصفحات ٩-١١. الإجابات محسوبة عندنا؛ ١٠ و١٧ و٤١ معلّمة بأنها محتاجة تأكيد. تنبيه نقل: السؤال ٢٣ كان فيه خيار مكرر حرفيًا (neben den – auf dem مرتين) فتم حذف التكرار فقط وبقى ٣ خيارات كما في الأصل، ولم يُخترع خيار رابع.",
        "sections": [
            {
                "title": "Texterfassung (Text 1)",
                "marks": null
            },
            {
                "title": "Texterfassung (Text 2)",
                "marks": null
            },
            {
                "title": "Grammatik",
                "marks": null
            },
            {
                "title": "Übersetzung",
                "marks": null
            },
            {
                "title": "Die Novelle (die Welle)",
                "marks": null
            },
            {
                "title": "Schriftlicher Ausdruck",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 42,
        "marks": 39,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--german-2--official-model-2",
        "title": "Deutsch (Zweite Fremdsprache) - Dritte Sekundarstufe - Offizielle Musterprüfung 2 (2025-2026)",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Deutschl_anguage_3_Secondary_2.pdf",
        "skipped": null,
        "note": "ده **ملف الوزارة نفسه** (Musterprüfung (2)، ألماني لغة ثانية، ثالثة ثانوي) — منقول بالكامل: ٤٢ سؤالاً. **مافيش درجات ولا زمن مطبوعين** → كل الدرجات و totalMarks و minutes = null. الأقسام: Texterfassung (نص ١ «Plastik»: ١-٦)، Texterfassung (نص ٢ «Homeoffice»: ٧-١٢)، Grammatik (١٣-٣٤)، Übersetzung (٣٥-٣٩)، Die Novelle «Die Welle» (٤٠-٤١)، Schriftlicher Ausdruck (٤٢). الأسئلة ٣٥-٣٩ بدائلها عربي/ألماني منقولة من صور الصفحات ١١-١٣. الإجابات محسوبة عندنا؛ ١١ و٢٦ و٢٨ و٤١ معلّمة بأنها محتاجة تأكيد.",
        "sections": [
            {
                "title": "Texterfassung (Text 1)",
                "marks": null
            },
            {
                "title": "Texterfassung (Text 2)",
                "marks": null
            },
            {
                "title": "Grammatik",
                "marks": null
            },
            {
                "title": "Übersetzung",
                "marks": null
            },
            {
                "title": "Die Novelle (die Welle)",
                "marks": null
            },
            {
                "title": "Schriftlicher Ausdruck",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 42,
        "marks": 39,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--chemistry--spec-paper-2",
        "title": "الكيمياء — الصف الثالث الثانوي — النموذج الثاني على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الثاني (Chemistry_AR_3_Secondary_2.pdf، ٩ صفحات). الملف الرسمي لا يذكر زمناً ولا درجات (لا في الغلاف ولا في العناوين)، فتُركت فارغة بدل اختراعها. الهيكل: ٤٤ سؤال اختيار من متعدد تحت العنوان المطبوع «اختر الإجابة الصحيحة:»، ثم سؤالان مقاليان تحت العنوان المطبوع «أسئلة مقالية:» كل منهما بأربعة مطالب — وهذان هما العنوانان الوحيدان المطبوعان في الملف، فنُقلا بالحرف ولم أضف عناوين أقسام من عندي. الأسئلة مكتوبة لهذه الورقة على مقرر الكيمياء للصف الثالث الثانوي (الكيمياء الكهربية والاتزان والعضوية واستخلاص الفلزات والتحليل النوعي) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "اختر الإجابة الصحيحة:",
                "marks": null
            },
            {
                "title": "أسئلة مقالية:",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--french-1--official-model-1",
        "title": "Français (langue étrangère première) - 3ème année secondaire - Modèle ministériel officiel n° 1 (2025-2026)",
        "subject": "اللغة الفرنسية",
        "year": "sec-3",
        "kind": "ministry",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/French_1_3_Secondar_1.pdf",
        "skipped": null,
        "note": "ده **ملف الوزارة نفسه** (النموذج الاسترشادي الأول، لغة فرنسية أولى، ثالثة ثانوي) — منقول بالكامل: ٤٢ سؤالاً. **الملف ما فيهوش ترويسة درجات ولا زمن مطبوعين**، فـ totalMarks و minutes و marks لكل سؤال متروكين null ومش مخترعين. الأقسام زي ما هي مطبوعة: «أولاً – الأسئلة الموضوعية (الاختيار من متعدد)» = الأسئلة ١-٣٩ (I-A نص ١: ١-١٠، I-B نص ٢: ١١-٢٠، II: ٢١-٢٨، III: ٢٩-٣٩)، و«ثانياً – الأسئلة المقالية» = ٤٠-٤١ (رواية Le Comte de Monte Cristo) و٤٢ (تعبير ٨٠-١٠٠ كلمة). الترقيم في الأصل بيحط «VI» قبل «V» — سيبناه زي ما هو مطبوع ومذكور هنا. ملف الوزارة ما بينشرش نموذج إجابة، فكل الإجابات محسوبة عندنا ومعلّمة بكده في why. السؤال ١٥ معطوب في الأصل: البدائل الأربعة لا تطابق النص، فسيبناه بلا إجابة (answer: null، scored: false) بدل التخمين. تنبيه نقل: السؤال ٢٩ كان فيه خيار مكرر حرفيًا (coûtées مرتين) فتم حذف التكرار فقط وبقى ٣ خيارات كما في الأصل، ولم يُخترع خيار رابع. والسؤال ١٥ إجابته فاضية في الأصل فسيبتها فاضية.",
        "sections": [
            {
                "title": "أولا – الأسئلة الموضوعية (الاختيار من متعدد)",
                "marks": null
            },
            {
                "title": "ثانيا – الأسئلة المقالية",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 42,
        "marks": 38,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--biology--spec-paper-2",
        "title": "الأحياء — الصف الثالث الثانوي — النموذج الثاني على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الثاني (Biology_AR_3_Secondary_2.pdf، ١٧ صفحة). النموذج الرسمي لا يذكر زمناً في أي صفحة (الغلاف يحمل اسم المادة والنموذج والعام فقط)، فتُرك الزمن فارغاً بدل اختراعه؛ أما الدرجات فهي منصوصة في عناوين الأقسام نفسها: أولاً ٣٢ سؤال اختيار من متعدد بدرجة لكل سؤال (٣٢ درجة)، ثانياً ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال (٢٤ درجة)، ثالثاً سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات)، فالمجموع ٦٠ درجة وعدد الأسئلة ٤٦. عناوين الأقسام منقولة بالحرف من الملف الرسمي. الأسئلة مكتوبة لهذه الورقة على مقرر الأحياء للصف الثالث الثانوي (الدعامة والحركة والتنسيق الهرموني والتكاثر والمناعة والوراثة والهندسة الوراثية والجيولوجيا) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجة واحدة»",
                "marks": 32
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال من درجتين»",
                "marks": 24
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال من درجتين»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--statistics--spec-paper-2",
        "title": "الإحصاء — الصف الثالث الثانوي (الشعبة الأدبية) — النموذج الثاني على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_2.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الثاني (Statistics_AR__3_Secondary_2.pdf، ٨ صفحات، الشعبة الأدبية). الزمن منصوص في رأس الملف الرسمي: «الزمن: ثلاث ساعات» = ١٨٠ دقيقة. الدرجات منصوصة في عناوين الأقسام نفسها: أولاً ١٠ أسئلة اختيار من متعدد بدرجة لكل سؤال (١٠ درجات)، ثانياً ٢٣ سؤال اختيار من متعدد بدرجتين لكل سؤال (٤٦ درجة)، ثالثاً سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات)، فالمجموع ٦٠ درجة وعدد الأسئلة ٣٥. عناوين الأقسام منقولة بالحرف من الملف الرسمي. الأسئلة مكتوبة لهذه الورقة على مقرر الإحصاء للصف الثالث الثانوي (الارتباط والانحدار، التوزيع الطبيعي، الاحتمالات، التوزيعات، التباين والانحراف المعياري، التقدير بفترة الثقة) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجة واحدة»",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال من درجتين»",
                "marks": 46
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال درجتين»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 35,
        "marks": 33,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--history--spec-paper-1-v2",
        "title": "التاريخ — الصف الثالث الثانوي — ورقة على هيكل النموذج الاسترشادي الرسمي الأول",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_1.pdf",
        "skipped": null,
        "note": "لا يوجد جدول مواصفات منشور للمادة، فبُنيت الورقة على هيكل النموذج الاسترشادي الرسمي الأول لمادة التاريخ (History_3_Secondary_1.pdf، ٨ صفحات، عنوانه «النموذج الأول لمادة التاريخ»). النموذج يتكون من ٤٤ سؤال اختيار من متعدد (كل سؤال بأربعة اختيارات) ثم سؤالين مقاليين من نوع «أثبت صدق العبارة» و«برهن على صدق العبارة»، ولا يذكر درجة لكل سؤال ولا زمناً في أي صفحة، فتُركت الدرجات والزمن فارغة بدل اختراعها. الملف الرسمي لا يطبع أي عناوين أقسام (الأسئلة مرقمة من ١ إلى ٤٦ مباشرة)، فعنوانا القسمين في هذه الورقة صياغة وصفية مني وليسا منقولين. الأسئلة مكتوبة لهذه الورقة على مقرر الصف الثالث الثانوي (مصر في العهد العثماني، الحملة الفرنسية، محمد علي وبناته، الاحتلال البريطاني والحركة الوطنية، ثورة ١٩١٩ ودستور ١٩٢٣ ومعاهدة ١٩٣٦، ثورة ٢٣ يوليو ١٩٥٢ وما بعدها، والقضية الفلسطينية) وليست منقولة من النموذج. أرقام صفحات الكتاب المدرسي غير مذكورة لأن نسخة الكتاب المتاحة لي غير قابلة للقراءة الآلية.",
        "sections": [
            {
                "title": "أسئلة الاختيار من متعدد (٤٤ سؤالاً)",
                "marks": null
            },
            {
                "title": "أسئلة مقالية (سؤالان)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "primary-1--arabic--spec-paper-1",
        "title": "اللغة العربية - الصف الأول الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. ملاحظتان: (١) صور سؤال المطابقة (سؤال ٨) أربع صور PNG مرفقة في خريطة الصور: prim1ar-fig-bayt و prim1ar-fig-kitab و prim1ar-fig-qalam و prim1ar-fig-kura. (٢) سؤال ٨ في الجدول درجاته ٤، فعرضته أربعة بنود كل بند درجة واحدة ليظهر لكل صورة بندها.",
        "note": "ورقة نموذجية، ليست صادرة من الوزارة. جدول (١) للصف الأول الابتدائي يطبع: ٦٠ درجة، الزمن ساعة ونصف، وأربعة عشر سؤالًا موزعة على خمسة محاور: الاستماع ٨ (سؤال ١: ٢، سؤال ٢: ٤، سؤال ٣: ٢)؛ الوعي بالحروف والأصوات ٢٠ (سؤال ٤: ٤، سؤال ٥: ٥، سؤال ٦: ٦، سؤال ٧: ٥)؛ القراءة وفك الرموز ٢٠ (سؤال ٨: ٤، سؤال ٩: ٥، سؤال ١٠: ٤، سؤال ١١: ٥، سؤال ١٢: ٢)؛ الخط ٢ (سؤال ١٣)؛ التعبير الكتابي ١٠ (سؤال ١٤). ٨+٢٠+٢٠+٢+١٠ = ٦٠، متطابق مع المجموع المطبوع في الجدول. عدد البنود ١٧: أسئلة الجدول ١٤، وسؤال المطابقة (سؤال ٨، ٤ درجات) مقسم إلى أربعة بنود كل بند درجة واحدة، لأن كل صورة تحتاج بندًا خاصًا بها في ملف الورقة، ومجموع درجاته ٤ كما في الجدول. المستويات المعرفية كما في الجدول: تذكر ١٥، فهم ١٨، تطبيق ٢٤، مستويات عليا ٣ — والورقة تتدرج من الأسهل (الاستماع والتعرف على الحرف) إلى الأصعب (الترتيب والتعبير). المصادر: كتاب اللغة العربية للصف الأول الابتدائي، الفصل الدراسي الأول (١٥٤ صفحة، وطبقة نصه سليمة لكنها مقسمة بالحركات، فروعي كل نص منها بالعين على صورة الصفحة): فهرس الكتاب ص٥؛ تدريبات قصة الاستماع «أميرة وأسرتها السعيدة» ص١٦؛ نشيد «أسرتي» ص١٧؛ درس حرف الألف ص١٨-١٩ (أَسَد، أُمّ، إِشَارَة، قَلَم، فَأْس، أَرْنَب، أُذُن، مِقَص، كُرَة)؛ درس حرف الباء ص٢١ (بِنْت، كِتَاب، لُعْبَة، وَلَد، مَكْتَب، بَيْت). نص الاستماع مكتوب للورقة (٤ جمل، ١٩ كلمة) ولا يُطبع أمام التلميذ: نصه مثبت في حقل teacherScript على مستوى الورقة، وهو حقل لا يظهر للتلميذ ليقرأه المعلم، التزامًا بدليل الصف الأول في المواصفات («لا تعرض نصه مكتوبًا أمام التلميذ مطلقًا»). نص القراءة في سؤال ٩ مكتوب للورقة أيضًا بمفردات درست كلها. كل إجابات النموذج من عندي.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 8
            },
            {
                "title": "الوعي بالحروف والأصوات",
                "marks": 20
            },
            {
                "title": "القراءة وفك الرموز",
                "marks": 20
            },
            {
                "title": "الخط",
                "marks": 2
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 0,
        "estimateMinutes": 170
    },
    {
        "id": "prep-1--agricultural-skills--spec-paper-2",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الأول الإعدادي — ورقة تدريبية (المادة تُقيَّم تقييمًا مستمرًّا في هذا الصف) (نموذج ٢)",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — مهارات الزراعة وريادة الأعمال (Agricultural_Skills_prep_all.pdf، ص٤). المواصفة تنص على أن الصفين الأول والثاني الإعدادي يُقيَّمان تقييمًا مستمرًّا لا بامتحان تحريري، أما الـ٣٠ درجة وزمن الساعة الواحدة فهي لامتحان الصف الثالث الإعدادي العملي. فالورقة دي ورقة تدريبية على محتوى منهج الصف الأول (مجال نباتات الزينة والمشاتل الإنتاجية، ومجال الألبان) وليست ورقة على جدول مواصفة، ومفيش زمن امتحان رسمي لهذا الصف.",
        "sections": [
            {
                "title": "القسم الأول: مجال نباتات الزينة والمشاتل الإنتاجية (١٥ درجة)",
                "marks": 15
            },
            {
                "title": "القسم الثاني: مجال الألبان (١٥ درجة)",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 12,
        "marks": 12,
        "estimateMinutes": 70
    },
    {
        "id": "prep-1--agricultural-skills--spec-paper-3",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الأول الإعدادي — ورقة تدريبية (المادة تُقيَّم تقييمًا مستمرًّا في هذا الصف) (نموذج ٣)",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — مهارات الزراعة وريادة الأعمال (Agricultural_Skills_prep_all.pdf، ص٤). الصفان الأول والثاني الإعدادي يُقيَّمان تقييمًا مستمرًّا لا بامتحان تحريري، والـ٣٠ درجة وزمن الساعة الواحدة لامتحان الصف الثالث العملي. فالورقة ورقة تدريبية على محتوى منهج الصف الأول وليست ورقة على جدول مواصفة، ومفيش زمن امتحان رسمي لهذا الصف.",
        "sections": [
            {
                "title": "القسم الأول: مجال نباتات الزينة والمشاتل الإنتاجية (١٥ درجة)",
                "marks": 15
            },
            {
                "title": "القسم الثاني: مجال الألبان (١٥ درجة)",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 12,
        "marks": 12,
        "estimateMinutes": 70
    },
    {
        "id": "prep-1--arabic--spec-paper-2",
        "title": "اللغة العربية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "اللغة العربية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Arabic_Prep1_T1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، الزمن ساعتان ونصف، الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي (ص٧ من ملف مواصفات اللغة العربية للمرحلة الإعدادية): ٣١ سؤالًا — ١٨ سؤالًا موضوعيًا (١٨ درجة = ٣٠%) و١٣ سؤالًا مقاليًا (٤٢ درجة = ٧٠%)، والمستويات: تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · مستويات عليا ١٣، مطابقة لصفوف الجدول ورأسه. الأقسام ودرجاتها كما في الجدول: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. نص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات المنهج (المواصفة تحدد عدد الأسطر لا النصوص). أبيات النصوص الشعرية بيتان مشهوران في الحكمة عن أن المطالب تُنال بالجهد لا بالتمني، والورقة تستشهد بمعناهما؛ المواصفة لا تلزم بنص شعري بعينه.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-1--arabic--spec-paper-3",
        "title": "اللغة العربية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "اللغة العربية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، الزمن ساعتان ونصف، الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي (ص٧): ٣١ سؤالًا — ١٨ موضوعيًا (١٨ درجة = ٣٠%) و١٣ مقاليًا (٤٢ درجة = ٧٠%)، والمستويات: تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · مستويات عليا ١٣. الأقسام: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. نص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات المنهج (المواصفة تحدد عدد الأسطر لا النصوص). بيت النصوص الشعرية بيت مشهور في الحكمة عن أن المعالي تُنال بالجهد، والمواصفة لا تلزم بنص شعري بعينه.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-1--art-education--spec-paper-2",
        "title": "التربية الفنية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "التربية الفنية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة التربية الفنية للصفين الأول والثاني الإعدادي (ص٥): ٥ أسئلة = ٣٦ درجة — الأول إجباري (ثقافة فنية ٨ درجات: أربع جزئيات × ٢)، والثاني إجباري (تعبير فني ١٠)، والثالث والرابع والخامس اختيارية (٦ لكل منها: تصميم فني، تذوق فني، أشغال فنية). المواصفة مش مطبوع فيها زمن، فمفيش زمن في الورقة، ومفيش توزيع مستويات مطبوع فيها. والزمن ١٢٠ دقيقة بنصّ المواصفة (ص٢): «زمن الإجابة ساعتان طبقاً للقرار الوزارى ٣٧٧ بتاريخ ١٠/١٠/٢٠١٧».",
        "sections": [
            {
                "title": "السؤال الأول (إجباري): الثقافة الفنية — أربع جزئيات اختيار من متعدد (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (إجباري): التعبير الفني (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثالث (اختياري): التصميم الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (اختياري): التذوق الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس (اختياري): الأشغال الفنية (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 8,
        "estimateMinutes": 45
    },
    {
        "id": "prep-1--art-education--spec-paper-3",
        "title": "التربية الفنية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "التربية الفنية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة التربية الفنية للصفين الأول والثاني الإعدادي (ص٥): ٥ أسئلة = ٣٦ درجة — إجباري ثقافة فنية ٨ (أربع جزئيات × ٢) + إجباري تعبير فني ١٠ + اختياري تصميم فني ٦ + اختياري تذوق فني ٦ + اختياري أشغال فنية ٦. المواصفة مش مطبوع فيها زمن ولا توزيع مستويات، فمفيش زمن في الورقة. والزمن ١٢٠ دقيقة بنصّ المواصفة (ص٢): «زمن الإجابة ساعتان طبقاً للقرار الوزارى ٣٧٧ بتاريخ ١٠/١٠/٢٠١٧».",
        "sections": [
            {
                "title": "السؤال الأول (إجباري): الثقافة الفنية — أربع جزئيات اختيار من متعدد (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (إجباري): التعبير الفني (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثالث (اختياري): التصميم الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (اختياري): التذوق الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس (اختياري): الأشغال الفنية (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 8,
        "estimateMinutes": 45
    },
    {
        "id": "prep-1--christian-education--spec-paper-2",
        "title": "التربية الدينية المسيحية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول (١) في مواصفة التربية الدينية المسيحية لأولى إعدادي (ص١٠): خمسة أسئلة، كل سؤال ٦ درجات في ثلاثة بنود = ٣٠ درجة، والزمن ٩٠ دقيقة. المستويات: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦ (بنفس توزيع النموذج الأول). والمحتوى جديد في كل بند عن النموذج الأول. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "أولًا: عقائد (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "ثانيًا: محفوظات (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "ثالثًا: عبادات (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "رابعًا: شخصيات كتابية وتاريخية (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "خامسًا: قيم وأخلاق (٣ بنود — ٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 11,
        "estimateMinutes": 100
    },
    {
        "id": "prep-1--christian-education--spec-paper-3",
        "title": "التربية الدينية المسيحية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول (١) في مواصفة التربية الدينية المسيحية لأولى إعدادي (ص١٠): خمسة أسئلة، كل سؤال ٦ درجات = ٣٠ درجة، والزمن ٩٠ دقيقة، والمستويات بنفس توزيع النموذجين الأول والثاني. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "أولًا: عقائد (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "ثانيًا: محفوظات (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "ثالثًا: عبادات (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "رابعًا: شخصيات كتابية وتاريخية (٣ بنود — ٦ درجات)",
                "marks": 6
            },
            {
                "title": "خامسًا: قيم وأخلاق (٣ بنود — ٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 11,
        "estimateMinutes": 100
    },
    {
        "id": "prep-1--english--spec-paper-2",
        "title": "English (First Foreign Language) - First Year Preparatory - First Term - Model paper 2 per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf",
        "skipped": "The story section (question 5, 3 marks) is not included: the table asks for three open-ended questions on the set story, and no set story for the first preparatory year exists in the 2026/2027 library (the book list for this grade holds only English 1, English 2, Arabic and Japanese student books). The paper therefore carries 27 of the table's 30 marks.",
        "note": "Model paper 2, not issued by the ministry, on the same table as paper 1. The First Year Preparatory table (English, first foreign language) prints: 30 marks, two hours. A. Listening 3: a listening text of 60-70 words with three sentences, each carrying one deletion (1 mark each). B. Reading 16: four multiple-choice vocabulary questions (4); an unseen text of 60-70 words with four deletions and a box of five words (4); an unseen text of 90-110 words with two multiple-choice questions at half a mark (1) and four open-ended questions at one mark (4); and the story questions (3). C. Writing 11: four rewriting items with the word in brackets (4); a dialogue of three exchanges with three deletions (3); a text of not less than 90 words (4). 3+16+11 = 30 in the table. THIS PAPER CARRIES 27: the story section (3 marks) is missing because no set story for this grade is available in the ministry library, exactly as in paper 1. Built marks: 3 + (4+4+0.5+0.5+4) + (4+3+4) = 3+13+11 = 27, checked section by section; number of items, 25. The table does not print the word «booklet». TEXTS: the listening text (69 words) and both reading texts (63 and 96 words) are written for this paper; the table requires an unseen reading text that is not taken from the course book. The listening script is in teacherScript only. The model answers are mine.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 13
            },
            {
                "title": "C. Writing",
                "marks": 11
            }
        ],
        "totalMarks": 30,
        "document": false,
        "questionCount": 25,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--english--spec-paper-3",
        "title": "English — First Year Preparatory — Paper on the official specification table (Model 3)",
        "subject": "اللغة الإنجليزية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf",
        "skipped": null,
        "note": "Model paper, not issued by the ministry. The First Year Preparatory table prints 30 marks, two hours: A. Listening 3 · B. Reading 16 (four vocabulary questions 4; a 60-70 word text with four deletions and a box of five words 4; a 90-110 word text with two half-mark questions and three open questions 4; the story questions 3) · C. Writing 11 (four rewriting items 4; a three-exchange dialogue 3; a text of at least 90 words 4). 3+16+11 = 30 in the table. All texts in this model are new and written for the paper.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 16
            },
            {
                "title": "C. Writing",
                "marks": 11
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 28,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--family-management--spec-paper-2",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة مهارات إدارة الأسرة وريادة الأعمال لأولى إعدادي (ص٤): التقييم العملي للصف الأول والثاني الإعدادي ٣٠ درجة وزمنه ساعة واحدة. الورقة ٨ بنود: خمسة أسئلة نظرية (٥ درجات) + ثلاثة أسئلة تطبيقية (٢٥ درجة). وتقسيم ٥/٢٥ هو ترتيب الورقة لأن الجدول المطبوع يذكر المجموع والزمن فقط.",
        "sections": [
            {
                "title": "الجزء الأول: سؤال نظري مرتبط بالشق العملي (٥ درجات)",
                "marks": 5
            },
            {
                "title": "الجزء الثاني: التطبيق العملي (٢٥ درجة)",
                "marks": 25
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 5,
        "estimateMinutes": 40
    },
    {
        "id": "prep-1--family-management--spec-paper-3",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة مهارات إدارة الأسرة وريادة الأعمال لأولى إعدادي (ص٤): التقييم العملي للصف الأول والثاني الإعدادي ٣٠ درجة وزمنه ساعة واحدة. الورقة ٨ بنود: خمسة أسئلة نظرية (٥ درجات) + ثلاثة تطبيقية (٢٥ درجة)، وتقسيم ٥/٢٥ هو ترتيب الورقة لأن الجدول المطبوع يذكر المجموع والزمن فقط.",
        "sections": [
            {
                "title": "الجزء الأول: سؤال نظري مرتبط بالشق العملي (٥ درجات)",
                "marks": 5
            },
            {
                "title": "الجزء الثاني: التطبيق العملي (٢٥ درجة)",
                "marks": 25
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 5,
        "estimateMinutes": 40
    },
    {
        "id": "prep-1--ict--spec-paper-2",
        "title": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات الكمبيوتر وتكنولوجيا المعلومات والاتصالات لأولى إعدادي (ص٦ من أوراق المواصفة): أربع مجموعات بإجمالي ٢٤ درجة، موزعة على دروس الكتاب. المستويات: تذكر ٤ · فهم ٦ · تطبيق ٧ · مستويات عليا ٧ (بنفس توزيع النموذج الأول). الزمن ٦٠ دقيقة كما في ص٣ من المواصفة.",
        "sections": [
            {
                "title": "المجموعة الأولى: الدروس الأول والثاني والثالث (٥ درجات)",
                "marks": 5
            },
            {
                "title": "المجموعة الثانية: الدرس الرابع — تثبيت وإزالة البرامج والأجهزة الرقمية الملحقة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المجموعة الثالثة: الدروس الخامس والسادس والسابع (٦ درجات)",
                "marks": 6
            },
            {
                "title": "المجموعة الرابعة: الدرسان الثامن والتاسع (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 7,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--ict--spec-paper-3",
        "title": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات الكمبيوتر وتكنولوجيا المعلومات والاتصالات لأولى إعدادي (ص٦): أربع مجموعات بإجمالي ٢٤ درجة، والمستويات بنفس توزيع النموذجين الأول والثاني (٤ تذكر · ٦ فهم · ٧ تطبيق · ٧ عليا). الزمن ٦٠ دقيقة كما في ص٣ من المواصفة.",
        "sections": [
            {
                "title": "المجموعة الأولى: الدروس الأول والثاني والثالث (٥ درجات)",
                "marks": 5
            },
            {
                "title": "المجموعة الثانية: الدرس الرابع — تثبيت وإزالة البرامج والأجهزة الرقمية الملحقة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المجموعة الثالثة: الدروس الخامس والسادس والسابع (٦ درجات)",
                "marks": 6
            },
            {
                "title": "المجموعة الرابعة: الدرسان الثامن والتاسع (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 7,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--islamic-education--spec-paper-2",
        "title": "التربية الدينية الإسلامية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول (١) في مواصفة التربية الدينية الإسلامية لأولى إعدادي (ص١١): خمسة أسئلة، كل سؤال ٦ درجات في ثلاثة بنود = ٣٠ درجة، والزمن ٩٠ دقيقة. المستويات: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦ (بنفس توزيع النموذج الأول). والمحتوى جديد في كل بند عن النموذج الأول. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: عقائد (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: القرآن الكريم (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: عبادات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: السير والشخصيات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: قيم وأخلاق (٦ درجات — ٣ بنود)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 11,
        "estimateMinutes": 100
    },
    {
        "id": "prep-1--islamic-education--spec-paper-3",
        "title": "التربية الدينية الإسلامية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول (١) في مواصفة التربية الدينية الإسلامية لأولى إعدادي (ص١١): خمسة أسئلة، كل سؤال ٦ درجات = ٣٠ درجة، والزمن ٩٠ دقيقة، والمستويات بنفس توزيع النموذجين الأول والثاني. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: عقائد (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: القرآن الكريم (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: عبادات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: السير والشخصيات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: قيم وأخلاق (٦ درجات — ٣ بنود)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 11,
        "estimateMinutes": 100
    },
    {
        "id": "prep-1--music--spec-paper-2",
        "title": "التربية الموسيقية — الصف الأول الإعدادي — ورقة تدريبية (امتحان المادة شفوي وعملي) (نموذج ٢)",
        "subject": "التربية الموسيقية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — التربية الموسيقية للصفين الأول والثاني الإعدادي (Music_edu_prep_all.pdf، ص٦): ٣٠ درجة، والسؤال الواحد ١٠ درجات (جزءان × ٥). وامتحان المادة شفوي وعملي: السؤال الأول نظري يُطرح شفويًّا (تذوق وتاريخ + عزف)، والثاني والثالث عملي تطبيقي (تمرين إيقاعي وصولفائي، غناء وأداء حركي). الورقة دي ورقة تدريبية على محتوى المقرر، مش ورقة امتحان تحريري، ومفيش زمن مطبوع في المواصفة.",
        "sections": [
            {
                "title": "السؤال الأول: أ. التذوق والتاريخ الموسيقي (شفوي) ٥ درجات + ب. العزف ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: تمرين إيقاعي ٥ درجات + تمرين صولفائي ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثالث: غناء سلم أو نشيد ٥ درجات + أداء تمرين حركي ٥ درجات",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 5,
        "estimateMinutes": 60
    },
    {
        "id": "prep-1--music--spec-paper-3",
        "title": "التربية الموسيقية — الصف الأول الإعدادي — ورقة تدريبية (امتحان المادة شفوي وعملي) (نموذج ٣)",
        "subject": "التربية الموسيقية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة التربية الموسيقية للصفين الأول والثاني الإعدادي (Music_edu_prep_all.pdf، ص٦): ٣٠ درجة، والسؤال ١٠ درجات (جزءان × ٥). وامتحان المادة شفوي وعملي، فالورقة ورقة تدريبية على محتوى المقرر ومفيش زمن مطبوع في المواصفة.",
        "sections": [
            {
                "title": "السؤال الأول: أ. التذوق والتاريخ الموسيقي (شفوي) ٥ درجات + ب. العزف ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: تمرين إيقاعي ٥ درجات + تمرين صولفائي ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثالث: غناء سلم أو نشيد ٥ درجات + أداء تمرين حركي ٥ درجات",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 5,
        "estimateMinutes": 60
    },
    {
        "id": "prep-1--pure-math--spec-paper-2",
        "title": "الرياضيات (بحتة) — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "الرياضيات",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Math_Prep1_T1.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات الرياضيات لأولى إعدادي (ص٥): ٩ مفردات اختيار من متعدد (٩ درجات) + ٨ مفردات مقالية (٢١ درجة: ثلاث بدرجتين وخمس بثلاث درجات) = ٣٠ درجة. المستويات: فهم ١٢ · تطبيق ١٢ · حل مشكلات ٦. والمفردات موزعة على وحدات الفصل الأول: الأعداد والعمليات عليها (التناسب، المجموعات، الأعداد النسبية، العمليات على الأعداد الصحيحة)، والجبر (التعبيرات والصيغ، المعادلات الخطية)، والإحصاء (تنظيم البيانات، الوسط الحسابي، القطاعات الدائرية)، والهندسة والقياس (الزوايا، المثلث، الأشكال الرباعية، المضلعات). وكل العمليات الحسابية أُعيد حسابها وتحققت من كل اختيار. جدول المواصفة مش مطبوع فيه زمن للامتحان، فمفيش زمن في الورقة.",
        "sections": [
            {
                "title": "المجموعة الأولى: اختيار من متعدد (٩ مفردات — ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: مقالي (٨ مفردات — ٢١ درجة: ٣ مفردات بدرجتين و٥ مفردات بثلاث درجات)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-1--pure-math--spec-paper-3",
        "title": "الرياضيات (بحتة) — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "الرياضيات",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Math_Prep1_T1.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات الرياضيات لأولى إعدادي (ص٥): ٩ مفردات اختيار من متعدد (٩ درجات) + ٨ مقالية (٢١ درجة: ثلاث بدرجتين وخمس بثلاث) = ٣٠ درجة. المستويات: فهم ١٢ · تطبيق ١٢ · حل مشكلات ٦ (بنفس توزيع النموذجين الأول والثاني)، وكل العمليات أُعيد حسابها. جدول المواصفة مش مطبوع فيه زمن، فمفيش زمن في الورقة.",
        "sections": [
            {
                "title": "المجموعة الأولى: اختيار من متعدد (٩ مفردات — ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: مقالي (٨ مفردات — ٢١ درجة: ٣ مفردات بدرجتين و٥ مفردات بثلاث درجات)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-1--science--spec-paper-2",
        "title": "العلوم — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "العلوم",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Science_Prep1_T1.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات العلوم لأولى إعدادي (ص٧): أربعة أسئلة كل منها ٦ درجات = ٢٤ درجة، وكل سؤال: أ) مفردتان موضوعيتان + ب) أربع مفردات مقالية، والزمن ساعتان كما في الجدول. المستويات: فهم ١٠ · تطبيق ١٠ · مستويات عليا ٤ (بنفس توزيع النموذج الأول). والمفردات موزعة على وحدات الفصل الأول: المادة (تركيب الذرة، الجدول الدوري، خصائص المادة، الروابط الكيميائية)، ومجالات القوى (الكهربية، المغناطيسية، الجاذبية)، والكائنات الحية (الخلايا، الميكروبات)، ونظام (الأرض - الشمس - القمر) (كسوف الشمس، الفصول). وكل سؤال في why يذكر الوحدة والموضوع.",
        "sections": [
            {
                "title": "السؤال الأول (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 8,
        "estimateMinutes": 170
    },
    {
        "id": "prep-1--science--spec-paper-3",
        "title": "العلوم — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "العلوم",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf",
        "skipped": null,
        "note": "الورقة على جدول مواصفات العلوم لأولى إعدادي (ص٧): أربعة أسئلة كل منها ٦ درجات = ٢٤ درجة (مفردتان موضوعيتان + أربع مقالية)، والزمن ساعتان. المستويات: فهم ١٠ · تطبيق ١٠ · مستويات عليا ٤ (بنفس توزيع النموذجين الأول والثاني).",
        "sections": [
            {
                "title": "السؤال الأول (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (٦ درجات): أ) موضوعي (مفردتان) + ب) مقالي (أربع مفردات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 8,
        "estimateMinutes": 170
    },
    {
        "id": "prep-1--social-studies--spec-paper-2",
        "title": "الدراسات الاجتماعية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory1/Term1/StudentBook/Social_Studies_Prep1_T1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الدراسات الاجتماعية للصف الأول الإعدادي (ص٤): أربعة أسئلة، موضوعي (اختيار من متعدد) ٣٠٪ ومقالي قصير ٧٠٪، والمجموع ٣٠ درجة، ووُضع كل سؤال في وحدة من الوحدات الأربع بدرجاتها المطبوعة: الأولى ٨، الثانية ٧، الثالثة ١٠، الرابعة ٥. والمستويات كما في الجدول: التذكر والفهم ١١ درجة، والتطبيق والمهارة ٨، ومستويات عليا ١١. والمحتوى مبني على وحدات المنهج ودروسه الاثني عشر كما هي مطبوعة في الجدول، وكل مفردة جديدة عن النموذج الأول. الزمن المخصص للامتحان لصفوف المرحلة الإعدادية ساعتان، كما في ص٣ من ملف المواصفة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الملامح الطبيعية لقارة إفريقيا وحضاراتها القديمة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الوحدة الثانية: الحضارة المصرية القديمة وعلاقتها بحضارات إفريقيا (٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثالثة: النظم البيئية في قارة إفريقيا (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "الوحدة الرابعة: علاقة مصر بإفريقيا خلال العصور الوسطى (٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 9,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--social-studies--spec-paper-3",
        "title": "الدراسات الاجتماعية — الصف الأول الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الدراسات الاجتماعية للصف الأول الإعدادي (ص٤): أربعة أسئلة، موضوعي ٣٠٪ ومقالي قصير ٧٠٪، والمجموع ٣٠ درجة، وكل سؤال في وحدة من الوحدات الأربع بدرجاتها المطبوعة: ٨ · ٧ · ١٠ · ٥. والمستويات كما في الجدول: التذكر والفهم ١١ درجة، والتطبيق والمهارة ٨، ومستويات عليا ١١. وكل مفردة جديدة عن النموذجين الأول والثاني. الزمن المخصص للامتحان لصفوف المرحلة الإعدادية ساعتان، كما في ص٣ من ملف المواصفة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الملامح الطبيعية لقارة إفريقيا وحضاراتها القديمة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الوحدة الثانية: الحضارة المصرية القديمة وعلاقتها بحضارات إفريقيا (٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثالثة: النظم البيئية في قارة إفريقيا (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "الوحدة الرابعة: علاقة مصر بإفريقيا خلال العصور الوسطى (٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 9,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--art-education--spec-paper-1-v2",
        "title": "التربية الفنية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "التربية الفنية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://ellibrary.moe.gov.eg/ExamPaperSpecifications/",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة التربية الفنية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): السؤال الأول الثقافة الفنية (إجباري) سؤال من ٢ درجة يشمل أربع جزئيات كل جزئية نصف درجة تشمل تذكرًا وفهمًا وتطبيقًا · السؤال الثاني التعبير الفني (إجباري) ٣ درجات · السؤال الثالث التصميم الفني (اختياري) ٢٫٥ درجة · السؤال الرابع التذوق الفني (اختياري) ٢٫٥ درجة · السؤال الخامس الأشغال الفنية (اختياري) ٢٫٥ درجة. الطالب يجيب عن السؤالين الأول والثاني وعن سؤال واحد فقط من الأسئلة الاختيارية الثلاثة، فيكون مجموع الورقة ٧٫٥ درجة: ٢ + ٣ + ٢٫٥. والورقة تعرض السؤال الثالث (التصميم الفني) نموذجًا للسؤال الاختياري. وبدائل السؤال الثالث (يختار الطالب واحدًا منها فقط): التذوق الفني (٢٫٥ درجة): أعد بحثًا مصورًا (أو فيلمًا تسجيليًا قصيرًا) عن التذوق الفني لمجالات الأشغال الفنية وتوليف الخامات في مصر، يعرض نماذج من هذه الأشغال، ويوضح كيف وظّف الفنان الخامات المختلفة في أعماله. | الأشغال الفنية (٢٫٥ درجة): نفّذ مشغولة جلدية مستوحاة من أساليب الفنون الحديثة، مع مراعاة: الشكل الخارجي، واختيار العناصر المناسبة، والتكوين المترابط، والإخراج والتشطيب. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "السؤال الأول: الثقافة الفنية (إجباري)",
                "marks": 2
            },
            {
                "title": "السؤال الثاني: التعبير الفني (إجباري)",
                "marks": 3
            },
            {
                "title": "السؤال الثالث: التصميم الفني (اختياري)",
                "marks": 2.5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 6,
        "marks": 2,
        "estimateMinutes": 25
    },
    {
        "id": "sec-2--english--spec-paper-2",
        "title": "English (first foreign language) - Second Year Secondary - Term 1 - model paper 2 on the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper 2, not issued by the ministry, built on the same printed table as paper 1. Printed table: 30 marks, 3 hours (180 minutes). Sections as printed: A Vocabulary and Structure, B Reading 7, C Translation 4, D The Novel 3, E Writing 8. The table prints A as '(14 Marks)', but its own two items are 2 + 6 = 8, and 8+7+4+3+8 = 30, the printed total, so I used 8 and note the misprint here. Question count, 30: 2 (multiple response, half a mark per correct option) + 12 (half a mark each) + 7 + 2 translation + 3 novel + 3 rewrite + 1 writing task; marks 2+6+7+4+3+3+5 = 30. The table does not print the word booklet. The two multiple-response items have five options and two correct answers, which the site's single-answer field cannot hold, so their five options sit in the question text and in the options field, and the correct pair is in the model answer, because the site's single-answer field cannot hold two answers. Paper 2 uses different material from paper 1: vocabulary and structure from Units 2, 4 and 6, the reading passage is the book's own text on p.80 about soft skills, 230 words, inside the printed 220-250 range (paper 1 used p.62), and the novel questions are on chapters 3, 4 and 6 (paper 1 used chapters 1 and 2). Every item carries its page in the student book, and the reading passage is the book's own text, not an invented one. Page numbers are the book's own pages.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 8
            },
            {
                "title": "B. Reading",
                "marks": 7
            },
            {
                "title": "C. Translation",
                "marks": 4
            },
            {
                "title": "D. The Novel",
                "marks": 3
            },
            {
                "title": "E. Writing",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 120
    },
    {
        "id": "sec-2--english-2--spec-paper-2",
        "title": "English (second foreign language) - Second Year Secondary - Term 1 - model paper 2 on the ministry specification",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper 2, not issued by the ministry, built on the same printed table as paper 1. Printed table: 40 marks, Two hours (120 minutes). Items as printed: 10 MCQ (5 vocabulary, 5 structure) at 1 mark; 5 blanks from a word box at 1 mark; 5 sentences with the correct form at 2 marks; a 100-110 word text with 5 MCQ at 1 mark; a 100-110 word text with 5 open questions at 1 mark; one paragraph of ten sentences at 5 marks. Question count, 31: 10+5+5+5+5+1, marks 10+5+10+5+5+5 = 40. Two printed inconsistencies, noted here: the table heads section B '(20 marks)' but its own two items are 5+5 = 10, and 25+10+5 = 40, the printed total, so I used 10; and its items are numbered 1,2,3,5,4,6 out of order, so this paper numbers them 1 to 31 in the order they are answered. Paper 2 uses different material from paper 1: vocabulary and structure from Unit 2 (places, comparatives and superlatives) and Unit 3 (technology), the word box is the book's exercise on p.44 (paper 1 used p.18), and the two reading texts are the book's own texts on pp.43 and 40 (paper 1 used pp.21 and 34). Both reading texts are the book's own texts of about 70-75 words, not invented ones, because every answer must have a page; the table asks for 100-110 words, so they are shorter than printed. No multiple-response items in this paper.",
        "sections": [
            {
                "title": "A: Vocabulary & Structure",
                "marks": 25
            },
            {
                "title": "B: Reading",
                "marks": 10
            },
            {
                "title": "C: Writing",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 15,
        "estimateMinutes": 180
    },
    {
        "id": "sec-2--french-1--spec-paper-2",
        "title": "Français (première langue) - 2ème année secondaire - 1er semestre - modèle 2 sur le tableau de spécification du ministère",
        "subject": "اللغة الفرنسية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Modèle de papier 2, non édité par le ministère, construit sur le même tableau que le papier 1. Le tableau imprime : 30 points, 2h½ (150 minutes). Barème : Q1 A) Compréhension écrite 10 (1ère partie 6 Q.C.M. x1 = 6 ; 2ème partie 2x1 = 2 ; 3ème partie 2x1 = 2), Q1 B) Vocabulaire 5 (5x1), Q2 Exercices de langue 6 (6x1), Q3 Lecture suivie 3 (1,5 + 1,5), Q5 Expression 6. Total 15+6+3+6 = 30, vérifié. Nombre de questions : 6+2+2+5+6+2+1 = 24. Le tableau annonce « un texte suivi de 9 questions » mais ses trois parties donnent 10 questions (6+2+2) : j'ai suivi les parties et le barème, comme dans le papier 1. Le papier 2 change de matière : la compréhension écrite porte sur les témoignages de la page 22 (le papier 1 utilisait le texte de la page 14), le vocabulaire vient des pages 20 et 9, la grammaire de la place des pronoms (p.25), de l'infinitif (p.24), de l'expression de la durée (p.17) et de l'hypothèse du dialogue de la page 19, et la lecture suivie porte sur le chapitre II du roman (le papier 1 portait sur le chapitre I). SOURCE OCR : le livre et le roman sont des scans sans couche de texte ; les pages 8 à 26 du livre et les pages 12 à 20 du fichier du roman ont été lues par OCR (modèle français, 220-300 dpi), puis relues. Aucune page n'a été utilisée quand l'OCR était illisible. Les pages du roman sont citées par leur numéro de PDF (le fichier STORY a sa propre pagination, illisible à l'OCR). Le roman du livre de lecture est « La Tulipe Noire », alors que le tableau nomme « Deux ans de vacances » : c'est le roman que les élèves ont réellement, et le décalage est déjà signalé dans le papier 1. Les réponses modèles sont de moi. PREUVE : le livre de lecture publié par le ministère pour cette classe (bibliothèque électronique, « Premiere_langue_francaise_STORY_Sec2_Tr1.pdf ») porte sur sa couverture : « La Tulipe Noire – Alexandre Dumas – Deuxième année secondaire – Première langue – CLE International ». Le tableau de spécification nomme « Deux ans de vacances » ; c'est une erreur du tableau, le roman réellement distribué aux élèves est La Tulipe Noire, et les questions portent sur lui.",
        "sections": [
            {
                "title": "Q1 A) Compréhension écrite - 1ère partie (Q.C.M.)",
                "marks": 6
            },
            {
                "title": "Q1 A) Compréhension écrite - 2ème partie (synonymes + Q.C.M.)",
                "marks": 2
            },
            {
                "title": "Q1 A) Compréhension écrite - 3ème partie (antonymes + Q.C.M.)",
                "marks": 2
            },
            {
                "title": "Q1 B) Vocabulaire",
                "marks": 5
            },
            {
                "title": "Q2 Exercices de langue",
                "marks": 6
            },
            {
                "title": "Q3 Lecture suivie",
                "marks": 3
            },
            {
                "title": "Q5 Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 19,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--french-2--spec-paper-2",
        "title": "Français (deuxième langue) - 2ème année secondaire - 1er semestre - modèle 2 sur le tableau de spécification du ministère",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non publiée par le ministère, construite sur le même tableau que l'épreuve 1. Le tableau imprime : 30 points, 1h.½ (90 minutes), deux documents non vus de 70 à 80 mots. Points comme imprimés : Q1 A 4 questions ouvertes x2 = 8, Q1 B 4 Q.C.M. x1 = 4, Q2 Situations 5x1 = 5, Q3 Grammaire 6x1 = 6, Q4 Production écrite A 3 + B 4 = 7. 12+5+6+7 = 30, vérifié section par section. Nombre de questions : 4+4+5+6+2 = 21. L'épreuve 2 change de matière : les deux documents sont la présentation de Valérie (p.121, environ 90 mots) et le dialogue 1 de la même page (environ 30 mots), au lieu des deux pages du Magazine@dos.plus de l'unité 4 (pp.70-71) utilisées dans l'épreuve 1. Le manuel n'a pas de document de 70 à 80 mots : la présentation de Valérie en fait environ 90 et le dialogue 1 environ 30, et je donne ici leur longueur réelle au lieu de couper le texte imprimé, comme dans l'épreuve 1. Les deux textes sont des textes du manuel (transcriptions des pistes 13 et 14, page 121), pas des textes inventés, pour que chaque réponse ait une page. Les réponses des questions ouvertes et les réponses modèles de la production écrite sont de moi.",
        "sections": [
            {
                "title": "Q1 A) Compréhension écrite - questions ouvertes",
                "marks": 8
            },
            {
                "title": "Q1 B) Compréhension écrite - Q.C.M.",
                "marks": 4
            },
            {
                "title": "Q2 Situations",
                "marks": 5
            },
            {
                "title": "Q3 Grammaire",
                "marks": 6
            },
            {
                "title": "Q4 Production écrite",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--german-2--spec-paper-1-v2",
        "title": "Deutsch (zweite Fremdsprache) - 2. Klasse Sekundarstufe - 1. Semester - Modellprüfung nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Modellprüfung, nicht vom Ministerium herausgegeben. Die Tabelle druckt: 30 Punkte, 1,5 Stunden (90 Minuten), Stoff: Lektionen 5-7 aus Schritte international A1/2. Punkte wie gedruckt: I. Texterfassung 12 (Text 1: 4 MCQ x1 = 4; Text 2: 4 offene Fragen x2 = 8), II. Alltagssituationen 5 (5x1), III. Grammatik 6 (6x1), IV. Schriftlicher Ausdruck 7 (E-Mail 3 + Aufsatz 4). 12+5+6+7 = 30, pro Abschnitt geprüft. Fragenzahl: 4+4+5+6+2 = 21. Die Tabelle schreibt bei II „Wähle die zwei richtigen Antworten aus!“, beschreibt aber 5 MCQs mit je einer richtigen Antwort; ich habe eine richtige Antwort pro Frage genommen und weise hier auf den Widerspruch hin. KORRIGIERTE FASSUNG: In der ersten Fassung stützten sich Text 1 (S. 53, Stephansdom) und drei Aufgaben (S. 51-52) auf Seiten, deren Fußzeile im Lehrbuch LEKTION 9 sagt; sie lagen damit außerhalb des gedruckten Stoffes L5-L7. Diese Fassung bleibt ganz innerhalb von L5 (S. 9-15), L6 (S. 19-27) und L7 (S. 29-37): Text 1 ist der Dialog auf S. 13 (L5), Text 2 der Tagesbericht im Perfekt auf S. 33 (L7), die Situationen kommen aus S. 10, 12, 13 und 20, die Grammatik aus S. 12, 13, 20, 21, 30 und 33. QUELLE OCR: das Lehrbuch ist ein Scan ohne Textebene; gelesen wurden die Seiten 10-13, 20-21, 29-33 mit 200-300 dpi (deutsches OCR-Modell). Beide Texte sind Lehrbuchtexte, nicht erfunden, damit jede Antwort eine Seite hat. Die Modellantworten der offenen Aufgaben sind von mir.",
        "sections": [
            {
                "title": "I. Texterfassung",
                "marks": 12
            },
            {
                "title": "II. Alltagssituationen",
                "marks": 5
            },
            {
                "title": "III. Grammatik",
                "marks": 6
            },
            {
                "title": "IV. Schriftlicher Ausdruck",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--german-2--spec-paper-2",
        "title": "Deutsch (zweite Fremdsprache) - 2. Klasse Sekundarstufe - 1. Semester - Modellprüfung 2 nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Modellprüfung 2, nicht vom Ministerium herausgegeben, nach derselben gedruckten Tabelle wie Prüfung 1. Die Tabelle druckt: 30 Punkte, 1,5 Stunden (90 Minuten), Stoff: Lektionen 5-7. Punkte wie gedruckt: I. Texterfassung 12 (Text 1: 4 MCQ x1 = 4; Text 2: 4 offene Fragen x2 = 8), II. Alltagssituationen 5 (5x1), III. Grammatik 6 (6x1), IV. Schriftlicher Ausdruck 7 (E-Mail 3 + Aufsatz 4). 12+5+6+7 = 30, pro Abschnitt geprüft. Fragenzahl: 4+4+5+6+2 = 21. Die Tabelle schreibt bei II „Wähle die zwei richtigen Antworten aus!“, beschreibt aber 5 MCQs mit je einer richtigen Antwort; ich habe wie in Prüfung 1 eine richtige Antwort pro Frage genommen und weise hier auf den Widerspruch hin. Prüfung 2 nimmt anderen Stoff als Prüfung 1: Text 1 ist der Dialog auf S. 12 (Lektion 5), Text 2 der Wetterdialog auf S. 20 (Lektion 6), die Alltagssituationen und die Grammatik kommen aus S. 12, 13, 20, 21 und 30. WICHTIG zur Abgrenzung: Prüfung 1 zitiert die Seiten 48-53 als „Lektion 7“, aber die Fußzeile dieser Seiten im Lehrbuch sagt LEKTION 9; sie liegen also außerhalb des gedruckten Stoffes L5-L7. Diese Prüfung bleibt deshalb innerhalb von L5 (S. 9-15), L6 (S. 19-27) und L7 (S. 29-37), und der Punkt wird dem Auftraggeber gemeldet. QUELLE OCR: das Lehrbuch ist ein Scan ohne Textebene; gelesen wurden die Seiten 12, 13, 20, 21, 29, 30 und 34 mit 200 dpi (deutsches OCR-Modell). Beide Texte sind Lehrbuchtexte, nicht erfunden, damit jede Antwort eine Seite hat. Die Modellantworten der offenen Aufgaben sind von mir.",
        "sections": [
            {
                "title": "I. Texterfassung - Text 1 (Multiple Choice)",
                "marks": 4
            },
            {
                "title": "I. Texterfassung - Text 2 (offene Fragen)",
                "marks": 8
            },
            {
                "title": "II. Alltagssituationen",
                "marks": 5
            },
            {
                "title": "III. Grammatik",
                "marks": 6
            },
            {
                "title": "IV. Schriftlicher Ausdruck",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "prep-3--arabic--spec-paper-2",
        "title": "اللغة العربية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "اللغة العربية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، والزمن ساعتان ونصف، والفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي للصف الثالث (ص٩-١٠): ٣١ سؤالًا — ١٨ سؤالًا موضوعيًا (١٨ درجة = ٣٠٪) و١٣ سؤالًا مقاليًا (٤٢ درجة = ٧٠٪). وتوزيع الدرجات على المستويات: تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · عليا ١٣ (١١٪/٢٠٪/٤٧٪/٢٢٪). والأقسام ودرجاتها: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. نص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات الوحدة الأولى (قيم تنمي شبابنا: الأمانة، العلم، التعاون)، لأن المواصفة تحدد عدد الأسطر لا النصوص نفسها. والنصوص الشعرية من كتاب الطالب نفسه: بيت من قصيدة «تحية للشباب» لأمير الشعراء أحمد شوقي (ص٥٠)، والنحو على اسم الفاعل واسم المفعول والألف اللينة كما في دروس الوحدة الأولى، والتعبير على غرض «كتابة نص إقناعي» المقرر في الوحدة.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-3--christian-religion--spec-paper-2",
        "title": "التربية الدينية المسيحية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان التربية الدينية المسيحية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ١٢ و١٣ من ملف المواصفة، بوكليت): ٢٠ بندًا بمجموع ٤٠ درجة موزعة على المقررات: العقائد ١٠ · المحفوظات ١١ · العبادات ٧ · شخصيات كتابية وتاريخية ٦ · قيم وأخلاق ٦. توزيع المستويات: تذكر ٨ · فهم ١٢ · تطبيق ١٢ · عليا ٨ (٢٠٪/٣٠٪/٣٠٪/٢٠٪). الزمن: ساعة ونصف (٩٠ دقيقة). وتُقسم الدرجة النهائية على ٢ وتُصحح من ٢٠ درجة طبقًا للقرار الوزاري رقم ٣٦٠ لسنة ٢٠١٨ كما في المواصفة.",
        "sections": [
            {
                "title": "العقائد",
                "marks": 10
            },
            {
                "title": "المحفوظات",
                "marks": 11
            },
            {
                "title": "العبادات",
                "marks": 7
            },
            {
                "title": "شخصيات كتابية وتاريخية",
                "marks": 6
            },
            {
                "title": "قيم وأخلاق",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 17,
        "estimateMinutes": 115
    },
    {
        "id": "prep-3--english--spec-paper-2",
        "title": "اللغة الإنجليزية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "اللغة الإنجليزية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على مواصفة اللغة الإنجليزية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٨ و٩ من ملف المواصفة): الدرجة ٣٠، الزمن ساعتان. A. Reading ١٥ درجة: خمسة أسئلة اختيار من متعدد في المفردات (٥) · نص غير مقرر من ١٤٠ إلى ١٦٠ كلمة عليه سؤالان اختيار من متعدد وأربعة أسئلة مفتوحة (٦) · القصة: سؤالان اختيار من متعدد وسؤالان مفتوحان أحدهما مهارة تفكير ناقد (٤). B. Writing ١٥ درجة: إعادة صياغة ثلاثة جمل بالكلمة المعطاة (٣) · إكمال ثلاث جمل بالصيغة الصحيحة (٣) · إكمال حوار بأربع جزئيات محذوفة (٤) · كتابة نص لا يقل عن ١١٠ كلمات (٥ درجات: ملاءمة الأفكار، المفردات، القواعد، الإملاء، الترقيم). نص القراءة غير المقرر مرفق في teacherScript (١٥٠ كلمة تقريبًا). وقسم القصة (٤ درجات) أسئلته عامة على القصة المقررة التي درسها الطالب بلا تسمية قصة بعينها، لأن كتاب الطالب الرسمي للصف الثالث (١١٤ صفحة، الوحدات ١-٦) لا يذكر قصة مقررة بعنوانها في صفحة المحتويات ولا في الوحدة السادسة. والمواصفة تطلب سؤالَي اختيار من متعدد وسؤالين مفتوحين في القصة، وقد جُعلت الأربعة مفتوحة لأن أسئلة الاختيار لا يمكن ضبطها بلا نص قصة محدد. مواصفة اللغة الإنجليزية لا تحدد نسبًا للمستويات المعرفية، فالمستوى المثبت لكل سؤال هو تصنيف أمين لمهارته.",
        "sections": [
            {
                "title": "A. Reading — Vocabulary",
                "marks": 5
            },
            {
                "title": "A. Reading — Unseen Text",
                "marks": 6
            },
            {
                "title": "A. Reading — Story",
                "marks": 4
            },
            {
                "title": "B. Writing — Rewriting",
                "marks": 3
            },
            {
                "title": "B. Writing — Word Forms",
                "marks": 3
            },
            {
                "title": "B. Writing — Dialogue",
                "marks": 4
            },
            {
                "title": "B. Writing — Production",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 7,
        "estimateMinutes": 170
    },
    {
        "id": "prep-3--french-1--spec-paper-2",
        "title": "اللغة الفرنسية (لغة أولى) - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الفرنسية - لغة أولى",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non éditée par le ministère. Tableau imprimé : total 60 points, durée 2h (120 minutes), épreuve sous forme de livret : livret = oui. Barème imprimé : 1ère question Compréhension 24 (A : 4 questions ouvertes 4x4=16 ; B : 4 Q.C.M. 4x2=8, deux synonymes et deux antonymes du lexique du document) ; 2ème question Exercices de langue 24 (A : 7 questions de grammaire 7x2=14 ; B : 5 Q.C.M. de conjugaison 5x2=10) ; 3ème question Expression 12 (A : deux phrases avec deux expressions 2x1,5=3 ; B : situations, deux à traiter sur trois 2x1,5=3 ; C : deux sujets, un à choisir 6). 24+24+12 = 60, vérifié section par section. Nombre de questions : 4+4+7+5+1+1+1 = 23. Livre : « Pourquoi pas ! 3 », le livre que le tableau nomme pour la 1ère langue (Livre de l'élève). Les pages citées sont les pages imprimées de cette édition (page PDF = page imprimée + 1). Cette épreuve 2 porte sur l'Unité 3 (« Mes parents, ces inconnus ») et sur le BILAN des Unités 1 et 2, donc sur des pages différentes de l'épreuve 1 (qui portait sur l'Unité 1, p. 11 à 19) : document p. 45, conditionnel passé (reproche et regret) p. 39, concordance des temps dans le discours rapporté au passé p. 41, se rappeler / se souvenir p. 43, actes de langage de l'Unité 3 p. 37, BILAN p. 33, temps du récit p. 13, subjonctif p. 11. Le document de la 1ère question est le début d'un article du livre (Quartier libre n° 3, p. 45), transcrit sur l'image de la page : 117 mots, dans la fourchette imprimée de 110 à 120 mots ; la phrase s'arrête dans le livre après « première génération », et l'extrait est signalé par des points de suspension. SOURCE : ce manuel est un scan dont la couche texte est inutilisable (notes de mise en page en catalan, colonnes mélangées) ; les pages du document et des encadrés de grammaire ont donc été lues sur l'image à 300 dpi, et le document a été transcrit mot à mot. Les réponses modèles des questions ouvertes, des situations et des sujets d'expression sont de moi.",
        "sections": [
            {
                "title": "1ère question : Compréhension (document non vu)",
                "marks": 24
            },
            {
                "title": "2ème question : Exercices de langue",
                "marks": 24
            },
            {
                "title": "3ème question : Expression",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-3--french-2--spec-paper-2",
        "title": "اللغة الفرنسية (لغة ثانية) - الصف الثالث الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non éditée par le ministère. Le tableau imprime : total 40 points, durée 1h30 (90 minutes), épreuve sous forme de livret : donc oui, livret. Barème : 1) Compréhension 16 (A 3x2=6 ; B 2x1=2 ; compléter 4x2=8), 2) Exercices de langue 16 (A 2x2=4 ; B 6 Q.C.M. x2=12), 3) Expression 4x2=8. Total 16+16+8=40, vérifié section par section. Nombre de questions : 3+2+4+2+6+4 = 21. Remarque : le tableau écrit « deux questions fermées » en A mais imprime 3x2=6, et le sujet imprimé à la page 6 du même fichier a trois lignes de réponse ; j'ai suivi 3x2=6, comme dans l'épreuve 1. Le tableau imprime aussi « Deux mots pour chaque phrase » pour les quatre phrases à compléter : chaque phrase est donc complétée par deux mots pris dans une liste de huit. Le livre : le tableau nomme pour la 2ème langue « Ensemble, apprenant le français » ; les pages citées renvoient au manuel de 3ème année préparatoire, 1er semestre, édition du ministère 2026 (© CACD et MoETE, 2026, projet TrèFLE), qui porte les modules 1 à 6 et les mêmes numéros de page que l'épreuve 1. Cette épreuve 2 porte sur le Module 2 (« Tu veux aller à la fête de la Musique ? », p. 34-51) et sur l'ÉVALUATION du Module 3 (p. 68), donc sur des pages différentes de l'épreuve 1 (document p. 32, vocabulaire et grammaire des p. 32-33). Le document de la 1ère question est le dialogue du livre p. 68 (75 mots sans les noms des personnages, 83 avec), dans la fourchette imprimée de 60 à 80 mots ; il est transcrit à l'identique, ponctuation comprise. Les réponses modèles des questions ouvertes sont de moi.",
        "sections": [
            {
                "title": "1) Compréhension - A) Trois questions fermées (Oui / Non)",
                "marks": 6
            },
            {
                "title": "1) Compréhension - B) Deux questions avec un mot interrogatif",
                "marks": 2
            },
            {
                "title": "1) Compréhension - 2) Quatre phrases à compléter (deux mots par phrase)",
                "marks": 8
            },
            {
                "title": "2) Exercices de langue - A) Conjugaison",
                "marks": 4
            },
            {
                "title": "2) Exercices de langue - B) Six Q.C.M. (4 choix)",
                "marks": 12
            },
            {
                "title": "3) Expression - Quatre phrases à compléter",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 12,
        "estimateMinutes": 160
    },
    {
        "id": "prep-3--islamic-religion--spec-paper-2",
        "title": "التربية الدينية الإسلامية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان التربية الدينية الإسلامية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ١٣ و١٤ من ملف المواصفة، بوكليت): ٢٠ بندًا بمجموع ٤٠ درجة موزعة على المقررات: العقائد ١٠ · القرآن الكريم ١١ · العبادات ٧ · السيرة والشخصيات ٦ · قيم وأخلاق ٦. توزيع المستويات: تذكر ٨ · فهم ١٢ · تطبيق ١٢ · عليا ٨ (٢٠٪/٣٠٪/٣٠٪/٢٠٪). الزمن: ساعة ونصف (٩٠ دقيقة) طبقًا للمواصفة.",
        "sections": [
            {
                "title": "العقائد",
                "marks": 10
            },
            {
                "title": "القرآن الكريم",
                "marks": 11
            },
            {
                "title": "العبادات",
                "marks": 7
            },
            {
                "title": "السيرة والشخصيات",
                "marks": 6
            },
            {
                "title": "قيم وأخلاق",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 17,
        "estimateMinutes": 115
    },
    {
        "id": "prep-3--math--spec-paper-2",
        "title": "الرياضيات — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "الرياضيات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان الرياضيات للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٩ من ملف المواصفة): ١٧ مفردة — ٩ اختيار من متعدد بدرجة لكل مفردة (٩ درجات) و٨ مفردات مقالية (٢١ درجة: ثلاث مفردات بدرجتين وخمس بثلاث درجات) — بمجموع ٣٠ درجة. وتوزيع المحتوى: الأعداد والعمليات عليها ٤ · الجبر ١٠ · الهندسة ١٢ · الإحصاء ٤. والمستويات: فهم ٤٠٪ · تطبيق ٤٠٪ · حل مشكلات ٢٠٪ (١٢/١٢/٦ درجات). زمن الإجابة ساعتان طبقًا للمواصفة.",
        "sections": [
            {
                "title": "الأعداد والعمليات عليها",
                "marks": 4
            },
            {
                "title": "الجبر",
                "marks": 10
            },
            {
                "title": "الهندسة",
                "marks": 12
            },
            {
                "title": "الإحصاء",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-3--science--spec-paper-2",
        "title": "العلوم — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "العلوم",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الكراسة الامتحانية لمادة العلوم للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٩ من ملف المواصفة): ٢٦ مفردة (١٢ موضوعي اختيار من متعدد بدرجة لكل مفردة = ١٢ درجة، و١٤ مقالي بدرجتين لكل مفردة = ٢٨ درجة) بمجموع ٤٠ درجة، وتُحسب درجة الفصل الدراسي ٢٠ درجة بقسمة المجموع على ٢ كما في الجدول. توزيع الوحدات: ٣٢٪/٢٨٪/٢٠٪/٢٠٪ (١٣/١١/٨/٨ درجات)، والمستويات: فهم ٤٠٪ وتطبيق ٤٠٪ ومستويات عليا ٢٠٪ (١٦/١٦/٨ درجات). زمن الإجابة ساعتان طبقًا للمواصفة.",
        "sections": [
            {
                "title": "التفاعلات الكيميائية وآثارها البيئية",
                "marks": 13
            },
            {
                "title": "الكهربية والمغناطيسية",
                "marks": 11
            },
            {
                "title": "تنوع الصفات في الكائنات الحية",
                "marks": 8
            },
            {
                "title": "تأريخ كوكب الأرض",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 26,
        "marks": 12,
        "estimateMinutes": 160
    },
    {
        "id": "prep-3--social-studies--spec-paper-2",
        "title": "الدراسات الاجتماعية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان الدراسات الاجتماعية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): أربع وحدات، لكل وحدة ١٠ درجات بمجموع ٤٠ درجة. توزيع المستويات: فهم ١٤ · تطبيق ١٤ · عليا ١٢ درجة. وتُحسب درجة الفصل الدراسي الأول ٢٠ درجة بقسمة المجموع على ٢ كما في جدول المواصفة. زمن الإجابة ساعتان طبقًا لملف المواصفة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الملامح الطبيعية والحضارية لقارات العالم الجديد",
                "marks": 10
            },
            {
                "title": "الوحدة الثانية: مصر في عصر «محمد علي» وخلفائه",
                "marks": 10
            },
            {
                "title": "الوحدة الثالثة: النظم البيئية في قارات العالم الجديد",
                "marks": 10
            },
            {
                "title": "الوحدة الرابعة: الحركة الوطنية في مواجهة الاحتلال البريطاني",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 13,
        "marks": 10,
        "estimateMinutes": 90
    },
    {
        "id": "prep-3--english-2--spec-paper-1",
        "title": "English (second foreign language) - Third Year Preparatory - Term 1 - model paper 1 on the ministry specification (Egyptian path)",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/Egyptian_path/English_2_prep_3.pdf",
        "skipped": null,
        "note": "Model paper 1, not issued by the ministry. The table (English as a SECOND foreign language, preparatory stage, Egyptian path, Third Year Preparatory, Term 1 2026/2027) prints: Marks 40, Time one hour and a half. A. Language Functions 4: one dialogue with TWO deletions, one stimulus and one response, first sentence given (2 marks each). B. Vocabulary & Structures 18: Q2 eight MCQs, four vocabulary and four structures, four options each (1 mark each); Q3 five sentences to complete with the correct form of the word(s) in brackets (2 marks each). C. Reading 4: an unseen text of about seventy words followed by four MCQs on extracting information, skimming, understanding reference and word recognition (1 mark each). D. Writing 12: four pictures with three guiding words each, one meaningful sentence per picture (3 marks each). E. Handwriting 2: one sentence of about six words to copy. 4+18+4+12+2 = 40, checked section by section; item count 24 (2 dialogue blanks + 8 + 5 + 4 + 4 + 1). BOOK: the Term 1 student book for this grade and subject https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/English_sec_lang_prep3_t1.pdf (printed pages; PDF page = printed page). The items come from Unit 1 «School Life» (school subjects and actions, present simple, adverbs of frequency, pp.3-20), Unit 2 «My Town» (places in town, there is / there are, prepositions, Where…?, pp.25-46) and Unit 3 «People» (jobs, kind, 3rd person singular, possessive ’s, pp.48-69). Paper 2 uses other pages of the same units and a different unseen passage. The reading passage is written for this paper: the table forbids taking the passage from the course book of the target grade, so no book page is claimed for it. The dialogue, the two reading passages and all model answers are mine. The four pictures are supplied as real PNG drawings in the images map, each item carrying its key in the image field.",
        "sections": [
            {
                "title": "A. Language Functions - 1. Supply the missing parts in the dialogue",
                "marks": 4
            },
            {
                "title": "B. Vocabulary & Structures - 2. Choose the correct answer",
                "marks": 8
            },
            {
                "title": "B. Vocabulary & Structures - 3. Complete with the correct form",
                "marks": 10
            },
            {
                "title": "C. Reading - 4. Read the passage and answer the questions",
                "marks": 4
            },
            {
                "title": "D. Writing - 5. Write a sentence under each picture",
                "marks": 12
            },
            {
                "title": "E. Handwriting - 6. Copy the sentence",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 12,
        "estimateMinutes": 140
    },
    {
        "id": "prep-3--english-2--spec-paper-2",
        "title": "English (second foreign language) - Third Year Preparatory - Term 1 - model paper 2 on the ministry specification (Egyptian path)",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/Egyptian_path/English_2_prep_3.pdf",
        "skipped": null,
        "note": "Model paper 2, not issued by the ministry. The table (English as a SECOND foreign language, preparatory stage, Egyptian path, Third Year Preparatory, Term 1 2026/2027) prints: Marks 40, Time one hour and a half. A. Language Functions 4: one dialogue with TWO deletions, one stimulus and one response, first sentence given (2 marks each). B. Vocabulary & Structures 18: Q2 eight MCQs, four vocabulary and four structures, four options each (1 mark each); Q3 five sentences to complete with the correct form of the word(s) in brackets (2 marks each). C. Reading 4: an unseen text of about seventy words followed by four MCQs on extracting information, skimming, understanding reference and word recognition (1 mark each). D. Writing 12: four pictures with three guiding words each, one meaningful sentence per picture (3 marks each). E. Handwriting 2: one sentence of about six words to copy. 4+18+4+12+2 = 40, checked section by section; item count 24 (2 dialogue blanks + 8 + 5 + 4 + 4 + 1). BOOK: the Term 1 student book for this grade and subject https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory3/Term1/StudentBook/English_sec_lang_prep3_t1.pdf (printed pages; PDF page = printed page). The items come from Unit 1 «School Life» (school subjects and actions, present simple, adverbs of frequency, pp.3-20), Unit 2 «My Town» (places in town, there is / there are, prepositions, Where…?, pp.25-46) and Unit 3 «People» (jobs, kind, 3rd person singular, possessive ’s, pp.48-69). Paper 1 uses other pages of the same units and a different unseen passage. The reading passage is written for this paper: the table forbids taking the passage from the course book of the target grade, so no book page is claimed for it. The dialogue, the two reading passages and all model answers are mine. The four pictures are supplied as real PNG drawings in the images map, each item carrying its key in the image field.",
        "sections": [
            {
                "title": "A. Language Functions - 1. Supply the missing parts in the dialogue",
                "marks": 4
            },
            {
                "title": "B. Vocabulary & Structures - 2. Choose the correct answer",
                "marks": 8
            },
            {
                "title": "B. Vocabulary & Structures - 3. Complete with the correct form",
                "marks": 10
            },
            {
                "title": "C. Reading - 4. Read the passage and answer the questions",
                "marks": 4
            },
            {
                "title": "D. Writing - 5. Write a sentence under each picture",
                "marks": 12
            },
            {
                "title": "E. Handwriting - 6. Copy the sentence",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 12,
        "estimateMinutes": 140
    },
    {
        "id": "prep-2--english--spec-paper-2",
        "title": "اللغة الإنجليزية (لغة أولى) - الصف الثاني الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الإنجليزية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/English_language_prep2_t1.pdf",
        "skipped": "قسم القصة (السؤال ٥ — ٣ درجات) غير مضمَّن: الجدول يطلب ثلاثة أسئلة مقالية على القصة المقررة، وكتاب الطالب للصف الثاني الإعدادي الترم الأول قائمة محتوياته في ص٢ فيها ست وحدات ومراجعتان فقط (Gen Alpha · My Digital Footprint · Facing Challenges · Art and Expression · Around the World · Young Innovators)، ولا قسم قصة فيها، ولا يوجد كتاب قصة لهذا الصف في مكتبة المنصة. فالورقة تحمل ٢٧ من ٣٠ درجة، ولم تُخترع أسئلة قصة.",
        "note": "Model paper 2, not issued by the ministry. The Second Year Preparatory table prints: 30 marks, two hours. A. Listening 3: a listening text of 60-70 words with three open-ended questions (1 mark each). B. Reading 16: four multiple-choice vocabulary questions (4); an unseen text of 60-70 words with four deletions and a box of five words (4); an unseen text of 90-110 words with two multiple-choice questions at half a mark (1) and four open-ended questions at one mark (4); and the story questions (3). C. Writing 11: four rewriting items with the word in brackets (4); a dialogue of three exchanges with three deletions (3); a text of not less than 100 words (4). 3+16+11 = 30 in the table. THIS PAPER CARRIES 27, exactly like paper 1: the story section (question 5, 3 marks) is missing because no set story for this grade is available in the library, and the paper cannot invent one. Everything else is complete: 3 + 4 + 4 + 5 + 4 + 3 + 4 = 27, checked section by section; item count 25. SOURCES: the vocabulary and structure items come from the Term 1 student book for the second preparatory year (units 1-3: Gen Alpha, My Digital Footprint, Facing Challenges) and cite the unit and the skill, because the copy in the library is a scan with no reliable printed page numbers in the extracted text. Paper 1 tested generation, digital native, trend, emoji, screen time, privacy and the present continuous and the passive; this paper tests meme, public/private, the prefix im- and the digital footprint, with the present continuous, the passive, « so » and the prefix in the rewriting items, so the two papers do not repeat the same items. LISTENING: the table asks for a listening text of 60-70 words; the script (62 words) sits in the paper-level teacherScript field, which is not shown to the student, and a five-word-window check confirmed that no part of it appears in any student-visible field. TEXTS: the two reading texts (67 and 104 words) and the dialogue are unseen texts written for this paper, as the table requires; no book page is claimed for them. All model answers are mine. THE PAPER CARRIES 27 OF THE 30 IN THE TABLE: the story section (question 5, 3 marks) is left out because the Term 1 student book has no story section at all and no separate story book for this grade is published in the library; see the skipped field.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 13
            },
            {
                "title": "C. Writing",
                "marks": 11
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 25,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "prep-2--french-1--spec-paper-2",
        "title": "اللغة الفرنسية (لغة أولى) - الصف الثاني الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الفرنسية-لغة أجنبية أولى",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non éditée par le ministère. Le tableau de la deuxième année préparatoire, français 1ère langue, imprime : total 30 points, durée 2 heures, pas de livret. Barème imprimé : compréhension 12 (4 questions ouvertes 4x2 + 4 Q.C.M. 4x1) ; exercices de langue 12 (5 Q.C.M. 5x1 + 4 « fais comme indiqué » 4x1 + 3 conjugaisons 3x1) ; expression 6 (deux situations sur trois 2x1 + un sujet sur deux 4). 12+12+6 = 30, vérifié section par section ; nombre de questions 22. Le tableau demande un « document non vu » de 100 à 110 mots en rapport avec le contenu linguistique du livre : la lettre de cette épreuve est écrite pour l'examen (104 mots) et aucune page du livre ne lui est attribuée. L'épreuve 1 portait sur une invitation à un pique-nique ; l'épreuve 2 porte sur une sortie de classe, avec d'autres points de langue (moyens de transport, articles, pronom complément, avoir / finir / prendre) pour ne pas répéter les items de l'épreuve 1 (être / aller / répondre). Les réponses modèles des questions ouvertes, des situations et du sujet d'expression sont de moi.",
        "sections": [
            {
                "title": "1ère question : Compréhension (document non vu)",
                "marks": 12
            },
            {
                "title": "2ème question : Exercices de langue",
                "marks": 12
            },
            {
                "title": "3ème question : Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 22,
        "marks": 9,
        "estimateMinutes": 145
    },
    {
        "id": "prep-2--french-2--spec-paper-2",
        "title": "اللغة الفرنسية (لغة ثانية) - الصف الثاني الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الفرنسية-لغة أجنبية ثانية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non éditée par le ministère. Le tableau imprime : total 30 points, durée 1h30, réponse sur la même feuille, pas de livret. Barème imprimé : compréhension 12 (deux questions fermées 2x1 + deux questions avec un mot interrogatif 2x1 + quatre phrases à compléter avec deux mots 4x2) ; exercices de langue 12 (4 Q.C.M. 4x2 + 2 conjugaisons 2x2) ; expression 6 (trois phrases à compléter 3x2). 12+12+6 = 30, vérifié section par section ; nombre de questions 17. Le tableau demande un document de 40 à 50 mots : le texte de cette épreuve est écrit pour l'examen (41 mots) et aucune page de livre ne lui est attribuée. L'épreuve 1 portait sur la bibliothèque (document de 40 mots, verbes pouvoir et aller) ; l'épreuve 2 porte sur le marché et les repas, avec d'autres points de langue (aller au présent, articles, préposition de, manger au passé composé) pour ne pas répéter les items de l'épreuve 1. Les réponses modèles sont de moi.",
        "sections": [
            {
                "title": "1ère question : La compréhension",
                "marks": 12
            },
            {
                "title": "2ème question : Exercices de langue",
                "marks": 12
            },
            {
                "title": "3ème question : Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 8,
        "estimateMinutes": 135
    },
    {
        "id": "prep-2--german-2--spec-paper-2",
        "title": "اللغة الألمانية (لغة ثانية) - الصف الثاني الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_prep_all.pdf",
        "skipped": null,
        "note": "Musterprüfung 2, nicht vom Ministerium herausgegeben. Die Tabelle druckt: 30 Punkte, 90 Minuten; Texterfassung 12 (3 Multiple-Choice 3x2 + 3 Ja/Nein-Fragen 3x2), Grammatik 6 (3 Multiple-Choice 3x1 + 3 Lückensätze 3x1), Schreiben 6 (3 Sätze aus vorgegebenen Wörtern, Verb konjugiert, höchstens vier Wörter, 3x2), Dialogergänzung 6 (3 Lücken 3x2). 12+6+6+6 = 30, Abschnitt für Abschnitt geprüft; 15 Aufgaben. Inhalt: Lektionen 5 und 6 (Schule, Stundenplan, Schulsachen). Die Tabelle nennt weder die Länge des Lesetextes noch das Wort « Booklet », daher ist der Text kurz und auf dem Niveau der Lektionen; er ist für diese Prüfung geschrieben und keiner Buchseite zugeordnet. Prüfung 1 handelte von Lena und ihrer Schule; Prüfung 2 von Tom aus Berlin, mit anderen Grammatikpunkten (Possessivartikel im Plural, sein, Wann, hören, lesen) als in Prüfung 1 (mein, sind, spielen, haben, Wer). Die Lösungen sind von mir.",
        "sections": [
            {
                "title": "1. Texterfassung",
                "marks": 12
            },
            {
                "title": "2. Grammatik",
                "marks": 6
            },
            {
                "title": "3. Schreiben",
                "marks": 6
            },
            {
                "title": "4. Dialogergänzung",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 9,
        "estimateMinutes": 130
    },
    {
        "id": "prep-2--italian--spec-paper-2",
        "title": "اللغة الإيطالية (لغة ثانية) - الصف الثاني الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_Prep_all.pdf",
        "skipped": null,
        "note": "Prova modello 2, non ufficiale. Il tableau stampa: 30 punti, 90 minuti; Comprensione 12 (3 scelte multiple 3x2 + 3 domande sì/no 3x2), Grammatica 6 (3 scelte multiple 3x1 + 3 frasi da completare 3x1), Riordinamento 6 (3 frasi 3x2), Completare il dialogo 6 (3 battute 3x2). 12+6+6+6 = 30, verificato sezione per sezione; 18 item. Il tableau non stampa la parola « booklet ». La prova 1 parlava di Giulia e del suo gatto; la prova 2 parla di Marco, con altri punti di grammatica (articolo gli, andare, avere, dovere, possessivo, preposizione articolata) per non ripetere gli item della prova 1. Il testo di comprensione è un testo non visto scritto per questa prova e non è attribuito a nessuna pagina del manuale « Finestre sull'Italia 1 » (unità 1-4). Le soluzioni sono mie.",
        "sections": [
            {
                "title": "1. Comprensione",
                "marks": 12
            },
            {
                "title": "2. Grammatica",
                "marks": 6
            },
            {
                "title": "3. Riordinamento",
                "marks": 6
            },
            {
                "title": "4. Completare il dialogo",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 9,
        "estimateMinutes": 130
    },
    {
        "id": "prep-2--spanish-2--spec-paper-2",
        "title": "اللغة الإسبانية (لغة ثانية) - الصف الثاني الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
        "subject": "اللغة الإسبانية-لغة أجنبية ثانية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_prep_all.pdf",
        "skipped": null,
        "note": "Prueba modelo 2, no editada por el ministerio. El tableau imprime: 30 puntos, 90 minutos; comprensión 12 (3 elección múltiple 3x2 + 3 preguntas sí/no 3x2), gramática 6 (3 elección múltiple 3x1 + 3 frases con huecos 3x1), formar frases 6 (3x2, verbo conjugado), completar el diálogo 6 (3x2). 12+6+6+6 = 30, comprobado sección por sección; 18 ítems. El tableau no imprime la palabra « booklet ». La prueba 1 trataba de Sara y su familia y del mercado; la prueba 2 trata de Lucía, con otros puntos de gramática (cuántos, trabajar, mis, cuál, vivir, cómo) para no repetir los ítems de la prueba 1. El texto de comprensión es un texto no visto escrito para esta prueba, con el léxico de las lecciones 5-6, y no se le atribuye ninguna página del libro. Las soluciones son mías.",
        "sections": [
            {
                "title": "I. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "II. Gramática",
                "marks": 6
            },
            {
                "title": "III. Formar frases",
                "marks": 6
            },
            {
                "title": "IV. Completar el diálogo",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 9,
        "estimateMinutes": 130
    },
    {
        "id": "prep-3--industry-skills--spec-paper-2",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية (الجدول العملي) لمادة مهارات الصناعة وريادة الأعمال للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٩ و١٠ من ملف المواصفة): المجموع ٢٠ درجة (النهاية العظمى للمادة كما بالقرار ١٣٧ لسنة ٢٠٢٤): ١٢ مفردة موضوعية (٦ درجات) و٢٨ سؤالًا عمليًّا (١٤ درجة)، وكل مفردة نصف درجة. توزيع المستويات: تذكر ١٠٪ (١ موضوعية + ٣ عملية = درجتان) · فهم ٢٠٪ (٢ موضوعية + ٦ عملية = ٤ درجات) · تطبيق ٣٠٪ (٤ موضوعية + ٨ عملية = ٦ درجات) · عليا ٤٠٪ (٥ موضوعية + ١١ عملية = ٨ درجات). الوحدتان: مهارات الصناعات الخشبية (أعمال النجارة) ١٠ درجات · مهارات دهانات المنتجات الخشبية ١٠ درجات. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "الوحدة الأولى: مهارات الصناعات الخشبية (أعمال النجارة)",
                "marks": 10
            },
            {
                "title": "الوحدة الثانية: مهارات دهانات المنتجات الخشبية",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "sec-2--arabic--spec-paper-2",
        "title": "اللغة العربية — الصف الثاني الثانوي — ورقة على مواصفات الورقة الامتحانية الرسمية — النموذج الثاني",
        "subject": "اللغة العربية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفات امتحان اللغة العربية — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (جدول المنتظمين، ص٥–٦ من ملف المواصفة). الزمن ثلاث ساعات، والمجموع ٦٠ درجة: ٢٩ سؤال اختيار من متعدد و١١ سؤالاً مقالياً، والأقسام التسعة ودرجاتها كما في الجدول. النصوص الأربعة وقطعة النحو مكتوبة لهذه الورقة خصيصًا. المستوى المعرفي مسند حسب ما يقيسه كل سؤال، والمجاميع مطابقة للمطبوع (فهم ٢٨ · تطبيق ٢٠ · عليا ١٢).",
        "sections": [
            {
                "title": "أولاً: القراءة — النص المعلوماتي (٦ أسئلة، ٨ درجات)",
                "marks": 8
            },
            {
                "title": "تابع القراءة — النص الأدبي (٥ أسئلة، ٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص — النص الشعري (٦ أسئلة، ٧ درجات)",
                "marks": 7
            },
            {
                "title": "تابع النصوص — النص النثري (٧ أسئلة، ٨ درجات)",
                "marks": 8
            },
            {
                "title": "الأدب (٣ أسئلة، ٥ درجات)",
                "marks": 5
            },
            {
                "title": "البلاغة (٣ أسئلة، ٥ درجات)",
                "marks": 5
            },
            {
                "title": "النحو (٨ أسئلة، ١٠ درجات)",
                "marks": 10
            },
            {
                "title": "التعبير الوظيفي (سؤال واحد، ٣ درجات)",
                "marks": 3
            },
            {
                "title": "التعبير الإبداعي (سؤال واحد، ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 40,
        "marks": 30,
        "estimateMinutes": 155
    },
    {
        "id": "sec-2--general-math--spec-paper-2",
        "title": "الرياضيات العامة — الصف الثاني الثانوي (القسم الأدبي) — ورقة على مواصفات الوزارة — النموذج الثاني",
        "subject": "الرياضيات العامة",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفات امتحان الرياضيات — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (الجدول ٢/أولاً، ص٧). الزمن ثلاث ساعات والمجموع ٣٠ درجة: ١٥ مفردة موضوعية و٦ أسئلة مقالية (٣ بدرجتين و٣ بثلاث درجات). الأقسام ودرجاتها منقولة من الجدول، ونسب المستويات المطبوعة: فهم ٤٠٪ · تطبيق ٤٠٪ · حل مشكلات ٢٠٪. الأسئلة والأرقام مكتوبة لهذه الورقة خصيصًا.",
        "sections": [
            {
                "title": "الدوال الحقيقية — ٩ درجات",
                "marks": 9
            },
            {
                "title": "الأسس واللوغاريتمات — ٦ درجات",
                "marks": 6
            },
            {
                "title": "النهايات — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "حساب المثلثات — ٥ درجات",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--pure-math--spec-paper-2",
        "title": "الرياضيات البحتة — الصف الثاني الثانوي (القسم العلمي) — ورقة على مواصفات الوزارة — النموذج الثاني",
        "subject": "الرياضيات البحتة",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفات امتحان الرياضيات — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (الجدول ٢/ثانياً، ص٨). الزمن ثلاث ساعات والمجموع ٣٠ درجة: ١٥ مفردة موضوعية و٦ أسئلة مقالية (٣ بدرجتين و٣ بثلاث درجات). الأقسام ودرجاتها منقولة من الجدول، ونسب المستويات المطبوعة: فهم ٤٠٪ · تطبيق ٤٠٪ · حل مشكلات ٢٠٪. الأسئلة والأرقام مكتوبة لهذه الورقة خصيصًا.",
        "sections": [
            {
                "title": "الدوال الحقيقية — ٩ درجات",
                "marks": 9
            },
            {
                "title": "الأسس واللوغاريتمات — ٦ درجات",
                "marks": 6
            },
            {
                "title": "النهايات — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "حساب المثلثات — ٥ درجات",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--applied-math--spec-paper-2",
        "title": "تطبيقات الرياضيات — الصف الثاني الثانوي (القسم العلمي) — ورقة على مواصفات الوزارة — النموذج الثاني",
        "subject": "تطبيقات الرياضيات",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفات امتحان الرياضيات — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (الجدول ٢/ثالثاً، ص٩). الزمن ثلاث ساعات والمجموع ٣٠ درجة: ١٥ مفردة موضوعية و٦ أسئلة مقالية (٣ بدرجتين و٣ بثلاث درجات). الأقسام ودرجاتها منقولة من الجدول، ونسب المستويات المطبوعة: فهم ٤٠٪ · تطبيق ٤٠٪ · حل مشكلات ٢٠٪. الأسئلة والأرقام مكتوبة لهذه الورقة خصيصًا.",
        "sections": [
            {
                "title": "الاستاتيكا — ١٨ درجة",
                "marks": 18
            },
            {
                "title": "الهندسة والقياس — ١٢ درجة",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--history--spec-paper-2",
        "title": "التاريخ — الصف الثاني الثانوي — ورقة على مواصفات الوزارة — النموذج الثاني",
        "subject": "التاريخ",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/History_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفات امتحان التاريخ — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (جدول الصف الثاني، ص٤ من ملف المواصفة). الزمن ساعتان والمجموع ٣٠ درجة: ١٢ سؤال اختيار من متعدد (٩ بدرجة و٣ بدرجتين) و٦ أسئلة مقالية (٣ بدرجتين و٣ بثلاث درجات). الوحدة الأولى ١٧ درجة والثانية ١٣، ونسب المستويات المطبوعة: فهم ٤٠٪ · تطبيق ٤٠٪ · عليا ٢٠٪.",
        "sections": [
            {
                "title": "الوحدة الأولى: الحضارة العربية وظهور الإسلام",
                "marks": 17
            },
            {
                "title": "الوحدة الثانية: الفتوحات الإسلامية",
                "marks": 13
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 15,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--islamic-education--spec-paper-2",
        "title": "التربية الدينية الإسلامية — الصف الثاني الثانوي — ورقة على مواصفات الوزارة — النموذج الثاني",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفات امتحان التربية الدينية الإسلامية — الصف الثاني الثانوي (النظام القديم) — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (الجدول ٢، ص٤ من ملف المواصفة). الزمن ساعة ونصف والمجموع ٣٠ درجة موزعة على أربعة أسئلة: القرآن الكريم ١٠ · الحديث الشريف ٩ · التهذيب والبحوث ٨ · السيرة النبوية ٣. ٢١ بندًا، ونسب المستويات المطبوعة: تذكر ٢٠٪ · فهم ٣٠٪ · تطبيق ٣٠٪ · مستويات عليا ٢٠٪.",
        "sections": [
            {
                "title": "السؤال الأول: القرآن الكريم",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: الحديث الشريف",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: التهذيب والبحوث",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: السيرة النبوية",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 17,
        "estimateMinutes": 90
    },
    {
        "id": "sec-2--christian-education--spec-paper-2",
        "title": "التربية الدينية المسيحية — الصف الثاني الثانوي — ورقة على مواصفات الوزارة — النموذج الثاني",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفات امتحان التربية الدينية المسيحية — الصف الثاني الثانوي — الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧م (ص٦ من ملف المواصفة). الزمن ساعة ونصف والمجموع ٣٠ درجة موزعة على أربعة أسئلة: نصوص من الكتاب ١٠ · العقيدة والعبادة ٩ · العقيدة والعبادة ٨ · العقيدة وتاريخ الكنيسة ٣. ٢١ بندًا، ونسب المستويات المطبوعة: تذكر ٢٠٪ · فهم ٣٠٪ · تطبيق ٣٠٪ · مستويات عليا ٢٠٪.",
        "sections": [
            {
                "title": "السؤال الأول: نصوص من الكتاب المقدس وأقوال الآباء",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: العقيدة والعبادة",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: العقيدة والعبادة",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: العقيدة وتاريخ الكنيسة",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 17,
        "estimateMinutes": 90
    },
    {
        "id": "sec-2--geography--spec-paper-2",
        "title": "جغرافيا التنمية — الصف الثاني الثانوي — ورقة على مواصفة الوزارة ٢٠٢٦/٢٠٢٧ — النموذج الثاني",
        "subject": "جغرافيا التنمية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Geography_sec_2.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — الفصل الدراسي الأول — الصف الثاني الثانوي (Geography_sec_2.pdf، ص٤). ٣٠ درجة · ١٢٠ دقيقة · ١٨ سؤالًا: ١٢ اختيار من متعدد (٩×١ + ٣×٢ = ١٥ درجة) و٦ مقالية (٣×٣ + ٣×٢ = ١٥ درجة). المستويات: فهم ١٢ · تطبيق ١٢ · مستويات عليا ٦. الوحدتان: مدخل إلى جغرافية التنمية ٩ · جغرافية التنمية: موارد البيئة ٢١.",
        "sections": [
            {
                "title": "الوحدة الأولى: مدخل إلى جغرافية التنمية",
                "marks": 9
            },
            {
                "title": "الوحدة الثانية: جغرافية التنمية: موارد البيئة",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 15,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--psychology--spec-paper-2",
        "title": "علم النفس والاجتماع — الصف الثاني الثانوي — ورقة على مواصفة الوزارة ٢٠٢٦/٢٠٢٧ — النموذج الثاني",
        "subject": "علم النفس والاجتماع",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Psychology_sec_2.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — الفصل الدراسي الأول — الصف الثاني الثانوي (Psychology_sec_2.pdf، ص٣). ٣٠ درجة · ١٢٠ دقيقة · ٥٠٪ موضوعي و٥٠٪ مقالي. علم النفس: ٧ اختيار من متعدد (درجة لكل جزئية) + ٤ مقالية قصيرة (درجتان لكل جزئية) = ١٥. علم الاجتماع: ٨ اختيار من متعدد (درجة لكل جزئية) + ٤ مقالية (٢ + ٢ + ١ + ٢) = ١٥.",
        "sections": [
            {
                "title": "أولاً: علم النفس — السؤال الأول (اختيار من متعدد)",
                "marks": 7
            },
            {
                "title": "أولاً: علم النفس — السؤال الثاني (مقال قصير)",
                "marks": 8
            },
            {
                "title": "ثانياً: علم الاجتماع — السؤال الثالث (اختيار من متعدد)",
                "marks": 8
            },
            {
                "title": "ثانياً: علم الاجتماع — السؤال الرابع (مقال قصير)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 15,
        "estimateMinutes": 105
    },
    {
        "id": "sec-2--physics--spec-paper-2",
        "title": "الفيزياء — الصف الثاني الثانوي — ورقة على مواصفة الوزارة ٢٠٢٦/٢٠٢٧ — النموذج الثاني",
        "subject": "الفيزياء",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Physics_sec_2.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — الفصل الدراسي الأول — الصف الثاني الثانوي (Physics_sec_2.pdf، ص٧). ٢٤ درجة · ١٢٠ دقيقة · ١٢ سؤال اختيار من متعدد (درجة لكل سؤال) + ٦ أسئلة مقالية قصيرة (درجتان لكل سؤال) = ١٢ + ١٢ = ٢٤. المستويات: فهم ١٠ · تطبيق ١٠ · تحليل ٤. الفصول: القياس ٢ · الحركة في خط مستقيم ٤ · القوة والحركة ٢ · الموائع المتحركة ٤ · الموائع الساكنة ٦ · الغازات ٦.",
        "sections": [
            {
                "title": "الفصل الأول: القياس الفيزيائي",
                "marks": 2
            },
            {
                "title": "الفصل الثاني: الحركة في خط مستقيم",
                "marks": 4
            },
            {
                "title": "الفصل الثالث: القوة والحركة",
                "marks": 2
            },
            {
                "title": "الفصل الرابع: خواص الموائع المتحركة",
                "marks": 4
            },
            {
                "title": "الفصل الخامس: خواص الموائع الساكنة",
                "marks": 6
            },
            {
                "title": "الفصل السادس: قوانين الغازات",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 12,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--chemistry--spec-paper-2",
        "title": "الكيمياء — الصف الثاني الثانوي — نموذج على شكل مواصفة ٢٠٢٣/٢٠٢٤ (أحدث نسخة منشورة) — المحتوى من منهج ٢٠٢٦/٢٠٢٧ — النموذج الثاني",
        "subject": "الكيمياء",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/exampaperspecs/110.pdf",
        "skipped": null,
        "note": "مفيش مواصفة منشورة للكيمياء لسنة ٢٠٢٦/٢٠٢٧، فالورقة على شكل مواصفة ٢٠٢٣/٢٠٢٤ (110.pdf): ٢٤ درجة · ١٢٠ دقيقة · فهم ٤٠٪ وتطبيق ٤٠٪ ومستويات عليا ٢٠٪. المحتوى من أبواب كتاب ٢٠٢٦/٢٠٢٧: الحساب الكيميائي · بنية الذرة · الجدول الدوري وتصنيف العناصر (٨ درجات لكل باب).",
        "sections": [
            {
                "title": "الباب الأول: الحساب الكيميائي",
                "marks": 8
            },
            {
                "title": "الباب الثاني: بنية الذرة",
                "marks": 8
            },
            {
                "title": "الباب الثالث: الجدول الدوري وتصنيف العناصر",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 19,
        "marks": 11,
        "estimateMinutes": 95
    },
    {
        "id": "sec-1--arabic--spec-paper-2",
        "title": "اللغة العربية — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "اللغة العربية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_sec_1_2.pdf",
        "skipped": null,
        "note": "مواصفة ٢٠٢٦/٢٠٢٧ — الفصل الدراسي الأول — الصف الأول الثانوي (Arabic_sec_1_2.pdf، جدول ١، ص٢–٣). ٦٠ درجة · ١٨٠ دقيقة · ٤٠ سؤالًا: ٢٩ اختيار من متعدد (٣٠ درجة) + ١١ مقاليًّا (٣٠ درجة) — ٥٠٪ / ٥٠٪. المستويات: فهم ٢٨ · تطبيق ٢٠ · مستويات عليا ١٢. الفروع: القراءة المعلوماتي ٨ · النص الأدبي ٧ · النص الشعري ٧ · النص النثري ٨ · الأدب ٣ · البلاغة ٧ · النحو ١٠ · التعبير ١٠. النصوص (أ) و(ب) و(ج) وقطعة النحو من إعداد الورقة، والنص الشعري هو النص المقرر نفسه في كتاب الطالب ص١١ (أبيات عنترة بن شداد) بأسئلة مختلفة عن ورقة ١. وسؤال قصة عنترة عام على القصة المقررة بلا تفاصيل مُخترعة.",
        "sections": [
            {
                "title": "القراءة: النص المعلوماتي — ستة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "تابع القراءة: النص الأدبي — خمسة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص: النص الشعري — ستة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص: النص النثري — سبعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الأدب — ثلاثة أسئلة (٣ درجات)",
                "marks": 3
            },
            {
                "title": "البلاغة — أربعة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النحو — سبعة أسئلة (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "التعبير: الوظيفي والإبداعي — سؤالان (١٠ درجات)",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": true,
        "questionCount": 40,
        "marks": 30,
        "estimateMinutes": 155
    },
    {
        "id": "sec-1--islamic-education--spec-paper-2",
        "title": "التربية الدينية الإسلامية — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول (١) للصف الأول الثانوي في ملف المواصفة (Islamic_sec_1_2.pdf، ص٤): ٢١ بندًا، ٣٠ درجة، الزمن ساعة ونصف. السؤال الأول (القرآن الكريم) سبع جزئيات بعشر درجات · السؤال الثاني (الحديث الشريف) خمس جزئيات بتسع درجات · السؤال الثالث (التهذيب والبحوث) خمس جزئيات بثماني درجات · السؤال الرابع (السيرة النبوية) أربع جزئيات بثلاث درجات. المستويات كما نصّت المواصفة: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦. وأسئلة الورقة على دروس المقرر نفسها التي بُنيت عليها ورقة ١ (الإيمان بالله الواحد الأحد ص٧-٩ · النظافة من الإيمان ص١١-١٣ · حكمة الرسول ﷺ ورحمته ص١٧) بأسئلة مختلفة.",
        "sections": [
            {
                "title": "السؤال الأول: القرآن الكريم — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: الحديث الشريف — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: التهذيب والبحوث — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: السيرة النبوية — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-1--christian-education--spec-paper-2",
        "title": "التربية الدينية المسيحية — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول الصف الأول الثانوي في ملف المواصفة (Christian_sec_1_2.pdf، ص٥): ٢١ بندًا، ٣٠ درجة، الزمن ساعة ونصف. السؤال الأول (نصوص من الكتاب المقدس وأقوال الآباء) سبع جزئيات بعشر درجات · السؤال الثاني (العقيدة والعبادة) خمس جزئيات بتسع درجات · السؤال الثالث (العقيدة والعبادة) خمس جزئيات بثماني درجات · السؤال الرابع (العقيدة وتاريخ الكنيسة) أربع جزئيات بثلاث درجات. المستويات كما نصّت المواصفة: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦. وأسئلة الورقة على دروس المقرر نفسها التي بُنيت عليها ورقة ١ (الوحي والتجسد والإفخارستيا ورموزها في العهد القديم) بأسئلة مختلفة.",
        "sections": [
            {
                "title": "السؤال الأول: نصوص من الكتاب المقدس وأقوال الآباء — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: العقيدة والعبادة — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: العقيدة والعبادة — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: العقيدة وتاريخ الكنيسة — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-1--pure-math--spec-paper-2",
        "title": "الرياضيات البحتة — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول (١) للصف الأول الثانوي في ملف المواصفة (Math_sec_1_2.pdf، ص٦): ٢١ سؤالًا، ٣٠ درجة، والزمن ثلاث ساعات (نصّت عليه المواصفة في ص٤: «زمن الإجابة ثلاث ساعات»)، ويُنص في الورقة على السماح باستخدام الآلة الحاسبة. الورقة ١٥ مفردة موضوعية بدرجة واحدة لكل مفردة، و٦ أسئلة مقالية (٣ أسئلة بدرجتين و٣ أسئلة بثلاث درجات) = ١٥ درجة. توزيع المجالات: الجبر والدوال ٩ درجات (٤ موضوعية + سؤالان مقاليان) · حساب المثلثات ٦ (٣ موضوعية + مقالي) · التشابه ٧ (٥ موضوعية + مقالي) · نظريات التناسب في المثلث ٨ (٣ موضوعية + سؤالان مقاليان). والمستويات: فهم ١٢ · تطبيق ١٢ · حل المشكلات ٦.",
        "sections": [
            {
                "title": "الوحدة الأولى: الجبر والعلاقات والدوال — ستة أسئلة (٩ درجات)",
                "marks": 9
            },
            {
                "title": "الوحدة الرابعة: حساب المثلثات — أربعة أسئلة (٦ درجات)",
                "marks": 6
            },
            {
                "title": "الوحدة الثانية: التشابه — ستة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثالثة: نظريات التناسب في المثلث — خمسة أسئلة (٨ درجات)",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--history--spec-paper-2",
        "title": "التاريخ — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "التاريخ",
        "year": "sec-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/History_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول المواصفة للصف الأول الثانوي في ملف المواصفة (History_sec_1_2.pdf، ص٣): ١٥ سؤالًا، ٣٠ درجة، والجدول لا يذكر زمنًا مطبوعًا للورقة، لذلك تُركت خانة الزمن فارغة ولم يُخترع لها رقم. الوحدة الأولى (مدخل لدراسة حضارة مصر والعالم القديم) ٢٥٪ = ٨ درجات: فهم ٤، تطبيق ٣، عليا ١. والوحدة الثانية (حضارة مصر القديمة الفرعونية) ٧٥٪ = ٢٢ درجة: فهم ١١، تطبيق ٩، عليا ٢. وإجمالي المستويات: فهم ١٥، تطبيق ١٢، عليا ٣، ولا يوجد مستوى تذكر في هذا الجدول. شكل الأسئلة: خمسة أسئلة مقالية بثلاث درجات لكل سؤال (١٥ درجة)، وعشرة أسئلة موضوعية (٥ أسئلة بدرجة + ٥ أسئلة بدرجتين = ١٥ درجة). والأسئلة على دروس الوحدتين نفسها بأسئلة مختلفة عن ورقة ١.",
        "sections": [
            {
                "title": "الوحدة الأولى: مدخل لدراسة حضارة مصر والعالم القديم — أربعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الوحدة الثانية: حضارة مصر القديمة الفرعونية — أحد عشر سؤالًا (٢٢ درجة)",
                "marks": 22
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 15,
        "estimateMinutes": 65
    },
    {
        "id": "sec-1--integrated-science--spec-paper-2",
        "title": "العلوم المتكاملة — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "العلوم المتكاملة",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Integrated_science_sec_1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٣٠، الزمن ساعتان، الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧ (تعليم عام). جدول المواصفة الرسمي (ص٥ من Integrated_science_sec_1.pdf): ١٥ سؤالًا — خمسة اختيار من متعدد بدرجة واحدة وخمسة بدرجتين (١٥ درجة = ٥٠٪)، وخمسة أسئلة مقالية بثلاث درجات لكل سؤال (١٥ درجة = ٥٠٪). توزيع الدرجات: الوحدة الأولى ١٧ درجة · الوحدة الثانية ١٣ درجة. توزيع المستويات: فهم ١٥ · تطبيق ١٢ · مستويات عليا ٣. والأسئلة مكتوبة على محتوى درسي الوحدة الأولى (النظام البيئي المائي) والوحدة الثانية (الغلاف الجوي) بإجابات نموذجية، بأسئلة مختلفة عن ورقة ١.",
        "sections": [
            {
                "title": "الوحدة الأولى: النظام البيئي المائي — ١٧ درجة",
                "marks": 17
            },
            {
                "title": "الوحدة الثانية: الغلاف الجوي — ١٣ درجة",
                "marks": 13
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 15,
        "estimateMinutes": 65
    },
    {
        "id": "sec-1--philosophy-logic--spec-paper-2",
        "title": "الفلسفة والمنطق — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "الفلسفة والمنطق",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/philosophy_sec_1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الورقة الامتحانية في ملف philosophy_sec_1.pdf (مجلد General_education على سيرفر الوزارة): ٢١ جزئية في أربعة أسئلة، مجموعها ٣٠ درجة، والزمن ساعة ونصف (منها ١٥ دقيقة لقراءة الورقة ومراجعتها). السؤال الأول: ثماني جزئيات اختيار من متعدد بدرجة لكل جزئية (٨ درجات) على الوحدة الأولى «الفلسفة». والسؤال الثاني: ثلاث جزئيات مقال قصير (٧ درجات) — جزئيتان تطبيق بدرجتين وجزئية مستويات عليا بثلاث. والسؤال الثالث: سبع جزئيات اختيار من متعدد (٧ درجات) على الوحدة الثانية «المنطق». والسؤال الرابع: ثلاث جزئيات مقال قصير (٨ درجات). والمستويات كما في المواصفة: فهم ٥٠٪ وتطبيق ٤٠٪ ومستويات عليا ١٠٪، فجاءت الورقة ١٥ فهمًا و١٢ تطبيقًا و٣ عليا، و١٥ درجة موضوعية و١٥ مقالية. المحتوى على الوحدة الأولى (التفكير الإنساني، طبيعة الموقف الفلسفي) والوحدة الثانية (الحدود والقضايا، الاستدلال) بأسئلة مختلفة عن ورقة ١.",
        "sections": [
            {
                "title": "السؤال الأول: الوحدة الأولى (الفلسفة) — اختيار من متعدد، ثماني جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني: الوحدة الأولى (الفلسفة) — مقال قصير، ثلاث جزئيات (٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الثالث: الوحدة الثانية (المنطق) — اختيار من متعدد، سبع جزئيات (٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الرابع: الوحدة الثانية (المنطق) — مقال قصير، ثلاث جزئيات (٨ درجات)",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "prep-2--agricultural-skills--spec-paper-2",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الثاني الإعدادي — ورقة تدريبية على محاور المقرر (نموذج ٢)",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "المواصفة المطبوعة لهذه المادة لا تحتوي جدول توزيع أسئلة كباقي المواد؛ الذي فيها: امتحان عملي للصفين الأول والثاني الإعدادي بـ٣٠ درجة (ص٢)، وزمن الإجابة ساعة واحدة للامتحان العملي (ص٢، البند ٢ من نظام الامتحان)، وجدول محاور منهج الصف الثاني الإعدادي (ص٣) بمجالَي نباتات الزينة والمشاتل الإنتاجية، والألبان. فالورقة تدريبية على المجالين بدرجة ٣٠ موزعة ١٨ + ١٢ كما في الورقة السابقة، ولا تدّعي توزيعًا رسميًا للمستويات.",
        "sections": [
            {
                "title": "القسم الأول: مجال نباتات الزينة والمشاتل الإنتاجية (١٨ درجة)",
                "marks": 18
            },
            {
                "title": "القسم الثاني: مجال الألبان (١٢ درجة)",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 10,
        "estimateMinutes": 60
    },
    {
        "id": "prep-2--arabic--spec-paper-2",
        "title": "اللغة العربية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "اللغة العربية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf | الكتاب: https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Prepratory/Prepratory2/Term1/StudentBook/Arabic_language_prep2_t1.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، الزمن ساعتان ونصف، الفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي (ص٨): ٣١ سؤالًا — ١٨ سؤالًا موضوعيًا (١٨ درجة = ٣٠٪) و١٣ سؤالًا مقاليًا (٤٢ درجة = ٧٠٪). وفي الجدول صفَّان للمستويات: صف الدرجات في رأس الجدول (تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · مستويات عليا ١٣ = ٦٠ درجة، ١١٪/٢٠٪/٤٧٪/٢٢٪)، وصف عدد الأسئلة في أسفل الجدول (٧ · ١٠ · ٩ · ٤ ومجموعه ٣٠)؛ والورقة تطابق صف الدرجات بالحرف (٧/١٢/٢٨/١٣)، وعدد أسئلتها ٣١ كما في عمود الأسئلة، فلا يبقى فرق في الدرجات ولا في عدد الأسئلة، وإنما صف الأسئلة في الجدول نفسه لا يجمع لهذه الأرقام. والأقسام ودرجاتها كما في الجدول: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. نص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات المنهج (القراءة والعمل التطوعي)، لأن المواصفة تحدد عدد الأسطر لا النصوص نفسها. أما النصوص الشعرية فمن كتاب الطالب نفسه: بيتان من قصيدة «مصر التي في خاطري» لأحمد رامي (ص٤٥-٤٦ من الكتاب)، وقائله أحمد رامي كما في بطاقة الشاعر المطبوعة في الكتاب. والبيت مطبوع في نص السؤال نفسه حتى تقف الورقة بنفسها.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-2--art-education--spec-paper-2",
        "title": "التربية الفنية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "التربية الفنية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التربية الفنية المطبوع للصفين الأول والثاني الإعدادي (ص٥): خمسة أسئلة — الثقافة الفنية ٨ درجات (أربع جزئيات لكل منها درجتان)، والتعبير الفني ١٠ درجات، والتصميم الفني ٦ درجات، والتذوق الفني ٦ درجات (ثلاث جزئيات)، والأشغال الفنية ٦ درجات؛ والمجموع ٣٦ درجة. والزمن ١٢٠ دقيقة بنصّ المواصفة (ص٢): «زمن الإجابة ساعتان طبقاً للقرار الوزارى ٣٧٧ بتاريخ ١٠/١٠/٢٠١٧». والورقة على محاور منهج الصف الثاني الإعدادي في الفصل الأول، ولم يُذكر توزيع رسمي للمستويات في الجدول فلم يُدَّعَ.",
        "sections": [
            {
                "title": "السؤال الأول (إجباري): الثقافة الفنية — أربع جزئيات اختيار من متعدد (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (إجباري): التعبير الفني (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثالث (اختياري): التصميم الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (اختياري): التذوق الفني — ثلاث جزئيات اختيار من متعدد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس (اختياري): الأشغال الفنية (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 14,
        "estimateMinutes": 40
    },
    {
        "id": "prep-2--christian-education--spec-paper-2",
        "title": "التربية الدينية المسيحية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة التربية الدينية المسيحية للصف الثاني الإعدادي (ص١١): خمسة أسئلة، كل سؤال ٦ درجات وثلاثة بنود (١٥ بندًا، ٣٠ درجة)، والزمن ساعة ونصف كما في عنوان الجدول. وتوزيع المستويات كما في صف المجاميع: تذكر ٦ (٢٠٪)، فهم ٩ (٣٠٪)، تطبيق ٩ (٣٠٪)، مستويات عليا ٦ (٢٠٪). والبنود موزعة كما في الجدول: الأول (عقائد) متعدد ٢ + متعدد ٢ + مقال ٢؛ والثاني (محفوظات) متعدد ٢ + مقال ٢ + مقال ٢؛ والثالث (عبادات) متعدد ٢ + متعدد ٢ + مقال ٢؛ والرابع (شخصيات) متعدد ١ + مقال ٣ + مقال ٢؛ والخامس (قيم وأخلاق) مقال ٢ + مقال ٢ + مقال ٢. وطبقًا للقرار الوزاري ١٣٧ لسنة ٢٠٢٤: تُصحّح الورقة من ٣٠ ثم تُضاف ٧٠ درجة أعمال سنة، ثم درجة الطالب × ٤٠ ÷ ١٠٠. وأسئلة الورقة على محاور المواصفة الخمسة، ومحتواها من موضوعات الفصل الأول (الثالوث ومحبة الله، مزمور ٢٣، سر التناول والصوم والصلاة الجماعية، إيليا وموسى ويوسف، المحبة واللسان وحق الغريب). تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: عقائد (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: محفوظات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: عبادات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: شخصيات كتابية وتاريخية (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: قيم وأخلاق (٦ درجات — ٣ بنود)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 9,
        "estimateMinutes": 110
    },
    {
        "id": "prep-2--family-management--spec-paper-2",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التقييم العملي لمادة مهارات إدارة الأسرة وريادة الأعمال للصفين الأول والثاني الإعدادي (ص٨): سؤال واحد إجباري عملي مكوَّن من جزئين — الجزء الأول سؤال نظري مرتبط بالشق العملي ٥ درجات، والجزء الثاني للتطبيق العملي ٢٥ درجة؛ والمجموع ٣٠ درجة. والزمن ٦٠ دقيقة كما في جدول التقييم العملي (ص٤): «زمن التقييم العملي … ساعة».",
        "sections": [
            {
                "title": "الجزء الأول: سؤال نظري مرتبط بالشق العملي (٥ درجات)",
                "marks": 5
            },
            {
                "title": "الجزء الثاني: التطبيق العملي (٢٥ درجة)",
                "marks": 25
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 5,
        "estimateMinutes": 40
    },
    {
        "id": "prep-2--ict--spec-paper-2",
        "title": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة الكمبيوتر وتكنولوجيا المعلومات والاتصالات للصف الثاني الإعدادي (ص٧): ٢٤ مفردة و٢٤ درجة، درجة لكل مفردة، موزعة على أربع مجموعات بحسب عمود درجة المحتوى في الجدول: ٥ + ٧ + ٦ + ٦ = ٢٤. والمستويات كما في الجدول: تذكر ٤ (١٠٪) وفهم ٦ (٢٥٪) وتطبيق ٧ (٣٠٪) ومستويات عليا ٧ (٣٥٪). والزمن ٦٠ دقيقة بنصّ المواصفة (ص٣): «وزمن الإجابة ساعة واحدة». وموضوعات الورقة على وحدتي الفصل الأول: الذكاء الاصطناعي وحماية البيانات الرقمية والبيانات الضخمة، وتصميم وإنشاء مواقع الويب.",
        "sections": [
            {
                "title": "المجموعة الأولى: الوحدة الأولى — الدرسان الأول والثاني (٥ درجات)",
                "marks": 5
            },
            {
                "title": "المجموعة الثانية: الوحدة الأولى — الدرسان الثالث والرابع (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المجموعة الثالثة: الوحدة الثانية — الدروس الأول والثاني والثالث (٦ درجات)",
                "marks": 6
            },
            {
                "title": "المجموعة الرابعة: الوحدة الثانية — الدرس الرابع (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-2--islamic-education--spec-paper-2",
        "title": "التربية الدينية الإسلامية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة التربية الدينية الإسلامية للصف الثاني الإعدادي (ص١٢): خمسة أسئلة، كل سؤال ٦ درجات وثلاثة بنود (١٥ بندًا، ٣٠ درجة)، والزمن ساعة ونصف كما في عنوان الجدول. وتوزيع المستويات كما في صف المجاميع: تذكر ٦ (٢٠٪)، فهم ٩ (٣٠٪)، تطبيق ٩ (٣٠٪)، مستويات عليا ٦ (٢٠٪). والبنود موزعة كما في الجدول: الأول (عقائد) متعدد ٢ + مقال ٢ + مقال ٢؛ والثاني (القرآن الكريم) متعدد ٢ + مقال ٢ + مقال ٢؛ والثالث (العبادات) متعدد ٢ + متعدد ٢ + مقال ٢؛ والرابع (السير والشخصيات) متعدد ١ + مقال ٣ + مقال ٢؛ والخامس (القيم والأخلاق) مقال ٢ + مقال ٢ + مقال ٢. وطبقًا للقرار الوزاري ١٣٧ لسنة ٢٠٢٤: تُصحّح الورقة من ٣٠ ثم تُضاف ٧٠ درجة أعمال سنة لتصبح درجة الطالب ١٠٠. وأسئلة الورقة على محاور المواصفة الخمسة، ومحتواها من موضوعات الفصل الأول (أسماء الله، سورة المنافقون وأحكام النون الساكنة، أحكام الصيام والصلاة والزكاة، أعمال النبي ﷺ ووثيقة المدينة، قيم العفة والتسامح وحق الجار). تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: العقائد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: القرآن الكريم والتفسير والتجويد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: العبادات (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: السير والشخصيات (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: القيم والأخلاق (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 9,
        "estimateMinutes": 110
    },
    {
        "id": "prep-2--math--spec-paper-2",
        "title": "الرياضيات — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "الرياضيات",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة الرياضيات للصف الثاني الإعدادي (ص٧): الورقة مجموعتان؛ الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة (٩ درجات)، والثانية ٨ مفردات مقالية (٢١ درجة: ثلاث مفردات بدرجتين وخمس بثلاث درجات)، والمجموع ١٧ مفردة و٣٠ درجة. والزمن ساعتان كما نصّت الضوابط العامة في المواصفة (ص٢): «زمن الإجابة ساعتان للورقة الامتحانية». وتوزيع المستويات كما في صف المجاميع: الفهم ١٢ درجة (٤٠٪) والتطبيق ١٢ (٤٠٪) وحل المشكلات ٦ (٢٠٪) — وبالعناصر: فهم ٧ مفردات، تطبيق ٧، حل مشكلات ٣. والورقة تصحح من ٣٠ درجة، ويُلتزم بترتيب المجموعتين كما نصّت المواصفة (الاختيار من متعدد أولًا ثم المقالي). والمحتوى على موضوعات الفصل الأول: الأعداد النسبية وغير النسبية والفترات، والجبر (التحليل والمعادلات الأسية)، والهندسة (المضلعات وفيثاغورس وخواص الأشكال ونظرية منتصفَي ضلعين)، والإحصاء (المتوسط والوسيط والمنوال والجداول التكرارية).",
        "sections": [
            {
                "title": "المجموعة الأولى: أسئلة اختيار من متعدد (٩ مفردات — ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: أسئلة مقالية (٨ مفردات — ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-2--music--spec-paper-2",
        "title": "التربية الموسيقية — الصف الثاني الإعدادي — ورقة تدريبية على مهارات المقرر (نموذج ٢)",
        "subject": "التربية الموسيقية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة التربية الموسيقية للصفين الأول والثاني الإعدادي (ص٦): الجدول المشترك مجموعه ٤٠ درجة على ثلاثة أسئلة ١٠+١٥+١٥، وأُعيد بناء الورقة على ٣٠ درجة بقرار المالك — كما أُعيد بناء ورقة أولى إعدادي — فهي ثلاثة أسئلة × ١٠ درجات، ٥ مفردات موضوعية بدرجة + ٥ أسئلة أداء بخمس درجات. وامتحان المادة شفوي وعملي، ومفيش زمن مطبوع في المواصفة فتُرك null. والمحتوى على أساسيات النظرية الموسيقية العامة وعلى مهارات الأداء (العزف، الإيقاع، الصولفيج، الغناء، التمرين الحركي) من غير اختراع أسماء دروس.",
        "sections": [
            {
                "title": "السؤال الأول: أ. التذوق والتاريخ الموسيقي (شفوي) ٥ درجات + ب. العزف ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: تمرين إيقاعي ٥ درجات + تمرين صولفائي ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثالث: غناء سلم أو نشيد ٥ درجات + أداء تمرين حركي ٥ درجات",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 5,
        "estimateMinutes": 60
    },
    {
        "id": "prep-2--science--spec-paper-2",
        "title": "العلوم — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "العلوم",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة العلوم للصف الثاني الإعدادي (ص٨): أربعة أسئلة، كل سؤال جزئيتان؛ (أ) موضوعي مفردتان بدرجة لكل مفردة (٢ درجات)، و(ب) مقالي أربع مفردات بدرجة لكل مفردة (٤ درجات)؛ فالمجموع ٨ جزئيات و٢٤ مفردة و٢٤ درجة، وهي درجة الامتحان التحريري، والزمن ساعتان كما في الجدول. ونوع الأسئلة كما في الجدول: موضوعي ٣٠٪ (٨ درجات) ومقالي ٧٠٪ (١٦ درجة). والمستويات كما في صف المجموع: فهم ١٠ درجات (٤٠٪) وتطبيق ١٠ (٤٠٪) ومستويات عليا ٤ (٢٠٪). وفي الجدول المطبوع أن خانات توزيع الوحدات والمستويات في صفوف الأسئلة لا تجمع لهذه القيم، فسارت الورقة على صف المجموع والنسب المعلنة. والدرجة النهائية للفصل ١٠٠ درجة (تحريري ٢٤ + عملي ٦ + اختبارات شهرية ٣٠ + أعمال سنة ٤٠) طبقًا للمواصفة. وموضوعات الورقة على وحدات الفصل الأول: تغيرات المادة والطاقة الحرارية، والتفاعلات الكيميائية والمعادلات الموزونة، وانتقال الحرارة، والبناء الضوئي والتنفس الخلوي، والعمليات الجيولوجية وتكوين التربة.",
        "sections": [
            {
                "title": "السؤال الأول: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 8,
        "estimateMinutes": 170
    },
    {
        "id": "prep-2--social-studies--spec-paper-2",
        "title": "الدراسات الاجتماعية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٢)",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الدراسات الاجتماعية للصف الثاني الإعدادي (ص٥): أربعة أسئلة متنوعة، مجموعها ٣٠ درجة، والزمن ساعتان (نصّت المواصفة على أن زمن امتحان المرحلة الإعدادية للصفوف الثلاثة ساعتان). ونسبة الأسئلة كما في المواصفة: ٣٠٪ موضوعي (اختيار من متعدد) = ٩ درجات، و٧٠٪ مقالي قصير = ٢١ درجة. وتوزيع الوحدات كما في الجدول: الأولى ٦ درجات (٢١٪)، الثانية ١١ (٣٤٪)، الثالثة ٨ (٢٦٪)، الرابعة ٥ (١٩٪). والمستويات كما في صف المجموع: فهم ١١ درجة (٣٥٪)، تطبيق ومهارات ١١ (٣٥٪)، مستويات عليا ٨ (٣٠٪). والورقة مصممة على صورة بوكليت كما نصّت المواصفة. وموضوعات الورقة على وحدات الفصل الأول: الملامح الطبيعية لقارتي آسيا وأوروبا، والحضارات القديمة في آسيا وعلاقتها بمصر، والنظم البيئية في القارتين، والحضارات القديمة في أوروبا.",
        "sections": [
            {
                "title": "السؤال الأول: الوحدة الأولى — الملامح الطبيعية لقارتي آسيا وأوروبا (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: الوحدة الثانية — الحضارات القديمة في قارة آسيا وعلاقتها بمصر (١١ درجة)",
                "marks": 11
            },
            {
                "title": "السؤال الثالث: الوحدة الثالثة — النظم البيئية في قارتي آسيا وأوروبا (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: الوحدة الرابعة — الحضارات القديمة في قارة أوروبا وعلاقتها بمصر (٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 19,
        "marks": 9,
        "estimateMinutes": 115
    },
    {
        "id": "prep-3--agricultural-skills--spec-paper-1",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على مواصفة مجال التربية الزراعية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٣ و٤ من ملف المواصفة): الصف الثالث الإعدادي العام يُخصَّص للامتحان ٢٠ درجة (النهاية العظمى للمجال)، وزمن الإجابة ساعة واحدة، وتُحسب درجة الطالب على أساس اختبار نهاية الفصل الأول ٥٠٪ + اختبار نهاية الفصل الثاني ٥٠٪ من الدرجة الأصلية. البنود موزعة على محاور منهج الصف الثالث: المشاتل الإنتاجية · الصوب والتقنيات الحديثة · النباتات الطبية والعطرية · إكثار الزينة وتنسيق الأزهار.",
        "sections": [
            {
                "title": "المشاتل الإنتاجية",
                "marks": 5
            },
            {
                "title": "الصوب والتقنيات الحديثة",
                "marks": 5
            },
            {
                "title": "النباتات الطبية والعطرية",
                "marks": 5
            },
            {
                "title": "إكثار الزينة وتنسيق الأزهار",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 12,
        "marks": 4,
        "estimateMinutes": 85
    },
    {
        "id": "prep-3--agricultural-skills--spec-paper-2",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على مواصفة مجال التربية الزراعية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٣ و٤ من ملف المواصفة): الصف الثالث الإعدادي العام يُخصَّص للامتحان ٢٠ درجة (النهاية العظمى للمجال)، وزمن الإجابة ساعة واحدة، وتُحسب درجة الطالب على أساس اختبار نهاية الفصل الأول ٥٠٪ + اختبار نهاية الفصل الثاني ٥٠٪ من الدرجة الأصلية. البنود موزعة على محاور منهج الصف الثالث: المشاتل الإنتاجية · الصوب والتقنيات الحديثة · النباتات الطبية والعطرية · إكثار الزينة وتنسيق الأزهار.",
        "sections": [
            {
                "title": "المشاتل الإنتاجية",
                "marks": 5
            },
            {
                "title": "الصوب والتقنيات الحديثة",
                "marks": 5
            },
            {
                "title": "النباتات الطبية والعطرية",
                "marks": 5
            },
            {
                "title": "إكثار الزينة وتنسيق الأزهار",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 12,
        "marks": 4,
        "estimateMinutes": 85
    },
    {
        "id": "prep-3--agricultural-skills--spec-paper-3",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على مواصفة مجال التربية الزراعية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٣ و٤ من ملف المواصفة): الصف الثالث الإعدادي العام يُخصَّص للامتحان ٢٠ درجة (النهاية العظمى للمجال)، وزمن الإجابة ساعة واحدة، وتُحسب درجة الطالب على أساس اختبار نهاية الفصل الأول ٥٠٪ + اختبار نهاية الفصل الثاني ٥٠٪ من الدرجة الأصلية. البنود موزعة على محاور منهج الصف الثالث: المشاتل الإنتاجية · الصوب والتقنيات الحديثة · النباتات الطبية والعطرية · إكثار الزينة وتنسيق الأزهار، ولكل محور ٥ درجات.",
        "sections": [
            {
                "title": "المشاتل الإنتاجية",
                "marks": 5
            },
            {
                "title": "الصوب والتقنيات الحديثة",
                "marks": 5
            },
            {
                "title": "النباتات الطبية والعطرية",
                "marks": 5
            },
            {
                "title": "إكثار الزينة وتنسيق الأزهار",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 12,
        "marks": 4,
        "estimateMinutes": 85
    },
    {
        "id": "prep-3--arabic--spec-paper-3",
        "title": "اللغة العربية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "اللغة العربية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، والزمن ساعتان ونصف، والفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي للصف الثالث (ص٩-١٠): ٣١ سؤالًا — ١٨ سؤالًا موضوعيًا (١٨ درجة = ٣٠٪) و١٣ سؤالًا مقاليًا (٤٢ درجة = ٧٠٪). وتوزيع الدرجات على المستويات: تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · عليا ١٣ (١١٪/٢٠٪/٤٧٪/٢٢٪). والأقسام ودرجاتها: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. نص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات الوحدة الأولى (قيم تنمي شبابنا: الأمانة، الوقت، المحافظة على الممتلكات)، لأن المواصفة تحدد عدد الأسطر لا النصوص نفسها. والنصوص الشعرية من كتاب الطالب نفسه: قصيدة «تحية للشباب» لأمير الشعراء أحمد شوقي (ص٥٠)، والنحو على اسم الفاعل واسم المفعول والألف اللينة كما في دروس الوحدة الأولى، والتعبير على غرض «كتابة نص إقناعي» المقرر في الوحدة.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-3--art-education--spec-paper-2",
        "title": "التربية الفنية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "التربية الفنية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة التربية الفنية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): السؤال الأول الثقافة الفنية (إجباري) ٢ درجة = أربع جزئيات كل جزئية نصف درجة (تذكر وفهم وتطبيق) · السؤال الثاني التعبير الفني (إجباري) ٣ درجات · السؤال الثالث التصميم الفني (اختياري) ٢٫٥ · السؤال الرابع التذوق الفني (اختياري) ٢٫٥ · السؤال الخامس الأشغال الفنية (اختياري) ٢٫٥. الطالب يجيب عن السؤالين الأول والثاني وعن سؤال واحد فقط من الأسئلة الاختيارية الثلاثة، فيكون مجموع الورقة ٧٫٥ درجة: ٢ + ٣ + ٢٫٥. والورقة تعرض السؤال الثالث (التصميم الفني) نموذجًا للسؤال الاختياري. وبدائل السؤال الثالث (يختار الطالب واحدًا منها فقط): التذوق الفني (٢٫٥ درجة): أعد بحثًا مصورًا قصيرًا عن التذوق الفني لعمل من أعمال الأشغال الفنية في مدرستك أو حيّك، موضحًا: الخامات المستخدمة، وأسلوب التنفيذ، وفكرته، ورأيك فيه. | الأشغال الفنية (٢٫٥ درجة): نفّذ مشغولة فنية من خامات البيئة (كرتون، أقمشة، بذور، أغصان) مستوحاة من أساليب الفن الحديث، مع مراعاة: الشكل الخارجي، واختيار العناصر، والتكوين المترابط والإخراج. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "السؤال الأول: الثقافة الفنية (إجباري)",
                "marks": 2
            },
            {
                "title": "السؤال الثاني: التعبير الفني (إجباري)",
                "marks": 3
            },
            {
                "title": "السؤال الثالث: التصميم الفني (اختياري)",
                "marks": 2.5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 6,
        "marks": 2,
        "estimateMinutes": 25
    },
    {
        "id": "prep-3--art-education--spec-paper-3",
        "title": "التربية الفنية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "التربية الفنية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة التربية الفنية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): السؤال الأول الثقافة الفنية (إجباري) ٢ درجة = أربع جزئيات كل جزئية نصف درجة (تذكر وفهم وتطبيق) · السؤال الثاني التعبير الفني (إجباري) ٣ درجات · السؤال الثالث التصميم الفني (اختياري) ٢٫٥ · السؤال الرابع التذوق الفني (اختياري) ٢٫٥ · السؤال الخامس الأشغال الفنية (اختياري) ٢٫٥. الطالب يجيب عن السؤالين الأول والثاني وعن سؤال واحد فقط من الأسئلة الاختيارية الثلاثة، فيكون مجموع الورقة ٧٫٥ درجة: ٢ + ٣ + ٢٫٥. والورقة تعرض السؤال الثالث (التصميم الفني) نموذجًا للسؤال الاختياري. وبدائل السؤال الثالث (يختار الطالب واحدًا منها فقط): التذوق الفني (٢٫٥ درجة): أعد بحثًا مصورًا قصيرًا عن عمل من أعمال الفن الشعبي في محافظتك، موضحًا: الخامات المستخدمة، وأسلوب التنفيذ، وفكرته، ورأيك فيه. | الأشغال الفنية (٢٫٥ درجة): نفّذ مشغولة فنية من خامات معاد تدويرها (كرتون، أقمشة، بذور، أغصان) مستوحاة من أساليب الفن الحديث، مع مراعاة: الشكل الخارجي، واختيار العناصر، والتكوين المترابط والإخراج. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "السؤال الأول: الثقافة الفنية (إجباري)",
                "marks": 2
            },
            {
                "title": "السؤال الثاني: التعبير الفني (إجباري)",
                "marks": 3
            },
            {
                "title": "السؤال الثالث: التصميم الفني (اختياري)",
                "marks": 2.5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 6,
        "marks": 2,
        "estimateMinutes": 25
    },
    {
        "id": "prep-3--christian-religion--spec-paper-3",
        "title": "التربية الدينية المسيحية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان التربية الدينية المسيحية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027: ٢٠ بندًا بمجموع ٤٠ درجة موزعة على المقررات: العقائد ١٠ · المحفوظات ١١ · العبادات ٧ · شخصيات كتابية وتاريخية ٦ · قيم وأخلاق ٦. توزيع المستويات: تذكر ٨ · فهم ١٢ · تطبيق ١٢ · عليا ٨ (٢٠٪/٣٠٪/٣٠٪/٢٠٪). الزمن: ساعة ونصف (٩٠ دقيقة).",
        "sections": [
            {
                "title": "العقائد",
                "marks": 10
            },
            {
                "title": "المحفوظات",
                "marks": 11
            },
            {
                "title": "العبادات",
                "marks": 7
            },
            {
                "title": "شخصيات كتابية وتاريخية",
                "marks": 6
            },
            {
                "title": "قيم وأخلاق",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 17,
        "estimateMinutes": 115
    },
    {
        "id": "prep-3--english--spec-paper-3",
        "title": "اللغة الإنجليزية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "اللغة الإنجليزية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على مواصفة اللغة الإنجليزية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٨ و٩ من ملف المواصفة): الدرجة ٣٠، الزمن ساعتان. A. Reading ١٥ درجة: خمسة أسئلة اختيار من متعدد في المفردات (٥) · نص غير مقرر من ١٤٠ إلى ١٦٠ كلمة عليه سؤالان اختيار من متعدد وأربعة أسئلة مفتوحة (٦) · القصة (٤). B. Writing ١٥ درجة: إعادة صياغة (٣) · صيغ الكلمات (٣) · حوار (٤) · تعبير لا يقل عن ١١٠ كلمات (٥). والمستويات: فهم ١٠ · تطبيق ١٢ · عليا ٨. النص غير المقرر من إعداد الورقة (١٥٤ كلمة) ومكتوب في teacherScript ليقرأه الطالب. وقسم القصة (٤ درجات) أسئلته عامة على القصة المقررة التي درسها الطالب بلا تسمية قصة بعينها، لأن كتاب الطالب الرسمي للصف الثالث (١١٤ صفحة، الوحدات ١-٦) لا يذكر قصة مقررة بعنوانها في صفحة المحتويات ولا في الوحدة السادسة. والمواصفة تطلب سؤالَي اختيار من متعدد وسؤالين مفتوحين في القصة، وقد جُعلت الأربعة مفتوحة لأن أسئلة الاختيار لا يمكن ضبطها بلا نص قصة محدد.",
        "sections": [
            {
                "title": "A. Reading — Vocabulary",
                "marks": 5
            },
            {
                "title": "A. Reading — Unseen Text",
                "marks": 6
            },
            {
                "title": "A. Reading — Story",
                "marks": 4
            },
            {
                "title": "B. Writing — Rewriting",
                "marks": 3
            },
            {
                "title": "B. Writing — Word Forms",
                "marks": 3
            },
            {
                "title": "B. Writing — Dialogue",
                "marks": 4
            },
            {
                "title": "B. Writing — Production",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 7,
        "estimateMinutes": 170
    },
    {
        "id": "prep-3--family-management--spec-paper-1",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات التقييم العملي لمادة مهارات إدارة الأسرة وريادة الأعمال للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٨ من ملف المواصفة): سؤال واحد إجباري عملي مكوّن من جزئين: الجزء الأول سؤال نظري مرتبط بالشق العملي (٢ درجة) والجزء الثاني للتطبيق العملي (٨ درجات)، والمجموع ١٠ درجات. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "الجزء الأول: السؤال النظري المرتبط بالشق العملي",
                "marks": 2
            },
            {
                "title": "الجزء الثاني: التطبيق العملي",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 2,
        "marks": 0,
        "estimateMinutes": 20
    },
    {
        "id": "prep-3--family-management--spec-paper-2",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات التقييم العملي لمادة مهارات إدارة الأسرة وريادة الأعمال للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٨ من ملف المواصفة): سؤال واحد إجباري عملي مكوّن من جزئين: الجزء الأول سؤال نظري مرتبط بالشق العملي (٢ درجة) والجزء الثاني للتطبيق العملي (٨ درجات)، والمجموع ١٠ درجات. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "الجزء الأول: السؤال النظري المرتبط بالشق العملي",
                "marks": 2
            },
            {
                "title": "الجزء الثاني: التطبيق العملي",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 2,
        "marks": 0,
        "estimateMinutes": 20
    },
    {
        "id": "prep-3--family-management--spec-paper-3",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات التقييم العملي لمادة مهارات إدارة الأسرة وريادة الأعمال للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٨ من ملف المواصفة): سؤال واحد إجباري عملي مكوّن من جزئين: الجزء الأول سؤال نظري مرتبط بالشق العملي (٢ درجة) والجزء الثاني للتطبيق العملي (٨ درجات)، والمجموع ١٠ درجات. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "الجزء الأول: السؤال النظري المرتبط بالشق العملي",
                "marks": 2
            },
            {
                "title": "الجزء الثاني: التطبيق العملي",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 2,
        "marks": 0,
        "estimateMinutes": 20
    },
    {
        "id": "prep-3--ict--spec-paper-1",
        "title": "تكنولوجيا المعلومات والاتصالات — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفة الورقة الامتحانية لمادة الكمبيوتر للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٨ و٩ من ملف المواصفة): ٤٠ مفردة، كل مفردة ٠٫٢٥ درجة، بمجموع ١٠ درجات (النهاية العظمى للمادة كما بالقرار ١٣٧ لسنة ٢٠٢٤). توزيع المستويات: تذكر ٤ مفردات (١٠٪ = ١ درجة) · فهم ١٠ مفردات (٢٥٪ = ٢٫٥ درجة) · تطبيق ١٢ مفردة (٣٠٪ = ٣ درجات) · عليا ١٤ مفردة (٣٥٪ = ٣٫٥ درجة). والمفردات موزعة على دروس الوحدتين الأولى والثانية كما في الجدول. الزمن غير مطبوع في جدول المواصفة.",
        "sections": [
            {
                "title": "الدرس الأول: التفكير الحاسوبي وحل المشكلات",
                "marks": 1.25
            },
            {
                "title": "الدرس الثاني: خوارزميات الذكاء الاصطناعي",
                "marks": 1.25
            },
            {
                "title": "الدرس الثالث: السلاسل النصية Lists وstrings في لغة Python",
                "marks": 1.25
            },
            {
                "title": "الدرس الرابع: الدوال ذات المعاملات في لغة Python",
                "marks": 1
            },
            {
                "title": "الدرس الخامس: معالجة أخطاء مدخلات المستخدم في لغة Python",
                "marks": 1
            },
            {
                "title": "الدرس الأول: التنبؤ باستخدام نموذج الذكاء الاصطناعي",
                "marks": 1.25
            },
            {
                "title": "الدرس الثاني: الذكاء الاصطناعي وحقوق الملكية الفكرية",
                "marks": 1
            },
            {
                "title": "الدرس الثالث: الوعي السيبراني والألعاب الإلكترونية الخطرة",
                "marks": 1
            },
            {
                "title": "الدرس الرابع: الذكاء الاصطناعي والترفيه العميق",
                "marks": 1
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 1.25,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--ict--spec-paper-2",
        "title": "تكنولوجيا المعلومات والاتصالات — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفة الورقة الامتحانية لمادة الكمبيوتر للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٨ و٩ من ملف المواصفة): ٤٠ مفردة، كل مفردة ٠٫٢٥ درجة، بمجموع ١٠ درجات (النهاية العظمى للمادة كما بالقرار ١٣٧ لسنة ٢٠٢٤). توزيع المستويات: تذكر ٤ مفردات (١٠٪ = ١ درجة) · فهم ١٠ مفردات (٢٥٪ = ٢٫٥ درجة) · تطبيق ١٢ مفردة (٣٠٪ = ٣ درجات) · عليا ١٤ مفردة (٣٥٪ = ٣٫٥ درجة). والمفردات موزعة على دروس الوحدتين الأولى والثانية كما في الجدول. الزمن غير مطبوع في جدول المواصفة.",
        "sections": [
            {
                "title": "الدرس الأول: التفكير الحاسوبي وحل المشكلات",
                "marks": 1.25
            },
            {
                "title": "الدرس الثاني: خوارزميات الذكاء الاصطناعي",
                "marks": 1.25
            },
            {
                "title": "الدرس الثالث: السلاسل النصية Lists وstrings في لغة Python",
                "marks": 1.25
            },
            {
                "title": "الدرس الرابع: الدوال ذات المعاملات في لغة Python",
                "marks": 1
            },
            {
                "title": "الدرس الخامس: معالجة أخطاء مدخلات المستخدم في لغة Python",
                "marks": 1
            },
            {
                "title": "الدرس الأول: التنبؤ باستخدام نموذج الذكاء الاصطناعي",
                "marks": 1.25
            },
            {
                "title": "الدرس الثاني: الذكاء الاصطناعي وحقوق الملكية الفكرية",
                "marks": 1
            },
            {
                "title": "الدرس الثالث: الوعي السيبراني والألعاب الإلكترونية الخطرة",
                "marks": 1
            },
            {
                "title": "الدرس الرابع: الذكاء الاصطناعي والترفيه العميق",
                "marks": 1
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 1.5,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--ict--spec-paper-3",
        "title": "تكنولوجيا المعلومات والاتصالات — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفة الورقة الامتحانية لمادة الكمبيوتر للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٨ و٩ من ملف المواصفة): ٤٠ مفردة، كل مفردة ٠٫٢٥ درجة، بمجموع ١٠ درجات (النهاية العظمى للمادة كما بالقرار ١٣٧ لسنة ٢٠٢٤). توزيع المستويات: تذكر ٤ مفردات (١٠٪ = ١ درجة) · فهم ١٠ مفردات (٢٥٪ = ٢٫٥ درجة) · تطبيق ١٢ مفردة (٣٠٪ = ٣ درجات) · عليا ١٤ مفردة (٣٥٪ = ٣٫٥ درجة). والمفردات موزعة على دروس الوحدتين الأولى والثانية كما في الجدول. الزمن غير مطبوع في جدول المواصفة.",
        "sections": [
            {
                "title": "الدرس الأول: التفكير الحاسوبي وحل المشكلات",
                "marks": 1.25
            },
            {
                "title": "الدرس الثاني: خوارزميات الذكاء الاصطناعي",
                "marks": 1.25
            },
            {
                "title": "الدرس الثالث: السلاسل النصية Lists وstrings في لغة Python",
                "marks": 1.25
            },
            {
                "title": "الدرس الرابع: الدوال ذات المعاملات في لغة Python",
                "marks": 1
            },
            {
                "title": "الدرس الخامس: معالجة أخطاء مدخلات المستخدم في لغة Python",
                "marks": 1
            },
            {
                "title": "الدرس الأول: التنبؤ باستخدام نموذج الذكاء الاصطناعي",
                "marks": 1.25
            },
            {
                "title": "الدرس الثاني: الذكاء الاصطناعي وحقوق الملكية الفكرية",
                "marks": 1
            },
            {
                "title": "الدرس الثالث: الوعي السيبراني والألعاب الإلكترونية الخطرة",
                "marks": 1
            },
            {
                "title": "الدرس الرابع: الذكاء الاصطناعي والترفيه العميق",
                "marks": 1
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 1.5,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--industry-skills--spec-paper-3",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية (الجدول العملي) لمادة مهارات الصناعة وريادة الأعمال للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ٩ و١٠ من ملف المواصفة): المجموع ٢٠ درجة (النهاية العظمى للمادة كما بالقرار ١٣٧ لسنة ٢٠٢٤): ١٢ مفردة موضوعية (٦ درجات) و٢٨ سؤالًا عمليًّا (١٤ درجة)، وكل مفردة نصف درجة. توزيع المستويات: تذكر ١٠٪ (١ موضوعية + ٣ عملية = درجتان) · فهم ٢٠٪ (٢ موضوعية + ٦ عملية = ٤ درجات) · تطبيق ٣٠٪ (٤ موضوعية + ٨ عملية = ٦ درجات) · عليا ٤٠٪ (٥ موضوعية + ١١ عملية = ٨ درجات). الوحدتان: مهارات الصناعات الخشبية (أعمال النجارة) ١٠ درجات · مهارات دهانات المنتجات الخشبية ١٠ درجات. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "الوحدة الأولى: مهارات الصناعات الخشبية (أعمال النجارة)",
                "marks": 10
            },
            {
                "title": "الوحدة الثانية: مهارات دهانات المنتجات الخشبية",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-3--islamic-religion--spec-paper-3",
        "title": "التربية الدينية الإسلامية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان التربية الدينية الإسلامية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (الصفحتان ١٣ و١٤ من ملف المواصفة، بوكليت): ٢٠ بندًا بمجموع ٤٠ درجة موزعة على المقررات: العقائد ١٠ · القرآن الكريم ١١ · العبادات ٧ · السيرة والشخصيات ٦ · قيم وأخلاق ٦. توزيع المستويات: تذكر ٨ · فهم ١٢ · تطبيق ١٢ · عليا ٨ (٢٠٪/٣٠٪/٣٠٪/٢٠٪). الزمن: ساعة ونصف (٩٠ دقيقة) طبقًا للمواصفة.",
        "sections": [
            {
                "title": "العقائد",
                "marks": 10
            },
            {
                "title": "القرآن الكريم",
                "marks": 11
            },
            {
                "title": "العبادات",
                "marks": 7
            },
            {
                "title": "السيرة والشخصيات",
                "marks": 6
            },
            {
                "title": "قيم وأخلاق",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 17,
        "estimateMinutes": 115
    },
    {
        "id": "prep-3--math--spec-paper-3",
        "title": "الرياضيات — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "الرياضيات",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٣٠ تُقسم على ٢ لتصبح ١٥، والزمن ١٢٠ دقيقة، والفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي للصف الثالث (ص١١-١٢): ١٧ سؤالًا — ٩ أسئلة اختيار من متعدد بدرجة لكل سؤال (٩ درجات = ٣٠٪)، و٣ أسئلة بدرجتين (٦ درجات)، و٥ أسئلة بثلاث درجات (١٥ درجة). وتوزيع الدرجات: فهم ١٢ · تطبيق ١٢ · حل مشكلات ٦. وتوزيع المحتوى: الأعداد ٤ · الجبر ١٠ · الهندسة ١٢ · الإحصاء ٤. الأسئلة على منهج الفصل الدراسي الأول: الأعداد غير النسبية والجذور، العلاقات والدوال، التشابه، نظرية فيثاغورس وعكسها، طول القوس، مقاييس النزعة المركزية.",
        "sections": [
            {
                "title": "الأعداد",
                "marks": 4
            },
            {
                "title": "الجبر",
                "marks": 10
            },
            {
                "title": "الهندسة",
                "marks": 12
            },
            {
                "title": "الإحصاء",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-3--music--spec-paper-1",
        "title": "التربية الموسيقية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ١",
        "subject": "التربية الموسيقية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة التربية الموسيقية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): السؤال الأول سؤال نظري شفوي في التذوق والتاريخ الموسيقي والمعرفة بدرجة واحدة · السؤال الثاني سؤال عملي تطبيقي في الصولفيج والتدريب السمعي (تمرين إيقاعي وتمرين صولفائي) بدرجتين · السؤال الثالث سؤال عملي تطبيقي في التدريب الصوتي والإيقاع الحركي (غناء سلم أو نشيد وأداء تمرين حركي) بدرجتين. المجموع ٥ درجات. والمواصفة تنص على أن السؤال الأول يُطرح شفويًّا ويُجاب عنه شفويًّا. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "السؤال الأول: التذوق والتاريخ الموسيقي والمعرفة",
                "marks": 1
            },
            {
                "title": "السؤال الثاني: الصولفيج والتدريب السمعي",
                "marks": 2
            },
            {
                "title": "السؤال الثالث: التدريب الصوتي والإيقاع الحركي",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 4,
        "marks": 0,
        "estimateMinutes": 40
    },
    {
        "id": "prep-3--music--spec-paper-2",
        "title": "التربية الموسيقية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٢",
        "subject": "التربية الموسيقية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة التربية الموسيقية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): السؤال الأول سؤال نظري شفوي في التذوق والتاريخ الموسيقي والمعرفة بدرجة واحدة · السؤال الثاني سؤال عملي تطبيقي في الصولفيج والتدريب السمعي (تمرين إيقاعي وتمرين صولفائي) بدرجتين · السؤال الثالث سؤال عملي تطبيقي في التدريب الصوتي والإيقاع الحركي بدرجتين. المجموع ٥ درجات. والمواصفة تنص على أن السؤال الأول يُطرح شفويًّا ويُجاب عنه شفويًّا. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "السؤال الأول: التذوق والتاريخ الموسيقي والمعرفة",
                "marks": 1
            },
            {
                "title": "السؤال الثاني: الصولفيج والتدريب السمعي",
                "marks": 2
            },
            {
                "title": "السؤال الثالث: التدريب الصوتي والإيقاع الحركي",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 4,
        "marks": 0,
        "estimateMinutes": 40
    },
    {
        "id": "prep-3--music--spec-paper-3",
        "title": "التربية الموسيقية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "التربية الموسيقية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الورقة الامتحانية لمادة التربية الموسيقية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): السؤال الأول سؤال نظري شفوي في التذوق والتاريخ الموسيقي والمعرفة بدرجة واحدة · السؤال الثاني سؤال عملي تطبيقي في الصولفيج والتدريب السمعي (تمرين إيقاعي وتمرين صولفائي) بدرجتين · السؤال الثالث سؤال عملي تطبيقي في التدريب الصوتي والإيقاع الحركي بدرجتين. المجموع ٥ درجات. والمواصفة تنص على أن السؤال الأول يُطرح شفويًّا ويُجاب عنه شفويًّا. الزمن غير مطبوع في الجدول.",
        "sections": [
            {
                "title": "السؤال الأول: التذوق والتاريخ الموسيقي والمعرفة",
                "marks": 1
            },
            {
                "title": "السؤال الثاني: الصولفيج والتدريب السمعي",
                "marks": 2
            },
            {
                "title": "السؤال الثالث: التدريب الصوتي والإيقاع الحركي",
                "marks": 2
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 4,
        "marks": 0,
        "estimateMinutes": 40
    },
    {
        "id": "prep-3--science--spec-paper-3",
        "title": "العلوم — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "العلوم",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات الكراسة الامتحانية لمادة العلوم للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٩ من ملف المواصفة): ٢٦ مفردة (١٢ موضوعي اختيار من متعدد بدرجة لكل مفردة = ١٢ درجة، و١٤ مقالي بدرجتين لكل مفردة = ٢٨ درجة) بمجموع ٤٠ درجة، وتُحسب درجة الفصل الدراسي ٢٠ درجة بقسمة المجموع على ٢ كما في الجدول. توزيع الوحدات: ٣٢٪/٢٨٪/٢٠٪/٢٠٪ (١٣/١١/٨/٨ درجات)، والمستويات: فهم ٤٠٪ وتطبيق ٤٠٪ ومستويات عليا ٢٠٪ (١٦/١٦/٨ درجات). زمن الإجابة ساعتان طبقًا للمواصفة.",
        "sections": [
            {
                "title": "التفاعلات الكيميائية وآثارها البيئية",
                "marks": 13
            },
            {
                "title": "الكهربية والمغناطيسية",
                "marks": 11
            },
            {
                "title": "تنوع الصفات في الكائنات الحية",
                "marks": 8
            },
            {
                "title": "تأريخ كوكب الأرض",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 26,
        "marks": 12,
        "estimateMinutes": 160
    },
    {
        "id": "prep-3--social-studies--spec-paper-3",
        "title": "الدراسات الاجتماعية — الصف الثالث الإعدادي — الفصل الدراسي الأول — ورقة ٣",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf",
        "skipped": null,
        "note": "ورقة استرشادية بُنيت على جدول مواصفات امتحان الدراسات الاجتماعية للصف الثالث الإعدادي - الفصل الدراسي الأول 2026/2027 (صفحة ٦ من ملف المواصفة): أربع وحدات، لكل وحدة ١٠ درجات بمجموع ٤٠ درجة. توزيع المستويات: فهم ١٤ · تطبيق ١٤ · عليا ١٢ درجة. وتُحسب درجة الفصل الدراسي الأول ٢٠ درجة بقسمة المجموع على ٢ كما في جدول المواصفة. زمن الإجابة ساعتان طبقًا لملف المواصفة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الملامح الطبيعية والحضارية لقارات العالم الجديد",
                "marks": 10
            },
            {
                "title": "الوحدة الثانية: مصر في عصر «محمد علي» وخلفائه",
                "marks": 10
            },
            {
                "title": "الوحدة الثالثة: النظم البيئية في قارات العالم الجديد",
                "marks": 10
            },
            {
                "title": "الوحدة الرابعة: الحركة الوطنية في مواجهة الاحتلال البريطاني",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 13,
        "marks": 10,
        "estimateMinutes": 90
    },
    {
        "id": "sec-1--english--spec-paper-2",
        "title": "English (First Foreign Language) - First Year Secondary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper 2, not issued by the ministry, on the same table as paper 1. The First Year Secondary table for English (first language) prints: 30 marks, 2 hours and a half (150 minutes). A. Vocabulary and Structure 8: two multiple-response questions with five options and two correct answers (2 x 1 = 2) and twelve multiple-choice questions with four options (12 x ½ = 6). B. Reading 7: one unseen text with seven multiple-choice questions (7 x 1 = 7). C. Translation 4: one sentence English into Arabic and one Arabic into English (2 x 2 = 4). D. The Novel 3: three questions on The Old Man and the Sea (3 x 1 = 3). E. Writing 8: three rewriting tasks (3 x 1 = 3) and one piece of writing of 150 words (5 marks). 2 + 6 + 7 + 4 + 3 + 3 + 5 = 30, checked section by section; number of items, 30: 2 + 12 + 7 + 2 + 3 + 3 + 1. The reading passage is an unseen text written for this paper (about 200 words); the table asks for an unseen passage and does not name a book text. SOURCES OF THE ITEMS: vocabulary, structure, essay structure and the rewriting tasks come from the First Year Secondary English (first language) course book and cite its printed pages: p.12 (Unit 1 reading passage: hieroglyphs, merchants), p.21 (Unit 1 vocabulary exercise: civilizations, heritage, achievements, monuments), p.22 (essay structure: topic sentence, supporting sentences), pp.37-38 (Unit 3: deceive, confirm, reliable sources), p.42 (Unit 3 Language in Context: zero, first and second conditionals), p.13 (Unit 1 Language in Context: past simple and past continuous). The novel questions follow the Review questions of the Novel section, book p.99. The model answers are mine.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 8
            },
            {
                "title": "B. Reading",
                "marks": 7
            },
            {
                "title": "C. Translation",
                "marks": 4
            },
            {
                "title": "D. The Novel",
                "marks": 3
            },
            {
                "title": "E. Writing",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 120
    },
    {
        "id": "sec-1--english--spec-paper-3",
        "title": "English (First Foreign Language) - First Year Secondary - First Term - Model paper per the ministry specification (paper 3)",
        "subject": "اللغة الإنجليزية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper 3, not issued by the ministry, on the same table as papers 1 and 2. The First Year Secondary table for English (first language) prints: 30 marks, 2 hours and a half (150 minutes). A. Vocabulary and Structure 8: two multiple-response questions with five options and two correct answers (2 x 1 = 2) and twelve multiple-choice questions (12 x ½ = 6). B. Reading 7: one unseen text with seven multiple-choice questions (7). C. Translation 4: English into Arabic and Arabic into English (2 x 2). D. The Novel 3: three questions (3 x 1). E. Writing 8: three rewriting tasks (3) and one piece of writing of 150 words (5). 2+6+7+4+3+3+5 = 30, checked section by section; number of items, 30. The reading passage is an unseen text written for this paper (188 words); the table does not name a book text. SOURCES OF THE ITEMS: First Year Secondary English (first language) course book, printed pages p.12, p.13, p.21, p.22, pp.37-38, p.42; the novel questions follow the Review questions, book p.99. The model answers are mine.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 8
            },
            {
                "title": "B. Reading",
                "marks": 7
            },
            {
                "title": "C. Translation",
                "marks": 4
            },
            {
                "title": "D. The Novel",
                "marks": 3
            },
            {
                "title": "E. Writing",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 120
    },
    {
        "id": "sec-1--english-2--spec-paper-2",
        "title": "English (Second Foreign Language) - First Year Secondary - First Term - Model paper per the ministry specification",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper 2, not issued by the ministry, on the same table as paper 1. The First Year Secondary table for English as a second foreign language prints: 30 marks, one hour and a half (90 minutes). A. Vocabulary and Structure 15: ten multiple-choice questions with four options (10 x ½ = 5), five gaps to complete with a word from the box (5 x 1 = 5) and five sentences to complete with the correct form of the word in brackets (5 x 1 = 5). B. Reading 10: one unseen text of 80-90 words with five multiple-choice questions (5 x 1 = 5) and a second unseen text with five questions to answer (5 x 1 = 5). C. Writing 5: a paragraph of eight sentences. 5 + 5 + 5 + 5 + 5 + 5 = 30, checked section by section; number of items, 31: 10 + 5 + 5 + 5 + 5 + 1. TEXTS: both reading texts are written for this paper (unseen, 89 and 84 words); no book page is attributed to them. SOURCES OF THE ITEMS: vocabulary, structure and the writing task come from the First Year Secondary English (second language) course book and cite its printed pages: p.8 (greetings, introductions), p.10 (verb to be), p.20 (daily routine vocabulary and free-time activities), p.22 (Present Simple affirmative, negative, he/she/it), pp.37-38 (Present Simple questions, adjectives of character and feeling), p.4 (healthy habits). The model answers are mine.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 15
            },
            {
                "title": "B. Reading",
                "marks": 10
            },
            {
                "title": "C. Writing",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 10,
        "estimateMinutes": 180
    },
    {
        "id": "sec-1--english-2--spec-paper-3",
        "title": "English (Second Foreign Language) - First Year Secondary - First Term - Model paper per the ministry specification (paper 3)",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Model paper 3, not issued by the ministry, on the same table as papers 1 and 2. The First Year Secondary table for English as a second foreign language prints: 30 marks, one hour and a half (90 minutes). A. Vocabulary and Structure 15: ten multiple-choice questions (10 x ½ = 5), five gaps with a word from the box (5), five sentences with the correct form of the word in brackets (5). B. Reading 10: one unseen text with five multiple-choice questions (5) and a second unseen text with five questions to answer (5). C. Writing 5: a paragraph of eight sentences. 5+5+5+5+5+5 = 30, checked section by section; number of items, 31: 10+5+5+5+5+1. TEXTS: both reading texts are written for this paper (unseen, 90 and 85 words); no book page is attributed to them. SOURCES OF THE ITEMS: First Year Secondary English (second language) course book, printed pages p.4, p.8, p.10, p.20, p.22, pp.37-38. The model answers are mine.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 15
            },
            {
                "title": "B. Reading",
                "marks": 10
            },
            {
                "title": "C. Writing",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 10,
        "estimateMinutes": 180
    },
    {
        "id": "sec-1--french-1--spec-paper-2",
        "title": "Français (première langue étrangère) - Première année secondaire - Premier semestre - Épreuve modèle selon le tableau de spécification",
        "subject": "اللغة الفرنسية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non officielle, sur le même tableau que l'épreuve 1. Le tableau de la 1ère année secondaire, langue française 1ère langue, imprime : 30 points, durée 2h½ (150 minutes). Q1 A) Compréhension écrite 15 : un texte non vu d'environ 20 lignes suivi de dix Q.C.M. (10 x 1 = 10) et cinq Q.C.M. de vocabulaire (5 x 1 = 5). B) Exercices de langue 6 : six Q.C.M. (6 x 1 = 6). C) Lecture suivie 3 : deux questions ouvertes courtes sur un passage du roman « Deux ans de vacances » (2 x 1,5 = 3). D) Expression écrite 6 : un sujet de 80 à 100 mots en relation avec le thème de l'unité. 15 + 6 + 3 + 6 = 30, vérifié section par section ; nombre d'items, 24 : 10 + 5 + 6 + 2 + 1. TEXTE : le texte de compréhension est un texte non vu écrit pour cette épreuve (environ 200 mots, soit environ 20 lignes), sur le thème de l'unité 1 (tourisme et protection de la nature) ; aucune page du manuel ne lui est attribuée. SOURCES DES ITEMS : le vocabulaire et les exercices de langue viennent du manuel « Première langue française, 1ère année secondaire » et citent la page imprimée : p.20 (Boîte à outils : imparfait et passé composé), p.28 (Unité 1, leçon 3 : vocabulaire de l'environnement, « il faut », « on ne doit pas »), p.36 (Unité 1, leçon 4 : énergies, tourisme local, futur simple), p.40 (Unité 2 : le comparatif). LECTURE SUIVIE : les deux questions portent sur les pages imprimées 14 et 15 du roman distribué par le ministère (« Deux ans de vacances », Jules Verne) : la vague qui jette le yacht sur la plage, puis la côte déserte et la recherche d'un abri. Le corrigé est de moi.",
        "sections": [
            {
                "title": "A. Compréhension écrite et vocabulaire",
                "marks": 15
            },
            {
                "title": "B. Exercices de langue",
                "marks": 6
            },
            {
                "title": "C. Lecture suivie",
                "marks": 3
            },
            {
                "title": "D. Expression écrite",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 21,
        "estimateMinutes": 60
    },
    {
        "id": "sec-1--french-1--spec-paper-3",
        "title": "Français (première langue étrangère) - Première année secondaire - Premier semestre - Épreuve modèle selon le tableau de spécification (épreuve 3)",
        "subject": "اللغة الفرنسية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle 3, non officielle, sur le même tableau que les épreuves 1 et 2. Le tableau de la 1ère année secondaire, langue française 1ère langue, imprime : 30 points, durée 2h½ (150 minutes). Q1 A) Compréhension écrite 15 : un texte non vu d'environ 20 lignes suivi de dix Q.C.M. (10) et cinq Q.C.M. de vocabulaire (5). B) Exercices de langue 6 : six Q.C.M. C) Lecture suivie 3 : deux questions ouvertes courtes sur un passage du roman « Deux ans de vacances » (2 x 1,5). D) Expression écrite 6 : sujet de 80 à 100 mots. 15+6+3+6 = 30, vérifié section par section ; nombre d'items, 24 : 10+5+6+2+1. TEXTE : texte non vu écrit pour cette épreuve (180 mots), sur le thème de l'unité 1 ; aucune page du manuel ne lui est attribuée. SOURCES : manuel « Première langue française, 1ère année secondaire », pages imprimées p.20, p.28, p.36, p.40. LECTURE SUIVIE : les deux questions portent sur les pages imprimées 22 et 23 du roman distribué par le ministère (la cabane de feuillage, puis le lac d'eau douce), lues sur le fichier du ministère. Le corrigé est de moi.",
        "sections": [
            {
                "title": "A. Compréhension écrite et vocabulaire",
                "marks": 15
            },
            {
                "title": "B. Exercices de langue",
                "marks": 6
            },
            {
                "title": "C. Lecture suivie",
                "marks": 3
            },
            {
                "title": "D. Expression écrite",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 21,
        "estimateMinutes": 60
    },
    {
        "id": "sec-1--french-2--spec-paper-2",
        "title": "Français (deuxième langue étrangère) - Première année secondaire - Premier semestre - Épreuve modèle selon le tableau de spécification",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non officielle, sur le même tableau que l'épreuve 1. Le tableau de la 1ère année secondaire, français 2ème langue, imprime : 30 points, durée 1h½ (90 minutes). Q1 Compréhension écrite 12 : deux documents non vus de 70 à 80 mots, pas un dialogue ; A) un document écrit suivi de 4 questions ouvertes introduites par des mots interrogatifs simples (4 x 2 = 8 points) ; B) un document écrit suivi de 4 Q.C.M. à 4 choix (4 x 1 = 4 points). Q2 Situations : 5 Q.C.M. à 4 choix (5 points). Q3 Grammaire : 6 Q.C.M. à 4 choix (6 points). Q4 Production écrite 7 : A) répondre par deux phrases complètes à un e-mail qui contient deux questions (3 points : 2 au contenu, 1 à la langue) ; B) rédiger un texte de 20 à 25 mots à partir de deux éléments donnés (4 points : 2 au contenu, 1 aux éléments, 1 à la langue). 12 + 5 + 6 + 3 + 4 = 30, vérifié section par section ; nombre d'items, 21 : 4 + 4 + 5 + 6 + 1 + 1. Les pourcentages imprimés (40 + 16 + 20 + 10 + 14) font 100 %. Le tableau n'imprime pas le mot « booklet ». DOCUMENTS : les deux documents de compréhension écrite sont des documents non vus écrits pour cette épreuve (70 et 73 mots) ; aucune page du manuel ne leur est attribuée. SOURCES DES ITEMS : chaque item de situation, de grammaire et de production vient du manuel « Club@dos Plus 1 » (Livre de l'élève, 1ère année secondaire) et cite sa page : p.14 (le verbe être), p.18 (les nombres), p.28 (les verbes en -er au présent), p.37 (les articles définis), p.46 (les adjectifs possessifs), p.59 (la négation ne... pas), p.36 (Aide-Mémoire : saluer, dire l'âge, dire la date d'anniversaire, exprimer ses goûts). Les corrigés sont de moi.",
        "sections": [
            {
                "title": "A. Compréhension écrite",
                "marks": 12
            },
            {
                "title": "B. Situations",
                "marks": 5
            },
            {
                "title": "C. Grammaire",
                "marks": 6
            },
            {
                "title": "D. Production écrite",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--french-2--spec-paper-3",
        "title": "Français (deuxième langue étrangère) - Première année secondaire - Premier semestre - Épreuve modèle selon le tableau de spécification (épreuve 3)",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Épreuve modèle 3, non officielle, sur le même tableau que les épreuves 1 et 2. Le tableau de la 1ère année secondaire, français 2ème langue, imprime : 30 points, durée 1h½ (90 minutes). Q1 Compréhension écrite 12 : deux documents non vus de 70 à 80 mots, pas un dialogue ; A) un document suivi de 4 questions ouvertes (4 x 2 = 8) ; B) un document suivi de 4 Q.C.M. (4 x 1 = 4). Q2 Situations : 5 Q.C.M. (5 points). Q3 Grammaire : 6 Q.C.M. (6 points). Q4 Production écrite 7 : A) deux phrases complètes en réponse à un e-mail à deux questions (3 points) ; B) texte de 20 à 25 mots à partir de deux éléments (4 points). 12+5+6+3+4 = 30, vérifié section par section ; nombre d'items, 21 : 4+4+5+6+1+1. Le tableau n'imprime pas le mot « booklet ». DOCUMENTS : les deux documents sont non vus, écrits pour cette épreuve (74 et 71 mots) ; aucune page du manuel ne leur est attribuée. SOURCES DES ITEMS : manuel « Club@dos Plus 1 », pages imprimées p.14, p.18, p.28, p.36, p.37, p.46, p.59. Les corrigés sont de moi.",
        "sections": [
            {
                "title": "A. Compréhension écrite",
                "marks": 12
            },
            {
                "title": "B. Situations",
                "marks": 5
            },
            {
                "title": "C. Grammaire",
                "marks": 6
            },
            {
                "title": "D. Production écrite",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--german-2--spec-paper-2",
        "title": "Deutsch (zweite Fremdsprache) - 1. Klasse Sekundarstufe - 1. Halbjahr - Modellprüfung nach der Prüfungsspezifikation (Modellprüfung 2)",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Modellprüfung 2, nicht offiziell, auf derselben Spezifikation wie Prüfung 1. Die Spezifikation für die 1. Klasse Sekundarstufe, Deutsch als zweite Fremdsprache, druckt: 30 Punkte, eineinhalb Stunden (90 Minuten), Stoff: Schritte international A1/1, Lektionen 1-2. I. Texterfassung 12: zwei Texte mit nicht mehr als 80 Wörtern; Text 1 mit 4 MC-Fragen (4 x 1 = 4 Punkte), Text 2 mit 4 vielfältigen Fragen (4 x 2 = 8 Punkte). II. Alltagssituationen 5 (5 x 1). III. Grammatik 6 (6 x 1). IV. Schriftlicher Ausdruck 7: A) Antwort auf eine kurze E-Mail mit zwei W-Fragen in zwei ganzen Sätzen (3 Punkte); B) 20-25 Wörter zu einem Thema mit zwei Inhaltspunkten (4 Punkte). 12 + 5 + 6 + 3 + 4 = 30, abschnittsweise geprüft; Zahl der Items, 21: 4 + 4 + 5 + 6 + 1 + 1. Die gedruckten Prozentsätze (40 + 16 + 20 + 10 + 14) ergeben 100 %. Die Spezifikation druckt das Wort «booklet» nicht. TEXTE: beide Texte der Texterfassung sind nicht gesehene Texte, für diese Prüfung geschrieben (62 und 56 Wörter); ihnen wird keine Kursbuchseite zugeordnet. QUELLEN DER ITEMS: Alltagssituationen, Grammatik und schriftlicher Ausdruck stammen aus dem Kursbuch « Schritte international A1/1 » (Schulbuchausgabe Ägypten) und nennen die gedruckte Seite: S.15 (W-Frage, Konjugation von kommen/heißen, Präposition « aus », « Wichtige Wendungen »), S.24 (Lektion 2: verheiratet, zwei Kinder), S.25 (Lektion 2: Adresse und Telefonnummer), S.8-15 (Lektion 1), S.18-25 (Lektion 2). Die Lösungen sind von mir. Wie in Prüfung 1 festgehalten und nicht korrigiert: die Überschrift von Abschnitt II verlangt « die zwei richtigen Antworten », die Beschreibung darunter aber 5 MC-Fragen mit je einer richtigen Antwort; ich habe die Beschreibung und die Punkte (5 x 1) befolgt.",
        "sections": [
            {
                "title": "A. Texterfassung",
                "marks": 12
            },
            {
                "title": "B. Alltagssituationen",
                "marks": 5
            },
            {
                "title": "C. Grammatik",
                "marks": 6
            },
            {
                "title": "D. Schriftlicher Ausdruck",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--german-2--spec-paper-3",
        "title": "Deutsch (zweite Fremdsprache) - 1. Klasse Sekundarstufe - 1. Halbjahr - Modellprüfung nach der Prüfungsspezifikation (Modellprüfung 3)",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Modellprüfung 3, nicht offiziell, auf derselben Spezifikation wie die Prüfungen 1 und 2. Die Spezifikation für die 1. Klasse Sekundarstufe, Deutsch als zweite Fremdsprache, druckt: 30 Punkte, eineinhalb Stunden (90 Minuten), Schritte international A1/1, Lektionen 1-2. I. Texterfassung 12: zwei Texte mit nicht mehr als 80 Wörtern; Text 1 mit 4 MC-Fragen (4 x 1 = 4), Text 2 mit 4 Fragen (4 x 2 = 8). II. Alltagssituationen 5 (5 x 1). III. Grammatik 6 (6 x 1). IV. Schriftlicher Ausdruck 7: E-Mail 3 Punkte, 20-25 Wörter 4 Punkte. 12+5+6+3+4 = 30, abschnittsweise geprüft; Zahl der Items, 21: 4+4+5+6+1+1. Die Spezifikation druckt das Wort «booklet» nicht. TEXTE: beide Texte sind nicht gesehen, für diese Prüfung geschrieben (64 und 62 Wörter). QUELLEN: Situationen, Grammatik und schriftlicher Ausdruck stammen aus « Schritte international A1/1 » und nennen die gedruckte Seite: S.15, S.24, S.25, S.8-15, S.18-25. Wie in den Prüfungen 1 und 2: die Überschrift von Abschnitt II verlangt « die zwei richtigen Antworten », die Beschreibung aber 5 MC-Fragen mit je einer richtigen Antwort; ich habe die Beschreibung und die Punkte (5 x 1) befolgt. Die Lösungen sind von mir.",
        "sections": [
            {
                "title": "A. Texterfassung",
                "marks": 12
            },
            {
                "title": "B. Alltagssituationen",
                "marks": 5
            },
            {
                "title": "C. Grammatik",
                "marks": 6
            },
            {
                "title": "D. Schriftlicher Ausdruck",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--italian--spec-paper-2",
        "title": "Italiano (lingua straniera seconda) - Primo anno secondario - Primo semestre - Prova modello secondo il tableau di specificazione",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_sec_1_2.pdf",
        "skipped": null,
        "note": "Prova modello 2, non ufficiale, sulla stessa tabella della prova 1. La specifica per la prima classe secondaria, italiano lingua seconda, stampa: 30 punti, durata 1.30 ore (90 minuti), programma « Progetto italiano Junior 1 », unità 1-3. I. Comprensione della lettura 12: due testi non visti di 80 parole al massimo (e-mail, post, ecc.); testo 1 con 4 domande a scelta multipla fra quattro risposte (4 x 1 = 4 punti), testo 2 con 4 domande aperte (4 x 2 = 8 punti). II. Situazioni quotidiane 5 (5 x 1). III. Grammatica 6 (6 x 1). IV. Produzione scritta 7: a) rispondere a un'e-mail con due domande, una frase completa (3 punti); b) tema di 20-25 parole con gli elementi dati (4 punti). 12 + 5 + 6 + 3 + 4 = 30, verificato sezione per sezione; numero di item, 21: 4 + 4 + 5 + 6 + 1 + 1. Le percentuali stampate (40 + 16 + 20 + 10 + 14) fanno 100 %. La specifica non stampa la parola « booklet ». TESTI: i due testi di comprensione sono testi non visti scritti per questa prova (63 e 68 parole), dello stesso tipo di quelli del libro; nessuna pagina del libro è attribuita a loro. FONTI DEGLI ITEM: situazione e grammatica vengono dal libro « Progetto italiano Junior 1 » e citano la pagina stampata: p.11 (saluti, nazionalità, verbo essere), p.13 (articolo determinativo), p.15 (verbo avere, nome ed età), p.20 (fare conoscenza), p.22 (presente indicativo regolare), pp.19-24 (unità 3). I corrigendi sono miei. Nota: nella specifica la riga della produzione scritta b) dice « tre elementi » e poi « due elementi » nei criteri; come nella prova 1 ho seguito i due elementi e i criteri di correzione.",
        "sections": [
            {
                "title": "A. Comprensione della lettura",
                "marks": 12
            },
            {
                "title": "B. Situazioni quotidiane",
                "marks": 5
            },
            {
                "title": "C. Grammatica",
                "marks": 6
            },
            {
                "title": "D. Produzione scritta",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--italian--spec-paper-3",
        "title": "Italiano (lingua straniera seconda) - Primo anno secondario - Primo semestre - Prova modello 3 secondo il tableau di specificazione",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_sec_1_2.pdf",
        "skipped": null,
        "note": "Prova modello 3, non ufficiale, sulla stessa tabella delle prove 1 e 2. La tabella per la prima classe secondaria, italiano lingua seconda, stampa: 30 punti, durata 1.30 ore (90 minuti), Progetto italiano Junior 1, unità 1-3. I. Comprensione della lettura 12: due testi non visti di 80 parole al massimo; testo 1 con 4 domande a scelta multipla (4x1 = 4), testo 2 con 4 domande aperte (4x2 = 8). II. Situazioni 5 (5x1). III. Grammatica 6 (6x1). IV. Produzione scritta 7: e-mail 3 punti, tema di 20-25 parole 4 punti. 12+5+6+3+4 = 30, verificato sezione per sezione; numero di item, 21: 4+4+5+6+1+1. La tabella non stampa la parola « booklet ». TESTI: i due testi sono non visti, scritti per questa prova (72 e 52 parole); nessuna pagina del libro è attribuita a loro. FONTI DEGLI ITEM: situazione e grammatica vengono dal libro « Progetto italiano Junior 1 » e citano la pagina: p.10, p.11, p.13, p.15, p.16, p.17, p.22, p.24, p.25. Come nelle prove 1 e 2, la riga del tema dice « tre elementi » e poi « due elementi »: ho seguito i due elementi. I corrigendi sono miei.",
        "sections": [
            {
                "title": "A. Comprensione della lettura",
                "marks": 12
            },
            {
                "title": "B. Situazioni quotidiane",
                "marks": 5
            },
            {
                "title": "C. Grammatica",
                "marks": 6
            },
            {
                "title": "D. Produzione scritta",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--spanish--spec-paper-2",
        "title": "Español (lengua extranjera segunda) - Primer año secundario - Primer semestre - Examen modelo según el tableau de especificaciones",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modelo 2, no oficial, sobre la misma tabla que el examen 1. El tableau del primer año secundario, español lengua segunda, imprime: 30 puntos, hora y media (90 minutos), manual « ¿Vale? Volumen 1 », unidades 1-3. I. Comprensión de lectura 12: dos textos no vistos de 80 palabras como máximo; texto 1 con 4 preguntas de opción múltiple (4 x 1 = 4 puntos), texto 2 con 4 preguntas abiertas con partículas interrogativas (4 x 2 = 8 puntos). II. Situaciones cotidianas 5 (5 x 1). III. Gramática 6 (6 x 1). IV. Expresión escrita 7: a) responder con frases completas a dos preguntas de un correo (3 puntos); b) escribir de 20 a 25 palabras con los dos elementos entre paréntesis (4 puntos). 12 + 5 + 6 + 3 + 4 = 30, comprobado sección por sección; número de ítems, 21: 4 + 4 + 5 + 6 + 1 + 1. Los porcentajes impresos (40 + 16 + 20 + 10 + 14) suman 100 %. El tableau no imprime la palabra «booklet». TEXTOS: los dos textos de comprensión son textos no vistos escritos para este examen (65 y 60 palabras); no se les atribuye ninguna página del manual. AVISO SOBRE LAS PÁGINAS: como en el examen 1, el ejemplar del manual en la biblioteca del ministerio es un escaneo sin números de página legibles, así que ningún ítem cita un número de página; cada ítem cita la unidad y la actividad impresas o los contenidos de la Unidad 1 (ser, presente regular en -ar, tener para la edad, interrogativos dónde/cómo/cuántos, numerales cardinales). Las soluciones son mías.",
        "sections": [
            {
                "title": "A. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "B. Situaciones cotidianas",
                "marks": 5
            },
            {
                "title": "C. Gramática",
                "marks": 6
            },
            {
                "title": "D. Expresión escrita",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--spanish--spec-paper-3",
        "title": "Español (lengua extranjera segunda) - Primer año secundario - Primer semestre - Examen modelo 3 según el tableau de especificaciones",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modelo 3, no oficial, sobre la misma tabla que los exámenes 1 y 2. El tableau del primer año secundario, español lengua segunda, imprime: 30 puntos, hora y media (90 minutos), manual « ¿Vale? Volumen 1 », unidades 1-3. I. Comprensión de lectura 12: dos textos no vistos de 80 palabras como máximo; texto 1 con 4 preguntas de opción múltiple (4 x 1 = 4), texto 2 con 4 preguntas abiertas (4 x 2 = 8). II. Situaciones 5 (5 x 1). III. Gramática 6 (6 x 1). IV. Expresión escrita 7: correo 3 puntos, texto de 20 a 25 palabras 4 puntos. 12+5+6+3+4 = 30, comprobado sección por sección; número de ítems, 21: 4+4+5+6+1+1. El tableau no imprime la palabra «booklet». TEXTOS: los dos textos son no vistos, escritos para este examen (72 y 56 palabras); no se les atribuye página del manual. PÁGINAS: el manual de la biblioteca es un escaneo sin números de página legibles, así que cada ítem cita la unidad y la actividad impresas o los contenidos de la Unidad 1. Las soluciones son mías.",
        "sections": [
            {
                "title": "A. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "B. Situaciones cotidianas",
                "marks": 5
            },
            {
                "title": "C. Gramática",
                "marks": 6
            },
            {
                "title": "D. Expresión escrita",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--english--spec-paper-3",
        "title": "English (first language) - Second Year Secondary - Term 1 - model paper 3 on the ministry specification",
        "subject": "اللغة الإنجليزية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Model exam 3, not issued by the ministry, built on the same specification table as models 1 and 2. The table for the second year secondary, English first language, prints: total 30 marks, time 3 hours, and the five sections with their marks. A. Vocabulary and Structure 8 (two «choose the TWO correct answers» items at 1 mark each, then twelve multiple-choice items at 0.5 = 6). B. Reading 7 (7 x 1). C. Translation 4 (2 x 2). D. The Novel 3 (3 x 1). E. Writing 8 (three rewriting items at 1 mark and one 180-word essay at 5 marks). 8+7+4+3+8 = 30, checked section by section. Number of items: 2+12+7+2+3+3+1 = 30. WHAT IS NEW IN MODEL 3: models 1 and 2 drew their vocabulary and reading from Units 1-2 and 5-6; model 3 draws everything from Units 3 and 4, which the same table covers. The reading text is the book's own text «A Call for Adaptation», Unit 4 Lesson 1, page 50 (263 words), reproduced without cuts; the questions on it are mine. The vocabulary items use the word lists the book prints on pages 51 and 55 (accuracy, meteorologists, humidity, track, intensity; strike, blocked, evacuated, trapped, in advance). The structure items follow the Language in Use pages of the two units: adjectives vs adverbs (p.36) and comparative vs superlative adjectives (p.54), plus the past modals should have / could have / might have that the reading text itself uses. The translation sentences and the essay topic come from the same unit; the model answers, the Arabic translation and the essay are mine. The three novel questions are on Around the World in Eighty Days, the set reader; the third one asks for a reason and its model answer is marked as open.",
        "sections": [
            {
                "title": "A. Vocabulary and Structure",
                "marks": 8
            },
            {
                "title": "B. Reading",
                "marks": 7
            },
            {
                "title": "C. Translation",
                "marks": 4
            },
            {
                "title": "D. The Novel",
                "marks": 3
            },
            {
                "title": "E. Writing",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 13,
        "estimateMinutes": 120
    },
    {
        "id": "sec-2--english-2--spec-paper-3",
        "title": "English (second language) - Second Year Secondary - Term 1 - model paper 3 on the ministry specification",
        "subject": "اللغة الإنجليزية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Model exam 3, not issued by the ministry, on the same specification table as models 1 and 2. The table for the second year secondary, English second language, prints: total 40 marks, time two hours, three sections. A. Vocabulary & Structure 25: ten multiple-choice items (10 x 1), five fill-in-the-blank items (5 x 1) and five items «complete with the correct form of the word in brackets» (5 x 2). B. Reading 10: five multiple-choice items on the first text (5 x 1) and five open questions on the second text (5 x 1). C. Writing 5: one paragraph of ten sentences. 25+10+5 = 40, checked section by section. Number of items: 10+5+5+5+5+1 = 31. WHAT IS NEW IN MODEL 3: models 1 and 2 drew on Units 1 and 3; model 3 draws on Unit 2 «Places & Direction in my Town». Both reading texts are the book's own texts, reproduced without cuts, with their pages: «My Town and Technology», Unit 2 Lesson 4, p.30 (65 words) for the multiple-choice questions, and «People In My Town», Unit 2 Lesson 3, p.27 (68 words) for the open questions. The vocabulary of section A comes from the same two texts and from the word list on p.23 (bank, supermarket, hospital, cinema, bus stop, library, park). The structure items follow the unit's own Tip boxes on comparatives and superlatives (p.25) and the present simple and present continuous the unit practises. The model answers and the writing paragraph are mine. The book prints «traffic offcer» on p.27 (a typo); the question here uses the correct spelling «traffic officer».",
        "sections": [
            {
                "title": "A: Vocabulary & Structure",
                "marks": 25
            },
            {
                "title": "B: Reading",
                "marks": 10
            },
            {
                "title": "C: Writing",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 15,
        "estimateMinutes": 180
    },
    {
        "id": "sec-2--french-1--spec-paper-3",
        "title": "Français (1ère langue étrangère) - 2ème année secondaire - 1er semestre - examen modèle 3 sur le tableau du ministère",
        "subject": "اللغة الفرنسية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modèle 3, non officiel, sur le même tableau que les examens 1 et 2. Le tableau de spécification de la 1ère langue étrangère, 2ème année secondaire, 1er semestre 2026-2027 imprime : « Durée : 2h.½ », « Note totale : 30 points ». Q1 A) Compréhension écrite : un texte non vu d'environ 20 lignes, avec 9 questions (6 Q.C.M. à 1 point = 6 ; 2 questions de synonymes à 1 point = 2 ; 2 questions d'antonymes à 1 point = 2). Q1 B) Vocabulaire : 5 Q.C.M. (5x1 = 5). Q2 Exercices de langue : 6 Q.C.M. (6x1 = 6). Q3 Lecture suivie : un passage du roman et deux questions ouvertes (1,5 + 1,5 = 3). Q5 Expression : un sujet de 80 à 100 mots (4 points au contenu + 2 points à la correction = 6). Total 6+2+2+5+6+3+6 = 30, vérifié section par section. Nombre d'items : 6+2+2+5+6+2+1 = 24. LE TEXTE DE LA COMPRÉHENSION est écrit pour l'examen (texte non vu, comme le tableau le demande), sur un thème de la vie quotidienne et avec le niveau du programme. Les questions de vocabulaire et de langue portent sur les points du programme de 2ème année secondaire (plus-que-parfait, futur, conditionnel, pronoms compléments, pronom relatif, expression de la durée). LECTURE SUIVIE : les deux questions portent sur le chapitre final du roman, page 58 du livre de lecture du ministère, lue en image. Le tableau nomme « Deux ans de vacances », mais le livre de lecture publié pour cette classe (« Premiere_langue_francaise_STORY_Sec2_Tr1.pdf ») est « La Tulipe Noire » d'Alexandre Dumas : c'est le roman que les élèves ont réellement, et le décalage est signalé dans les examens 1 et 2. Les réponses modèles sont de moi.",
        "sections": [
            {
                "title": "Q1 A) Compréhension écrite - 1ère partie (Q.C.M.)",
                "marks": 6
            },
            {
                "title": "Q1 A) Compréhension écrite - 2ème partie (synonymes + Q.C.M.)",
                "marks": 2
            },
            {
                "title": "Q1 A) Compréhension écrite - 3ème partie (antonymes + Q.C.M.)",
                "marks": 2
            },
            {
                "title": "Q1 B) Vocabulaire",
                "marks": 5
            },
            {
                "title": "Q2 Exercices de langue",
                "marks": 6
            },
            {
                "title": "Q3 Lecture suivie",
                "marks": 3
            },
            {
                "title": "Q5 Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 21,
        "estimateMinutes": 60
    },
    {
        "id": "sec-2--french-2--spec-paper-3",
        "title": "Français (2ème langue étrangère) - 2ème année secondaire - 1er semestre - examen modèle 3 sur le tableau du ministère",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modèle 3, non officiel, sur le même tableau que les examens 1 et 2. Le tableau de la 2ème langue étrangère, 2ème année secondaire, 1er semestre 2026-2027 imprime : « Durée : 1h.½ », « Note totale : 40 points ». Q1 Compréhension écrite : deux documents différents de 70 à 80 mots ; A) un document écrit suivi de quatre questions ouvertes (4x2 = 8) ; B) un document écrit suivi de quatre Q.C.M. (4x1 = 4). Q2 Situations : cinq Q.C.M. (5x2 = 10). Q3 Grammaire : six Q.C.M. (6x1 = 6). Q4 Production écrite : A) un mail, répondre par deux phrases complètes à deux questions (4 points au contenu + 2 aux erreurs = 6) ; B) un sujet écrit de 20 à 25 mots à partir de deux éléments (3 + 2 + 1 = 6). Total 8+4+10+6+6+6 = 40, vérifié section par section. Nombre d'items : 4+4+5+6+1+1 = 21. LES DEUX DOCUMENTS sont écrits pour l'examen (textes non vus, comme le tableau le demande) : le premier est un mail de 71 mots, le second un dialogue de 75 mots, avec le vocabulaire et les structures du programme. Les questions de grammaire et de situations portent sur les points du programme de 2ème année secondaire. Les réponses modèles sont de moi.",
        "sections": [
            {
                "title": "Q1 A) Compréhension écrite - document 1 (questions ouvertes)",
                "marks": 8
            },
            {
                "title": "Q1 B) Compréhension écrite - document 2 (Q.C.M.)",
                "marks": 4
            },
            {
                "title": "Q2 Situations",
                "marks": 10
            },
            {
                "title": "Q3 Grammaire",
                "marks": 6
            },
            {
                "title": "Q4 A) Production écrite - un mail",
                "marks": 6
            },
            {
                "title": "Q4 B) Production écrite - un sujet écrit",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 20,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--german-2--spec-paper-3",
        "title": "Deutsch (zweite Fremdsprache) - Zweite Klasse Sekundarstufe - Erstes Semester - Modellprüfung 3 nach der Spezifikation des Ministeriums",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
        "skipped": null,
        "note": "Modellprüfung 3, nicht vom Ministerium herausgegeben, auf derselben Spezifikation wie Modell 1 und 2. Die Tabelle für die zweite Klasse Sekundarstufe, Deutsch als zweite Fremdsprache, druckt: 30 Punkte, 1,5 Stunden (90 Minuten), Lektionen L5 / L6 / L7 (A, B, C) aus Schritte international A1/2. Punkte wie gedruckt: I. Texterfassung 12 (Text 1: 4 Multiple-Choice-Fragen 4x1 = 4; Text 2: 4 offene Fragen 4x2 = 8), II. Alltagssituationen 5 (5x1), III. Grammatik 6 (6x1), IV. Schriftlicher Ausdruck 7 (a. E-Mail 3 Punkte, b. kurzer Text von 25-30 Wörtern, 4 Punkte). Summe 12+5+6+7 = 30, Abschnitt für Abschnitt geprüft. Anzahl der Aufgaben: 4+4+5+6+2 = 21. Die Tabelle druckt das Wort «Booklet» nicht. WAS IN MODELL 3 NEU IST: Modell 1 und 2 haben S. 12, 13, 20 und 33 benutzt; Modell 3 benutzt zwei andere im Buch gedruckte Texte aus demselben Bereich L5-L7: Text 1 ist der Newsletter «Leser fragen – Experten antworten» auf S. 34 (Lektion 7), Text 2 ist der Wetterbericht (Text D) auf S. 24 (Lektion 6). Beide Seiten wurden als Bild gelesen, weil der Textlayer der Datei an diesen Stellen unleserlich ist. S. 30, 31 und 35 sind Übungs- oder Grammatikseiten und als Lesetext nicht geeignet. Die Grammatikaufgaben folgen den Grammatikseiten der beiden Lektionen: Modalverben können und wollen (S. 35), Akkusativ (S. 25), Perfekt mit haben (S. 35). Die Modellantworten sind meine. LÄNGE DER TEXTE: Text 1 hat 114 Wörter, Text 2 hat 32 Wörter. Die Tabelle druckt für jeden Text eine Obergrenze von 90 Wörtern; der Text des Buches wird nicht gekürzt, deshalb steht die wirkliche Länge hier.",
        "sections": [
            {
                "title": "I. Texterfassung",
                "marks": 12
            },
            {
                "title": "II. Alltagssituationen",
                "marks": 5
            },
            {
                "title": "III. Grammatik",
                "marks": 6
            },
            {
                "title": "IV. Schriftlicher Ausdruck",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--italian--spec-paper-2",
        "title": "Italiano (seconda lingua straniera) - Seconda classe secondaria - Primo semestre - modello 2 sulla specifica del ministero",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_sec_1_2.pdf",
        "skipped": null,
        "note": "Modello di prova 2, non edito dal ministero, costruito sulla stessa tabella del modello 1. La tabella stampa: 30 punti, 1.30 ore (90 minuti), programma Progetto italiano Junior 2, unità 1-3. Punteggi come stampati: I. Comprensione della lettura 12 (testo 1: 4 domande a scelta multipla 4x1 = 4; testo 2: 4 domande aperte 4x2 = 8), II. Situazioni quotidiane 5 (5x1), III. Grammatica 6 (6x1), IV. Produzione scritta 7 (a. e-mail 3 punti, b. tema di 20-25 parole 4 punti). Totale 12+5+6+7 = 30, controllato sezione per sezione. Numero di domande: 4+4+5+6+2 = 21. La tabella non stampa la parola booklet. I due testi sono testi stampati nel libro, non inventati, perché ogni risposta deve avere una pagina: il primo è l'attività 3 dell'Unità 2 a p.19 (le abbreviazioni degli sms, circa 45 parole più le due liste di parole), il secondo è la lista settimanale di Giulia stampata nell'e-mail/calendario a p.25 (Unità 3, circa 45 parole). Le pagine 22-23 dell'Unità 3 sono dialoghi a fumetti con spazi da completare, quindi non si possono usare come testo di lettura. Nella domanda 4 del testo 1 l'abbinamento (pfv = per favore) viene dall'attività del libro, che chiede di farlo: la chiave non è stampata. Le risposte modello delle domande aperte e dei due esercizi di produzione scritta sono mie.",
        "sections": [
            {
                "title": "I. Comprensione della lettura",
                "marks": 12
            },
            {
                "title": "II. Situazioni quotidiane",
                "marks": 5
            },
            {
                "title": "III. Grammatica",
                "marks": 6
            },
            {
                "title": "IV. Produzione scritta",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--italian--spec-paper-3",
        "title": "Italiano (seconda lingua straniera) - Seconda classe secondaria - Primo semestre - modello 3 sulla specifica del ministero",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_sec_1_2.pdf",
        "skipped": null,
        "note": "Modello di prova 3, non edito dal ministero, sulla stessa tabella dei modelli 1 e 2. La tabella per la seconda classe secondaria, italiano seconda lingua, stampa: 30 punti, 1.30 ore (90 minuti), programma Progetto italiano Junior 2, unità 1-3, e per la comprensione «due tipi di testi (e-mail, post ecc. secondo i testi che si trovano nel libro scolastico); ogni testo è composto da 90 parole al massimo; si possono usare tre parole nuove». Punteggi come stampati: I. Comprensione della lettura 12 (testo 1: 4 domande a scelta multipla 4x1 = 4; testo 2: 4 domande aperte 4x2 = 8), II. Situazioni quotidiane 5 (5x1), III. Grammatica 6 (6x1), IV. Produzione scritta 7 (a. e-mail 3 punti, b. tema di 20-25 parole 4 punti). Totale 12+5+6+7 = 30, controllato sezione per sezione. Numero di domande: 4+4+5+6+2 = 21. La tabella non stampa la parola booklet. I DUE TESTI sono scritti per l'esame, come la tabella chiede, sui tipi di testo e sul lessico delle unità 1-3 del libro: il primo è un'e-mail di 67 parole, il secondo un avviso di 56 parole, tutti e due sotto il massimo di 90 parole. Le domande di situazione e di grammatica seguono le pagine del libro (orario p.11, luoghi p.17, possessivi p.16, festa p.22, che cosa hai fatto p.25, preposizioni articolate p.10, passato prossimo p.24). Le risposte modello sono mie.",
        "sections": [
            {
                "title": "I. Comprensione della lettura",
                "marks": 12
            },
            {
                "title": "II. Situazioni quotidiane",
                "marks": 5
            },
            {
                "title": "III. Grammatica",
                "marks": 6
            },
            {
                "title": "IV. Produzione scritta",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--spanish-2--spec-paper-2",
        "title": "Español (segunda lengua) - Segundo año secundario - Primer semestre - examen modelo 2 sobre el tableau del ministerio",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modelo 2, no oficial, construido sobre la misma tabla que el examen 1. El tableau del segundo año secundario, español lengua segunda, imprime: 30 puntos, hora y media (90 minutos), y que en el primer semestre se estudian las unidades 7-10 del manual ¿Vale? Volumen 2. A. Comprensión de lectura 12: dos textos de 90 palabras como máximo (el primero un correo electrónico, el segundo un anuncio «o cualquier tipo de los textos»); texto 1 con 4 preguntas de opción múltiple (4x1 = 4), texto 2 con 4 preguntas abiertas (4x2 = 8). B. Situaciones cotidianas 5 (5x1). C. Gramática 6 (6x1). D. Expresión escrita 7 (a: 3, b: 4). 12+5+6+7 = 30, comprobado sección por sección. Número de preguntas: 4+4+5+6+2 = 21. El tableau no imprime la palabra «booklet». ALCANCE: todas las preguntas salen de las unidades 7-10, que son las que el tableau asigna al primer semestre. La versión anterior de este examen usaba textos y gramática de la Unidad 11 («El viernes», el indefinido), que queda fuera de ese alcance; esta versión ya no la usa. TEXTOS: los dos están escritos para el examen, como el tableau pide («textos no vistos»), sobre los tipos de texto estudiados en el libro: el primero es una opinión sobre un viaje y el segundo un programa de viaje, los dos adaptados de la Unidad 10. Longitud: 90 y 77 palabras, dentro del máximo de 90. PÁGINAS: la numeración impresa del libro va dos páginas por detrás de la numeración del escaneo (comprobado en varias hojas). Longitud real: el texto 1 tiene unas 85 palabras y el texto 2 unas 150; el tableau pide 90 como máximo por texto y el texto del libro no se recorta: se da la longitud real. Las soluciones de las preguntas abiertas y de la expresión escrita son mías.",
        "sections": [
            {
                "title": "A. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "B. Situaciones cotidianas",
                "marks": 5
            },
            {
                "title": "C. Gramática",
                "marks": 6
            },
            {
                "title": "D. Expresión escrita",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--spanish-2--spec-paper-3",
        "title": "Español (segunda lengua) - Segundo año secundario - Primer semestre - examen modelo 3 sobre el tableau del ministerio",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_sec_1_2.pdf",
        "skipped": null,
        "note": "Examen modelo 3, no oficial, sobre la misma tabla que los exámenes 1 y 2. El tableau del segundo año secundario, español lengua segunda, imprime: 30 puntos, hora y media (90 minutos), manual ¿Vale? Volumen 2, unidades 7-10 en el primer semestre; en la comprensión de lectura se leen dos textos no vistos de 90 palabras como máximo, el primero un correo electrónico y el segundo un anuncio «o cualquier tipo de los textos estudiados en el libro escolar», con no más de 3 palabras nuevas. I. Comprensión de lectura 12 (texto 1: 4 opción múltiple 4x1 = 4; texto 2: 4 abiertas 4x2 = 8). II. Situaciones cotidianas 5 (5x1). III. Gramática 6 (6x1). IV. Expresión escrita 7 (a: 3, b: 4). 12+5+6+7 = 30, comprobado sección por sección. Número de ítems: 4+4+5+6+2 = 21. El tableau no imprime la palabra «booklet». LOS DOS TEXTOS: escritos para el examen, como el tableau pide, sobre los tipos de texto y el lenguaje estudiados en las unidades 7-10: el texto 1 es un correo electrónico y el texto 2 un anuncio, sin palabras nuevas fuera de las del manual. Las secciones B, C y D se apoyan en los contenidos impresos de las unidades 7-10 del manual. Las soluciones de las preguntas abiertas y de la expresión escrita son mías.",
        "sections": [
            {
                "title": "A. Comprensión de lectura",
                "marks": 12
            },
            {
                "title": "B. Situaciones cotidianas",
                "marks": 5
            },
            {
                "title": "C. Gramática",
                "marks": 6
            },
            {
                "title": "D. Expresión escrita",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--programming-ai--spec-paper-2",
        "title": "البرمجة والذكاء الاصطناعي — الصف الأول الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "البرمجة والذكاء الاصطناعي",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ai_program_sec_1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الورقة الامتحانية للصف الأول الثانوي في ملف المواصفة (ص٧): ٣٠ بندًا، ٣٠ درجة، والزمن ساعة واحدة (نصّت عليه المواصفة في ص٤)، والأسئلة ٥٠٪ مقالي و٥٠٪ موضوعي، فجاءت الورقة ١٥ درجة موضوعية و١٥ درجة مقالية. توزيع المحاور كما في الجدول: المحور الأول (ما هي المعلومات؟ والقوانين والحقوق في مجتمع المعلومات) ٦ بنود بـ٨ درجات، والمحور الثاني (التهديدات والتدابير المضادة في أمن المعلومات) ٩ بنود بـ٧ درجات، والمحور الثالث (التناظري والرقمي) ٩ بنود بـ٨ درجات، والمحور الرابع (مكونات الكمبيوتر) ٦ بنود بـ٧ درجات. والمستويات كما في الجدول: تذكر ١٠٪ = ٣ درجات، فهم ٢٥٪ = ٧٫٥ درجة، تطبيق ٣٠٪ = ٩ درجات، حل مشكلات ٣٥٪ = ١٠٫٥ درجة؛ ولأن هذه النسب تُنتج أنصاف درجات، فبعض البنود في الورقة بدرجة كاملة أو نصف درجة أو أكثر، تمامًا كما وردت أنصاف الدرجات في جدول المواصفة نفسه. الأسئلة كلها جديدة ومختلفة عن أسئلة الورقة الأولى، ومبنية على نفس دروس الفصل الدراسي الأول: الوحدة الأولى (ص٨)، والوحدة الثانية (ص١٧، ص٢١)، والوحدة الثالثة (ص٣٤، ص٣٨)، والوحدة السادسة (ص٦٤، ص٦٨، ص٧٠)، والوحدة السابعة (ص٩٧، ص١٠٣). المصدر: كتاب البرمجة والذكاء الاصطناعي — الصف الأول الثانوي — الفصل الدراسي الأول (نسخة كتاب الطالب المنشورة على سيرفر الوزارة، ٢١٨ صفحة، وأرقام الصفحات المذكورة هنا منقولة من فهرس الكتاب). ملاحظة: جدول المواصفة يجمع موضوعين في صف واحد (ما هي المعلومات؟ والقوانين والحقوق في مجتمع المعلومات) بـ٦ بنود و٨ درجات، فجاءت أسئلة هذا المحور موزعة على الموضوعين معًا. والورقة تصحح من ٣٠ درجة ثم تُحسب الدرجة النهائية في ضوء النهاية العظمى طبقًا للقرار الوزاري رقم ٢٣٤ لسنة ٢٠٢٥.",
        "sections": [
            {
                "title": "المحور الأول: ما هي المعلومات؟ والقوانين والحقوق في مجتمع المعلومات — ستة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "المحور الثاني: التهديدات والتدابير المضادة في أمن المعلومات — تسعة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المحور الثالث: التناظري والرقمي — تسعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "المحور الرابع: مكونات الكمبيوتر — ستة أسئلة (٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 130
    },
    {
        "id": "prep-3--spanish-2--spec-paper-1",
        "title": "Español (segunda lengua extranjera) - Tercer curso preparatorio - Primer semestre - examen modelo según la especificación del ministerio",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_prep_all.pdf",
        "skipped": null,
        "note": "Examen modelo 1, no oficial, sobre la especificación impresa del tercer curso preparatorio (página 5 de Spanish_prep_all.pdf): « Puntos: 40 puntos Tiempo: 90 minutos », « Programa: Ele Actual A1, el alumno estudia 2 lecciones (9-10) ». La especificación imprime: I. Comprensión de lectura 12 (A: 3 preguntas de opción múltiple con 4 opciones y una sola respuesta correcta, 3x2 = 6; B: 3 preguntas abiertas con partículas interrogativas o de sí/no, o completar frases, 3x2 = 6); II. Gramática 14 (A: 3 frases de opción múltiple, 3x2 = 6; B: 4 frases con huecos para completar con partículas interrogativas y la conjugación adecuada, 4x2 = 8); III. Ordenar las palabras 8 (4x2: 4 frases de no más de 4 palabras, con el verbo conjugado); IV. Completar el diálogo 6 (3 intervenciones, 3x2). 6+6+6+8+8+6 = 40, comprobado sección por sección; número de ítems: 3+3+3+4+4+3 = 20. Los porcentajes impresos (30+35+20+15) suman 100 %. La especificación no imprime la palabra «booklet», así que no hay booklet. TEXTOS: los dos textos están escritos para este examen (68 y 55 palabras), porque la especificación no indica un texto del libro; no se les atribuye ninguna página. SIN PÁGINAS INVENTADAS: en la carpeta 2026/2027 de la biblioteca del ministerio para el tercer curso preparatorio no hay libro de alumno de español (solo árabe, inglés primera y segunda lengua, matemáticas, ciencias, estudios sociales, informática, religión, medios y teatro). Por eso cada ítem cita los objetivos impresos en la especificación (expresar gustos y preferencias; pronombres de objeto indirecto; adverbios también/tampoco/sí/no; describir un barrio; preguntar y decir la hora; horarios públicos; el tiempo atmosférico; es/está/hay/tiene; cuantificadores; preposiciones a/de/por; presente de llover y nevar; muy/mucho) y no una página inventada. Las soluciones son mías.",
        "sections": [
            {
                "title": "I. Comprensión de lectura - A) Elige la respuesta correcta (3x2)",
                "marks": 6
            },
            {
                "title": "I. Comprensión de lectura - B) Contesta a las preguntas (3x2)",
                "marks": 6
            },
            {
                "title": "II. Gramática - A) Elige la respuesta correcta (3x2)",
                "marks": 6
            },
            {
                "title": "II. Gramática - B) Completa las frases (4x2)",
                "marks": 8
            },
            {
                "title": "III. Ordena las palabras para formar frases correctas (4x2)",
                "marks": 8
            },
            {
                "title": "IV. Completa el diálogo (3x2)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 150
    },
    {
        "id": "prep-3--german-2--spec-paper-2",
        "title": "Deutsch (zweite Fremdsprache) - 3. Klasse Vorbereitungsschule - 1. Halbjahr - Modellprüfung 2 nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_prep_all.pdf",
        "skipped": null,
        "note": "Modellprüfung 2, nicht offiziell, auf derselben gedruckten Spezifikation wie Prüfung 1 (Seite 5 von Germany_prep_all.pdf): « Punkte: 40 », « Zeit: 90 Minuten », « Inhalt: Lektionen (9&10) vom Lehrbuch (Ping Pong 1/3) ». Barème wie gedruckt: 1. Texterfassung 12 (A 3x2 = 6 Multiple-Choice mit je 4 Distraktoren; B 3 Fragen, 3x2 = 6); 2. Grammatik 14 (A 3x2 = 6; B 4x2 = 8); 3. Schreiben 8 (4x2, Sätze aus angegebenen Wörtern, höchstens 4 Wörter); 4. Dialogergänzung 6 (3x2). 6+6+6+8+8+6 = 40, abschnittsweise geprüft; Items: 3+3+3+4+4+3 = 20. Prozentsätze 30+35+20+15 = 100 %. Kein « booklet » in der Spezifikation gedruckt. TEXTE: beide Texte sind für diese Prüfung geschrieben (73 und 61 Wörter); keine Buchseite wird ihnen zugeordnet. KEINE SEITENZAHLEN: im Ordner 2026/2027 der Ministeriumsbibliothek für die 3. Klasse Vorbereitungsschule gibt es kein deutsches Schülerbuch (nur Arabisch, Englisch 1. und 2. Fremdsprache, Mathematik, Naturwissenschaften, Gesellschaftskunde, Informatik, Religion, Medien, Theater). Jeder Item zitiert deshalb den gedruckten Lehrplan der Spezifikation und keine erfundene Seite. Die Lösungen sind von mir.",
        "sections": [
            {
                "title": "1. Texterfassung - A) Drei Multiple-Choice-Fragen (3x2)",
                "marks": 6
            },
            {
                "title": "1. Texterfassung - B) Drei Fragen beantworten (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatik - A) Drei Multiple-Choice-Fragen (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatik - B) Vier Lücken ergänzen (4x2)",
                "marks": 8
            },
            {
                "title": "3. Schreiben - Vier Sätze aus den angegebenen Wörtern bilden (4x2)",
                "marks": 8
            },
            {
                "title": "4. Dialogergänzung - Drei Lücken (3x2)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 150
    },
    {
        "id": "prep-3--italian--spec-paper-2",
        "title": "Italiano (seconda lingua straniera) - Terza classe preparatoria - Primo semestre - prova modello 2 secondo la specifica ministeriale",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_Prep_all.pdf",
        "skipped": null,
        "note": "Prova modello 2, non ufficiale, sulla stessa specifica stampata della prova 1 (pagina 5 di Italy_Prep_all.pdf): « Punto totale : 40 », « Durata dell'esame : 1.30 ore », « Libro Girotondo 1 (Percorso 4) da p 106 fino a p 143 ». Barème come stampato: 1. Comprensione 12 (A 3x2 = 6; B 3x2 = 6); 2. Grammatica 14 (A 3x2 = 6; B 4x2 = 8); 3. Riordinamento 8 (4x2); 4. Completare il dialogo 6 (3x2). 6+6+6+8+8+6 = 40, controllato sezione per sezione; item: 3+3+3+4+4+3 = 20. Percentuali 30+35+20+15 = 100 %. La specifica non stampa « booklet ». TESTI: tutti e due i testi sono scritti per questa prova (63 e 64 parole); nessuna pagina del libro è attribuita a loro. NESSUNA PAGINA INVENTATA: nel dossier 2026/2027 della biblioteca del ministero per la terza classe preparatoria non c'è il libro di italiano (ci sono solo arabo, inglese prima e seconda lingua, matematica, scienze, studi sociali, informatica, religione, media, teatro). Ogni item cita gli obiettivi stampati nella specifica e non una pagina inventata. Le soluzioni sono mie.",
        "sections": [
            {
                "title": "1. Comprensione - A) Tre domande a scelta multipla (3x2)",
                "marks": 6
            },
            {
                "title": "1. Comprensione - B) Tre domande da rispondere (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatica - A) Tre frasi a scelta multipla (3x2)",
                "marks": 6
            },
            {
                "title": "2. Grammatica - B) Quattro frasi da completare (4x2)",
                "marks": 8
            },
            {
                "title": "3. Riordinamento - Quattro frasi da riordinare (4x2)",
                "marks": 8
            },
            {
                "title": "4. Completare il dialogo - Tre frasi (3x2)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 150
    },
    {
        "id": "prep-3--spanish-2--spec-paper-2",
        "title": "Español (segunda lengua extranjera) - Tercer curso preparatorio - Primer semestre - examen modelo 2 según la especificación del ministerio",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "prep-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_prep_all.pdf",
        "skipped": null,
        "note": "Examen modelo 2, no oficial, sobre la misma especificación impresa que el examen 1 (página 5 de Spanish_prep_all.pdf): « Puntos: 40 puntos Tiempo: 90 minutos », « Programa: Ele Actual A1, el alumno estudia 2 lecciones (9-10) ». Baremo como impreso: I. Comprensión de lectura 12 (A 3x2 = 6; B 3x2 = 6); II. Gramática 14 (A 3x2 = 6; B 4x2 = 8); III. Ordenar las palabras 8 (4x2); IV. Completar el diálogo 6 (3x2). 6+6+6+8+8+6 = 40, comprobado sección por sección; ítems: 3+3+3+4+4+3 = 20. Porcentajes 30+35+20+15 = 100 %. La especificación no imprime «booklet ». TEXTOS: los dos textos están escritos para este examen (68 y 60 palabras); no se les atribuye ninguna página. SIN PÁGINAS INVENTADAS: en la carpeta 2026/2027 de la biblioteca del ministerio para el tercer curso preparatorio no hay libro de alumno de español. Cada ítem cita los objetivos impresos en la especificación. Las soluciones son mías.",
        "sections": [
            {
                "title": "I. Comprensión de lectura - A) Elige la respuesta correcta (3x2)",
                "marks": 6
            },
            {
                "title": "I. Comprensión de lectura - B) Contesta a las preguntas (3x2)",
                "marks": 6
            },
            {
                "title": "II. Gramática - A) Elige la respuesta correcta (3x2)",
                "marks": 6
            },
            {
                "title": "II. Gramática - B) Completa las frases (4x2)",
                "marks": 8
            },
            {
                "title": "III. Ordena las palabras para formar frases correctas (4x2)",
                "marks": 8
            },
            {
                "title": "IV. Completa el diálogo (3x2)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 12,
        "estimateMinutes": 150
    },
    {
        "id": "prep-2--ict--spec-paper-3",
        "title": "الكمبيوتر وتكنولوجيا المعلومات والاتصالات — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "تكنولوجيا المعلومات والاتصالات",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ict_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة الكمبيوتر وتكنولوجيا المعلومات والاتصالات للصف الثاني الإعدادي (ص٧): ٢٤ مفردة و٢٤ درجة، درجة لكل مفردة، موزعة على أربع مجموعات بحسب عمود درجة المحتوى في الجدول: ٥ + ٧ + ٦ + ٦ = ٢٤. والمستويات كما في الجدول: تذكر ٤ (١٠٪) وفهم ٦ (٢٥٪) وتطبيق ٧ (٣٠٪) ومستويات عليا ٧ (٣٥٪). والزمن ٦٠ دقيقة بنصّ المواصفة (ص٣): «وزمن الإجابة ساعة واحدة». وموضوعات الورقة على وحدتي الفصل الأول: الذكاء الاصطناعي وحماية البيانات الرقمية والبيانات الضخمة، وتصميم وإنشاء مواقع الويب. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على الموضوعات نفسها.",
        "sections": [
            {
                "title": "المجموعة الأولى: الوحدة الأولى — الدرسان الأول والثاني (٥ درجات)",
                "marks": 5
            },
            {
                "title": "المجموعة الثانية: الوحدة الأولى — الدرسان الثالث والرابع (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المجموعة الثالثة: الوحدة الثانية — الدروس الأول والثاني والثالث (٦ درجات)",
                "marks": 6
            },
            {
                "title": "المجموعة الرابعة: الوحدة الثانية — الدرس الرابع (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-2--islamic-education--spec-paper-3",
        "title": "التربية الدينية الإسلامية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "التربية الدينية الإسلامية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic__prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة التربية الدينية الإسلامية للصف الثاني الإعدادي (ص١٢): خمسة أسئلة، كل سؤال ٦ درجات وثلاثة بنود (١٥ بندًا، ٣٠ درجة)، والزمن ساعة ونصف كما في عنوان الجدول. وتوزيع المستويات كما في صف المجاميع: تذكر ٦ (٢٠٪)، فهم ٩ (٣٠٪)، تطبيق ٩ (٣٠٪)، مستويات عليا ٦ (٢٠٪). والبنود موزعة كما في الجدول: الأول (عقائد) متعدد ٢ + مقال ٢ + مقال ٢؛ والثاني (القرآن الكريم) متعدد ٢ + مقال ٢ + مقال ٢؛ والثالث (العبادات) متعدد ٢ + متعدد ٢ + مقال ٢؛ والرابع (السير والشخصيات) متعدد ١ + مقال ٣ + مقال ٢؛ والخامس (القيم والأخلاق) مقال ٢ + مقال ٢ + مقال ٢. وطبقًا للقرار الوزاري ١٣٧ لسنة ٢٠٢٤: تُصحّح الورقة من ٣٠ ثم تُضاف ٧٠ درجة أعمال سنة لتصبح درجة الطالب ١٠٠. وأسئلة الورقة على محاور المواصفة الخمسة، ومحتواها من موضوعات الفصل الأول (أسماء الله، سورة المنافقون وأحكام النون الساكنة، أحكام الصيام والزكاة، أعمال النبي ﷺ في المدينة والمؤاخاة، قيم العفة وإكرام الضيف)، وهي جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: العقائد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: القرآن الكريم والتفسير والتجويد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: العبادات (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: السير والشخصيات (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: القيم والأخلاق (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 9,
        "estimateMinutes": 110
    },
    {
        "id": "prep-2--christian-education--spec-paper-3",
        "title": "التربية الدينية المسيحية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "التربية الدينية المسيحية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة التربية الدينية المسيحية للصف الثاني الإعدادي (ص١١): خمسة أسئلة، كل سؤال ٦ درجات وثلاثة بنود (١٥ بندًا، ٣٠ درجة)، والزمن ساعة ونصف كما في عنوان الجدول. وتوزيع المستويات كما في صف المجاميع: تذكر ٦ (٢٠٪)، فهم ٩ (٣٠٪)، تطبيق ٩ (٣٠٪)، مستويات عليا ٦ (٢٠٪). والبنود موزعة كما في الجدول: الأول (عقائد) متعدد ٢ + مقال ٢ + مقال ٢؛ والثاني (محفوظات) متعدد ٢ + مقال ٢ + مقال ٢؛ والثالث (عبادات) متعدد ٢ + متعدد ٢ + مقال ٢؛ والرابع (شخصيات) متعدد ١ + مقال ٣ + مقال ٢؛ والخامس (قيم وأخلاق) مقال ٢ + مقال ٢ + مقال ٢. وطبقًا للقرار الوزاري ١٣٧ لسنة ٢٠٢٤: تُصحّح الورقة من ٣٠ ثم تُضاف ٧٠ درجة أعمال سنة، ثم درجة الطالب × ٤٠ ÷ ١٠٠. وأسئلة الورقة على محاور المواصفة الخمسة، ومحتواها من موضوعات الفصل الأول (أسفار العهد القديم وقداسة الله، مزمور ٢٣، المعمودية والصوم الكبير، يوحنا المعمدان وإيليا ويوسف، المحبة والغفران ووصايا المحبة)، وهي جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: عقائد (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: محفوظات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: عبادات (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: شخصيات كتابية وتاريخية (٦ درجات — ٣ بنود)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس: قيم وأخلاق (٦ درجات — ٣ بنود)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 9,
        "estimateMinutes": 110
    },
    {
        "id": "prep-1--german-2--spec-paper-1",
        "title": "Deutsch (zweite Fremdsprache) - 1. Klasse Vorbereitungsschule - 1. Halbjahr - Modellprüfung nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_prep_all.pdf",
        "skipped": null,
        "note": "Modellprüfung 1, nicht offiziell, auf der gedruckten Spezifikation der 1. Klasse Vorbereitungsschule (Seite 3 von Germany_prep_all.pdf): « Inhalt: Lektionen (1&2) von dem Lehrbuch (Ping Pong 1/1) », « Zeit: 90 Minuten », « Punkte: 30 ». Barème wie gedruckt: 1. Schreib den passenden Satz unter dem Bild 8 (4x2: 4 Sätze und 4 Bilder); 2. Grammatik 8 (4 MCQ mit je 4 Distraktoren, 4x2); 3. Schreib das unpassende Wort 10 (5 Wortgruppen, 5x2); 4. Dialogergänzung 4 (2 Lücken, 2x2). 8+8+10+4 = 30, abschnittsweise geprüft; Items: 4+4+5+2 = 15. Die gedruckten Prozentsätze 27+27+33+13 = 100 %. Die Spezifikation druckt das Wort « booklet » nicht. BILDER: die vier Bilder für Aufgabe 1 sind als PNG in der images-Map dieser Datei enthalten (Schlüssel p1de-fig-name, p1de-fig-cake, p1de-fig-pyramid, p1de-fig-house); sie sind einfache Zeichnungen, die genau zu je einem der vier Sätze passen. KEINE SEITENZAHLEN: im Ordner 2026/2027 der Ministeriumsbibliothek für die 1. Klasse Vorbereitungsschule gibt es kein deutsches Schülerbuch. Jeder Item zitiert deshalb den gedruckten Lehrplan der Spezifikation (begrüßen und verabschieden; sich und andere vorstellen; nach Name, Alter, Wohnort und Herkunftsland fragen; Zahlen 1 bis 20; schwache Verben heißen, kommen, spielen, wohnen; starke Verben sein und sprechen; W-Fragen; Ja-/Nein-Fragen) und keine erfundene Seite. Die Lösungen sind von mir.",
        "sections": [
            {
                "title": "1. Schreib den passenden Satz unter dem Bild! (4x2)",
                "marks": 8
            },
            {
                "title": "2. Grammatik - Wähle die richtige Antwort aus! (4x2)",
                "marks": 8
            },
            {
                "title": "3. Schreib das unpassende Wort! (5x2)",
                "marks": 10
            },
            {
                "title": "4. Dialogergänzung - Ergänze den Dialog! (2x2)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 8,
        "estimateMinutes": 115
    },
    {
        "id": "prep-1--italian--spec-paper-1",
        "title": "Italiano (seconda lingua straniera) - Prima classe preparatoria - Primo semestre - prova modello secondo la specifica ministeriale",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_Prep_all.pdf",
        "skipped": null,
        "note": "Prova modello 1, non ufficiale, sulla specifica stampata della prima classe preparatoria (pagina 3 di Italy_Prep_all.pdf): « Punto totale : 30 », « Durata dell'esame : 1.30 ore ». UN DATO CHE LA SPECIFICA NON STAMPA: la riga del libro è « Libro “Finestre sull'Italia” 1 (.................. unità) », cioè il numero delle unità è lasciato vuoto nel modulo ministeriale; non l'ho riempito e non ho inventato né unità né pagine. Gli item seguono l'elenco degli obiettivi stampati. Barème come stampato: 1. Scrittura 8 (4x2: quattro frasi e quattro immagini); 2. Grammatica 8 (4 frasi a scelta multipla fra 4 risposte, 4x2); 3. La parola che non c'entra 10 (5 gruppi, 5x2); 4. Completare il dialogo 4 (2x2). 8+8+10+4 = 30, controllato sezione per sezione; item: 4+4+5+2 = 15. Le percentuali stampate 27+27+33+13 = 100 %. La specifica non stampa la parola « booklet ». IMMAGINI: le quattro immagini del punto 1 sono PNG nella mappa images di questo file (chiavi p1it-fig-name, p1it-fig-cake, p1it-fig-pyramid, p1it-fig-sea), disegni semplici che corrispondono a una sola delle quattro frasi. NESSUNA PAGINA INVENTATA: nel dossier 2026/2027 della biblioteca del ministero per la prima classe preparatoria non c'è il libro di italiano. Gli obiettivi citati sono quelli stampati: presentarsi e presentare la famiglia; dire e chiedere l'età; nazionalità e provenienza con « di »; parti del giorno e saluti; aggettivi a una e due uscite; essere, avere, chiamarsi; numeri dall'1 al 15; articoli determinativi e indeterminativi singolari; risposta affermativa e negativa; verbi regolari in -are, -ere, -ire; routine quotidiana; attività del tempo libero. Le soluzioni sono mie.",
        "sections": [
            {
                "title": "1. Scrittura - Scrivi la frase adatta sotto l'immagine (4x2)",
                "marks": 8
            },
            {
                "title": "2. Grammatica - Scegli la risposta corretta (4x2)",
                "marks": 8
            },
            {
                "title": "3. La parola che non c'entra (5x2)",
                "marks": 10
            },
            {
                "title": "4. Completare il dialogo (2x2)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 8,
        "estimateMinutes": 115
    },
    {
        "id": "prep-1--spanish-2--spec-paper-1",
        "title": "Español (segunda lengua extranjera) - Primer curso preparatorio - Primer semestre - examen modelo según la especificación del ministerio",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_prep_all.pdf",
        "skipped": null,
        "note": "Examen modelo 1, no oficial, sobre la especificación impresa del primer curso preparatorio (página 3 de Spanish_prep_all.pdf): « Puntos: 30 puntos (por el examen escrito) », « Tiempo: 90 minutos », « Programa: Ele Actual A1, el alumno estudia 2 lecciones (1-2) ». Baremo como impreso: I. Escribe la frase adecuada debajo del dibujo 8 (4x2: 4 frases y 4 dibujos); II. Gramática 8 (4 frases de opción múltiple con 4 opciones, 4x2); III. Escribe la palabra diferente de cada grupo 10 (5 grupos, 5x2); IV. Completa el diálogo 4 (2x2). 8+8+10+4 = 30, comprobado sección por sección; ítems: 4+4+5+2 = 15. Los porcentajes impresos 27+27+33+13 suman 100 %. La especificación no imprime la palabra «booklet». DIBUJOS: los cuatro dibujos de la pregunta I están como PNG en el mapa images de este archivo (claves p1sp-fig-name, p1sp-fig-cake, p1sp-fig-pyramid, p1sp-fig-palm); son dibujos simples que corresponden a una sola de las cuatro frases. SIN PÁGINAS INVENTADAS: en la carpeta 2026/2027 de la biblioteca del ministerio para el primer curso preparatorio no hay libro de alumno de español. Cada ítem cita los objetivos impresos en la especificación: saludar y despedirse; presentarse y decir el nombre y el apellido; deletrear; nacionalidad; qué lenguas se hablan; pedir información léxica y ortográfica; pronombres personales de sujeto; llamarse, apellidarse, ser y hablar en singular; género de los adjetivos de nacionalidad; ¿Dónde + verbo?, ¿Qué + sustantivo?; contar de 0 a 20. Las soluciones son mías.",
        "sections": [
            {
                "title": "I. Escribe la frase adecuada debajo del dibujo (4x2)",
                "marks": 8
            },
            {
                "title": "II. Gramática - Elige la respuesta correcta (4x2)",
                "marks": 8
            },
            {
                "title": "III. Escribe la palabra diferente de cada grupo (5x2)",
                "marks": 10
            },
            {
                "title": "IV. Completa el diálogo (2x2)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 8,
        "estimateMinutes": 115
    },
    {
        "id": "prep-1--german-2--spec-paper-2",
        "title": "Deutsch (zweite Fremdsprache) - 1. Klasse Vorbereitungsschule - 1. Halbjahr - Modellprüfung 2 nach der ministeriellen Spezifikation",
        "subject": "اللغة الألمانية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_prep_all.pdf",
        "skipped": null,
        "note": "Modellprüfung 2, nicht offiziell, auf derselben gedruckten Spezifikation wie Prüfung 1 (Seite 3 von Germany_prep_all.pdf): « Inhalt: Lektionen (1&2) von dem Lehrbuch (Ping Pong 1/1) », « Zeit: 90 Minuten », « Punkte: 30 ». Barème wie gedruckt: 1. Schreib den passenden Satz unter dem Bild 8 (4x2); 2. Grammatik 8 (4x2); 3. Schreib das unpassende Wort 10 (5x2); 4. Dialogergänzung 4 (2x2). 8+8+10+4 = 30, abschnittsweise geprüft; Items: 4+4+5+2 = 15. Prozentsätze 27+27+33+13 = 100 %. Kein « booklet » gedruckt. BILDER: die vier Bilder für Aufgabe 1 sind als PNG beigefügt und in der images-Map eingetragen (p1de2-hello, p1de2-name, p1de2-cake, p1de2-ball). KEINE SEITENZAHLEN: im Ordner 2026/2027 der Ministeriumsbibliothek gibt es kein deutsches Schülerbuch für diese Klasse; jeder Item zitiert den gedruckten Lehrplan der Spezifikation. Die Lösungen sind von mir.",
        "sections": [
            {
                "title": "1. Schreib den passenden Satz unter dem Bild! (4x2)",
                "marks": 8
            },
            {
                "title": "2. Grammatik - Wähle die richtige Antwort aus! (4x2)",
                "marks": 8
            },
            {
                "title": "3. Schreib das unpassende Wort! (5x2)",
                "marks": 10
            },
            {
                "title": "4. Dialogergänzung - Ergänze den Dialog! (2x2)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 8,
        "estimateMinutes": 115
    },
    {
        "id": "prep-1--italian--spec-paper-2",
        "title": "Italiano (seconda lingua straniera) - Prima classe preparatoria - Primo semestre - prova modello 2 secondo la specifica ministeriale",
        "subject": "اللغة الإيطالية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Italy_Prep_all.pdf",
        "skipped": null,
        "note": "Prova modello 2, non ufficiale, sulla stessa specifica stampata della prova 1 (pagina 3 di Italy_Prep_all.pdf): « Punto totale : 30 », « Durata dell'esame : 1.30 ore »; la riga del libro è « Libro “Finestre sull'Italia” 1 (.................. unità) » con il numero delle unità lasciato vuoto: non l'ho riempito. Barème: 1. Scrittura 8 (4x2); 2. Grammatica 8 (4x2); 3. La parola che non c'entra 10 (5x2); 4. Completare il dialogo 4 (2x2). 8+8+10+4 = 30, controllato; item 4+4+5+2 = 15. Percentuali 27+27+33+13 = 100 %. Nessun « booklet ». IMMAGINI: i quattro PNG del punto 1 sono allegati e registrati nella mappa images (p1it2-hello, p1it2-name, p1it2-cake, p1it2-ball). NESSUNA PAGINA INVENTATA: nel dossier 2026/2027 non c'è il libro di italiano per questa classe; ogni item cita gli obiettivi stampati nella specifica. Le soluzioni sono mie.",
        "sections": [
            {
                "title": "1. Scrittura - Scrivi la frase adatta sotto l'immagine (4x2)",
                "marks": 8
            },
            {
                "title": "2. Grammatica - Scegli la risposta corretta (4x2)",
                "marks": 8
            },
            {
                "title": "3. La parola che non c'entra (5x2)",
                "marks": 10
            },
            {
                "title": "4. Completare il dialogo (2x2)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 8,
        "estimateMinutes": 115
    },
    {
        "id": "prep-1--spanish-2--spec-paper-2",
        "title": "Español (segunda lengua extranjera) - Primer curso preparatorio - Primer semestre - examen modelo 2 según la especificación del ministerio",
        "subject": "اللغة الإسبانية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Spanish_prep_all.pdf",
        "skipped": null,
        "note": "Examen modelo 2, no oficial, sobre la misma especificación impresa que el examen 1 (página 3 de Spanish_prep_all.pdf): « Puntos: 30 puntos (por el examen escrito) », « Tiempo: 90 minutos », « Programa: Ele Actual A1, el alumno estudia 2 lecciones (1-2) ». Baremo: I. 8 (4x2); II. Gramática 8 (4x2); III. Palabra diferente 10 (5x2); IV. Diálogo 4 (2x2). 8+8+10+4 = 30, comprobado sección por sección; ítems 4+4+5+2 = 15. Porcentajes 27+27+33+13 = 100 %. La especificación no imprime «booklet». DIBUJOS: los cuatro PNG de la pregunta I van adjuntos y están registrados en el mapa images (p1sp2-hello, p1sp2-name, p1sp2-cake, p1sp2-ball). SIN PÁGINAS INVENTADAS: en la carpeta 2026/2027 no hay libro de alumno de español para este curso; cada ítem cita los objetivos impresos en la especificación. Las soluciones son mías.",
        "sections": [
            {
                "title": "I. Escribe la frase adecuada debajo del dibujo (4x2)",
                "marks": 8
            },
            {
                "title": "II. Gramática - Elige la respuesta correcta (4x2)",
                "marks": 8
            },
            {
                "title": "III. Escribe la palabra diferente de cada grupo (5x2)",
                "marks": 10
            },
            {
                "title": "IV. Completa el diálogo (2x2)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 8,
        "estimateMinutes": 115
    },
    {
        "id": "prep-2--science--spec-paper-3",
        "title": "العلوم — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "العلوم",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Science_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة العلوم للصف الثاني الإعدادي (ص٨): أربعة أسئلة، كل سؤال جزئيتان؛ (أ) موضوعي مفردتان بدرجة لكل مفردة (٢ درجات)، و(ب) مقالي أربع مفردات بدرجة لكل مفردة (٤ درجات)؛ فالمجموع ٨ جزئيات و٢٤ مفردة و٢٤ درجة، وهي درجة الامتحان التحريري، والزمن ساعتان كما في الجدول. ونوع الأسئلة كما في الجدول: موضوعي ٣٠٪ (٨ درجات) ومقالي ٧٠٪ (١٦ درجة). والمستويات كما في صف المجموع: فهم ١٠ درجات (٤٠٪) وتطبيق ١٠ (٤٠٪) ومستويات عليا ٤ (٢٠٪). والورقة على موضوعات الفصل الأول: الحرارة والطاقة الداخلية، والتغيرات الفيزيائية والكيميائية، وقانون بقاء المادة والمعادلات الموزونة، وانتقال الحرارة، والبناء الضوئي والتنفس الخلوي، وتغيرات سطح الأرض والتربة والماء. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على الموضوعات نفسها.",
        "sections": [
            {
                "title": "السؤال الأول: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثالث: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع: جزئية (أ) موضوعي وجزئية (ب) مقالي (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 8,
        "estimateMinutes": 170
    },
    {
        "id": "prep-2--social-studies--spec-paper-3",
        "title": "الدراسات الاجتماعية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "الدراسات الاجتماعية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Social_studies_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الدراسات الاجتماعية للصف الثاني الإعدادي (ص٥): أربعة أسئلة متنوعة، مجموعها ٣٠ درجة، والزمن ساعتان (نصّت المواصفة على أن زمن امتحان المرحلة الإعدادية للصفوف الثلاثة ساعتان). ونسبة الأسئلة كما في المواصفة: ٣٠٪ موضوعي (اختيار من متعدد) = ٩ درجات، و٧٠٪ مقالي قصير = ٢١ درجة. وتوزيع الوحدات كما في الجدول: الأولى ٦ درجات (٢١٪)، الثانية ١١ (٣٤٪)، الثالثة ٨ (٢٦٪)، الرابعة ٥ (١٩٪). والمستويات كما في صف المجموع: فهم ١١ درجة (٣٥٪)، تطبيق ومهارات ١١ (٣٥٪)، مستويات عليا ٨ (٣٠٪). وموضوعات الورقة على وحدات الفصل الأول: الملامح الطبيعية لقارتي آسيا وأوروبا، والحضارات القديمة في آسيا وعلاقتها بمصر، والنظم البيئية، والحضارات القديمة في أوروبا وعلاقتها بمصر. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على الوحدات نفسها.",
        "sections": [
            {
                "title": "السؤال الأول: الوحدة الأولى — الملامح الطبيعية لقارتي آسيا وأوروبا (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الثاني: الوحدة الثانية — الحضارات القديمة في قارة آسيا وعلاقتها بمصر (١١ درجة)",
                "marks": 11
            },
            {
                "title": "السؤال الثالث: الوحدة الثالثة — النظم البيئية في قارتي آسيا وأوروبا (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: الوحدة الرابعة — الحضارات القديمة في قارة أوروبا وعلاقتها بمصر (٥ درجات)",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 19,
        "marks": 9,
        "estimateMinutes": 115
    },
    {
        "id": "prep-2--math--spec-paper-3",
        "title": "الرياضيات — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "الرياضيات",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة الرياضيات للصف الثاني الإعدادي (ص٧): الورقة مجموعتان؛ الأولى ٩ مفردات اختيار من متعدد بدرجة لكل مفردة (٩ درجات)، والثانية ٨ مفردات مقالية (٢١ درجة: ثلاث مفردات بدرجتين وخمس بثلاث درجات)، والمجموع ١٧ مفردة و٣٠ درجة. والزمن ساعتان كما نصّت الضوابط العامة في المواصفة (ص٢): «زمن الإجابة ساعتان للورقة الامتحانية». وتوزيع المستويات كما في صف المجاميع: الفهم ١٢ درجة (٤٠٪) والتطبيق ١٢ (٤٠٪) وحل المشكلات ٦ (٢٠٪). والورقة تصحح من ٣٠ درجة، ويُلتزم بترتيب المجموعتين كما نصّت المواصفة (الاختيار من متعدد أولًا ثم المقالي). والمحتوى من مقرر الفصل الأول: الأعداد النسبية وغير النسبية والفترات، والتحليل والعامل المشترك، والأسس والجذور، وزوايا المضلع ونظرية فيثاغورس وخواص الأشكال الرباعية، ومقاييس النزعة المركزية. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على الموضوعات نفسها.",
        "sections": [
            {
                "title": "المجموعة الأولى: أسئلة اختيار من متعدد (٩ مفردات — ٩ درجات)",
                "marks": 9
            },
            {
                "title": "المجموعة الثانية: أسئلة مقالية (٨ مفردات — ٢١ درجة)",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 9,
        "estimateMinutes": 95
    },
    {
        "id": "prep-2--agricultural-skills--spec-paper-3",
        "title": "مهارات الزراعة وريادة الأعمال — الصف الثاني الإعدادي — ورقة تدريبية على محاور المقرر (نموذج ٣)",
        "subject": "مهارات الزراعة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Agricultural_Skills_prep_all.pdf",
        "skipped": null,
        "note": "المواصفة المطبوعة لهذه المادة لا تحتوي جدول توزيع أسئلة كباقي المواد؛ الذي فيها: امتحان عملي للصفين الأول والثاني الإعدادي بـ٣٠ درجة (ص٢)، وزمن الإجابة ساعة واحدة للامتحان العملي (ص٢، البند ٢ من نظام الامتحان)، وجدول محاور منهج الصف الثاني الإعدادي (ص٣) بمجالَي نباتات الزينة والمشاتل الإنتاجية، والألبان. فالورقة تدريبية على المجالين بدرجة ٣٠ موزعة ١٨ + ١٢ كما في الورقتين السابقتين، ولا تدّعي توزيعًا رسميًّا للمستويات (لم يرد في المواصفة توزيع مستويات لهذه المادة). والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على المجالين نفسيهما.",
        "sections": [
            {
                "title": "القسم الأول: مجال نباتات الزينة والمشاتل الإنتاجية (١٨ درجة)",
                "marks": 18
            },
            {
                "title": "القسم الثاني: مجال الألبان (١٢ درجة)",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 10,
        "estimateMinutes": 60
    },
    {
        "id": "prep-1--french-2--spec-paper-1",
        "title": "اللغة الفرنسية (لغة ثانية) - الصف الأول الإعدادي - الفصل الدراسي الأول - نموذج ورقة ١ حسب مواصفة الوزارة",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle, non émise par le ministère. Le tableau de spécification de la 1ère année préparatoire / 2ème langue étrangère (page 4 de French_2_Prep_all.pdf) imprime : Total 30, Durée 1h30, manuel « Ensemble » (deuxième langue étrangère, apprenant le français), et « L'apprenant répond dans la feuille de l'examen ». I. Compréhension 12 : un document non vu de 40 à 50 mots ; 1-A) deux questions fermées Oui/Non (2x1=2) ; 1-B) deux questions avec les mots interrogatifs déjà acquis (2x1=2) ; 2) quatre phrases à compléter avec des mots du même bagage linguistique, deux mots pour chaque phrase (4x2=8). II. Exercices de langue 12 : A) quatre Q.C.M. à quatre choix sur les notions grammaticales (4x2=8) ; B) deux questions sur la conjugaison des verbes au temps convenable (2x2=4). III. Expression 6 : trois phrases à compléter (3x2=6). 12+12+6 = 30, exactement le total imprimé. Nombre d'items : 17. Le tableau de cette page ne mentionne pas le mot « بوكليت » ; il imprime seulement que l'apprenant répond sur la feuille de l'examen (la page de la 3ème année préparatoire, elle, demande le format بوكليت). Le document (49 mots) est écrit pour cette épreuve, comme le tableau le demande (document non vu en rapport avec le contenu linguistique du manuel). Les corrigés sont les miens.",
        "sections": [
            {
                "title": "I. Compréhension",
                "marks": 12
            },
            {
                "title": "II. Exercices de langue",
                "marks": 12
            },
            {
                "title": "III. Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 8,
        "estimateMinutes": 135
    },
    {
        "id": "prep-2--art-education--spec-paper-3",
        "title": "التربية الفنية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "التربية الفنية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Art_Education_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التربية الفنية المطبوع للصفين الأول والثاني الإعدادي (ص٥): خمسة أسئلة — الثقافة الفنية ٨ درجات (أربع جزئيات لكل منها درجتان)، والتعبير الفني ١٠ درجات، والتصميم الفني ٦ درجات، والتذوق الفني ٦ درجات (ثلاث جزئيات)، والأشغال الفنية ٦ درجات؛ والمجموع ٣٦ درجة. والزمن ١٢٠ دقيقة بنصّ المواصفة (ص٢): «زمن الإجابة ساعتان طبقاً للقرار الوزارى ٣٧٧ بتاريخ ١٠/١٠/٢٠١٧». والورقة على محاور منهج الصف الثاني الإعدادي في الفصل الأول، ولم يُذكر توزيع رسمي للمستويات في الجدول فلم يُدَّعَ. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على المحاور نفسها.",
        "sections": [
            {
                "title": "السؤال الأول (إجباري): الثقافة الفنية — أربع جزئيات اختيار من متعدد (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني (إجباري): التعبير الفني (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثالث (اختياري): التصميم الفني (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الرابع (اختياري): التذوق الفني — ثلاث جزئيات اختيار من متعدد (٦ درجات)",
                "marks": 6
            },
            {
                "title": "السؤال الخامس (اختياري): الأشغال الفنية (٦ درجات)",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 14,
        "estimateMinutes": 40
    },
    {
        "id": "prep-2--family-management--spec-paper-3",
        "title": "مهارات إدارة الأسرة وريادة الأعمال — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "مهارات إدارة الأسرة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Family_managment_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التقييم العملي لمادة مهارات إدارة الأسرة وريادة الأعمال للصفين الأول والثاني الإعدادي (ص٨): سؤال واحد إجباري عملي مكوَّن من جزئين — الجزء الأول سؤال نظري مرتبط بالشق العملي ٥ درجات، والجزء الثاني للتطبيق العملي ٢٥ درجة؛ والمجموع ٣٠ درجة. والزمن ٦٠ دقيقة كما في جدول التقييم العملي (ص٤): «زمن التقييم العملي … ساعة». والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على المحاور نفسها.",
        "sections": [
            {
                "title": "الجزء الأول: سؤال نظري مرتبط بالشق العملي (٥ درجات)",
                "marks": 5
            },
            {
                "title": "الجزء الثاني: التطبيق العملي (٢٥ درجة)",
                "marks": 25
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 8,
        "marks": 5,
        "estimateMinutes": 40
    },
    {
        "id": "prep-2--music--spec-paper-3",
        "title": "التربية الموسيقية — الصف الثاني الإعدادي — ورقة تدريبية على مهارات المقرر (نموذج ٣)",
        "subject": "التربية الموسيقية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Music_edu_prep_all.pdf",
        "skipped": null,
        "note": "مواصفة التربية الموسيقية للصفين الأول والثاني الإعدادي (ص٦): الجدول المشترك مجموعه ٤٠ درجة على ثلاثة أسئلة ١٠+١٥+١٥، وأُعيد بناء الورقة على ٣٠ درجة بقرار المالك — كما أُعيد بناء ورقة أولى إعدادي — فهي ثلاثة أسئلة × ١٠ درجات، ٥ مفردات موضوعية بدرجة + ٥ أسئلة أداء بخمس درجات. وامتحان المادة شفوي وعملي، ومفيش زمن مطبوع في المواصفة فتُرك الحقل غائبًا. والمحتوى على أساسيات النظرية الموسيقية العامة وعلى مهارات الأداء (العزف، الإيقاع، الصولفيج، الغناء، التمرين الحركي) من غير اختراع أسماء دروس. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على المهارات نفسها.",
        "sections": [
            {
                "title": "السؤال الأول: أ. التذوق والتاريخ الموسيقي (شفوي) ٥ درجات + ب. العزف ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: تمرين إيقاعي ٥ درجات + تمرين صولفائي ٥ درجات",
                "marks": 10
            },
            {
                "title": "السؤال الثالث: غناء سلم أو نشيد ٥ درجات + أداء تمرين حركي ٥ درجات",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 10,
        "marks": 5,
        "estimateMinutes": 60
    },
    {
        "id": "prep-2--arabic--spec-paper-3",
        "title": "اللغة العربية — الصف الثاني الإعدادي — ورقة على جدول المواصفات الرسمي (نموذج ٣)",
        "subject": "اللغة العربية",
        "year": "prep-2",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_prep_all.pdf",
        "skipped": null,
        "note": "الدرجة الكلية ٦٠ تُقسم على ٢ لتصبح ٣٠، والزمن ساعتان ونصف، والفصل الدراسي الأول ٢٠٢٦/٢٠٢٧. جدول المواصفة الرسمي (ص٨): ٣١ سؤالًا — ١٨ سؤالًا موضوعيًا (١٨ درجة = ٣٠٪) و١٣ سؤالًا مقاليًا (٤٢ درجة = ٧٠٪). وفي الجدول صفَّان للمستويات: صف الدرجات في رأس الجدول (تذكر ٧ · فهم ١٢ · تطبيق ٢٨ · مستويات عليا ١٣ = ٦٠ درجة، ١١٪/٢٠٪/٤٧٪/٢٢٪)، وصف عدد الأسئلة في أسفل الجدول (٧ · ١٠ · ٩ · ٤ ومجموعه ٣٠)؛ والورقة تطابق صف الدرجات بالحرف (٧/١٢/٢٨/١٣)، وعدد أسئلتها ٣١ كما في عمود الأسئلة، فلا يبقى فرق في الدرجات ولا في عدد الأسئلة، وإنما صف الأسئلة في الجدول نفسه لا يجمع لهذه الأرقام. والأقسام ودرجاتها كما في الجدول: الاستماع ٤ · الإملاء ١٠ · القراءة نص (١) ٨ · تابع القراءة نص (٢) ١٠ · النصوص الشعرية ٤ · النحو ١٢ · الخط ٤ · التعبير ٨. ونص الاستماع ونص الإملاء ونصّا القراءة وقطعة النحو من إعداد الورقة على موضوعات المنهج، لأن المواصفة تحدد عدد الأسطر لا النصوص نفسها. أما النصوص الشعرية فمن كتاب الطالب: بيت من قصيدة «مصر التي في خاطري» لأحمد رامي (ص٤٥-٤٦)، وقائله أحمد رامي كما في بطاقة الشاعر المطبوعة في الكتاب، والبيت مطبوع في نص السؤال حتى تقف الورقة بنفسها.",
        "sections": [
            {
                "title": "الاستماع — ٤ درجات",
                "marks": 4
            },
            {
                "title": "الإملاء — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "القراءة (نص ١) — ٨ درجات",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص ٢) — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "النصوص الشعرية — ٤ درجات",
                "marks": 4
            },
            {
                "title": "النحو — ١٢ درجة",
                "marks": 12
            },
            {
                "title": "الخط — ٤ درجات",
                "marks": 4
            },
            {
                "title": "التعبير — ٨ درجات",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 31,
        "marks": 18,
        "estimateMinutes": 155
    },
    {
        "id": "prep-1--french-2--spec-paper-2",
        "title": "اللغة الفرنسية (لغة ثانية) - الصف الأول الإعدادي - الفصل الدراسي الأول - نموذج ورقة ٢ حسب مواصفة الوزارة",
        "subject": "اللغة الفرنسية (لغة ثانية)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_2_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non émise par le ministère, sur le même tableau que l'épreuve 1. Le tableau de spécification de la 1ère année préparatoire / 2ème langue étrangère (page 4 de French_2_Prep_all.pdf) imprime : Total 30, Durée 1h30, manuel « Ensemble » (deuxième langue étrangère, apprenant le français), et « L'apprenant répond dans la feuille de l'examen ». I. Compréhension 12 : un document non vu de 40 à 50 mots ; 1-A) deux questions fermées Oui/Non (2x1=2) ; 1-B) deux questions avec les mots interrogatifs déjà acquis (2x1=2) ; 2) quatre phrases à compléter avec des mots du même bagage linguistique, deux mots pour chaque phrase (4x2=8). II. Exercices de langue 12 : A) quatre Q.C.M. à quatre choix sur les notions grammaticales (4x2=8) ; B) deux questions sur la conjugaison des verbes au temps convenable (2x2=4). III. Expression 6 : trois phrases à compléter (3x2=6). 12+12+6 = 30, exactement le total imprimé. Nombre d'items : 17. Cette page du tableau ne mentionne pas le format « بوكليت » ; elle imprime seulement que l'apprenant répond sur la feuille de l'examen. Le document (49 mots) est écrit pour cette épreuve. Les corrigés sont les miens.",
        "sections": [
            {
                "title": "I. Compréhension",
                "marks": 12
            },
            {
                "title": "II. Exercices de langue",
                "marks": 12
            },
            {
                "title": "III. Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 8,
        "estimateMinutes": 135
    },
    {
        "id": "prep-1--french-1--spec-paper-1",
        "title": "اللغة الفرنسية (لغة أولى) - الصف الأول الإعدادي - الفصل الدراسي الأول - نموذج ورقة ١ حسب مواصفة الوزارة",
        "subject": "اللغة الفرنسية (لغة أولى)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle 1, non émise par le ministère. Le tableau de spécification de la 1ère année préparatoire / 1ère langue étrangère (page 4 de French_1_Prep_all.pdf) imprime : « Première année préparatoire / Durée : 2h. / Première langue (Pourquoi pas ! 1) », Total 30. I. Compréhension 12 : un document non vu de 90 à 100 mots ; A) quatre questions ouvertes (4x2=8) ; B) quatre Q.C.M. à quatre choix, deux synonymes et deux antonymes (4x1=4). II. Exercices de langue 12 : A) cinq Q.C.M. sur les notions grammaticales (5x1=5) ; B) quatre questions « faire comme indiqué entre parenthèses » (4x1=4) ; C) trois questions sur la conjugaison des verbes au temps convenable (3x1=3). III. Expression 6 : A) construire deux phrases à l'aide des deux expressions données (2x1=2) ; B) deux sujets en français à choisir un (4). 12+12+6 = 30, exactement le total imprimé. Nombre d'items : 23. Cette page du tableau ne mentionne pas le format « بوكليت ». Le document (93 mots) est écrit pour cette épreuve, comme le tableau le demande (document non vu en rapport avec le contenu linguistique du manuel). Les corrigés sont les miens.",
        "sections": [
            {
                "title": "I. Compréhension",
                "marks": 12
            },
            {
                "title": "II. Exercices de langue",
                "marks": 12
            },
            {
                "title": "III. Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 9,
        "estimateMinutes": 155
    },
    {
        "id": "prep-1--french-1--spec-paper-2",
        "title": "اللغة الفرنسية (لغة أولى) - الصف الأول الإعدادي - الفصل الدراسي الأول - نموذج ورقة ٢ حسب مواصفة الوزارة",
        "subject": "اللغة الفرنسية (لغة أولى)",
        "year": "prep-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/French_1_Prep_all.pdf",
        "skipped": null,
        "note": "Épreuve modèle 2, non émise par le ministère. Le tableau de spécification de la 1ère année préparatoire / 1ère langue étrangère (page 4 de French_1_Prep_all.pdf) imprime : « Première année préparatoire / Durée : 2h. / Première langue (Pourquoi pas ! 1) », Total 30. I. Compréhension 12 : un document non vu de 90 à 100 mots ; A) quatre questions ouvertes (4x2=8) ; B) quatre Q.C.M. à quatre choix, deux synonymes et deux antonymes (4x1=4). II. Exercices de langue 12 : A) cinq Q.C.M. sur les notions grammaticales (5x1=5) ; B) quatre questions « faire comme indiqué entre parenthèses » (4x1=4) ; C) trois questions sur la conjugaison des verbes au temps convenable (3x1=3). III. Expression 6 : A) construire deux phrases à l'aide des deux expressions données (2x1=2) ; B) deux sujets en français à choisir un (4). 12+12+6 = 30, exactement le total imprimé. Nombre d'items : 23. Cette page du tableau ne mentionne pas le format « بوكليت ». Le document (95 mots) est écrit pour cette épreuve, comme le tableau le demande (document non vu en rapport avec le contenu linguistique du manuel). Les corrigés sont les miens.",
        "sections": [
            {
                "title": "I. Compréhension",
                "marks": 12
            },
            {
                "title": "II. Exercices de langue",
                "marks": 12
            },
            {
                "title": "III. Expression",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 9,
        "estimateMinutes": 155
    },
    {
        "id": "prep-2--industry-skills--spec-paper-2",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الثاني الإعدادي — ورقة على محاور المقرر (نموذج ٢)",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل على صورة ورقة أولى إعدادي وورقة تانية إعدادي الأولى للمادة: ٤٠ مفردة بعشرين درجة (نصف درجة لكل مفردة)، موزعة على وحدتَي الفصل الأول — الوحدة الأولى (مهارات الحفر على الخشب ومهارات الأركت): ٦ مفردات موضوعية بـ٣ درجات و١٤ مفردة عملية بـ٧ درجات، والوحدة الثانية (مهارات تكنولوجيا الأعمال الصحية): ٦ موضوعية بـ٣ و١٤ عملية بـ٧. ومواصفة المادة المطبوعة لا تحتوي جدول توزيع للمستويات ولا زمنًا مطبوعًا للامتحان النظري، فلم يُدَّعَ أي منهما. والأسئلة جديدة ومختلفة عن أسئلة الورقة الأولى على الوحدتين نفسيهما.",
        "sections": [
            {
                "title": "الوحدة الأولى: مهارات الحفر على الخشب ومهارات الأركت — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الأولى: مهارات الحفر على الخشب ومهارات الأركت — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثانية: مهارات تكنولوجيا الأعمال الصحية — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الثانية: مهارات تكنولوجيا الأعمال الصحية — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-2--industry-skills--spec-paper-3",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الثاني الإعدادي — ورقة على محاور المقرر (نموذج ٣)",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-2",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل على صورة أوراق المادة السابقة: ٤٠ مفردة بعشرين درجة (نصف درجة لكل مفردة)، موزعة على وحدتَي الفصل الأول — الوحدة الأولى (مهارات الحفر على الخشب ومهارات الأركت): ٦ مفردات موضوعية بـ٣ درجات و١٤ مفردة عملية بـ٧ درجات، والوحدة الثانية (مهارات تكنولوجيا الأعمال الصحية): ٦ موضوعية بـ٣ و١٤ عملية بـ٧. ومواصفة المادة المطبوعة لا تحتوي جدول توزيع للمستويات ولا زمنًا مطبوعًا للامتحان النظري، فلم يُدَّعَ أي منهما. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على الوحدتين نفسيهما.",
        "sections": [
            {
                "title": "الوحدة الأولى: مهارات الحفر على الخشب ومهارات الأركت — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الأولى: مهارات الحفر على الخشب ومهارات الأركت — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثانية: مهارات تكنولوجيا الأعمال الصحية — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الثانية: مهارات تكنولوجيا الأعمال الصحية — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--industry-skills--spec-paper-2",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الأول الإعدادي — ورقة على محاور المقرر (نموذج ٢)",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من «الجدول العملي» في مواصفة مهارات الصناعة وريادة الأعمال للصف الأول الإعدادي (ص٤): ٤٠ مفردة بإجمالي ٢٠ درجة، كل مفردة بنصف درجة، منها ١٢ مفردة موضوعية (٦ درجات) و٢٨ مفردة عملية (١٤ درجة)، ولكل وحدة ٢٠ مفردة بـ١٠ درجات (٦ موضوعية و١٤ عملية). والمستويات كما في صف المجاميع: تذكر ٢ (١٠٪)، فهم ٤ (٢٠٪)، تطبيق ٦ (٣٠٪)، مستويات عليا ٨ (٤٠٪). والزمن غير مذكور في الجدول ولا في نظام الامتحان، فلم يُكتب. ومحتوى الورقة على وحدتَي الفصل الأول: الأخشاب الطبيعية في البيئات المختلفة، والوعي المائي وترشيد استهلاك المياه. والأسئلة جديدة ومختلفة عن أسئلة الورقة الأولى على الوحدتين نفسيهما.",
        "sections": [
            {
                "title": "الوحدة الأولى: الأخشاب الطبيعية في البيئات المختلفة — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الأولى: الأخشاب الطبيعية في البيئات المختلفة — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثانية: الوعي المائي وترشيد استهلاك المياه — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الثانية: الوعي المائي وترشيد استهلاك المياه — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "prep-1--industry-skills--spec-paper-3",
        "title": "مهارات الصناعة وريادة الأعمال — الصف الأول الإعدادي — ورقة على محاور المقرر (نموذج ٣)",
        "subject": "مهارات الصناعة وريادة الأعمال",
        "year": "prep-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Industry_skills_prep_all.pdf",
        "skipped": null,
        "note": "الهيكل منقول من «الجدول العملي» في مواصفة مهارات الصناعة وريادة الأعمال للصف الأول الإعدادي (ص٤): ٤٠ مفردة بإجمالي ٢٠ درجة، كل مفردة بنصف درجة، منها ١٢ مفردة موضوعية (٦ درجات) و٢٨ مفردة عملية (١٤ درجة)، ولكل وحدة ٢٠ مفردة بـ١٠ درجات (٦ موضوعية و١٤ عملية). والمستويات كما في صف المجاميع: تذكر ٢ (١٠٪)، فهم ٤ (٢٠٪)، تطبيق ٦ (٣٠٪)، مستويات عليا ٨ (٤٠٪). والزمن غير مذكور في الجدول ولا في نظام الامتحان، فلم يُكتب. ومحتوى الورقة على وحدتَي الفصل الأول: الأخشاب الطبيعية في البيئات المختلفة، والوعي المائي وترشيد استهلاك المياه. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على الوحدتين نفسيهما.",
        "sections": [
            {
                "title": "الوحدة الأولى: الأخشاب الطبيعية في البيئات المختلفة — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الأولى: الأخشاب الطبيعية في البيئات المختلفة — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثانية: الوعي المائي وترشيد استهلاك المياه — أسئلة موضوعية (٦ مفردات — ٣ درجات)",
                "marks": 3
            },
            {
                "title": "الوحدة الثانية: الوعي المائي وترشيد استهلاك المياه — أسئلة عملية (١٤ مفردة — ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 6,
        "estimateMinutes": 180
    },
    {
        "id": "sec-1--christian-education--spec-paper-3",
        "title": "التربية الدينية المسيحية — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة التربية الدينية المسيحية للصف الأول الثانوي (Christian_sec_1_2.pdf): ٢١ جزئية في أربعة أسئلة مجموعها ٣٠ درجة، والزمن ساعة ونصف. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين للمادة: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية: أسفار العهد الجديد ومعنى الإنجيل، ووصية المحبة ومثل الخمر الجديدة، وأسرار الميرون والمعمودية وعقيدة القيامة، والصلاة الربانية وآدابها، ويوم الخمسين والرسول بولس ومعنى الكنيسة. تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: نصوص من الكتاب المقدس وأقوال الآباء — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: العقيدة والعبادة — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: العقيدة والعبادة — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: العقيدة وتاريخ الكنيسة — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-1--philosophy-logic--spec-paper-3",
        "title": "الفلسفة والمنطق — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الفلسفة والمنطق",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/philosophy_sec_1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الورقة الامتحانية في ملف philosophy_sec_1.pdf: ٢١ جزئية في أربعة أسئلة مجموعها ٣٠ درجة، والزمن ساعة ونصف (منها ١٥ دقيقة لقراءة الورقة ومراجعتها). السؤال الأول: ثماني جزئيات اختيار من متعدد بدرجة لكل جزئية (٨ درجات) على الوحدة الأولى «الفلسفة»، والثاني: ثلاث جزئيات مقال قصير (٧ درجات). والثالث: سبع جزئيات اختيار من متعدد (٧ درجات) على الوحدة الثانية «المنطق»، والرابع: ثلاث جزئيات مقال قصير (٨ درجات). وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٥ · تطبيق ١٢ · مستويات عليا ٣. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية على الوحدتين نفسيهما.",
        "sections": [
            {
                "title": "السؤال الأول: الوحدة الأولى (الفلسفة) — اختيار من متعدد، ثماني جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الثاني: الوحدة الأولى (الفلسفة) — مقال قصير، ثلاث جزئيات (٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الثالث: الوحدة الثانية (المنطق) — اختيار من متعدد، سبع جزئيات (٧ درجات)",
                "marks": 7
            },
            {
                "title": "السؤال الرابع: الوحدة الثانية (المنطق) — مقال قصير، ثلاث جزئيات (٨ درجات)",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--integrated-science--spec-paper-3",
        "title": "العلوم المتكاملة — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "العلوم المتكاملة",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Integrated_science_sec_1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة العلوم المتكاملة للصف الأول الثانوي (Integrated_science_sec_1.pdf): ١٥ بندًا في وحدتين، الوحدة الأولى (النظام البيئي المائي) ١٧ درجة والثانية (الغلاف الجوي) ١٣ درجة، والمجموع ٣٠ درجة، والزمن ١٢٠ دقيقة. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٥ · تطبيق ١٢ · مستويات عليا ٣. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية: خصائص الماء ودورة الماء والأكسجين الذائب ومعالجة المياه وحماية النظام المائي، وتركيب الغلاف الجوي وطبقاته والعلاقة بين الحرارة والضغط وحركة الهواء وتلوث الهواء.",
        "sections": [
            {
                "title": "الوحدة الأولى: النظام البيئي المائي — ١٧ درجة",
                "marks": 17
            },
            {
                "title": "الوحدة الثانية: الغلاف الجوي — ١٣ درجة",
                "marks": 13
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 15,
        "estimateMinutes": 65
    },
    {
        "id": "sec-1--pure-math--spec-paper-3",
        "title": "الرياضيات البحتة — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الرياضيات",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الرياضيات للصف الأول الثانوي (Math_sec_1_2.pdf): ٢١ سؤالًا مجموعها ٣٠ درجة، والزمن ١٨٠ دقيقة. الوحدة الأولى (الجبر والعلاقات والدوال) ٩ درجات في ستة أسئلة، والوحدة الرابعة (حساب المثلثات) ٦ درجات في أربعة أسئلة، والوحدة الثانية (التشابه) ٧ درجات في ستة أسئلة، والوحدة الثالثة (نظريات التناسب في المثلث) ٨ درجات في خمسة أسئلة. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٢ · تطبيق ١٢ · حل مشكلات ٦. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية.",
        "sections": [
            {
                "title": "الوحدة الأولى: الجبر والعلاقات والدوال — ستة أسئلة (٩ درجات)",
                "marks": 9
            },
            {
                "title": "الوحدة الرابعة: حساب المثلثات — أربعة أسئلة (٦ درجات)",
                "marks": 6
            },
            {
                "title": "الوحدة الثانية: التشابه — ستة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "الوحدة الثالثة: نظريات التناسب في المثلث — خمسة أسئلة (٨ درجات)",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-1--history--spec-paper-3",
        "title": "التاريخ — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "التاريخ",
        "year": "sec-1",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/History_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التاريخ للصف الأول الثانوي (History_sec_1_2.pdf): ١٥ سؤالًا مجموعها ٣٠ درجة، الوحدة الأولى (مدخل لدراسة حضارة مصر والعالم القديم) ٨ درجات في أربعة أسئلة، والوحدة الثانية (حضارة مصر القديمة الفرعونية) ٢٢ درجة في أحد عشر سؤالًا. والزمن غير مذكور في جدول المواصفات فلم يُدرج في الورقة. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٥ · تطبيق ١٢ · عليا ٣. والأسئلة جديدة: عوامل قيام الحضارة ومفهومها وأثر الموقع والنيل، والعصور الحجرية وتوحيد القطرين والعمارة والأهرامات وبداية الدولة الحديثة وفك الرموز ووظائف المعبد والطب.",
        "sections": [
            {
                "title": "الوحدة الأولى: مدخل لدراسة حضارة مصر والعالم القديم — أربعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الوحدة الثانية: حضارة مصر القديمة الفرعونية — أحد عشر سؤالًا (٢٢ درجة)",
                "marks": 22
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 15,
        "estimateMinutes": 65
    },
    {
        "id": "sec-1--islamic-education--spec-paper-3",
        "title": "التربية الدينية الإسلامية — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفة التربية الدينية الإسلامية للصف الأول الثانوي (Islamic_sec_1_2.pdf): ٢١ جزئية في أربعة أسئلة مجموعها ٣٠ درجة، والزمن ساعة ونصف. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين للمادة: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية: سورة الإخلاص وأدلة وجود الله، وأحاديث النيات والنصيحة والغش وكف الأذى، والطهارة الحسية وخصال الفطرة وترشيد الماء في الوضوء، ودروس من السيرة (التنظيم، الرفق، العدل، العفو). تحتاج مراجعة مدرّس المادة قبل الاستخدام.",
        "sections": [
            {
                "title": "السؤال الأول: القرآن الكريم — سبع جزئيات (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: الحديث الشريف — خمس جزئيات (٩ درجات)",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: التهذيب والبحوث — خمس جزئيات (٨ درجات)",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: السيرة النبوية — أربع جزئيات (٣ درجات)",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 100
    },
    {
        "id": "sec-1--arabic--spec-paper-3",
        "title": "اللغة العربية — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "اللغة العربية",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات اللغة العربية للصف الأول الثانوي (Arabic_sec_1_2.pdf): ٤٠ سؤالًا في ثمانية أسئلة كبرى مجموعها ٦٠ درجة، والزمن ١٨٠ دقيقة. القراءة: النص المعلوماتي ٨ درجات (٦ أسئلة)، والنص الأدبي ٧ درجات (٥ أسئلة)، والنص الشعري ٧ درجات (٦ أسئلة)، والنص النثري ٨ درجات (٧ أسئلة)، والأدب ٣ درجات (٣ أسئلة)، والبلاغة ٧ درجات (٤ أسئلة)، والنحو ١٠ درجات (٧ أسئلة)، والتعبير الوظيفي والإبداعي ١٠ درجات (سؤالان). وتوزيع المستويات بالدرجات: فهم ٢٨ · تطبيق ٢٠ · عليا ١٢. وكل نص يُسأل عنه مطبوع داخل الورقة: النص المعلوماتي في السؤال ١، والنص الأدبي في السؤال ٧، والنص النثري في السؤال ١٨، والبيتان الشعريان في السؤال ١٢ (من قصيدة «ذكرى المولد» لأحمد شوقي، والشوقيات).",
        "sections": [
            {
                "title": "القراءة: النص المعلوماتي — ستة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "تابع القراءة: النص الأدبي — خمسة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص: النص الشعري — ستة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص: النص النثري — سبعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "الأدب — ثلاثة أسئلة (٣ درجات)",
                "marks": 3
            },
            {
                "title": "البلاغة — أربعة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "النحو — سبعة أسئلة (١٠ درجات)",
                "marks": 10
            },
            {
                "title": "التعبير: الوظيفي والإبداعي — سؤالان (١٠ درجات)",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 27,
        "estimateMinutes": 180
    },
    {
        "id": "sec-1--programming-ai--spec-paper-3",
        "title": "البرمجة والذكاء الاصطناعي — الصف الأول الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "البرمجة والذكاء الاصطناعي",
        "year": "sec-1",
        "kind": "ours",
        "minutes": 60,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Ai_program_sec_1.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات البرمجة والذكاء الاصطناعي للصف الأول الثانوي (Ai_program_sec_1.pdf): ٣٠ سؤالًا في أربعة محاور مجموعها ٣٠ درجة، والزمن ٦٠ دقيقة. المحور الأول (المعلومات والقوانين والحقوق) ٨ درجات في ستة أسئلة، والثاني (أمن المعلومات) ٧ درجات في تسعة أسئلة، والثالث (التناظري والرقمي) ٨ درجات في تسعة أسئلة، والرابع (مكونات الكمبيوتر) ٧ درجات في ستة أسئلة. وتوزيع المستويات بالدرجات: تذكر ٣ · فهم ٧٫٥ · تطبيق ٩ · حل مشكلات ١٠٫٥. والأسئلة جديدة: خصائص المعلومات والتراخيص والخصوصية، وحصان طروادة والدودة والتصيد والتشفير وكلمات المرور، والتحويل بين الأنظمة العددية والتكميم وحساب أحجام الملفات، والذاكرة ROM وسرعة المعالج ودورة الجلب والتنفيذ والبوابات المنطقية.",
        "sections": [
            {
                "title": "المحور الأول: ما هي المعلومات؟ والقوانين والحقوق في مجتمع المعلومات — ستة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "المحور الثاني: التهديدات والتدابير المضادة في أمن المعلومات — تسعة أسئلة (٧ درجات)",
                "marks": 7
            },
            {
                "title": "المحور الثالث: التناظري والرقمي — تسعة أسئلة (٨ درجات)",
                "marks": 8
            },
            {
                "title": "المحور الرابع: مكونات الكمبيوتر — ستة أسئلة (٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 30,
        "marks": 15,
        "estimateMinutes": 140
    },
    {
        "id": "sec-2--applied-math--spec-paper-3",
        "title": "تطبيقات الرياضيات — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "تطبيقات الرياضيات",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الرياضيات للصف الثاني الثانوي (Math_sec_1_2.pdf): ٢١ سؤالًا مجموعها ٣٠ درجة، والزمن ١٨٠ دقيقة. الاستاتيكا ١٨ درجة في ١٣ سؤالًا، والهندسة والقياس ١٢ درجة في ٨ أسئلة. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٢ · تطبيق ١٢ · مستويات عليا ٦. والأسئلة جديدة ومختلفة عن أسئلة الورقتين الأولى والثانية: محصلة القوتين المتضادتين والمتوازيتين، وتحليل القوة، والعزم والازدواج والاحتكاك، والاتزان على مستوى مائل، ومساحات القطاع وسطح الكرة وحجم الأسطوانة وقانوني المساحة وجيب التمام.",
        "sections": [
            {
                "title": "الاستاتيكا — ١٨ درجة",
                "marks": 18
            },
            {
                "title": "الهندسة والقياس — ١٢ درجة",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--chemistry--spec-paper-3",
        "title": "الكيمياء — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الكيمياء",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/exampaperspecs/110.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الكيمياء للصف الثاني الثانوي: ١٩ سؤالًا مجموعها ٢٤ درجة، والزمن ١٢٠ دقيقة. الحساب الكيميائي ٨ درجات في سبعة أسئلة، وبنية الذرة ٨ درجات في ستة أسئلة، والجدول الدوري وتصنيف العناصر ٨ درجات في ستة أسئلة. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٠ · تطبيق ١٠ · مستويات عليا ٤. والأسئلة جديدة: عدد أفوجادرو وحساب الكتل وعدد المولات والجزيئات والمردود المئوي، وأعداد الكم وسعة المستويات الفرعية والتوزيع الإلكتروني وترتيب ملء المستويات، وتسمية المجموعات وعدد الدورات وأنصاف الأقطار الأيونية وتحديد موقع العنصر.",
        "sections": [
            {
                "title": "الباب الأول: الحساب الكيميائي",
                "marks": 8
            },
            {
                "title": "الباب الثاني: بنية الذرة",
                "marks": 8
            },
            {
                "title": "الباب الثالث: الجدول الدوري وتصنيف العناصر",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 19,
        "marks": 13,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--physics--spec-paper-3",
        "title": "الفيزياء — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الفيزياء",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Physics_sec_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الفيزياء للصف الثاني الثانوي (Physics_sec_2.pdf): ١٨ سؤالًا مجموعها ٢٤ درجة، والزمن ١٢٠ دقيقة. الفصل الأول (القياس الفيزيائي) درجتان، والثاني (الحركة في خط مستقيم) ٤ درجات، والثالث (القوة والحركة) درجتان، والرابع (خواص الموائع المتحركة) ٤ درجات، والخامس (خواص الموائع الساكنة) ٦ درجات، والسادس (قوانين الغازات) ٦ درجات. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٠ · تطبيق ١٠ · مستويات عليا ٤. والأسئلة جديدة: الوحدات والأرقام المعنوية، وتعريف العجلة وحسابها ومعادلات الحركة، وقانون نيوتن الثالث وحركة السرعة الثابتة، وبرنولي والاستمرارية، ومبدأ باسكال والضغط عند عمق والطفو، وقانون الغاز العام وأفوجادرو وبويل.",
        "sections": [
            {
                "title": "الفصل الأول: القياس الفيزيائي",
                "marks": 2
            },
            {
                "title": "الفصل الثاني: الحركة في خط مستقيم",
                "marks": 4
            },
            {
                "title": "الفصل الثالث: القوة والحركة",
                "marks": 2
            },
            {
                "title": "الفصل الرابع: خواص الموائع المتحركة",
                "marks": 4
            },
            {
                "title": "الفصل الخامس: خواص الموائع الساكنة",
                "marks": 6
            },
            {
                "title": "الفصل السادس: قوانين الغازات",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 12,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--pure-math--spec-paper-3",
        "title": "الرياضيات البحتة — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الرياضيات البحتة",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Math_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات الرياضيات للصف الثاني الثانوي (Math_sec_1_2.pdf): ٢١ سؤالًا مجموعها ٣٠ درجة، والزمن ١٨٠ دقيقة. الدوال الحقيقية ٩ درجات في ستة أسئلة، والأسس واللوغاريتمات ٦ درجات في خمسة أسئلة، والنهايات ١٠ درجات في سبعة أسئلة، وحساب المثلثات ٥ درجات في ثلاثة أسئلة. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٢ · تطبيق ١٢ · مستويات عليا ٦. والأسئلة جديدة: مجال الدوال الكسرية والزوجية والفردية والمدى وتركيب الدوال، وخواص اللوغاريتمات وقوانين الأسس والمعادلات الأسية، والنهايات بالتعويض والتحليل والضرب في المرافق والنهايات عند اللانهاية، وقانون الجيب وقانون جيب التمام.",
        "sections": [
            {
                "title": "الدوال الحقيقية — ٩ درجات",
                "marks": 9
            },
            {
                "title": "الأسس واللوغاريتمات — ٦ درجات",
                "marks": 6
            },
            {
                "title": "النهايات — ١٠ درجات",
                "marks": 10
            },
            {
                "title": "حساب المثلثات — ٥ درجات",
                "marks": 5
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 15,
        "estimateMinutes": 85
    },
    {
        "id": "sec-2--arabic--spec-paper-3",
        "title": "اللغة العربية — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "اللغة العربية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات اللغة العربية للصف الثاني الثانوي (Arabic_sec_1_2.pdf): ٤٠ سؤالًا في تسعة أسئلة كبرى مجموعها ٦٠ درجة، والزمن ١٨٠ دقيقة. القراءة: النص المعلوماتي ٨ درجات (٦ أسئلة)، والنص الأدبي ٧ درجات (٥ أسئلة)، والنص الشعري ٧ درجات (٦ أسئلة)، والنص النثري ٨ درجات (٧ أسئلة)، والأدب ٥ درجات (٣ أسئلة)، والبلاغة ٥ درجات (٣ أسئلة)، والنحو ١٠ درجات (٨ أسئلة)، والتعبير الوظيفي ٣ درجات (سؤال)، والإبداعي ٧ درجات (سؤال). وتوزيع المستويات بالدرجات: فهم ٢٨ · تطبيق ٢٠ · مستويات عليا ١٢. وكل نص يُسأل عنه مطبوع داخل الورقة: النص المعلوماتي في السؤال ١، والأدبي في السؤال ٧، والنثري في السؤال ١٨، والبيتان الشعريان في السؤال ١٢ للمتنبي من قصيدة «على قدر أهل العزم تأتي العزائم».",
        "sections": [
            {
                "title": "أولاً: القراءة — النص المعلوماتي (٦ أسئلة، ٨ درجات)",
                "marks": 8
            },
            {
                "title": "تابع القراءة — النص الأدبي (٥ أسئلة، ٧ درجات)",
                "marks": 7
            },
            {
                "title": "النصوص — النص الشعري (٦ أسئلة، ٧ درجات)",
                "marks": 7
            },
            {
                "title": "تابع النصوص — النص النثري (٧ أسئلة، ٨ درجات)",
                "marks": 8
            },
            {
                "title": "الأدب (٣ أسئلة، ٥ درجات)",
                "marks": 5
            },
            {
                "title": "البلاغة (٣ أسئلة، ٥ درجات)",
                "marks": 5
            },
            {
                "title": "النحو (٨ أسئلة، ١٠ درجات)",
                "marks": 10
            },
            {
                "title": "التعبير الوظيفي (سؤال واحد، ٣ درجات)",
                "marks": 3
            },
            {
                "title": "التعبير الإبداعي (سؤال واحد، ٧ درجات)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 40,
        "marks": 26,
        "estimateMinutes": 180
    },
    {
        "id": "sec-2--christian-education--spec-paper-3",
        "title": "التربية الدينية المسيحية — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Christian_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التربية الدينية المسيحية للصف الثاني الثانوي (Christian_sec_1_2.pdf): ٢١ جزئية في أربعة أسئلة مجموعها ٣٠ درجة، والزمن ٩٠ دقيقة. السؤال الأول (نصوص من الكتاب المقدس وأقوال الآباء) ١٠ درجات في سبع جزئيات، والثاني (العقيدة والعبادة) ٩ درجات في خمس جزئيات، والثالث ٨ درجات في خمس جزئيات، والرابع (العقيدة وتاريخ الكنيسة) ٣ درجات في أربع جزئيات. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦. والأسئلة جديدة، وكل نص يُسأل عنه مطبوع داخل السؤال.",
        "sections": [
            {
                "title": "السؤال الأول: نصوص من الكتاب المقدس وأقوال الآباء",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: العقيدة والعبادة",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: العقيدة والعبادة",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: العقيدة وتاريخ الكنيسة",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 18,
        "estimateMinutes": 110
    },
    {
        "id": "sec-2--islamic-education--spec-paper-3",
        "title": "التربية الدينية الإسلامية — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Islamic_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التربية الدينية الإسلامية للصف الثاني الثانوي (Islamic_sec_1_2.pdf): ٢١ جزئية في أربعة أسئلة مجموعها ٣٠ درجة، والزمن ٩٠ دقيقة. القرآن الكريم ١٠ درجات في سبع جزئيات، والحديث الشريف ٩ درجات في خمس جزئيات، والتهذيب والبحوث ٨ درجات في خمس جزئيات، والسيرة النبوية ٣ درجات في أربع جزئيات. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: تذكر ٦ · فهم ٩ · تطبيق ٩ · مستويات عليا ٦. والأسئلة جديدة، والآيات والأحاديث المذكورة مطبوعة داخل أسئلتها.",
        "sections": [
            {
                "title": "السؤال الأول: القرآن الكريم",
                "marks": 10
            },
            {
                "title": "السؤال الثاني: الحديث الشريف",
                "marks": 9
            },
            {
                "title": "السؤال الثالث: التهذيب والبحوث",
                "marks": 8
            },
            {
                "title": "السؤال الرابع: السيرة النبوية",
                "marks": 3
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 21,
        "marks": 18,
        "estimateMinutes": 110
    },
    {
        "id": "sec-2--citizenship--spec-paper-2",
        "title": "المواطنة وحقوق الإنسان — الصف الثاني الثانوي — ورقة ٢ على جدول المواصفات الرسمي",
        "subject": "المواطنة وحقوق الإنسان",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Nat_Edu_sec_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات المواطنة وحقوق الإنسان للصف الثاني الثانوي (Nat_Edu_sec_2.pdf): ١١ جزئية في سؤالين مجموعها ٣٠ درجة، والزمن ٩٠ دقيقة. السؤال الأول: سبع جزئيات موضوعية (اختيار من متعدد) في الفصلين الأول والثاني ١٥ درجة، والسؤال الثاني: أربع جزئيات مقال قصير في الفصلين الأول والثاني ١٥ درجة. وجدول المواصفات لهذه المادة لا يضع توزيعًا لمستويات الأهداف، فلم تُدرج المستويات. والأسئلة جديدة: المواطنة والواجبات والفصل بين السلطات والمجتمع المدني وتصنيف الحقوق وخصائصها وسيادة القانون.",
        "sections": [
            {
                "title": "السؤال الأول: سبع جزئيات موضوعية (اختيار من متعدد) — الفصلان الأول والثاني (١٥ درجة)",
                "marks": 15
            },
            {
                "title": "السؤال الثاني: أربع جزئيات مقال قصير — الفصلان الأول والثاني (١٥ درجة)",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 11,
        "marks": 15,
        "estimateMinutes": 50
    },
    {
        "id": "primary-1--arabic--spec-paper-2",
        "title": "اللغة العربية - الصف الأول الابتدائي - الفصل الدراسي الأول - ورقة نموذجية ٢ على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. ملاحظتان: (١) صور سؤال المطابقة (سؤال ٨) أربع صور PNG مرفقة في خريطة الصور: prim1ar-fig-bayt و prim1ar-fig-kitab و prim1ar-fig-qalam و prim1ar-fig-kura. (٢) سؤال ٨ في الجدول درجاته ٤، فعرضته أربعة بنود كل بند درجة واحدة ليظهر لكل صورة بندها.",
        "note": "ورقة نموذجية، ليست صادرة من الوزارة. جدول (١) للصف الأول الابتدائي يطبع: ٦٠ درجة، الزمن ساعة ونصف، وأربعة عشر سؤالًا موزعة على خمسة محاور: الاستماع ٨ (سؤال ١: ٢، سؤال ٢: ٤، سؤال ٣: ٢)؛ الوعي بالحروف والأصوات ٢٠ (سؤال ٤: ٤، سؤال ٥: ٥، سؤال ٦: ٦، سؤال ٧: ٥)؛ القراءة وفك الرموز ٢٠ (سؤال ٨: ٤، سؤال ٩: ٥، سؤال ١٠: ٤، سؤال ١١: ٥، سؤال ١٢: ٢)؛ الخط ٢ (سؤال ١٣)؛ التعبير الكتابي ١٠ (سؤال ١٤). ٨+٢٠+٢٠+٢+١٠ = ٦٠، متطابق مع المجموع المطبوع في الجدول. عدد البنود ١٧: أسئلة الجدول ١٤، وسؤال المطابقة (سؤال ٨، ٤ درجات) مقسم إلى أربعة بنود كل بند درجة واحدة، لأن كل صورة تحتاج بندًا خاصًا بها في ملف الورقة، ومجموع درجاته ٤ كما في الجدول. المستويات المعرفية كما في الجدول: تذكر ١٥، فهم ١٨، تطبيق ٢٤، مستويات عليا ٣ — والورقة تتدرج من الأسهل (الاستماع والتعرف على الحرف) إلى الأصعب (الترتيب والتعبير). المصادر: كتاب اللغة العربية للصف الأول الابتدائي، الفصل الدراسي الأول (١٥٤ صفحة، وطبقة نصه سليمة لكنها مقسمة بالحركات، فروعي كل نص منها بالعين على صورة الصفحة): فهرس الكتاب ص٥؛ تدريبات قصة الاستماع «أميرة وأسرتها السعيدة» ص١٦؛ نشيد «أسرتي» ص١٧؛ درس حرف الألف ص١٨-١٩ (أَسَد، أُمّ، إِشَارَة، قَلَم، فَأْس، أَرْنَب، أُذُن، مِقَص، كُرَة)؛ درس حرف الباء ص٢١ (بِنْت، كِتَاب، لُعْبَة، وَلَد، مَكْتَب، بَيْت). نص الاستماع مكتوب للورقة (٤ جمل، ١٩ كلمة) ولا يُطبع أمام التلميذ: نصه مثبت في حقل teacherScript على مستوى الورقة، وهو حقل لا يظهر للتلميذ ليقرأه المعلم، التزامًا بدليل الصف الأول في المواصفات («لا تعرض نصه مكتوبًا أمام التلميذ مطلقًا»). نص القراءة في سؤال ٩ مكتوب للورقة أيضًا بمفردات درست كلها. كل إجابات النموذج من عندي. | ورقة ٢: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60). | صور ورقة ٢: p1ar2-sun و p1ar2-door و p1ar2-boy و p1ar2-flower (أربع صور PNG جديدة في خريطة الصور).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 8
            },
            {
                "title": "الوعي بالحروف والأصوات",
                "marks": 20
            },
            {
                "title": "القراءة وفك الرموز",
                "marks": 20
            },
            {
                "title": "الخط",
                "marks": 2
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 0,
        "estimateMinutes": 170
    },
    {
        "id": "primary-2--arabic--spec-paper-2",
        "title": "اللغة العربية - الصف الثاني الابتدائي - الفصل الدراسي الأول - ورقة نموذجية ٢ على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٢) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "ورقة نموذجية، ليست صادرة من الوزارة. جدول (٢) للصف الثاني الابتدائي يطبع في عنوانه: «للصف الثاني الابتدائي - الفصل الدراسي الأول للعام 2026/2027 - الزمن: ساعة ونصف»، ويطبع خمسة عشر سؤالًا موزعة على سبعة محاور: الاستماع ٦ (سؤال ١: ٣، سؤال ٢: ٣)؛ الإملاء ٨ (سؤال ٣)؛ الوعي الصوتي ١٠ (سؤال ٤: ٤، سؤال ٥: ٤، سؤال ٦: ٢)؛ القراءة والأناشيد ١٦ (سؤال ٧: ٤، سؤال ٨: ٤، سؤال ٩: ٨)؛ الأساليب والتراكيب ١٠ (سؤال ١٠: ٢، سؤال ١١: ٢، سؤال ١٢: ٣، سؤال ١٣: ٣)؛ الخط ٤ (سؤال ١٤)؛ التعبير الكتابي ٦ (سؤال ١٥). ٦+٨+١٠+١٦+١٠+٤+٦ = ٦٠، متطابق مع المجموع المطبوع في الجدول، وعدد الأسئلة ١٥ كما يطبع. المستويات المعرفية كما في الجدول: تذكر ١٥ (سؤال ١: ٣، سؤال ٣: ٢، سؤال ٤: ٤، سؤال ٧: ٤، سؤال ١٠: ٢)، فهم ١٨ (سؤال ٢: ٣، سؤال ٥: ٤، سؤال ٨: ٤، سؤال ١١: ٢، سؤال ١٢: ٣، وسؤال ١٥: ٢)، تطبيق ٢٤ (سؤال ٣: ٦، سؤال ٦: ٢، سؤال ٩: ٨، سؤال ١٣: ٣، سؤال ١٤: ٤، وسؤال ١٥: ١)، مستويات عليا ٣ (سؤال ١٥: ٣). أنواع الأسئلة كما يطبعها الجدول: سؤال ١٠ «متعدد»، وسؤال ٣ وسؤال ١٤ وسؤال ١٥ «مقال/مقال قصير»، والباقي «موضوعي» فعرضتها اختيارًا من أربعة بدائل بإجابة واحدة، ما عدا الأسئلة المقالية الثلاثة فبلا بدائل ولها إجابة نموذجية. ملاحظة على الجدول نفسه: ترويسته تقول «للصف الثاني الابتدائي» بينما تذييل الصفحة يقول «الصفوف من الثالث إلى السادس»، والصفحة مطبوعة في ملف مواصفات الصفوف من الأول إلى السادس؛ اعتمدت الترويسة لأنها تحدد الصف، وهي كذلك متسقة مع الزمن المطبوع (ساعة ونصف) مع بقية صفوف المرحلة. المصادر: كتاب اللغة العربية للصف الثاني الابتدائي، الفصل الدراسي الأول (١٢٠ صفحة، طبقة نصه مقسمة بالحركات، فروعيت كل صفحة بالعين على صورتها قبل النقل): فهرس الكتاب ص٤-٥؛ درس «كلماني الجميلة» ص١١-١٢ (نص القراءة)؛ «المفرد والمثنى» ص١٧؛ «تحليل الكلمات إلى مقاطع صوتية» ص١٩ (أمثلة: الرِّيَاضَة، تُفَّاحَة، الْقَرْيَة، الْكُرَة)؛ نشيد «الطفل المهذب» ص٣٨ (النص والمفردات)؛ «من أسماء الإشارة (ذلك - تلك)» ص٥٣؛ «اللام الشمسية واللام القمرية» ص٥٥ (الأمثلة والنشاط)؛ «أسلوب الأمر» ص٩٠. نص الاستماع مكتوب لهذه الورقة (٤ جمل) ولا يُطبع أمام التلميذ: نصه مثبت في حقل teacherScript على مستوى الورقة، وهو حقل لا يظهر للتلميذ. كل إجابات النموذج من عندي. | ورقة ٢: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 8
            },
            {
                "title": "الوعي الصوتي",
                "marks": 10
            },
            {
                "title": "القراءة والأناشيد",
                "marks": 16
            },
            {
                "title": "الأساليب والتراكيب",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 42,
        "estimateMinutes": 50
    },
    {
        "id": "primary-3--arabic--spec-paper-2",
        "title": "اللغة العربية - الصف الثالث الابتدائي - الفصل الدراسي الأول - ورقة نموذجية ٢ على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٣) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "ورقة نموذجية، ليست صادرة من الوزارة. جدول (٣) للصف الثالث الابتدائي يطبع في عنوانه: «للصف الثالث الابتدائي - الفصل الدراسي الأول للعام 2026/2027 - الزمن: ساعة ونصف»، ويطبع خمسة عشر سؤالًا موزعة على ثمانية محاور، والدرجة فيه من ٣٠ ثم تُضرب ×٢ لتصبح ٦٠ بناءً على قرار (١٣٦) بتاريخ 2024/8/12 المطبوع أسفل الجدول. الدرجات كما يطبعها الجدول (ثم مضاعفتها): الاستماع ٤ (سؤال ١: ٢، سؤال ٢: ٢)؛ الإملاء ٥ (سؤال ٣)؛ القراءة نص أدبي ٤ (سؤال ٤: ١، سؤال ٥: ١، سؤال ٦: ٢)؛ تابع القراءة نص معلوماتي ٤ (سؤال ٧: ١، سؤال ٨: ٢، سؤال ٩: ١)؛ الأناشيد ٢ (سؤال ١٠)؛ النحو ٥ (سؤال ١١: ٢، سؤال ١٢: ٢، سؤال ١٣: ١)؛ الخط ٢ (سؤال ١٤)؛ التعبير الكتابي ٤ (سؤال ١٥). ٤+٥+٤+٤+٢+٥+٢+٤ = ٣٠، وبالضرب ×٢ = ٦٠، وهو المجموع المعتمد في الورقة. وعدد الأسئلة ١٥ كما يطبع. تناقض في الجدول نفسه: مجموع الصفوف يعطي تذكر ٤ وفهم ٨ وتطبيق ١٥ ومستويات عليا ٣ (٤+٨+١٥+٣ = ٣٠)، بينما سطر «مجموع الدرجات» يطبع ٦ و٩ و١٢ و٣ (٣٠ أيضًا). اعتمدت درجات الصفوف لأنها المفصلة، والمجموع الكلي واحد في الحالتين. أنواع الأسئلة كما يطبعها الجدول: الموضوعي عرضته اختيارًا من أربعة بدائل بإجابة واحدة، والمقال عرضته بلا بدائل وبإجابة نموذجية. المصادر: كتاب اللغة العربية للصف الثالث الابتدائي، الفصل الدراسي الأول (١٢٨ صفحة، طبقة نصه غير صالحة للاقتباس، فروعيت كل صفحة بالعين على صورتها قبل النقل): فهرس الكتاب ص٤-٥؛ درس «من فضلك.. كرر المحاولة» ص١٠-١١ (نص القراءة الأدبي ومفرداته)؛ نشيد «أسرار النجاح» ص٣٤-٣٦ (الأهداف والنص والمفردات)؛ درس «ورقة من التاريخ» ص١٠٠ (نص القراءة المعلوماتي)؛ أهداف درس «البطل الخفي» ص٢٢ (أسماء الإشارة هؤلاء/أولئك)؛ فهرس ص٤ (أدوات الاستفهام: من – ما – هل – لماذا). نص الاستماع مكتوب لهذه الورقة (٤ جمل) بمفردات الوحدة الأولى، ومثبت في حقل teacherScript على مستوى الورقة فقط، ولا يظهر للتلميذ. ملاحظة على نص القسم المعلوماتي: الجدول يطلب نصًّا معلوماتيًّا لـ«تابع القراءة»، واستخدمت درس «ورقة من التاريخ» ص١٠٠ لأنه معلوماتي في مضمونه (تاريخ الكتابة والورق) وإن كان مصوغًا بصيغة المتكلم على لسان طفل. كل إجابات النموذج من عندي. | ورقة ٢: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 8
            },
            {
                "title": "الإملاء",
                "marks": 10
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 4
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 18,
        "estimateMinutes": 90
    },
    {
        "id": "primary-4--arabic--spec-paper-2",
        "title": "اللغة العربية - الصف الرابع الابتدائي - الفصل الدراسي الأول - ورقة نموذجية ٢ على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٤) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ الرَّابِعِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٤) فِي صَفْحَةِ ١٣ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf. الْجَدْوَلُ يَضَعُ الدَّرَجَاتِ عَلَى مِقْيَاسِ ٣٠ ثُمَّ يُضَاعِفُهَا، فَالْمَجْمُوعُ الْمَطْبُوعُ ٦٠ دَرَجَةً: ٣٠ × ٢ = ٦٠، وَقَدْ وُزِّعَتْ عَلَى ١٨ سُؤَالًا فِي الْوَرَقَةِ كَمَا يَأْتِي: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (نَصّ أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (نَصّ مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِيرُ الْكِتَابِيّ ٥ (٣+١+١) = ٣٠، ثُمَّ × ٢ = ٦٠. الزَّمَنُ الْمَطْبُوعُ: سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). نُصُوصُ الْقِرَاءَةِ وَالنَّشِيدِ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «طَرِيقُ السَّعَادَةِ» لِصَالِحٍ السُّوَيْسِيِّ الْقَيْرَوَانِيِّ ص٨٩، وَ«أَفْعَالٌ صَغِيرَةٌ وَنَتَائِجُ كَبِيرَةٌ» ص١١٩ (مَطْلَعُ النَّصِّ)، وَنَشِيدُ «فِي الْبُسْتَانِ» لِإِبْرَاهِيمَ عُمَرَ عَيَّادٍ ص١٣٣. نَصُّ الِاسْتِمَاعِ «كُلٌّ مِثَالُهُ حُلْم» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ. لَا صُوَرَ فِي هَذِهِ الْوَرَقَةِ؛ لِأَنَّ الْجَدْوَلَ لَا يَشْتَرِطُ بُنْدَ صُورَةٍ فِي هَذَا الصَّفِّ. | ورقة ٢: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 30,
        "estimateMinutes": 85
    },
    {
        "id": "primary-5--arabic--spec-paper-2",
        "title": "اللغة العربية - الصف الخامس الابتدائي - الفصل الدراسي الأول - ورقة نموذجية ٢ على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٥) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ الْخَامِسِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٥) فِي صَفْحَةِ ١٤ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf، وَعُنْوَانُ الْجَدْوَلِ نَفْسُهُ يُصَرِّحُ بِالصَّفِّ الْخَامِسِ. الْمَجْمُوعُ: ٣٠ دَرَجَةً مَطْبُوعَةً تُضْرَبُ ×٢ لِتَصْحِيحِ الدَّرَجَةِ مِنْ ٦٠ (حَسَبَ قَرَارِ ١٣٦ بِتَارِيخِ ٢٠٢٤/٨/١٢ الْمَطْبُوعِ أَسْفَلَ الْجَدْوَلِ)، وَالزَّمَنُ الْمَطْبُوعُ سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). التَّوْزِيعُ فِي مِقْيَاسِ ٣٠: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِير ٥ (٣+١+١) = ٣٠، ثُمَّ ×٢ = ٦٠. نُصُوصُ الْقِرَاءَةِ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «لَمْ أُلَوِّثْ مَاءَ النَّهْرِ» ص١٠-١١، وَ«بَطَلُ كُلِّ الْمُشْكِلَاتِ» ص٢٤. أَمَّا الْأَنَاشِيدُ فَالْمَنْقُولُ فِي حَقْلِ النَّصِّ هُوَ مَطْلَعُ نَشِيدِ «حِكَايَةُ عَطَاءٍ» لِأَحْمَدَ شَوْقِي ص٣٩: الْبَيْتَانِ الْأَوَّلَانِ (النِّيلُ الْعَذْبُ هُوَ الْكَوْثَرْ / وَالْجَنَّةُ شَاطِئُهُ الْأَخْضَرْ، رَيَّانُ الصَّفْحَةِ وَالْمَنْظَرْ / مَا أَبْهَى الْخُلْدَ وَمَا أَنْظَرْ). وَقَدْ تُرِكَتْ بَقِيَّةُ الْأَبْيَاتِ خَارِجَ الْوَرَقَةِ لِأَنَّ تَرْتِيبَ الشَّطْرَيْنِ فِي عَمُودَيِ الصَّفْحَةِ لَمْ يَثْبُتْ حَرْفًا بِحَرْفٍ مِنَ الْمَسْحِ، وَلَا يُصْلَحُ الشِّعْرُ بِالتَّخْمِينِ. وَأَسْئِلَةُ الْأَنَاشِيدِ مَبْنِيَّةٌ عَلَى الْبَيْتَيْنِ وَعَلَى مُفْرَدَاتِ النَّصِّ الْمَطْبُوعَةِ مَعَهُ. نَصُّ الِاسْتِمَاعِ «سِرُّ الْحَيَاةِ» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ. | ورقة ٢: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 18,
        "estimateMinutes": 95
    },
    {
        "id": "primary-6--arabic--spec-paper-2",
        "title": "اللغة العربية - الصف السادس الابتدائي - الفصل الدراسي الأول - ورقة نموذجية ٢ على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٥) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ السَّادِسِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٦) فِي صَفْحَةِ ١٥ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf، وَعُنْوَانُ الْجَدْوَلِ يُصَرِّحُ بِالصَّفِّ السَّادِسِ. الْمَجْمُوعُ: ٣٠ دَرَجَةً مَطْبُوعَةً تُضْرَبُ ×٢ لِتَصْحِيحِ الدَّرَجَةِ مِنْ ٦٠ (قَرَارُ ١٣٦ بِتَارِيخِ ٢٠٢٤/٨/١٢)، وَالزَّمَنُ سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). التَّوْزِيعُ فِي مِقْيَاسِ ٣٠: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِير ٥ (٣+١+١) = ٣٠، ثُمَّ ×٢ = ٦٠. النُّصُوصُ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «كَنْزٌ لَا يُقَدَّرُ بِثَمَنٍ» ص١٠، وَ«اصْنَعْ قَرَارَكَ» ص٢٥، وَنَصُّ «إِلَى الشَّبَابِ» لِإِبْرَاهِيمَ نَاجِي ص٤٠ كَامِلًا (سِتَّةُ أَبْيَاتٍ). نَصُّ الِاسْتِمَاعِ «سَمَرُ تُطَوِّرُ نَفْسَهَا» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ. | ورقة ٢: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 18,
        "estimateMinutes": 95
    },
    {
        "id": "sec-2--geography--spec-paper-3",
        "title": "جغرافيا التنمية — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "جغرافيا التنمية",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Geography_sec_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات جغرافيا التنمية للصف الثاني الثانوي (Geography_sec_2.pdf): ١٨ سؤالًا مجموعها ٣٠ درجة، والزمن ١٢٠ دقيقة. الوحدة الأولى (مدخل إلى جغرافية التنمية) ٩ درجات في سبعة أسئلة، والوحدة الثانية (موارد البيئة) ٢١ درجة في أحد عشر سؤالًا. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٢ · تطبيق ١٢ · مستويات عليا ٦. والأسئلة جديدة: التنمية المستدامة ومؤشراتها ومبادئها، والطاقة المستدامة والمشروعات الصغيرة، وأغلفة البيئة والموارد المتجددة والتصحر والانجراف والملوحة وتآكل الشواطئ والنمو السكاني والتخطيط الإقليمي وتطور مفهوم التنمية.",
        "sections": [
            {
                "title": "الوحدة الأولى: مدخل إلى جغرافية التنمية",
                "marks": 9
            },
            {
                "title": "الوحدة الثانية: جغرافية التنمية: موارد البيئة",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 15,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--history--spec-paper-3",
        "title": "التاريخ — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "التاريخ",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/History_sec_1_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات التاريخ للصف الثاني الثانوي (History_sec_1_2.pdf): ١٨ سؤالًا مجموعها ٣٠ درجة، والزمن ١٢٠ دقيقة. الوحدة الأولى (الحضارة العربية وظهور الإسلام) ١٧ درجة في عشرة أسئلة، والوحدة الثانية (الفتوحات الإسلامية) ١٣ درجة في ثمانية أسئلة. وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٢ · تطبيق ١٢ · مستويات عليا ٦. والأسئلة جديدة: أسس حضارة العرب وأسواقهم وبداية الوحي والهجرة إلى الحبشة والمؤاخاة وبدر وأثر الخندق، وفتح مصر والسند وجيش أسامة والقيروان والجزر وبناء الأمصار وعدل المسلمين في البلاد المفتوحة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الحضارة العربية وظهور الإسلام",
                "marks": 17
            },
            {
                "title": "الوحدة الثانية: الفتوحات الإسلامية",
                "marks": 13
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 15,
        "estimateMinutes": 80
    },
    {
        "id": "sec-2--psychology--spec-paper-3",
        "title": "علم النفس والاجتماع — الصف الثاني الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "علم النفس والاجتماع",
        "year": "sec-2",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Psychology_sec_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من جدول مواصفات علم النفس والاجتماع للصف الثاني الثانوي (Psychology_sec_2.pdf): ٢٣ سؤالًا مجموعها ٣٠ درجة، والزمن ١٢٠ دقيقة. علم النفس: سبع جزئيات موضوعية (٧ درجات) وأربع جزئيات مقالية (٨ درجات)، وعلم الاجتماع: ثماني جزئيات موضوعية (٨ درجات) وأربع جزئيات مقالية (٧ درجات). وتوزيع المستويات بالدرجات كما في الورقتين السابقتين: فهم ١٢ · تطبيق ١٢ · مستويات عليا ٦. والأسئلة جديدة: السلوك وفروع علم النفس والإدراك والدافع والتعزيز والمنهج الوصفي، والإحساس والإدراك والقلق والتعزيز والشخصية السوية، وموضوع علم الاجتماع ورواده ومناهجه والجماعات الأولية والتغير الاجتماعي والهجرة، ووظائف الأسرة والتسرب وضعف التطوع والتنشئة الاجتماعية.",
        "sections": [
            {
                "title": "أولاً: علم النفس — السؤال الأول (اختيار من متعدد)",
                "marks": 7
            },
            {
                "title": "أولاً: علم النفس — السؤال الثاني (مقال قصير)",
                "marks": 8
            },
            {
                "title": "ثانياً: علم الاجتماع — السؤال الثالث (اختيار من متعدد)",
                "marks": 8
            },
            {
                "title": "ثانياً: علم الاجتماع — السؤال الرابع (مقال قصير)",
                "marks": 7
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 23,
        "marks": 15,
        "estimateMinutes": 105
    },
    {
        "id": "primary-3--english--spec-paper-2",
        "title": "English (First Foreign Language) - Third Year Primary - First Term - Model paper per the ministry specification - paper 2",
        "subject": "اللغة الإنجليزية",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: every component the table prints is present, and the three pictures of exercise 4 are supplied as real PNG drawings in the images map.",
        "note": "Model paper, not issued by the ministry. The Third Year Primary table prints: 30 marks, one hour and a half. A. Listening 6: four words with four missing letters for sounds the learners have studied, one mark and a half each. B. Reading 12: six multiple-choice questions with three options each, three on vocabulary and three on structures (3, half a mark each); a dialog of 20-30 words with two deletions and a box of three words (1, half a mark each); three pictures with a scrambled word under each, one mark each (3); an unseen text of 50-60 words with two multiple-choice questions (1) and two open-ended questions at two marks (4) = 5. C. Writing 12: two scrambled sentences of about six words each (1, half a mark each); two statements to punctuate, two missing marks each (4); a paragraph of three sentences of not less than 15 words using three guiding words (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 6+12+12 = 30, checked section by section and against the printed total; item count 24. ONE CONTRADICTION IN THE TABLE, stated here: exercise 7 is headed four marks but says one mark each for two statements. Following the printed section total and the printed grand total, each statement carries two marks; otherwise the writing section would be 10 instead of the printed 12 and the paper 28 instead of 30. SOURCES: the sounds and the vocabulary come from the Term 1 student book for primary three. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 4-5) by unit instead of a lesson page: Unit 1 «Let's Learn Together!» (verb to be; greetings: good morning, I'm fine, see you later; digraph «wh» = /w/: what, whale, white), Unit 2 «My Family and I» (possessive pronouns; family and jobs vocabulary: grandmother, uncle, cousin, baker, pilot, farmer; digraph «ph» = /f/: phone, elephant, graph), Unit 3 «New Adventures» (prepositions of place; house, museum, supermarket, park, library, train station; digraph «ck» = /k/: duck, neck, truck). LISTENING: the table gives words with missing letters rather than a listening text; the words here are whale, phone, duck and elephant, and the teacher reads each word aloud. TEXTS: the dialog, the unscrambled words and the reading text are written for this paper (23 and 58 words); the table asks for an unseen text here, so no book page is claimed for it. PICTURES: exercise 4 of the table asks the learner to look at three pictures and unscramble the word under each. The three pictures are supplied as real PNG drawings in the paper's images map (prim3en-fig-cat, prim3en-fig-fish, prim3en-fig-book), and each of the three items carries its key in the image field. All model answers are mine. | PAPER 2: all texts and items are new; the printed marks are unchanged (total 30). Paper 2 uses three new pictures: p3en2-dog, p3en2-bird and p3en2-cup.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 6
            },
            {
                "title": "B. Reading",
                "marks": 12
            },
            {
                "title": "C. Writing",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 4,
        "estimateMinutes": 170
    },
    {
        "id": "primary-4--english--spec-paper-2",
        "title": "English (First Foreign Language) - Fourth Year Primary - First Term - Model paper per the ministry specification - paper 2",
        "subject": "اللغة الإنجليزية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Fourth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 50 words followed by four sentences for True/False, half a mark each. B. Reading 13: six multiple-choice questions, three on vocabulary and three on structures (3, half a mark each); an unseen text of 40-50 words with four deletions and a box of five words (2, half a mark each); an unseen text of 70-80 words with two multiple-choice questions at one mark (2) and three open-ended questions at two marks (6) = 8. C. Writing 15: four sentences with the correct form of the words in brackets (4, one mark each); two statements to punctuate, two missing marks each (4); a paragraph of four sentences of not less than 20 words using three guiding words (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+13+15 = 30, checked section by section and against the printed total; item count 26. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary four. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 3-5) by unit instead of a lesson page: Unit 1 «The Five Senses» (present simple affirmative; taste, smell, hear, touch, senses, energy, sharp mind), Unit 2 «My Community» (present simple negative and questions; sugarcane, community, neighbour, trash bin, traffic, tour guide), Unit 3 «Animals In Our World» (vet, bear, guide, endangered, safe), Unit 4 «Egypt - My Homeland» (Pyramids, tourists, Khan El Khalili Bazaar) and Unit 5 «A Day At Work» (superlative adjectives). LISTENING: the table asks for a text of about 50 words; the script (50 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (45 and 76 words); the table asks for unseen texts here, so no book page is claimed for them. All model answers are mine. | PAPER 2: all texts and items are new; the printed marks are unchanged (total 30).",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 13
            },
            {
                "title": "C. Writing",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 26,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "primary-5--english--spec-paper-2",
        "title": "English (First Foreign Language) - Fifth Year Primary - First Term - Model paper per the ministry specification - paper 2",
        "subject": "اللغة الإنجليزية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Fifth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 60 words followed by four sentences for True/False, half a mark each. B. Reading 11: four multiple-choice questions on vocabulary and structure (2, half a mark each); an unseen text of 50-60 words with four deletions and a box of five words (2, half a mark each); an unseen text of 80-90 words with two multiple-choice questions (1) and three open-ended questions at two marks (6) = 7. C. Writing 17: two sentences with the correct form of the words in brackets (4, two marks each); two scrambled statements of not less than six words (2, one mark each); two statements to punctuate, two missing marks each (4); a text of not less than 40 words using three guiding elements (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+11+17 = 30, checked section by section and against the printed total; item count 24. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary five (English, first term, 113 pages, with a readable text layer). The book's printed Scope and Sequence gives, for Unit 1 «Food, Nature, and Culture», the vocabulary crocodile, hunt, water weeds, insects, trunk, crown, care for, selfish, shade, branch, recipe, flyer and adverbs of frequency as the language in use; for Unit 2 «My Healthy Body», fit, mental health, stressed, lungs, muscles, organ, blood, vessels, oxygen, nutrients and the indefinite articles and quantifiers (some, any); for Unit 3 «When Nature Changes», storm, flood, drought, wildfire, heatwave, safely, peaceful, leaped, pond, well, flies and the past simple. Items are drawn from those printed lists (pages 3-4 of the book). LISTENING: the table asks for a text of about 60 words; the script (59 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (60 and 84 words); the table asks for unseen texts here, so no book page is claimed for them. All model answers are mine. | PAPER 2: all texts and items are new; the printed marks are unchanged (total 30).",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 11
            },
            {
                "title": "C. Writing",
                "marks": 17
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 3,
        "estimateMinutes": 180
    },
    {
        "id": "primary-6--english--spec-paper-2",
        "title": "English (First Foreign Language) - Sixth Year Primary - First Term - Model paper per the ministry specification - paper 2",
        "subject": "اللغة الإنجليزية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Sixth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 70 words followed by four sentences for True/False, half a mark each. B. Reading 11: four multiple-choice questions on vocabulary and structure (2, half a mark each); an unseen text of 60-70 words with four deletions and a box of five words (2, half a mark each); an unseen text of 90-100 words with two multiple-choice questions (1) and three open-ended questions at two marks (6) = 7. C. Writing 17: two sentences with the correct form of the words in brackets (4, two marks each); two scrambled statements of not less than six words (2, one mark each); two statements to punctuate, two missing marks each (4); a text of not less than 60 words using two guiding elements (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+11+17 = 30, checked section by section and against the printed total; item count 24. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary six (English, first term, with the British Council): Unit 1 «Amazing places in Egypt» (present simple; souvenirs, ancient sites, coral reefs, marine life), Unit 2 «Our Nature» (present continuous; weeds, hibiscus, basil, habitat, environment) and Unit 3 «Community Builders» (can / can't - able to; paramedic, architect, water engineer, mechanic, tailor). The book's Scope and Sequence is the printed source of these lists. The copy in the library is an image scan with no reliable page numbers in the extracted text, so the items cite the unit and the printed list instead of a page number. LISTENING: the table asks for a text of about 70 words; the script (68 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (63 and 92 words); no book page is claimed for them, and the table asks for unseen texts here. All model answers are mine. | PAPER 2: all texts and items are new; the printed marks are unchanged (total 30).",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 11
            },
            {
                "title": "C. Writing",
                "marks": 17
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 3,
        "estimateMinutes": 180
    },
    {
        "id": "sec-3--pure-math--spec-paper-3",
        "title": "الرياضيات البحتة — الصف الثالث الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الرياضيات البحتة",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من ورقة المواصفات الرسمية للرياضيات البحتة (الصف الثالث الثانوي) بنفس تقسيم الورقة الثانية: ٢٠ سؤالًا مجموعها ٣٠ درجة، والزمن ١٢٠ دقيقة. أولاً: عشر جزئيات موضوعية بدرجة لكل جزئية (١٠ درجات)، ثانياً: ثماني جزئيات موضوعية بدرجتين لكل جزئية (١٦ درجة)، ثالثاً: سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات). وجدول المواصفات لا يضع توزيعًا لمستويات الأهداف في هذه الورقة، فلم تُدرج المستويات. والأسئلة جديدة: الأعداد المركبة ومقياسها ومرافقها وسعتها، ومفكوك ذات الحدين والحد العام والخالي من س، والمتجهات والضرب القياسي والتوازي، والنهايات والمشتقات والتكامل المحدد وغير المحدد ومعادلة المماس، وقوانين جمع الزوايا وجتا الضعف.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجة واحدة»",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجتان»",
                "marks": 16
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال درجتان»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 26,
        "estimateMinutes": 45
    },
    {
        "id": "sec-3--applied-math--spec-paper-3",
        "title": "الرياضيات التطبيقية — الصف الثالث الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الرياضيات التطبيقية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 120,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Applid_Math_AR_3Secondary_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من ورقة المواصفات الرسمية للرياضيات التطبيقية (الصف الثالث الثانوي) بنفس تقسيم الورقة الثانية: ٢٠ سؤالًا مجموعها ٣٠ درجة، والزمن ١٢٠ دقيقة. أولاً: عشر جزئيات موضوعية بدرجة لكل جزئية (١٠ درجات)، ثانياً: ثماني جزئيات موضوعية بدرجتين لكل جزئية (١٦ درجة)، ثالثاً: سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات). وجدول المواصفات لا يضع توزيعًا لمستويات الأهداف في هذه الورقة، فلم تُدرج المستويات. والأسئلة جديدة: محصلة القوتين والعزم والاحتكاك وقوانين الحركة، والشغل والقدرة وطاقة الحركة والطاقة الكامنة وكمية الحركة، وأطوال المتجهات والمسافة بين نقطتين، ومساحات المثلث والدائرة وحجم الكرة.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجة واحدة»",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجتان»",
                "marks": 16
            },
            {
                "title": "ثالثاً: الأسئلة المقالية (كل سؤال درجتان)",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 20,
        "marks": 26,
        "estimateMinutes": 45
    },
    {
        "id": "primary-1--english--spec-paper-2",
        "title": "English (First Foreign Language) - First Year Primary - First Term - Model paper per the ministry specification - paper 2",
        "subject": "اللغة الإنجليزية",
        "year": "primary-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: every component the table prints is present, and each picture it asks for is supplied as a real PNG drawing in the images map.",
        "note": "Model paper, not issued by the ministry. The First Year Primary table prints: 30 marks, one hour and a half. A. Listening 3: three groups of two words, with a clear picture for each group; the learner circles the word heard, one mark each. B. Reading 6: three pictures and three words to match (3, one mark each); three pictures with one word under each, tick if it matches and cross if it does not (3, one mark each). C. Writing 21: four pictures to count and write the number (8, two marks each); four pictures with a word under each missing one letter (8, two marks each); one sentence of three to four words to copy in clear handwriting (5). 3+6+21 = 30, checked section by section and against the printed total; item count 18. SOURCES: the words, sounds and structures come from the Term 1 student book for primary one. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 3-4) by unit instead of a lesson page: Unit 1 «Welcome to My School» (What's your name? Hello! Goodbye! This is a ... I can see ...; bag, pencil, book, teacher, board, friends; letters Tt and Ii), Unit 2 «The Garden of Colors and Shapes» (What's this? This is a ... The grass is green. The sky is blue. The flower is red.; grass, flower, tree, sky, bird, butterfly, circle, square, triangle; letters Ss and Aa) and Unit 4 «My Body and My Senses» (I have 1 nose. I can see with my eyes.; letters Rr, Ee, Cc, Kk, Mm). LISTENING: the table asks for three groups of two words to circle; the groups here are cat / hat, pen / ten and bag / bat, and the teacher reads one word from each group. PICTURES: every picture the table asks for is supplied as a real PNG drawing in the images map (prim1en-fig-cat, prim1en-fig-pen, prim1en-fig-bag, prim1en-fig-tree, prim1en-fig-flower, prim1en-fig-sun, prim1en-fig-count-2-apples, prim1en-fig-count-3-balls, prim1en-fig-count-4-pencils, prim1en-fig-count-5-stars), and each item carries its key in the image field. All model answers are mine. | PAPER 2: all texts and items are new; the printed marks are unchanged (total 30). Paper 2 uses ten new pictures: p1en2-dog, p1en2-cup, p1en2-hat, p1en2-bus, p1en2-star, p1en2-egg and four counting pictures p1en2-c3balls, p1en2-c5stars, p1en2-c2apples, p1en2-c4pencils.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 6
            },
            {
                "title": "C. Writing",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 0,
        "estimateMinutes": 180
    },
    {
        "id": "primary-2--english--spec-paper-2",
        "title": "English (First Foreign Language) - Second Year Primary - First Term - Model paper per the ministry specification - paper 2",
        "subject": "اللغة الإنجليزية",
        "year": "primary-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped. Every component the table prints is present, and each picture it asks for is supplied as a real PNG drawing in the images map.",
        "note": "Model paper, not issued by the ministry. The Second Year Primary table prints: 30 marks, one hour and a half. A. Listening 3: three groups of two words, with a picture for each group; the learner circles the word heard, one mark each. B. Reading 6: three sentences to match with three pictures (3, one mark each); three sentences with one deletion each and a box of three words (3, one mark each). C. Writing 21: four pictures with a word under each and one missing letter (8, two marks each); four pictures with two given words to write one simple sentence (8, two marks each); one sentence of four to five words to copy in clear handwriting (5). 3+6+21 = 30, checked section by section and against the printed total; item count 18. SOURCES: the words, sounds and structures come from the Term 1 student book for primary two. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 4-5) by unit instead of a lesson page: Unit 1 «Let's Get Started!» (Hello, I'm Ali. What's your name? This is a chair. That is a desk.; classroom objects: teacher, chair, desk, eraser, book, ruler, bag, window, door, board, pencil case; short vowels /æ/, /e/, /ɪ/ in cat, hat, cap, pen, ten, red, zip, big, pin), Unit 2 «Colors, Shapes, and Numbers 1-20» (This is a red circle. What colour is this? How many pencils do you have?; short /ɒ/, short /ʌ/, long /eɪ/ in dog, box, fox, sun, cup, bun, cake, lake, snake), Unit 3 «Classroom Actions and Routines» (I read a book. What do you do? I draw. Stand up. Open your book.; write, draw, read, colour, clean, play, sit, stand, raise, open, close, sing) and Unit 4 «My Family» (Who's this? This is my sister.; mother, father, sister, brother, grandmother). LISTENING: the table asks for three groups of two words to circle; the groups here are cat / hat, pen / ten, book / look, and the teacher reads one word from each group. PICTURES: the table builds exercises 1, 2, 4 and 5 on pictures. Every picture is supplied as a real PNG drawing in the paper's images map, and each item that needs a picture carries its key in the image field: prim2en-fig-cat, prim2en-fig-pen, prim2en-fig-book, prim2en-fig-red-circle, prim2en-fig-bag, prim2en-fig-sun, prim2en-fig-boy-read, prim2en-fig-girl-draw, prim2en-fig-sister. Exercise 2 keeps the table's matching form: the three sentences are printed inside each of its three items, and each item shows one picture to match. All model answers are mine. | PAPER 2: all texts and items are new; the printed marks are unchanged (total 30). Paper 2 uses six new pictures: p1en2-dog, p1en2-cup, p1en2-hat, p1en2-bus, p1en2-star and p1en2-egg.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 6
            },
            {
                "title": "C. Writing",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 0,
        "estimateMinutes": 180
    },
    {
        "id": "primary-1--arabic--spec-paper-3",
        "title": "اللغة العربية - الصف الأول الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. ملاحظتان: (١) صور سؤال المطابقة (سؤال ٨) أربع صور PNG مرفقة في خريطة الصور: prim1ar-fig-bayt و prim1ar-fig-kitab و prim1ar-fig-qalam و prim1ar-fig-kura. (٢) سؤال ٨ في الجدول درجاته ٤، فعرضته أربعة بنود كل بند درجة واحدة ليظهر لكل صورة بندها.",
        "note": "ورقة نموذجية، ليست صادرة من الوزارة. جدول (١) للصف الأول الابتدائي يطبع: ٦٠ درجة، الزمن ساعة ونصف، وأربعة عشر سؤالًا موزعة على خمسة محاور: الاستماع ٨ (سؤال ١: ٢، سؤال ٢: ٤، سؤال ٣: ٢)؛ الوعي بالحروف والأصوات ٢٠ (سؤال ٤: ٤، سؤال ٥: ٥، سؤال ٦: ٦، سؤال ٧: ٥)؛ القراءة وفك الرموز ٢٠ (سؤال ٨: ٤، سؤال ٩: ٥، سؤال ١٠: ٤، سؤال ١١: ٥، سؤال ١٢: ٢)؛ الخط ٢ (سؤال ١٣)؛ التعبير الكتابي ١٠ (سؤال ١٤). ٨+٢٠+٢٠+٢+١٠ = ٦٠، متطابق مع المجموع المطبوع في الجدول. عدد البنود ١٧: أسئلة الجدول ١٤، وسؤال المطابقة (سؤال ٨، ٤ درجات) مقسم إلى أربعة بنود كل بند درجة واحدة، لأن كل صورة تحتاج بندًا خاصًا بها في ملف الورقة، ومجموع درجاته ٤ كما في الجدول. المستويات المعرفية كما في الجدول: تذكر ١٥، فهم ١٨، تطبيق ٢٤، مستويات عليا ٣ — والورقة تتدرج من الأسهل (الاستماع والتعرف على الحرف) إلى الأصعب (الترتيب والتعبير). المصادر: كتاب اللغة العربية للصف الأول الابتدائي، الفصل الدراسي الأول (١٥٤ صفحة، وطبقة نصه سليمة لكنها مقسمة بالحركات، فروعي كل نص منها بالعين على صورة الصفحة): فهرس الكتاب ص٥؛ تدريبات قصة الاستماع «أميرة وأسرتها السعيدة» ص١٦؛ نشيد «أسرتي» ص١٧؛ درس حرف الألف ص١٨-١٩ (أَسَد، أُمّ، إِشَارَة، قَلَم، فَأْس، أَرْنَب، أُذُن، مِقَص، كُرَة)؛ درس حرف الباء ص٢١ (بِنْت، كِتَاب، لُعْبَة، وَلَد، مَكْتَب، بَيْت). نص الاستماع مكتوب للورقة (٤ جمل، ١٩ كلمة) ولا يُطبع أمام التلميذ: نصه مثبت في حقل teacherScript على مستوى الورقة، وهو حقل لا يظهر للتلميذ ليقرأه المعلم، التزامًا بدليل الصف الأول في المواصفات («لا تعرض نصه مكتوبًا أمام التلميذ مطلقًا»). نص القراءة في سؤال ٩ مكتوب للورقة أيضًا بمفردات درست كلها. كل إجابات النموذج من عندي. | ورقة ٣: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 8
            },
            {
                "title": "الوعي بالحروف والأصوات",
                "marks": 20
            },
            {
                "title": "القراءة وفك الرموز",
                "marks": 20
            },
            {
                "title": "الخط",
                "marks": 2
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 17,
        "marks": 0,
        "estimateMinutes": 170
    },
    {
        "id": "primary-2--arabic--spec-paper-3",
        "title": "اللغة العربية - الصف الثاني الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٢) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "ورقة نموذجية، ليست صادرة من الوزارة. جدول (٢) للصف الثاني الابتدائي يطبع في عنوانه: «للصف الثاني الابتدائي - الفصل الدراسي الأول للعام 2026/2027 - الزمن: ساعة ونصف»، ويطبع خمسة عشر سؤالًا موزعة على سبعة محاور: الاستماع ٦ (سؤال ١: ٣، سؤال ٢: ٣)؛ الإملاء ٨ (سؤال ٣)؛ الوعي الصوتي ١٠ (سؤال ٤: ٤، سؤال ٥: ٤، سؤال ٦: ٢)؛ القراءة والأناشيد ١٦ (سؤال ٧: ٤، سؤال ٨: ٤، سؤال ٩: ٨)؛ الأساليب والتراكيب ١٠ (سؤال ١٠: ٢، سؤال ١١: ٢، سؤال ١٢: ٣، سؤال ١٣: ٣)؛ الخط ٤ (سؤال ١٤)؛ التعبير الكتابي ٦ (سؤال ١٥). ٦+٨+١٠+١٦+١٠+٤+٦ = ٦٠، متطابق مع المجموع المطبوع في الجدول، وعدد الأسئلة ١٥ كما يطبع. المستويات المعرفية كما في الجدول: تذكر ١٥ (سؤال ١: ٣، سؤال ٣: ٢، سؤال ٤: ٤، سؤال ٧: ٤، سؤال ١٠: ٢)، فهم ١٨ (سؤال ٢: ٣، سؤال ٥: ٤، سؤال ٨: ٤، سؤال ١١: ٢، سؤال ١٢: ٣، وسؤال ١٥: ٢)، تطبيق ٢٤ (سؤال ٣: ٦، سؤال ٦: ٢، سؤال ٩: ٨، سؤال ١٣: ٣، سؤال ١٤: ٤، وسؤال ١٥: ١)، مستويات عليا ٣ (سؤال ١٥: ٣). أنواع الأسئلة كما يطبعها الجدول: سؤال ١٠ «متعدد»، وسؤال ٣ وسؤال ١٤ وسؤال ١٥ «مقال/مقال قصير»، والباقي «موضوعي» فعرضتها اختيارًا من أربعة بدائل بإجابة واحدة، ما عدا الأسئلة المقالية الثلاثة فبلا بدائل ولها إجابة نموذجية. ملاحظة على الجدول نفسه: ترويسته تقول «للصف الثاني الابتدائي» بينما تذييل الصفحة يقول «الصفوف من الثالث إلى السادس»، والصفحة مطبوعة في ملف مواصفات الصفوف من الأول إلى السادس؛ اعتمدت الترويسة لأنها تحدد الصف، وهي كذلك متسقة مع الزمن المطبوع (ساعة ونصف) مع بقية صفوف المرحلة. المصادر: كتاب اللغة العربية للصف الثاني الابتدائي، الفصل الدراسي الأول (١٢٠ صفحة، طبقة نصه مقسمة بالحركات، فروعيت كل صفحة بالعين على صورتها قبل النقل): فهرس الكتاب ص٤-٥؛ درس «كلماني الجميلة» ص١١-١٢ (نص القراءة)؛ «المفرد والمثنى» ص١٧؛ «تحليل الكلمات إلى مقاطع صوتية» ص١٩ (أمثلة: الرِّيَاضَة، تُفَّاحَة، الْقَرْيَة، الْكُرَة)؛ نشيد «الطفل المهذب» ص٣٨ (النص والمفردات)؛ «من أسماء الإشارة (ذلك - تلك)» ص٥٣؛ «اللام الشمسية واللام القمرية» ص٥٥ (الأمثلة والنشاط)؛ «أسلوب الأمر» ص٩٠. نص الاستماع مكتوب لهذه الورقة (٤ جمل) ولا يُطبع أمام التلميذ: نصه مثبت في حقل teacherScript على مستوى الورقة، وهو حقل لا يظهر للتلميذ. كل إجابات النموذج من عندي. | ورقة ٣: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60).",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 8
            },
            {
                "title": "الوعي الصوتي",
                "marks": 10
            },
            {
                "title": "القراءة والأناشيد",
                "marks": 16
            },
            {
                "title": "الأساليب والتراكيب",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 6
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 42,
        "estimateMinutes": 50
    },
    {
        "id": "primary-3--arabic--spec-paper-3",
        "title": "اللغة العربية - الصف الثالث الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٣) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "ورقة نموذجية، ليست صادرة من الوزارة. جدول (٣) للصف الثالث الابتدائي يطبع في عنوانه: «للصف الثالث الابتدائي - الفصل الدراسي الأول للعام 2026/2027 - الزمن: ساعة ونصف»، ويطبع خمسة عشر سؤالًا موزعة على ثمانية محاور، والدرجة فيه من ٣٠ ثم تُضرب ×٢ لتصبح ٦٠ بناءً على قرار (١٣٦) بتاريخ 2024/8/12 المطبوع أسفل الجدول. الدرجات كما يطبعها الجدول (ثم مضاعفتها): الاستماع ٤ (سؤال ١: ٢، سؤال ٢: ٢)؛ الإملاء ٥ (سؤال ٣)؛ القراءة نص أدبي ٤ (سؤال ٤: ١، سؤال ٥: ١، سؤال ٦: ٢)؛ تابع القراءة نص معلوماتي ٤ (سؤال ٧: ١، سؤال ٨: ٢، سؤال ٩: ١)؛ الأناشيد ٢ (سؤال ١٠)؛ النحو ٥ (سؤال ١١: ٢، سؤال ١٢: ٢، سؤال ١٣: ١)؛ الخط ٢ (سؤال ١٤)؛ التعبير الكتابي ٤ (سؤال ١٥). ٤+٥+٤+٤+٢+٥+٢+٤ = ٣٠، وبالضرب ×٢ = ٦٠، وهو المجموع المعتمد في الورقة. وعدد الأسئلة ١٥ كما يطبع. تناقض في الجدول نفسه: مجموع الصفوف يعطي تذكر ٤ وفهم ٨ وتطبيق ١٥ ومستويات عليا ٣ (٤+٨+١٥+٣ = ٣٠)، بينما سطر «مجموع الدرجات» يطبع ٦ و٩ و١٢ و٣ (٣٠ أيضًا). اعتمدت درجات الصفوف لأنها المفصلة، والمجموع الكلي واحد في الحالتين. أنواع الأسئلة كما يطبعها الجدول: الموضوعي عرضته اختيارًا من أربعة بدائل بإجابة واحدة، والمقال عرضته بلا بدائل وبإجابة نموذجية. المصادر: كتاب اللغة العربية للصف الثالث الابتدائي، الفصل الدراسي الأول (١٢٨ صفحة، طبقة نصه غير صالحة للاقتباس، فروعيت كل صفحة بالعين على صورتها قبل النقل): فهرس الكتاب ص٤-٥؛ درس «من فضلك.. كرر المحاولة» ص١٠-١١ (نص القراءة الأدبي ومفرداته)؛ نشيد «أسرار النجاح» ص٣٤-٣٦ (الأهداف والنص والمفردات)؛ درس «ورقة من التاريخ» ص١٠٠ (نص القراءة المعلوماتي)؛ أهداف درس «البطل الخفي» ص٢٢ (أسماء الإشارة هؤلاء/أولئك)؛ فهرس ص٤ (أدوات الاستفهام: من – ما – هل – لماذا). نص الاستماع مكتوب لهذه الورقة (٤ جمل) بمفردات الوحدة الأولى، ومثبت في حقل teacherScript على مستوى الورقة فقط، ولا يظهر للتلميذ. ملاحظة على نص القسم المعلوماتي: الجدول يطلب نصًّا معلوماتيًّا لـ«تابع القراءة»، واستخدمت درس «ورقة من التاريخ» ص١٠٠ لأنه معلوماتي في مضمونه (تاريخ الكتابة والورق) وإن كان مصوغًا بصيغة المتكلم على لسان طفل. كل إجابات النموذج من عندي. | ورقة ٣: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60). نص الاستماع في teacherScript فقط.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 8
            },
            {
                "title": "الإملاء",
                "marks": 10
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 8
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 4
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 8
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 15,
        "marks": 18,
        "estimateMinutes": 90
    },
    {
        "id": "primary-4--arabic--spec-paper-3",
        "title": "اللغة العربية - الصف الرابع الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٤) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ الرَّابِعِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٤) فِي صَفْحَةِ ١٣ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf. الْجَدْوَلُ يَضَعُ الدَّرَجَاتِ عَلَى مِقْيَاسِ ٣٠ ثُمَّ يُضَاعِفُهَا، فَالْمَجْمُوعُ الْمَطْبُوعُ ٦٠ دَرَجَةً: ٣٠ × ٢ = ٦٠، وَقَدْ وُزِّعَتْ عَلَى ١٨ سُؤَالًا فِي الْوَرَقَةِ كَمَا يَأْتِي: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (نَصّ أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (نَصّ مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِيرُ الْكِتَابِيّ ٥ (٣+١+١) = ٣٠، ثُمَّ × ٢ = ٦٠. الزَّمَنُ الْمَطْبُوعُ: سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). نُصُوصُ الْقِرَاءَةِ وَالنَّشِيدِ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «طَرِيقُ السَّعَادَةِ» لِصَالِحٍ السُّوَيْسِيِّ الْقَيْرَوَانِيِّ ص٨٩، وَ«أَفْعَالٌ صَغِيرَةٌ وَنَتَائِجُ كَبِيرَةٌ» ص١١٩ (مَطْلَعُ النَّصِّ)، وَنَشِيدُ «فِي الْبُسْتَانِ» لِإِبْرَاهِيمَ عُمَرَ عَيَّادٍ ص١٣٣. نَصُّ الِاسْتِمَاعِ «كُلٌّ مِثَالُهُ حُلْم» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ. لَا صُوَرَ فِي هَذِهِ الْوَرَقَةِ؛ لِأَنَّ الْجَدْوَلَ لَا يَشْتَرِطُ بُنْدَ صُورَةٍ فِي هَذَا الصَّفِّ. | ورقة ٣: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60). نص الاستماع في teacherScript فقط.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 30,
        "estimateMinutes": 85
    },
    {
        "id": "primary-5--arabic--spec-paper-3",
        "title": "اللغة العربية - الصف الخامس الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٥) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ الْخَامِسِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٥) فِي صَفْحَةِ ١٤ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf، وَعُنْوَانُ الْجَدْوَلِ نَفْسُهُ يُصَرِّحُ بِالصَّفِّ الْخَامِسِ. الْمَجْمُوعُ: ٣٠ دَرَجَةً مَطْبُوعَةً تُضْرَبُ ×٢ لِتَصْحِيحِ الدَّرَجَةِ مِنْ ٦٠ (حَسَبَ قَرَارِ ١٣٦ بِتَارِيخِ ٢٠٢٤/٨/١٢ الْمَطْبُوعِ أَسْفَلَ الْجَدْوَلِ)، وَالزَّمَنُ الْمَطْبُوعُ سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). التَّوْزِيعُ فِي مِقْيَاسِ ٣٠: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِير ٥ (٣+١+١) = ٣٠، ثُمَّ ×٢ = ٦٠. نُصُوصُ الْقِرَاءَةِ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «لَمْ أُلَوِّثْ مَاءَ النَّهْرِ» ص١٠-١١، وَ«بَطَلُ كُلِّ الْمُشْكِلَاتِ» ص٢٤. أَمَّا الْأَنَاشِيدُ فَالْمَنْقُولُ فِي حَقْلِ النَّصِّ هُوَ مَطْلَعُ نَشِيدِ «حِكَايَةُ عَطَاءٍ» لِأَحْمَدَ شَوْقِي ص٣٩: الْبَيْتَانِ الْأَوَّلَانِ (النِّيلُ الْعَذْبُ هُوَ الْكَوْثَرْ / وَالْجَنَّةُ شَاطِئُهُ الْأَخْضَرْ، رَيَّانُ الصَّفْحَةِ وَالْمَنْظَرْ / مَا أَبْهَى الْخُلْدَ وَمَا أَنْظَرْ). وَقَدْ تُرِكَتْ بَقِيَّةُ الْأَبْيَاتِ خَارِجَ الْوَرَقَةِ لِأَنَّ تَرْتِيبَ الشَّطْرَيْنِ فِي عَمُودَيِ الصَّفْحَةِ لَمْ يَثْبُتْ حَرْفًا بِحَرْفٍ مِنَ الْمَسْحِ، وَلَا يُصْلَحُ الشِّعْرُ بِالتَّخْمِينِ. وَأَسْئِلَةُ الْأَنَاشِيدِ مَبْنِيَّةٌ عَلَى الْبَيْتَيْنِ وَعَلَى مُفْرَدَاتِ النَّصِّ الْمَطْبُوعَةِ مَعَهُ. نَصُّ الِاسْتِمَاعِ «سِرُّ الْحَيَاةِ» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ. | ورقة ٣: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60). نص الاستماع في teacherScript فقط.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 18,
        "estimateMinutes": 105
    },
    {
        "id": "primary-6--arabic--spec-paper-3",
        "title": "اللغة العربية - الصف السادس الابتدائي - الفصل الدراسي الأول - ورقة نموذجية على مواصفات الوزارة",
        "subject": "اللغة العربية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 150,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Arabic_1_2_3_4_5_6.pdf",
        "skipped": "لا يوجد قسم ناقص. الجدول (٥) لا يطبع أي بند قائم على صورة، فالورقة من غير صور ولا تحتاج ملفات PNG.",
        "note": "أُعِدَّتْ هَذِهِ الْوَرَقَةُ عَلَى جَدْوَلِ مُوَاصَفَاتِ الصَّفِّ السَّادِسِ الِابْتِدَائِيِّ - اللُّغَةِ الْعَرَبِيَّةِ - التَّرْمِ الْأَوَّلِ، الْجَدْوَلُ (٦) فِي صَفْحَةِ ١٥ مِنْ مِلَفِّ Arabic_1_2_3_4_5_6.pdf، وَعُنْوَانُ الْجَدْوَلِ يُصَرِّحُ بِالصَّفِّ السَّادِسِ. الْمَجْمُوعُ: ٣٠ دَرَجَةً مَطْبُوعَةً تُضْرَبُ ×٢ لِتَصْحِيحِ الدَّرَجَةِ مِنْ ٦٠ (قَرَارُ ١٣٦ بِتَارِيخِ ٢٠٢٤/٨/١٢)، وَالزَّمَنُ سَاعَتَانِ وَنِصْف (١٥٠ دَقِيقَةً). التَّوْزِيعُ فِي مِقْيَاسِ ٣٠: الِاسْتِمَاع ٣ (١+١+١) + الْإِمْلَاء ٣ + الْقِرَاءَة (أَدَبِيّ) ٥ (١+٢+٢) + تَابِعُ الْقِرَاءَة (مَعْلُومَاتِيّ) ٤ (١+١+٢) + الْأَنَاشِيد ٣ (٢+١) + النَّحْو ٥ (٢+١+١+١) + الْخَطّ ٢ + التَّعْبِير ٥ (٣+١+١) = ٣٠، ثُمَّ ×٢ = ٦٠. النُّصُوصُ مَنْقُولَةٌ حَرْفِيًّا مِنْ كِتَابِ الطَّالِبِ: «كَنْزٌ لَا يُقَدَّرُ بِثَمَنٍ» ص١٠، وَ«اصْنَعْ قَرَارَكَ» ص٢٥، وَنَصُّ «إِلَى الشَّبَابِ» لِإِبْرَاهِيمَ نَاجِي ص٤٠ كَامِلًا (سِتَّةُ أَبْيَاتٍ). نَصُّ الِاسْتِمَاعِ «سَمَرُ تُطَوِّرُ نَفْسَهَا» ص١٤٦ مَوْضُوعٌ كَامِلًا فِي حَقْلِ teacherScript عَلَى مُسْتَوَى الْوَرَقَةِ، وَلَا يَظْهَرُ مِنْهُ شَيْءٌ فِي أَيِّ حَقْلٍ يَرَاهُ التِّلْمِيذُ. | ورقة ٣: كل النصوص والأسئلة جديدة، والأرقام مطابقة للجدول (المجموع 60). نص الاستماع في teacherScript فقط.",
        "sections": [
            {
                "title": "الاستماع",
                "marks": 6
            },
            {
                "title": "الإملاء",
                "marks": 6
            },
            {
                "title": "القراءة (نص أدبي)",
                "marks": 10
            },
            {
                "title": "تابع القراءة (نص معلوماتي)",
                "marks": 8
            },
            {
                "title": "الأناشيد",
                "marks": 6
            },
            {
                "title": "النحو",
                "marks": 10
            },
            {
                "title": "الخط",
                "marks": 4
            },
            {
                "title": "التعبير الكتابي",
                "marks": 10
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 18,
        "estimateMinutes": 105
    },
    {
        "id": "primary-1--english--spec-paper-3",
        "title": "English (First Foreign Language) - First Year Primary - First Term - Model paper per the ministry specification - paper 3",
        "subject": "اللغة الإنجليزية",
        "year": "primary-1",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: every component the table prints is present, and each picture it asks for is supplied as a real PNG drawing in the images map.",
        "note": "Model paper, not issued by the ministry. The First Year Primary table prints: 30 marks, one hour and a half. A. Listening 3: three groups of two words, with a clear picture for each group; the learner circles the word heard, one mark each. B. Reading 6: three pictures and three words to match (3, one mark each); three pictures with one word under each, tick if it matches and cross if it does not (3, one mark each). C. Writing 21: four pictures to count and write the number (8, two marks each); four pictures with a word under each missing one letter (8, two marks each); one sentence of three to four words to copy in clear handwriting (5). 3+6+21 = 30, checked section by section and against the printed total; item count 18. SOURCES: the words, sounds and structures come from the Term 1 student book for primary one. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 3-4) by unit instead of a lesson page: Unit 1 «Welcome to My School» (What's your name? Hello! Goodbye! This is a ... I can see ...; bag, pencil, book, teacher, board, friends; letters Tt and Ii), Unit 2 «The Garden of Colors and Shapes» (What's this? This is a ... The grass is green. The sky is blue. The flower is red.; grass, flower, tree, sky, bird, butterfly, circle, square, triangle; letters Ss and Aa) and Unit 4 «My Body and My Senses» (I have 1 nose. I can see with my eyes.; letters Rr, Ee, Cc, Kk, Mm). LISTENING: the table asks for three groups of two words to circle; the groups here are cat / hat, pen / ten and bag / bat, and the teacher reads one word from each group. PICTURES: every picture the table asks for is supplied as a real PNG drawing in the images map (prim1en-fig-cat, prim1en-fig-pen, prim1en-fig-bag, prim1en-fig-tree, prim1en-fig-flower, prim1en-fig-sun, prim1en-fig-count-2-apples, prim1en-fig-count-3-balls, prim1en-fig-count-4-pencils, prim1en-fig-count-5-stars), and each item carries its key in the image field. All model answers are mine. | PAPER 3: all texts and items are new; the printed marks are unchanged (total 30). Paper 3 reuses the paper-2 pictures and adds four new counting pictures: p1en3-c6balls, p1en3-c1star, p1en3-c4apples, p1en3-c3pencils.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 6
            },
            {
                "title": "C. Writing",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 0,
        "estimateMinutes": 180
    },
    {
        "id": "primary-2--english--spec-paper-3",
        "title": "English (First Foreign Language) - Second Year Primary - First Term - Model paper per the ministry specification - paper 3",
        "subject": "اللغة الإنجليزية",
        "year": "primary-2",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped. Every component the table prints is present, and each picture it asks for is supplied as a real PNG drawing in the images map.",
        "note": "Model paper, not issued by the ministry. The Second Year Primary table prints: 30 marks, one hour and a half. A. Listening 3: three groups of two words, with a picture for each group; the learner circles the word heard, one mark each. B. Reading 6: three sentences to match with three pictures (3, one mark each); three sentences with one deletion each and a box of three words (3, one mark each). C. Writing 21: four pictures with a word under each and one missing letter (8, two marks each); four pictures with two given words to write one simple sentence (8, two marks each); one sentence of four to five words to copy in clear handwriting (5). 3+6+21 = 30, checked section by section and against the printed total; item count 18. SOURCES: the words, sounds and structures come from the Term 1 student book for primary two. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 4-5) by unit instead of a lesson page: Unit 1 «Let's Get Started!» (Hello, I'm Ali. What's your name? This is a chair. That is a desk.; classroom objects: teacher, chair, desk, eraser, book, ruler, bag, window, door, board, pencil case; short vowels /æ/, /e/, /ɪ/ in cat, hat, cap, pen, ten, red, zip, big, pin), Unit 2 «Colors, Shapes, and Numbers 1-20» (This is a red circle. What colour is this? How many pencils do you have?; short /ɒ/, short /ʌ/, long /eɪ/ in dog, box, fox, sun, cup, bun, cake, lake, snake), Unit 3 «Classroom Actions and Routines» (I read a book. What do you do? I draw. Stand up. Open your book.; write, draw, read, colour, clean, play, sit, stand, raise, open, close, sing) and Unit 4 «My Family» (Who's this? This is my sister.; mother, father, sister, brother, grandmother). LISTENING: the table asks for three groups of two words to circle; the groups here are cat / hat, pen / ten, book / look, and the teacher reads one word from each group. PICTURES: the table builds exercises 1, 2, 4 and 5 on pictures. Every picture is supplied as a real PNG drawing in the paper's images map, and each item that needs a picture carries its key in the image field: prim2en-fig-cat, prim2en-fig-pen, prim2en-fig-book, prim2en-fig-red-circle, prim2en-fig-bag, prim2en-fig-sun, prim2en-fig-boy-read, prim2en-fig-girl-draw, prim2en-fig-sister. Exercise 2 keeps the table's matching form: the three sentences are printed inside each of its three items, and each item shows one picture to match. All model answers are mine. | PAPER 3: all texts and items are new; the printed marks are unchanged (total 30). Paper 3 reuses the six paper-2 pictures.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 3
            },
            {
                "title": "B. Reading",
                "marks": 6
            },
            {
                "title": "C. Writing",
                "marks": 21
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 18,
        "marks": 0,
        "estimateMinutes": 180
    },
    {
        "id": "primary-3--english--spec-paper-3",
        "title": "English (First Foreign Language) - Third Year Primary - First Term - Model paper per the ministry specification - paper 3",
        "subject": "اللغة الإنجليزية",
        "year": "primary-3",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: every component the table prints is present, and the three pictures of exercise 4 are supplied as real PNG drawings in the images map.",
        "note": "Model paper, not issued by the ministry. The Third Year Primary table prints: 30 marks, one hour and a half. A. Listening 6: four words with four missing letters for sounds the learners have studied, one mark and a half each. B. Reading 12: six multiple-choice questions with three options each, three on vocabulary and three on structures (3, half a mark each); a dialog of 20-30 words with two deletions and a box of three words (1, half a mark each); three pictures with a scrambled word under each, one mark each (3); an unseen text of 50-60 words with two multiple-choice questions (1) and two open-ended questions at two marks (4) = 5. C. Writing 12: two scrambled sentences of about six words each (1, half a mark each); two statements to punctuate, two missing marks each (4); a paragraph of three sentences of not less than 15 words using three guiding words (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 6+12+12 = 30, checked section by section and against the printed total; item count 24. ONE CONTRADICTION IN THE TABLE, stated here: exercise 7 is headed four marks but says one mark each for two statements. Following the printed section total and the printed grand total, each statement carries two marks; otherwise the writing section would be 10 instead of the printed 12 and the paper 28 instead of 30. SOURCES: the sounds and the vocabulary come from the Term 1 student book for primary three. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 4-5) by unit instead of a lesson page: Unit 1 «Let's Learn Together!» (verb to be; greetings: good morning, I'm fine, see you later; digraph «wh» = /w/: what, whale, white), Unit 2 «My Family and I» (possessive pronouns; family and jobs vocabulary: grandmother, uncle, cousin, baker, pilot, farmer; digraph «ph» = /f/: phone, elephant, graph), Unit 3 «New Adventures» (prepositions of place; house, museum, supermarket, park, library, train station; digraph «ck» = /k/: duck, neck, truck). LISTENING: the table gives words with missing letters rather than a listening text; the words here are whale, phone, duck and elephant, and the teacher reads each word aloud. TEXTS: the dialog, the unscrambled words and the reading text are written for this paper (23 and 58 words); the table asks for an unseen text here, so no book page is claimed for it. PICTURES: exercise 4 of the table asks the learner to look at three pictures and unscramble the word under each. The three pictures are supplied as real PNG drawings in the paper's images map (prim3en-fig-cat, prim3en-fig-fish, prim3en-fig-book), and each of the three items carries its key in the image field. All model answers are mine. | PAPER 3: all texts and items are new; the printed marks are unchanged (total 30). Paper 3 reuses three paper-2 pictures for the letter-rearranging items.",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 6
            },
            {
                "title": "B. Reading",
                "marks": 12
            },
            {
                "title": "C. Writing",
                "marks": 12
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 4,
        "estimateMinutes": 170
    },
    {
        "id": "primary-4--english--spec-paper-3",
        "title": "English (First Foreign Language) - Fourth Year Primary - First Term - Model paper per the ministry specification - paper 3",
        "subject": "اللغة الإنجليزية",
        "year": "primary-4",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Fourth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 50 words followed by four sentences for True/False, half a mark each. B. Reading 13: six multiple-choice questions, three on vocabulary and three on structures (3, half a mark each); an unseen text of 40-50 words with four deletions and a box of five words (2, half a mark each); an unseen text of 70-80 words with two multiple-choice questions at one mark (2) and three open-ended questions at two marks (6) = 8. C. Writing 15: four sentences with the correct form of the words in brackets (4, one mark each); two statements to punctuate, two missing marks each (4); a paragraph of four sentences of not less than 20 words using three guiding words (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+13+15 = 30, checked section by section and against the printed total; item count 26. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary four. The copy in the library is an image scan, so the items cite the book's printed Scope and Sequence (pages 3-5) by unit instead of a lesson page: Unit 1 «The Five Senses» (present simple affirmative; taste, smell, hear, touch, senses, energy, sharp mind), Unit 2 «My Community» (present simple negative and questions; sugarcane, community, neighbour, trash bin, traffic, tour guide), Unit 3 «Animals In Our World» (vet, bear, guide, endangered, safe), Unit 4 «Egypt - My Homeland» (Pyramids, tourists, Khan El Khalili Bazaar) and Unit 5 «A Day At Work» (superlative adjectives). LISTENING: the table asks for a text of about 50 words; the script (50 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (45 and 76 words); the table asks for unseen texts here, so no book page is claimed for them. All model answers are mine. | PAPER 3: all texts and items are new; the printed marks are unchanged (total 30).",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 13
            },
            {
                "title": "C. Writing",
                "marks": 15
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 26,
        "marks": 5,
        "estimateMinutes": 180
    },
    {
        "id": "primary-5--english--spec-paper-3",
        "title": "English (First Foreign Language) - Fifth Year Primary - First Term - Model paper per the ministry specification - paper 3",
        "subject": "اللغة الإنجليزية",
        "year": "primary-5",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Fifth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 60 words followed by four sentences for True/False, half a mark each. B. Reading 11: four multiple-choice questions on vocabulary and structure (2, half a mark each); an unseen text of 50-60 words with four deletions and a box of five words (2, half a mark each); an unseen text of 80-90 words with two multiple-choice questions (1) and three open-ended questions at two marks (6) = 7. C. Writing 17: two sentences with the correct form of the words in brackets (4, two marks each); two scrambled statements of not less than six words (2, one mark each); two statements to punctuate, two missing marks each (4); a text of not less than 40 words using three guiding elements (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+11+17 = 30, checked section by section and against the printed total; item count 24. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary five (English, first term, 113 pages, with a readable text layer). The book's printed Scope and Sequence gives, for Unit 1 «Food, Nature, and Culture», the vocabulary crocodile, hunt, water weeds, insects, trunk, crown, care for, selfish, shade, branch, recipe, flyer and adverbs of frequency as the language in use; for Unit 2 «My Healthy Body», fit, mental health, stressed, lungs, muscles, organ, blood, vessels, oxygen, nutrients and the indefinite articles and quantifiers (some, any); for Unit 3 «When Nature Changes», storm, flood, drought, wildfire, heatwave, safely, peaceful, leaped, pond, well, flies and the past simple. Items are drawn from those printed lists (pages 3-4 of the book). LISTENING: the table asks for a text of about 60 words; the script (59 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (60 and 84 words); the table asks for unseen texts here, so no book page is claimed for them. All model answers are mine. | PAPER 3: all texts and items are new; the printed marks are unchanged (total 30).",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 11
            },
            {
                "title": "C. Writing",
                "marks": 17
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 3,
        "estimateMinutes": 180
    },
    {
        "id": "primary-6--english--spec-paper-3",
        "title": "English (First Foreign Language) - Sixth Year Primary - First Term - Model paper per the ministry specification - paper 3",
        "subject": "اللغة الإنجليزية",
        "year": "primary-6",
        "kind": "ours",
        "minutes": 90,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_1_2_3_4_5_6.pdf",
        "skipped": "Nothing skipped: the table needs no story or set text of its own, and every printed component is present.",
        "note": "Model paper, not issued by the ministry. The Sixth Year Primary table prints: 30 marks, one hour and a half. A. Listening 2: a listening text of about 70 words followed by four sentences for True/False, half a mark each. B. Reading 11: four multiple-choice questions on vocabulary and structure (2, half a mark each); an unseen text of 60-70 words with four deletions and a box of five words (2, half a mark each); an unseen text of 90-100 words with two multiple-choice questions (1) and three open-ended questions at two marks (6) = 7. C. Writing 17: two sentences with the correct form of the words in brackets (4, two marks each); two scrambled statements of not less than six words (2, one mark each); two statements to punctuate, two missing marks each (4); a text of not less than 60 words using two guiding elements (7: 2 relevance, 2 vocabulary, 1 grammar, 1 spelling, 1 punctuation). 2+11+17 = 30, checked section by section and against the printed total; item count 24. SOURCES: the vocabulary and structure items come from the Term 1 student book for primary six (English, first term, with the British Council): Unit 1 «Amazing places in Egypt» (present simple; souvenirs, ancient sites, coral reefs, marine life), Unit 2 «Our Nature» (present continuous; weeds, hibiscus, basil, habitat, environment) and Unit 3 «Community Builders» (can / can't - able to; paramedic, architect, water engineer, mechanic, tailor). The book's Scope and Sequence is the printed source of these lists. The copy in the library is an image scan with no reliable page numbers in the extracted text, so the items cite the unit and the printed list instead of a page number. LISTENING: the table asks for a text of about 70 words; the script (68 words) sits in the paper-level teacherScript field, which is not shown to the student so the teacher can read it aloud. TEXTS: the two reading texts and the writing task are written for this paper (63 and 92 words); no book page is claimed for them, and the table asks for unseen texts here. All model answers are mine. | PAPER 3: all texts and items are new; the printed marks are unchanged (total 30).",
        "sections": [
            {
                "title": "A. Listening",
                "marks": 2
            },
            {
                "title": "B. Reading",
                "marks": 11
            },
            {
                "title": "C. Writing",
                "marks": 17
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 24,
        "marks": 3,
        "estimateMinutes": 180
    },
    {
        "id": "sec-3--statistics--spec-paper-3",
        "title": "الإحصاء — الصف الثالث الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الإحصاء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": 180,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_AR__3_Secondary_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من ورقة المواصفات الرسمية للإحصاء (الصف الثالث الثانوي) بنفس تقسيم الورقة الثانية: ٣٥ سؤالًا مجموعها ٦٠ درجة، والزمن ١٨٠ دقيقة. أولاً: عشر جزئيات موضوعية بدرجة لكل جزئية (١٠ درجات)، ثانياً: ثلاث وعشرون جزئية موضوعية بدرجتين لكل جزئية (٤٦ درجة)، ثالثاً: سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات). وجدول المواصفات لا يضع توزيعًا لمستويات الأهداف في هذه الورقة، فلم تُدرج المستويات. والأسئلة جديدة: مقاييس النزعة المركزية والتشتت، والاحتمالات والحدث المتمم والمتنافي، ومعامل الارتباط وخط الانحدار، والتوزيع الطبيعي وقيم z والخطأ المعياري والتقدير والفرض الصفري.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال درجة واحدة»",
                "marks": 10
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (الاختيار من متعدد) «كل سؤال من درجتين»",
                "marks": 46
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال درجتان»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 35,
        "marks": 56,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--biology--spec-paper-3",
        "title": "الأحياء — الصف الثالث الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الأحياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "الهيكل منقول من ورقة المواصفات الرسمية للأحياء (الصف الثالث الثانوي) بنفس تقسيم الورقة الثانية: ٤٦ سؤالًا مجموعها ٦٠ درجة. أولاً: ٣٢ جزئية موضوعية بدرجة لكل جزئية (٣٢ درجة)، ثانياً: ١٢ جزئية موضوعية بدرجتين لكل جزئية (٢٤ درجة)، ثالثاً: سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات). وجدول المواصفات لا يضع توزيعًا لمستويات الأهداف في هذه الورقة، فلم تُدرج المستويات. والأسئلة جديدة: الدعامة والحركة، والغدد والهرمونات، والتكاثر في النبات والإنسان، والمناعة، والوراثة والبيولوجيا الجزيئية والهندسة الوراثية.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجة واحدة»",
                "marks": 32
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجتين»",
                "marks": 24
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال من درجتين»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 56,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--chemistry--spec-paper-3",
        "title": "الكيمياء — الصف الثالث الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الكيمياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "الهيكل على صيغة مواد العلم في الصف الثالث الثانوي بنفس تقسيم الورقة الثانية: ٤٦ سؤالًا مجموعها ٦٠ درجة. أولاً: ٣٢ جزئية موضوعية بدرجة لكل جزئية (٣٢ درجة)، ثانياً: ١٢ جزئية موضوعية بدرجتين لكل جزئية (٢٤ درجة)، ثالثاً: سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات). وجدول المواصفات لا يضع توزيعًا لمستويات الأهداف في هذه الورقة، فلم تُدرج المستويات. والأسئلة جديدة: الحساب الكيميائي والمول والحجم المولي، وبنية الذرة والنظائر وأعداد الكم والجدول الدوري، والأحماض والقواعد وpH، والأكسدة والاختزال والخلية الجلفانية، وسرعة التفاعل والاتزان، والكيمياء العضوية والألكانات والكحولات.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجة واحدة»",
                "marks": 32
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجتين»",
                "marks": 24
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال من درجتين»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 56,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--physics--spec-paper-3",
        "title": "الفيزياء — الصف الثالث الثانوي — ورقة ٣ على جدول المواصفات الرسمي",
        "subject": "الفيزياء",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_AR_3_Secondary_2.pdf",
        "skipped": null,
        "note": "الهيكل على صيغة مواد العلم في الصف الثالث الثانوي بنفس تقسيم الورقة الثانية: ٤٦ سؤالًا مجموعها ٦٠ درجة. أولاً: ٣٢ جزئية موضوعية بدرجة لكل جزئية (٣٢ درجة)، ثانياً: ١٢ جزئية موضوعية بدرجتين لكل جزئية (٢٤ درجة)، ثالثاً: سؤالان مقاليان بدرجتين لكل سؤال (٤ درجات). وجدول المواصفات لا يضع توزيعًا لمستويات الأهداف في هذه الورقة، فلم تُدرج المستويات. والأسئلة جديدة: الحركة والسرعة والتسارع وقوانين نيوتن، والشغل والطاقة والقدرة، والضغط والطفو، والحرارة والتمدد، والصوت والضوء والانعكاس والانكسار، مع أسئلة حسابية في كل محور.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجة واحدة»",
                "marks": 32
            },
            {
                "title": "ثانياً: الأسئلة الموضوعية (اختيار من متعدد) «كل سؤال من درجتين»",
                "marks": 24
            },
            {
                "title": "ثالثاً: الأسئلة المقالية «كل سؤال من درجتين»",
                "marks": 4
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 56,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--arabic--spec-paper-3",
        "title": "اللغة العربية — الصف الثالث الثانوي — ورقة ٣ على هيكل الاختبار الاسترشادي الرسمي",
        "subject": "اللغة العربية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Arabic_3Secondary_2.pdf",
        "skipped": null,
        "note": "الورقة على هيكل النموذج الاسترشادي الرسمي للصف الثالث الثانوي: ٥٥ سؤالًا موزعة على القراءة والفهم (نصان، ١٤ سؤالًا)، والأدب والنصوص (١٢)، والبلاغة (٩)، والنحو (١٧)، والتعبير (٣). نصوص القراءة جديدة، وكل سؤال يحمل في متنه الجملة أو العبارة التي يسأل عنها، ولا يحيل إلى نص خارج الورقة. وتوزيع درجات الورقة الرسمي غير متاح في ملف المواصفات المتاح، فلم تُدرج درجات لكل سؤال.",
        "sections": [
            {
                "title": "أولاً: القراءة والفهم — النص الأول (٧ أسئلة)",
                "marks": null
            },
            {
                "title": "أولاً: القراءة والفهم — النص الثاني (٧ أسئلة)",
                "marks": null
            },
            {
                "title": "ثانياً: الأدب والنصوص (١٢ سؤالاً)",
                "marks": null
            },
            {
                "title": "ثالثاً: البلاغة والتحليل الأدبي (٩ أسئلة)",
                "marks": null
            },
            {
                "title": "رابعاً: النحو (١٧ سؤالاً)",
                "marks": null
            },
            {
                "title": "خامساً: التعبير (٣ أسئلة)",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 55,
        "marks": 54,
        "estimateMinutes": 90
    },
    {
        "id": "sec-3--history--spec-paper-3",
        "title": "التاريخ — الصف الثالث الثانوي — ورقة ٣ على هيكل النموذج الاسترشادي الرسمي",
        "subject": "التاريخ",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/History_3_Secondary_2.pdf",
        "skipped": null,
        "note": "الورقة على هيكل النموذج الاسترشادي الرسمي للصف الثالث الثانوي: ٤٤ سؤالًا موضوعيًّا وسؤالان مقاليان، دون درجات لكل سؤال لأن ملفات تالتة ثانوي لا تحمل توزيع درجات، ودون مستويات أهداف ودون زمن. الأسئلة جديدة على المحاور نفسها: الحملة الفرنسية، وبناء الدولة الحديثة في عهد محمد علي وعباس وسعيد وإسماعيل، والحركة العرابية والاحتلال، والحركة الوطنية وثورة ١٩١٩، ودستور ١٩٢٣ ومعاهدة ١٩٣٦، وثورة ٢٣ يوليو وما بعدها حتى ٢٠١٣.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — ٤٤ سؤالاً",
                "marks": null
            },
            {
                "title": "ثانياً: الأسئلة المقالية — سؤالان",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--geography--spec-paper-2",
        "title": "الجغرافيا — الصف الثالث الثانوي — ورقة ٢ على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الجغرافيا السياسية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_2.pdf",
        "skipped": null,
        "note": "الورقة على هيكل النموذج الاسترشادي الرسمي للصف الثالث الثانوي: ٤٤ سؤالًا موضوعيًّا وسؤالان مقاليان، دون درجات لكل سؤال ودون مستويات أهداف ودون زمن، اتباعًا لملفات تالتة ثانوي. موضوعاتها جديدة ومختلفة عن الورقة الأولى: جغرافية مصر الطبيعية والبشرية والاقتصادية (الموقع والسطح والمناخ والموارد والسكان والزراعة والصناعة والنقل والسياحة)، وقضايا الجغرافيا السياسية (الحدود، وحوض النيل، والدولة الحبيسة، والتكتلات الإقليمية).",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — ٤٤ سؤالاً",
                "marks": null
            },
            {
                "title": "ثانياً: الأسئلة المقالية — سؤالان",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--geography--spec-paper-3",
        "title": "الجغرافيا — الصف الثالث الثانوي — ورقة ٣ على هيكل النموذج الاسترشادي الرسمي",
        "subject": "الجغرافيا السياسية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Geography_3_Secondary_2.pdf",
        "skipped": null,
        "note": "الورقة على هيكل النموذج الاسترشادي الرسمي للصف الثالث الثانوي: ٤٤ سؤالًا موضوعيًّا وسؤالان مقاليان، دون درجات لكل سؤال ودون مستويات أهداف ودون زمن، اتباعًا لملفات تالتة ثانوي. موضوعاتها جديدة ومختلفة عن الورقتين الأولى والثانية: الأمن الغذائي والمائي، والتصحر والتلوث وتغير المناخ، والطاقة المتجددة والتدوير، ومؤشرات التنمية والبشرية والسكان والتحضر، والتجارة والتكتلات والاستثمار، والمشروعات القومية ومحميات مصر.",
        "sections": [
            {
                "title": "أولاً: الأسئلة الموضوعية (الاختيار من متعدد) — ٤٤ سؤالاً",
                "marks": null
            },
            {
                "title": "ثانياً: الأسئلة المقالية — سؤالان",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 44,
        "estimateMinutes": 85
    },
    {
        "id": "sec-3--islamic-education--spec-paper-2",
        "title": "التربية الدينية الإسلامية — الصف الثالث الثانوي — ورقة ٢ من بنك أسئلة الموقع",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Islamic_religion_Sec3.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (isl3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٦ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثالثة لنفس المادة.",
        "sections": [
            {
                "title": "الوحدة الأولى: دروس وعبر — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: الإسلام والتنوع — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: التسامح في الإسلام — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الرابعة: منزلة العقل في الإسلام — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الخامسة: التكافل في الإسلام — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة السادسة: الإسلام والعفة — ٧ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--islamic-education--spec-paper-3",
        "title": "التربية الدينية الإسلامية — الصف الثالث الثانوي — ورقة ٣ من بنك أسئلة الموقع",
        "subject": "التربية الدينية الإسلامية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Islamic_religion_Sec3.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (isl3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٦ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثانية لنفس المادة.",
        "sections": [
            {
                "title": "الوحدة الأولى: دروس وعبر — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: الإسلام والتنوع — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: التسامح في الإسلام — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الرابعة: منزلة العقل في الإسلام — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الخامسة: التكافل في الإسلام — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة السادسة: الإسلام والعفة — ٨ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--christian-education--spec-paper-2",
        "title": "التربية الدينية المسيحية — الصف الثالث الثانوي — ورقة ٢ من بنك أسئلة الموقع",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Christian_religion_Sec3.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (christ3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٥ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثالثة لنفس المادة.",
        "sections": [
            {
                "title": "الوحدة الأولى: العقيدة — ١١ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: العبادة — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: القضايا المعاصرة من منظور مسيحي — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الرابعة: تاريخ الكنيسة — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الخامسة: القيم والعلاقات الإنسانية — ١٠ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--christian-education--spec-paper-3",
        "title": "التربية الدينية المسيحية — الصف الثالث الثانوي — ورقة ٣ من بنك أسئلة الموقع",
        "subject": "التربية الدينية المسيحية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Christian_religion_Sec3.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (christ3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٥ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثانية لنفس المادة.",
        "sections": [
            {
                "title": "الوحدة الأولى: العقيدة — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: العبادة — ١١ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: القضايا المعاصرة من منظور مسيحي — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الرابعة: تاريخ الكنيسة — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الخامسة: القيم والعلاقات الإنسانية — ١١ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--psychology--spec-paper-2",
        "title": "علم النفس والاجتماع — الصف الثالث الثانوي — ورقة ٢ من بنك أسئلة الموقع",
        "subject": "علم النفس والاجتماع",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Psychology_Sociology_Sec3.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (psy3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٦ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثالثة لنفس المادة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الذكاء والتعلم — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: النمو الإنساني — ٦ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: الشخصية وأساليب التوافق النفسي والاجتماعي — ٩ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الأولى: نظرية علم الاجتماع والعمليات الاجتماعية — ٩ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: علم الاجتماع وقضايا التنمية — ٩ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: علم الاجتماع وبعض القضايا المجتمعية — ٦ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--psychology--spec-paper-3",
        "title": "علم النفس والاجتماع — الصف الثالث الثانوي — ورقة ٣ من بنك أسئلة الموقع",
        "subject": "علم النفس والاجتماع",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Psychology_Sociology_Sec3.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (psy3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٦ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثانية لنفس المادة.",
        "sections": [
            {
                "title": "الوحدة الأولى: الذكاء والتعلم — ٦ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: النمو الإنساني — ٧ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: الشخصية وأساليب التوافق النفسي والاجتماعي — ٨ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الأولى: نظرية علم الاجتماع والعمليات الاجتماعية — ٩ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثانية: علم الاجتماع وقضايا التنمية — ٩ سؤالًا",
                "marks": null
            },
            {
                "title": "الوحدة الثالثة: علم الاجتماع وبعض القضايا المجتمعية — ٧ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--national-education--spec-paper-2",
        "title": "التربية الوطنية — الصف الثالث الثانوي — ورقة ٢ من بنك أسئلة الموقع",
        "subject": "التربية الوطنية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/National_Education_Sec3_tr1.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (nat3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٤ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثالثة لنفس المادة.",
        "sections": [
            {
                "title": "الفصل الأول: القانون والدستور — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الفصل الثاني: الديمقراطية — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الفصل الثالث: الأحزاب السياسية — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الفصل الرابع: المشاركة السياسية أساس الممارسة الديمقراطية — ١٦ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    },
    {
        "id": "sec-3--national-education--spec-paper-3",
        "title": "التربية الوطنية — الصف الثالث الثانوي — ورقة ٣ من بنك أسئلة الموقع",
        "subject": "التربية الوطنية",
        "year": "sec-3",
        "kind": "ours",
        "minutes": null,
        "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/National_Education_Sec3_tr1.pdf",
        "skipped": null,
        "note": "الورقة مبنية بالكامل من بنك أسئلة الموقع لنفس المادة والصف (nat3s-t1): ٤٦ سؤالًا موضوعيًّا منقولة كما هي بنصوصها وخياراتها وإجاباتها وشرحها، بدون أي سؤال مؤلَّف جديد، وبدون درجات لكل سؤال أو مستويات أهداف أو زمن. والأسئلة موزعة على ٤ أقسام حسب وحدات الكتاب، ولا تتكرر مع الورقة الثانية لنفس المادة.",
        "sections": [
            {
                "title": "الفصل الأول: القانون والدستور — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الفصل الثاني: الديمقراطية — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الفصل الثالث: الأحزاب السياسية — ١٠ سؤالًا",
                "marks": null
            },
            {
                "title": "الفصل الرابع: المشاركة السياسية أساس الممارسة الديمقراطية — ١٦ سؤالًا",
                "marks": null
            }
        ],
        "totalMarks": null,
        "document": false,
        "questionCount": 46,
        "marks": 46,
        "estimateMinutes": 70
    }
];

export const paperLoaders: Record<string, () => Promise<{ paper: ModelPaper; images: Record<string, string> }>> = {
    "eng-sec3-m1": () => import('./eng-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "eng-sec3-m2": () => import('./eng-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "chem-sec3-m1": () => import('./chem-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "chem-sec3-m2": () => import('./chem-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "chem-sec3-m3": () => import('./chem-sec3-m3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "ar-sec3-m1": () => import('./ar-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "ar-sec3-m2": () => import('./ar-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "geo-sec3-m1": () => import('./geo-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "geo-sec3-m2": () => import('./geo-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "hist-sec3-m2": () => import('./hist-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "fr-sec3-m1": () => import('./fr-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "puremath-sec3-m1": () => import('./puremath-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "puremath-sec3-m2": () => import('./puremath-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "applied-sec3-m2": () => import('./applied-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "statistics-sec3-m2": () => import('./statistics-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "statistics-sec3-m1": () => import('./statistics-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "statistics-sec3-en2": () => import('./statistics-sec3-en2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "physics-sec3-m1": () => import('./physics-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "physics-sec3-m2": () => import('./physics-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "physics-sec3-m3": () => import('./physics-sec3-m3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "physics-sec3-m4": () => import('./physics-sec3-m4').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "phy-sec3-model-1": () => import('./phy-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "phy-sec3-model-2": () => import('./phy-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "chem-sec3-model-1": () => import('./chem-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "chem-sec3-model-2": () => import('./chem-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "bio-sec3-model-1": () => import('./bio-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "bio-sec3-model-2": () => import('./bio-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "puremath-sec3-model-1": () => import('./puremath-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "puremath-sec3-model-2": () => import('./puremath-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "applied-sec3-model-1": () => import('./applied-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "applied-sec3-model-2": () => import('./applied-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "statistics-sec3-model-1": () => import('./statistics-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "statistics-sec3-model-2": () => import('./statistics-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "arabic-sec3-model-1": () => import('./arabic-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "arabic-sec3-model-2": () => import('./arabic-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "eng-sec3-model-1": () => import('./eng-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "eng-sec3-model-2": () => import('./eng-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "french-sec3-m1": () => import('./french-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "french-sec3-m2": () => import('./french-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "geo-sec3-model-1": () => import('./geo-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "bio-sec3-m1": () => import('./bio-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "bio-sec3-m2": () => import('./bio-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "geo-sec3-model-2": () => import('./geo-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "puremath-sec3-en1": () => import('./puremath-sec3-en1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "puremath-sec3-en2": () => import('./puremath-sec3-en2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "his-sec3-m1": () => import('./his-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "his-sec3-m2": () => import('./his-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "psy-sec3-m1": () => import('./psy-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "psy-sec3-m2": () => import('./psy-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "ict-sec3-m1": () => import('./ict-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "ict-sec3-m2": () => import('./ict-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "statistics-sec3-ar1": () => import('./statistics-sec3-ar1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "his-sec3-m3": () => import('./his-sec3-model-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "bio-sec3-ar1": () => import('./bio-sec3-ar1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "nat-sec3-m1": () => import('./nat-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "nat-sec3-m2": () => import('./nat-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "en2-sec3-m1": () => import('./en2-sec3-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "en2-sec3-m2": () => import('./en2-sec3-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "bio-sec3-ar2": () => import('./bio-sec3-ar2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "fr2-sec3-m1": () => import('./fr2-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "fr2-sec3-m2": () => import('./fr2-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "de-sec3-m1": () => import('./de-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "de-sec3-m2": () => import('./de-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "es-sec3-m1": () => import('./es-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "es-sec3-m2": () => import('./es-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "it-sec3-m1": () => import('./it-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "it-sec3-m2": () => import('./it-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "chem-sec3-ar1": () => import('./chem-sec3-ar1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "his-sec3-m4": () => import('./his-sec3-model-4').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "isl-sec3-m1": () => import('./isl-sec3-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "isl-sec3-m2": () => import('./isl-sec3-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "chem-sec3-ar2": () => import('./chem-sec3-ar2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "statistics-sec3-ar2": () => import('./statistics-sec3-ar2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3-combined-m1": () => import('./prep-3-combined-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3-combined-m2": () => import('./prep-3-combined-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6-combined-m1": () => import('./primary-6-combined-m1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6-combined-m2": () => import('./primary-6-combined-m2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--arabic--spec-paper-1": () => import('./prep-3-arabic-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--social-studies--spec-paper-1": () => import('./prep-3-social-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--english--spec-paper-1": () => import('./prep-3-english-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--french-2--spec-paper-1": () => import('./prep-3-french2-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--islamic-religion--spec-paper-1": () => import('./prep-3-islamic-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--math--spec-paper-1": () => import('./prep-3-math-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--science--spec-paper-1": () => import('./prep-3-science-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--art-education--spec-paper-1": () => import('./prep-3-art-education-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--industry-skills--spec-paper-1": () => import('./prep-3-industry-skills-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--computer--spec-paper-1": () => import('./prep-3-computer-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--french-1--spec-paper-1": () => import('./prep-3-french-1-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--german-1--spec-paper-1": () => import('./prep-3-german-1-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--german-2--spec-paper-1": () => import('./prep-3-german-2-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--italian--spec-paper-1": () => import('./prep-3-italian-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--spanish--spec-paper-1": () => import('./prep-3-spanish-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--chinese--spec-paper-1": () => import('./prep-3-chinese-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--english--spec-paper-1": () => import('./sec-2-english-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--english-2--spec-paper-1": () => import('./sec-2-english-2-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--pure-math--spec-paper-1": () => import('./sec-3-pure-math-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--italian--spec-paper-1": () => import('./sec-2-italian-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--applied-math--spec-paper-1": () => import('./sec-3-applied-math-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--french-1--spec-paper-1": () => import('./sec-2-french-1-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--biology--spec-paper-1": () => import('./sec-3-biology-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--arabic--spec-paper-1": () => import('./sec-3-arabic-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--chemistry--spec-paper-1": () => import('./sec-3-chemistry-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--geography--spec-paper-1": () => import('./sec-3-geography-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--history--spec-paper-1": () => import('./sec-3-history-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--german-2--spec-paper-1": () => import('./sec-2-german-2-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--statistics--spec-paper-1": () => import('./sec-3-statistics-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--physics--spec-paper-1": () => import('./sec-3-physics-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--french-2--spec-paper-1": () => import('./sec-2-french-2-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--applied-math--spec-paper-1": () => import('./sec-2-applied-math-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--arabic--spec-paper-1": () => import('./sec-2-arabic-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--christian-education--spec-paper-1": () => import('./sec-2-christian-education-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--citizenship--spec-paper-1": () => import('./sec-2-citizenship-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--geography--spec-paper-1": () => import('./sec-2-geography-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--history--spec-paper-1": () => import('./sec-2-history-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--islamic-education--spec-paper-1": () => import('./sec-2-islamic-education-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--physics--spec-paper-1": () => import('./sec-2-physics-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--psychology--spec-paper-1": () => import('./sec-2-psychology-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--pure-math--spec-paper-1": () => import('./sec-2-pure-math-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--arabic--spec-paper-1": () => import('./sec-1-arabic-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--christian-education--spec-paper-1": () => import('./sec-1-christian-education-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--history--spec-paper-1": () => import('./sec-1-history-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--islamic-education--spec-paper-1": () => import('./sec-1-islamic-education-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--programming-ai--spec-paper-1": () => import('./sec-1-programming-ai-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--pure-math--spec-paper-1": () => import('./sec-1-pure-math-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--philosophy-logic--spec-paper-1": () => import('./sec-1-philosophy-logic-spec-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--philosophy-logic--book-index-paper-1": () => import('./sec-2-philosophy-logic-book-index-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--agricultural-skills--spec-paper-1": () => import('./prep-2--agricultural-skills--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--art-education--spec-paper-1": () => import('./prep-2--art-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--christian-education--spec-paper-1": () => import('./prep-2--christian-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--family-management--spec-paper-1": () => import('./prep-2--family-management--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--ict--spec-paper-1": () => import('./prep-2--ict--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--industry-skills--spec-paper-1": () => import('./prep-2--industry-skills--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--islamic-education--spec-paper-1": () => import('./prep-2--islamic-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--math--spec-paper-1": () => import('./prep-2--math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--music--spec-paper-1": () => import('./prep-2--music--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--science--spec-paper-1": () => import('./prep-2--science--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--social-studies--spec-paper-1": () => import('./prep-2--social-studies--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--agricultural-skills--spec-paper-1": () => import('./prep-1--agricultural-skills--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--art-education--spec-paper-1": () => import('./prep-1--art-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--christian-education--spec-paper-1": () => import('./prep-1--christian-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--family-management--spec-paper-1": () => import('./prep-1--family-management--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--ict--spec-paper-1": () => import('./prep-1--ict--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--industry-skills--spec-paper-1": () => import('./prep-1--industry-skills--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--islamic-education--spec-paper-1": () => import('./prep-1--islamic-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--pure-math--spec-paper-1": () => import('./prep-1--pure-math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--music--spec-paper-1": () => import('./prep-1--music--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--science--spec-paper-1": () => import('./prep-1--science--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--social-studies--spec-paper-1": () => import('./prep-1--social-studies--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--english-2--spec-paper-1": () => import('./sec-1--english-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--french-1--spec-paper-1": () => import('./sec-1--french-1--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--french-2--spec-paper-1": () => import('./sec-1--french-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--italian--spec-paper-1": () => import('./sec-1--italian--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--english--spec-paper-1": () => import('./sec-1--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--spanish--spec-paper-1": () => import('./sec-1--spanish--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--science--spec-paper-1": () => import('./primary-6--science--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--german-2--spec-paper-1": () => import('./sec-1--german-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--social-studies--spec-paper-1": () => import('./primary-6--social-studies--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--math--spec-paper-1": () => import('./primary-6--math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--islamic-education--spec-paper-1": () => import('./primary-6--islamic-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--christian-education--spec-paper-1": () => import('./primary-6--christian-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--spanish-2--spec-paper-1": () => import('./sec-2--spanish-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--italian--spec-paper-1": () => import('./prep-2--italian--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--english--spec-paper-1": () => import('./prep-2--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--english--spec-paper-1": () => import('./prep-1--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--english--spec-paper-1": () => import('./primary-6--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--english--spec-paper-1": () => import('./primary-5--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--science--spec-paper-1": () => import('./primary-5--science--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--social-studies--spec-paper-1": () => import('./primary-5--social-studies--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--math--spec-paper-1": () => import('./primary-5--math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--islamic-education--spec-paper-1": () => import('./primary-5--islamic-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--christian-education--spec-paper-1": () => import('./primary-5--christian-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--english--spec-paper-1": () => import('./primary-4--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--english--spec-paper-1": () => import('./primary-3--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-2--english--spec-paper-1": () => import('./primary-2--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--science--spec-paper-1": () => import('./primary-4--science--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--social-studies--spec-paper-1": () => import('./primary-4--social-studies--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--math--spec-paper-1": () => import('./primary-4--math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--islamic-education--spec-paper-1": () => import('./primary-4--islamic-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--christian-education--spec-paper-1": () => import('./primary-4--christian-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--math--spec-paper-1": () => import('./primary-3--math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--islamic-education--spec-paper-1": () => import('./primary-3--islamic-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--christian-education--spec-paper-1": () => import('./primary-3--christian-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-2--math--spec-paper-1": () => import('./primary-2--math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-1--english--spec-paper-1": () => import('./primary-1--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-1--math--spec-paper-1": () => import('./primary-1--math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--english--spec-paper-1-v2": () => import('./prep-3--english--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--industry-skills--spec-paper-1-v2": () => import('./prep-3--industry-skills--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--islamic-religion--spec-paper-1-v2": () => import('./prep-3--islamic-religion--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--applied-math--spec-paper-1-v2": () => import('./sec-3--applied-math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--chemistry--spec-paper-1-v2": () => import('./sec-3--chemistry--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--history--spec-paper-2": () => import('./sec-3--history--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--statistics--spec-paper-1-v2": () => import('./sec-3--statistics--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--christian-religion--spec-paper-1": () => import('./prep-3--christian-religion--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--arabic--spec-paper-1": () => import('./primary-4--arabic--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--chemistry--spec-paper-1": () => import('./sec-2--chemistry--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--integrated-science--spec-paper-1": () => import('./sec-1--integrated-science--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--general-math--spec-paper-1": () => import('./sec-2--general-math--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--german--spec-paper-1": () => import('./prep-3--german--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--arabic--spec-paper-1": () => import('./prep-2--arabic--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--arabic--spec-paper-1": () => import('./primary-5--arabic--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--arabic--spec-paper-1": () => import('./prep-1--arabic--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--arabic--spec-paper-1": () => import('./primary-6--arabic--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--ict--spec-paper-1": () => import('./primary-6--ict--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--ict--spec-paper-1": () => import('./primary-5--ict--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--ict--spec-paper-1": () => import('./primary-4--ict--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--geography--spec-paper-1-v2": () => import('./sec-2--geography--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--french-1--spec-paper-1": () => import('./prep-2--french-1--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--french-2--spec-paper-1": () => import('./prep-2--french-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--german-2--spec-paper-1": () => import('./prep-2--german-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--spanish-2--spec-paper-1": () => import('./prep-2--spanish-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--pure-math--spec-paper-2": () => import('./sec-3--pure-math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--arabic--spec-paper-2": () => import('./sec-3--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--french-1--official-model-2": () => import('./sec-3--french-1--official-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--applied-math--spec-paper-2": () => import('./sec-3--applied-math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--english-1--official-model-1": () => import('./sec-3--english-1--official-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--english-1--official-model-2": () => import('./sec-3--english-1--official-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--physics--spec-paper-2": () => import('./sec-3--physics--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--german-2--official-model-1": () => import('./sec-3--german-2--official-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--german-2--official-model-2": () => import('./sec-3--german-2--official-model-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--chemistry--spec-paper-2": () => import('./sec-3--chemistry--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--french-1--official-model-1": () => import('./sec-3--french-1--official-model-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--biology--spec-paper-2": () => import('./sec-3--biology--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--statistics--spec-paper-2": () => import('./sec-3--statistics--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--history--spec-paper-1-v2": () => import('./sec-3--history--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-1--arabic--spec-paper-1": () => import('./primary-1--arabic--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--agricultural-skills--spec-paper-2": () => import('./prep-1--agricultural-skills--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--agricultural-skills--spec-paper-3": () => import('./prep-1--agricultural-skills--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--arabic--spec-paper-2": () => import('./prep-1--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--arabic--spec-paper-3": () => import('./prep-1--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--art-education--spec-paper-2": () => import('./prep-1--art-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--art-education--spec-paper-3": () => import('./prep-1--art-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--christian-education--spec-paper-2": () => import('./prep-1--christian-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--christian-education--spec-paper-3": () => import('./prep-1--christian-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--english--spec-paper-2": () => import('./prep-1--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--english--spec-paper-3": () => import('./prep-1--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--family-management--spec-paper-2": () => import('./prep-1--family-management--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--family-management--spec-paper-3": () => import('./prep-1--family-management--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--ict--spec-paper-2": () => import('./prep-1--ict--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--ict--spec-paper-3": () => import('./prep-1--ict--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--islamic-education--spec-paper-2": () => import('./prep-1--islamic-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--islamic-education--spec-paper-3": () => import('./prep-1--islamic-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--music--spec-paper-2": () => import('./prep-1--music--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--music--spec-paper-3": () => import('./prep-1--music--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--pure-math--spec-paper-2": () => import('./prep-1--pure-math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--pure-math--spec-paper-3": () => import('./prep-1--pure-math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--science--spec-paper-2": () => import('./prep-1--science--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--science--spec-paper-3": () => import('./prep-1--science--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--social-studies--spec-paper-2": () => import('./prep-1--social-studies--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--social-studies--spec-paper-3": () => import('./prep-1--social-studies--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--art-education--spec-paper-1-v2": () => import('./prep-3--art-education--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--english--spec-paper-2": () => import('./sec-2--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--english-2--spec-paper-2": () => import('./sec-2--english-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--french-1--spec-paper-2": () => import('./sec-2--french-1--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--french-2--spec-paper-2": () => import('./sec-2--french-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--german-2--spec-paper-1-v2": () => import('./sec-2--german-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--german-2--spec-paper-2": () => import('./sec-2--german-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--arabic--spec-paper-2": () => import('./prep-3--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--christian-religion--spec-paper-2": () => import('./prep-3--christian-religion--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--english--spec-paper-2": () => import('./prep-3--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--french-1--spec-paper-2": () => import('./prep-3--french-1--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--french-2--spec-paper-2": () => import('./prep-3--french-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--islamic-religion--spec-paper-2": () => import('./prep-3--islamic-religion--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--math--spec-paper-2": () => import('./prep-3--math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--science--spec-paper-2": () => import('./prep-3--science--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--social-studies--spec-paper-2": () => import('./prep-3--social-studies--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--english-2--spec-paper-1": () => import('./prep-3--english-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--english-2--spec-paper-2": () => import('./prep-3--english-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--english--spec-paper-2": () => import('./prep-2--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--french-1--spec-paper-2": () => import('./prep-2--french-1--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--french-2--spec-paper-2": () => import('./prep-2--french-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--german-2--spec-paper-2": () => import('./prep-2--german-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--italian--spec-paper-2": () => import('./prep-2--italian--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--spanish-2--spec-paper-2": () => import('./prep-2--spanish-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--industry-skills--spec-paper-2": () => import('./prep-3--industry-skills--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--arabic--spec-paper-2": () => import('./sec-2--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--general-math--spec-paper-2": () => import('./sec-2--general-math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--pure-math--spec-paper-2": () => import('./sec-2--pure-math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--applied-math--spec-paper-2": () => import('./sec-2--applied-math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--history--spec-paper-2": () => import('./sec-2--history--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--islamic-education--spec-paper-2": () => import('./sec-2--islamic-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--christian-education--spec-paper-2": () => import('./sec-2--christian-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--geography--spec-paper-2": () => import('./sec-2--geography--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--psychology--spec-paper-2": () => import('./sec-2--psychology--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--physics--spec-paper-2": () => import('./sec-2--physics--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--chemistry--spec-paper-2": () => import('./sec-2--chemistry--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--arabic--spec-paper-2": () => import('./sec-1--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--islamic-education--spec-paper-2": () => import('./sec-1--islamic-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--christian-education--spec-paper-2": () => import('./sec-1--christian-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--pure-math--spec-paper-2": () => import('./sec-1--pure-math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--history--spec-paper-2": () => import('./sec-1--history--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--integrated-science--spec-paper-2": () => import('./sec-1--integrated-science--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--philosophy-logic--spec-paper-2": () => import('./sec-1--philosophy-logic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--agricultural-skills--spec-paper-2": () => import('./prep-2--agricultural-skills--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--arabic--spec-paper-2": () => import('./prep-2--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--art-education--spec-paper-2": () => import('./prep-2--art-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--christian-education--spec-paper-2": () => import('./prep-2--christian-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--family-management--spec-paper-2": () => import('./prep-2--family-management--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--ict--spec-paper-2": () => import('./prep-2--ict--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--islamic-education--spec-paper-2": () => import('./prep-2--islamic-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--math--spec-paper-2": () => import('./prep-2--math--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--music--spec-paper-2": () => import('./prep-2--music--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--science--spec-paper-2": () => import('./prep-2--science--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--social-studies--spec-paper-2": () => import('./prep-2--social-studies--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--agricultural-skills--spec-paper-1": () => import('./prep-3--agricultural-skills--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--agricultural-skills--spec-paper-2": () => import('./prep-3--agricultural-skills--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--agricultural-skills--spec-paper-3": () => import('./prep-3--agricultural-skills--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--arabic--spec-paper-3": () => import('./prep-3--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--art-education--spec-paper-2": () => import('./prep-3--art-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--art-education--spec-paper-3": () => import('./prep-3--art-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--christian-religion--spec-paper-3": () => import('./prep-3--christian-religion--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--english--spec-paper-3": () => import('./prep-3--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--family-management--spec-paper-1": () => import('./prep-3--family-management--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--family-management--spec-paper-2": () => import('./prep-3--family-management--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--family-management--spec-paper-3": () => import('./prep-3--family-management--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--ict--spec-paper-1": () => import('./prep-3--ict--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--ict--spec-paper-2": () => import('./prep-3--ict--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--ict--spec-paper-3": () => import('./prep-3--ict--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--industry-skills--spec-paper-3": () => import('./prep-3--industry-skills--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--islamic-religion--spec-paper-3": () => import('./prep-3--islamic-religion--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--math--spec-paper-3": () => import('./prep-3--math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--music--spec-paper-1": () => import('./prep-3--music--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--music--spec-paper-2": () => import('./prep-3--music--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--music--spec-paper-3": () => import('./prep-3--music--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--science--spec-paper-3": () => import('./prep-3--science--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--social-studies--spec-paper-3": () => import('./prep-3--social-studies--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--english--spec-paper-2": () => import('./sec-1--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--english--spec-paper-3": () => import('./sec-1--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--english-2--spec-paper-2": () => import('./sec-1--english-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--english-2--spec-paper-3": () => import('./sec-1--english-2--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--french-1--spec-paper-2": () => import('./sec-1--french-1--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--french-1--spec-paper-3": () => import('./sec-1--french-1--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--french-2--spec-paper-2": () => import('./sec-1--french-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--french-2--spec-paper-3": () => import('./sec-1--french-2--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--german-2--spec-paper-2": () => import('./sec-1--german-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--german-2--spec-paper-3": () => import('./sec-1--german-2--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--italian--spec-paper-2": () => import('./sec-1--italian--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--italian--spec-paper-3": () => import('./sec-1--italian--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--spanish--spec-paper-2": () => import('./sec-1--spanish--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--spanish--spec-paper-3": () => import('./sec-1--spanish--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--english--spec-paper-3": () => import('./sec-2--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--english-2--spec-paper-3": () => import('./sec-2--english-2--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--french-1--spec-paper-3": () => import('./sec-2--french-1--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--french-2--spec-paper-3": () => import('./sec-2--french-2--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--german-2--spec-paper-3": () => import('./sec-2--german-2--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--italian--spec-paper-2": () => import('./sec-2--italian--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--italian--spec-paper-3": () => import('./sec-2--italian--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--spanish-2--spec-paper-2": () => import('./sec-2--spanish-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--spanish-2--spec-paper-3": () => import('./sec-2--spanish-2--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--programming-ai--spec-paper-2": () => import('./sec-1--programming-ai--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--spanish-2--spec-paper-1": () => import('./prep-3--spanish-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--german-2--spec-paper-2": () => import('./prep-3--german-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--italian--spec-paper-2": () => import('./prep-3--italian--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-3--spanish-2--spec-paper-2": () => import('./prep-3--spanish-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--ict--spec-paper-3": () => import('./prep-2--ict--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--islamic-education--spec-paper-3": () => import('./prep-2--islamic-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--christian-education--spec-paper-3": () => import('./prep-2--christian-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--german-2--spec-paper-1": () => import('./prep-1--german-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--italian--spec-paper-1": () => import('./prep-1--italian--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--spanish-2--spec-paper-1": () => import('./prep-1--spanish-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--german-2--spec-paper-2": () => import('./prep-1--german-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--italian--spec-paper-2": () => import('./prep-1--italian--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--spanish-2--spec-paper-2": () => import('./prep-1--spanish-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--science--spec-paper-3": () => import('./prep-2--science--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--social-studies--spec-paper-3": () => import('./prep-2--social-studies--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--math--spec-paper-3": () => import('./prep-2--math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--agricultural-skills--spec-paper-3": () => import('./prep-2--agricultural-skills--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--french-2--spec-paper-1": () => import('./prep-1--french-2--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--art-education--spec-paper-3": () => import('./prep-2--art-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--family-management--spec-paper-3": () => import('./prep-2--family-management--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--music--spec-paper-3": () => import('./prep-2--music--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--arabic--spec-paper-3": () => import('./prep-2--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--french-2--spec-paper-2": () => import('./prep-1--french-2--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--french-1--spec-paper-1": () => import('./prep-1--french-1--spec-paper-1').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--french-1--spec-paper-2": () => import('./prep-1--french-1--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--industry-skills--spec-paper-2": () => import('./prep-2--industry-skills--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-2--industry-skills--spec-paper-3": () => import('./prep-2--industry-skills--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--industry-skills--spec-paper-2": () => import('./prep-1--industry-skills--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "prep-1--industry-skills--spec-paper-3": () => import('./prep-1--industry-skills--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--christian-education--spec-paper-3": () => import('./sec-1--christian-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--philosophy-logic--spec-paper-3": () => import('./sec-1--philosophy-logic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--integrated-science--spec-paper-3": () => import('./sec-1--integrated-science--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--pure-math--spec-paper-3": () => import('./sec-1--pure-math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--history--spec-paper-3": () => import('./sec-1--history--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--islamic-education--spec-paper-3": () => import('./sec-1--islamic-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--arabic--spec-paper-3": () => import('./sec-1--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-1--programming-ai--spec-paper-3": () => import('./sec-1--programming-ai--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--applied-math--spec-paper-3": () => import('./sec-2--applied-math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--chemistry--spec-paper-3": () => import('./sec-2--chemistry--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--physics--spec-paper-3": () => import('./sec-2--physics--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--pure-math--spec-paper-3": () => import('./sec-2--pure-math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--arabic--spec-paper-3": () => import('./sec-2--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--christian-education--spec-paper-3": () => import('./sec-2--christian-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--islamic-education--spec-paper-3": () => import('./sec-2--islamic-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--citizenship--spec-paper-2": () => import('./sec-2--citizenship--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-1--arabic--spec-paper-2": () => import('./primary-1--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-2--arabic--spec-paper-2": () => import('./primary-2--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--arabic--spec-paper-2": () => import('./primary-3--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--arabic--spec-paper-2": () => import('./primary-4--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--arabic--spec-paper-2": () => import('./primary-5--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--arabic--spec-paper-2": () => import('./primary-6--arabic--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--geography--spec-paper-3": () => import('./sec-2--geography--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--history--spec-paper-3": () => import('./sec-2--history--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-2--psychology--spec-paper-3": () => import('./sec-2--psychology--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--english--spec-paper-2": () => import('./primary-3--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--english--spec-paper-2": () => import('./primary-4--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--english--spec-paper-2": () => import('./primary-5--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--english--spec-paper-2": () => import('./primary-6--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--pure-math--spec-paper-3": () => import('./sec-3--pure-math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--applied-math--spec-paper-3": () => import('./sec-3--applied-math--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-1--english--spec-paper-2": () => import('./primary-1--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-2--english--spec-paper-2": () => import('./primary-2--english--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-1--arabic--spec-paper-3": () => import('./primary-1--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-2--arabic--spec-paper-3": () => import('./primary-2--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--arabic--spec-paper-3": () => import('./primary-3--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--arabic--spec-paper-3": () => import('./primary-4--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--arabic--spec-paper-3": () => import('./primary-5--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--arabic--spec-paper-3": () => import('./primary-6--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-1--english--spec-paper-3": () => import('./primary-1--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-2--english--spec-paper-3": () => import('./primary-2--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-3--english--spec-paper-3": () => import('./primary-3--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-4--english--spec-paper-3": () => import('./primary-4--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-5--english--spec-paper-3": () => import('./primary-5--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "primary-6--english--spec-paper-3": () => import('./primary-6--english--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--statistics--spec-paper-3": () => import('./sec-3--statistics--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--biology--spec-paper-3": () => import('./sec-3--biology--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--chemistry--spec-paper-3": () => import('./sec-3--chemistry--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--physics--spec-paper-3": () => import('./sec-3--physics--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--arabic--spec-paper-3": () => import('./sec-3--arabic--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--history--spec-paper-3": () => import('./sec-3--history--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--geography--spec-paper-2": () => import('./sec-3--geography--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--geography--spec-paper-3": () => import('./sec-3--geography--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--islamic-education--spec-paper-2": () => import('./sec-3--islamic-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--islamic-education--spec-paper-3": () => import('./sec-3--islamic-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--christian-education--spec-paper-2": () => import('./sec-3--christian-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--christian-education--spec-paper-3": () => import('./sec-3--christian-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--psychology--spec-paper-2": () => import('./sec-3--psychology--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--psychology--spec-paper-3": () => import('./sec-3--psychology--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--national-education--spec-paper-2": () => import('./sec-3--national-education--spec-paper-2').then((m) => ({ paper: m.paper, images: m.images || {} })),
    "sec-3--national-education--spec-paper-3": () => import('./sec-3--national-education--spec-paper-3').then((m) => ({ paper: m.paper, images: m.images || {} })),
};
