import type { ModelPaper } from '../types';

export const images: Record<string, string> = {};

export const paper: ModelPaper = {
    id: "puremath-sec3-en1",
    title: "نموذج الوزارة ١ — رياضيات بحتة (إنجليزي)",
    subject: "الرياضيات البحتة",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_EN_3_Secondary_1.pdf",
    note: "الورقة الرسمية كما هي: الزمن ساعتان، أولاً ١٠ أسئلة اختيار من متعدد بدرجة لكل سؤال، ثانياً ٨ أسئلة اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (١٩ و٢٠) لم يُضمنا. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة، وكل إجابة تم التحقق منها بالحساب.",
    skipped: "السؤالان ١٩ و٢٠ مقاليان (أعداد مركبة ومعدلات زمنية) فمش اختيار من متعدد. والسؤالان ١٣ و١٥ منشوران ومعلّمان «غير محسوب» لأن الرسم فيهما غير واضح بالقدر اللي يحدد الزاوية أو العلاقة المطلوبة. باقي ١٦ سؤال إجاباتهم محسوبة ومطابقة للاختيارات المطبوعة.",
    questions: [
        {
            n: 1,
            text: "In the opposite Argand's plane: if Z1, Z2 are two complex numbers with |Z1| = 2 and |Z2| = 3, and the angles they make with the positive x-axis are θ and (180° − θ), then Z1 Z2 = ……….",
            options: [
                "6",
                "−6",
                "6i",
                "−6i",
            ],
            answer: 1,
            why: "Z1 = ٢(جتا θ + ت جا θ)، وZ2 = ٣(جتا(١٨٠ − θ) + ت جا(١٨٠ − θ)) = ٣(−جتا θ + ت جا θ). حاصل الضرب = ٦(−جتا²θ − جا²θ) = −٦. الاختيار (ب).",
            marks: 1,
            scored: true
        },
        {
            n: 2,
            text: "In the expansion of (x² + 2 + 1/x²)⁴, the term free of x is …….",
            options: [
                "T₂",
                "T₃",
                "T₄",
                "T₅",
            ],
            answer: 3,
            why: "x² + 2 + 1/x² = (x + 1/x)²، فيبقى المقدار (x + 1/x)⁸، والحد الأوسط (الخالي من س) هو الحد الخامس T₅ = ٨ق٤ = ٧٠.",
            marks: 1,
            scored: true
        },
        {
            n: 3,
            text: "If AB→ = (8, 2, 5), BC→ = (4, −6, −2), then |AC→| = ……….",
            options: [
                "11",
                "12",
                "13",
                "20",
            ],
            answer: 2,
            why: "AC→ = AB→ + BC→ = (١٢، −٤، ٣)، وطوله = جذر(١٤٤ + ١٦ + ٩) = جذر ١٦٩ = ١٣.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "If y = e^(1 + 2 ln x), then the slope of the tangent at x = 1 equals …….",
            options: [
                "2e",
                "(1/2)e",
                "e²",
                "2e²",
            ],
            answer: 0,
            why: "ص = هـ^(١ + ٢ لوهـ س) = هـ × س²، فص′ = ٢هـ س، وعند س = ١ يكون الميل = ٢هـ.",
            marks: 1,
            scored: true
        },
        {
            n: 5,
            text: "If x y′ = 3 + y, and x = 1 at y = −2, then …….",
            options: [
                "|y| = |x + 3|",
                "|x| = |y + 3|",
                "|y + 2x| = 0",
                "|y + x| = 1",
            ],
            answer: 1,
            why: "بقسمة الطرفين على س²: (ص/س)′ = ٣/س²، وبالتكامل ص/س = −٣/س + ث أى ص = ث س − ٣. ومن الشرط ص = −٢ عند س = ١ ينتج ث = ١، فص = س − ٣، أى ص + ٣ = س، ومنها |س| = |ص + ٣|.",
            marks: 1,
            scored: true
        },
        {
            n: 6,
            text: "If the measure of the angle between the straight line r→ = (3, 2, 0) + t(2, −1, m) and the plane r→ · (3, 2, 1) = 30 equals 30°, then m = …….",
            options: [
                "3 or −1/5",
                "3 or 1/5",
                "−3 or 1/5",
                "−3 or −1/5",
            ],
            answer: 1,
            why: "جا الزاوية بين المستقيم والمستوى = |اتجاه المستقيم · العمودي| ÷ (طول كل منهما) = |م + ٤| ÷ (جذر(٥ + م²) × جذر ١٤) = ١/٢. بالتربيع: ٤(م + ٤)² = ١٤(٥ + م²) → ٥م² − ١٦م + ٣ = ٠ → م = ٣ أو م = ١/٥.",
            marks: 1,
            scored: true
        },
        {
            n: 7,
            text: "In the expansion of (1 − x)⁸ (1 + x + x²)⁸, if the coefficient of x⁶ equals 8C(m³ + 10), then the value of m may be …….",
            options: [
                "−8",
                "−2",
                "2",
                "8",
            ],
            answer: 1,
            why: "(١ − س)(١ + س + س²) = ١ − س³، فيبقى المقدار (١ − س³)⁸، ومعامل س⁶ هو حد ك = ٢ أى ٨ق٢ = ٢٨. إذن ٨ق(م³ + ١٠) = ٨ق٢ → م³ = −٨ → م = −٢.",
            marks: 1,
            scored: true
        },
        {
            n: 8,
            text: "If the rate of change of the slope of the tangent to curve of a function at any point on it is (6x − 3), the curve passes through the point (2, 2) and the tangent to the curve at x = 1 is horizontal, then the equation of the curve is: y = ………….",
            options: [
                "x³ − 3x²",
                "x³ − (3/2)x² + 2",
                "x³ − (3/2)x²",
                "x³ + (3/2)x²",
            ],
            answer: 2,
            why: "ص″ = ٦س − ٣ → ص′ = ٣س² − ٣س + ث، والمماس أفقي عند س = ١ يعطى ث = ٠. بالتكامل ص = س³ − (٣/٢)س² + ء، وبمرور المنحنى بالنقطة (٢، ٢): ٨ − ٦ + ء = ٢ → ء = ٠.",
            marks: 1,
            scored: true
        },
        {
            n: 9,
            text: "The volume of the solid generated from revolving the region bounded by the curve y = 2x − x² and the x-axis a complete revolution about the x-axis equals …… cube unit",
            options: [
                "(1/15)π",
                "(16/15)π",
                "(31/15)π",
                "(38/15)π",
            ],
            answer: 1,
            why: "المنحنى يقطع محور السينات عند ٠ و٢. الحجم = π ∫(من ٠ لـ ٢) (٢س − س²)² دس = π[٤س³/٣ − س⁴ + س⁵/٥] من ٠ لـ ٢ = π(٣٢/٣ − ١٦ + ٣٢/٥) = (١٦/١٥)π.",
            marks: 1,
            scored: true
        },
        {
            n: 10,
            text: "If f(x) = (1/4)a x⁴ − 8 b x such that a, b are constants, the curve of the function has a local maximum value at the point (2, 5), then a + b = ……….",
            options: [
                "−5/12",
                "−5/6",
                "5/12",
                "5/6",
            ],
            answer: 1,
            why: "ص′ = أ س³ − ٨ب، ووجود قيمة عظمى محلية عند س = ٢ يعطى ٨أ − ٨ب = ٠ أى أ = ب. والنقطة (٢، ٥) على المنحنى: ٤أ − ١٦ب = ٥، وبالتعويض ب = أ: −١٢أ = ٥ → أ = −٥/١٢، فمجموع أ + ب = −٥/٦.",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "If the two straight lines r→ = (1, 7, 3) + t(2, m, 5) and (x − 2)/(3m) = (y + 1)/2 = (2 − z)/8 are orthogonal, then m = …….",
            options: [
                "5",
                "8",
                "35",
                "40",
            ],
            answer: 0,
            why: "اتجاه المستقيم الثاني = (٣م، ٢، −٨). التعامد يعنى حاصل الضرب القياسي = ٠: ٢(٣م) + م(٢) + ٥(−٨) = ٨م − ٤٠ = ٠ → م = ٥.",
            marks: 2,
            scored: true
        },
        {
            n: 12,
            text: "If f(2) = 2, f(3) = 1 and ∫(من ٢ لـ ٣) (x² f′(x) + 2x f(x)) dx = k − 5, then k = …….",
            options: [
                "4",
                "5",
                "6",
                "7",
            ],
            answer: 2,
            why: "التكامل = ∫ د/دس [س² ص(س)] دس = [س² ص(س)] من ٢ لـ ٣ = ٩ص(٣) − ٤ص(٢) = ٩ − ٨ = ١. إذن ك − ٥ = ١ → ك = ٦.",
            marks: 2,
            scored: true
        },
        {
            n: 13,
            text: "In the opposite figure (a cube of side length 2), cos θ = …….",
            options: [
                "1/3",
                "√(1/3)",
                "√(1/2)",
                "1/2",
            ],
            answer: null,
            why: "السؤال معتمد على تحديد الزاوية θ في الشكل بدقة (بين قطر المكعب وضلعه أو بين قطرين)، والرسم في الملف مش واضح بالقدر الكافي، فالسؤال غير محسوب.",
            marks: 2,
            scored: false
        },
        {
            n: 14,
            text: "The equation of the plane that contains the straight line: x = 1 + 4t, y = 2 + t, z = 4 + 11t and perpendicular to the straight line: r→ = (4, 15, 8) + m(2, 3, −1) is ……………",
            options: [
                "2x − 3y + z = 4",
                "2x + 3y + z = 4",
                "2x − 3y − z = 4",
                "2x + 3y − z = 4",
            ],
            answer: 3,
            why: "المستوى عمودي على المستقيم فيكون متجهه العمودي هو اتجاه المستقيم (٢، ٣، −١)، ويمر بنقطة (١، ٢، ٤): ٢(س − ١) + ٣(ص − ٢) − (ع − ٤) = ٠ → ٢س + ٣ص − ع = ٤. وبفحص اتجاه المستقيم (٤، ١، ١١) نجده يحقق معادلة المستوى، فهو محتواه.",
            marks: 2,
            scored: true
        },
        {
            n: 15,
            text: "In the opposite figure (triangle ABC with the cevian AD, CD = 1, DB = 4e^x and the angles at A are x and y), dy/dx = …… at x = π/4",
            options: [
                "12",
                "12e⁴",
                "12e^(π/4)",
                "(π/4)e⁴",
            ],
            answer: null,
            why: "السؤال معتمد على قراءة الشكل والعلاقة بين الزاويتين س وص والأطوال، والرسم مش واضح بالقدر اللي يسمح بتحديد المعادلة المؤدية للاختيارات المطبوعة، فالسؤال غير محسوب.",
            marks: 2,
            scored: false
        },
        {
            n: 16,
            text: "The function f: f(x) = sin x − cos x at x ∈ [0, π] has an absolute minimum value = ……….",
            options: [
                "−2",
                "−1",
                "1",
                "2",
            ],
            answer: 1,
            why: "ص′ = جتا س + جا س = ٠ عند س = ٣π/٤ وقيمتها جذر ٢ (قيمة عظمى). وبنفحص الطرفين: ص(٠) = −١، ص(π) = ١. فالقيمة الصغرى المطلقة = −١.",
            marks: 2,
            scored: true
        },
        {
            n: 17,
            text: "In the expansion of (x² + (ax)⁻¹)¹², if the ratio between the term free of x and the coefficient of x³ respectively equals 5 : 16 according to the descending powers of x, then the value of a = …….",
            options: [
                "1",
                "2",
                "3",
                "4",
            ],
            answer: 1,
            why: "الحد العام: ١٢قر (أ)^(−ر) س^(٢٤ − ٣ر). الحد الخالي من س عند ر = ٨ ومعامله ٤٩٥أ^(−٨)، ومعامل س³ عند ر = ٧ ويساوي ٧٩٢أ^(−٧). النسبة ٤٩٥ ÷ (٧٩٢أ) = ٥/١٦ → أ = ٢.",
            marks: 2,
            scored: true
        },
        {
            n: 18,
            text: "The function f: f(x) = x e^(x − x²) is increasing on ………….",
            options: [
                "R",
                "R⁺",
                "]0, 1[",
                "]−1/2, 1[",
            ],
            answer: 3,
            why: "ص′ = هـ^(س − س²)(١ + س − ٢س²)، والدالة متزايدة لما ١ + س − ٢س² > ٠ أى (٢س + ١)(س − ١) < ٠ → −١/٢ < س < ١.",
            marks: 2,
            scored: true
        },
    ],
};
