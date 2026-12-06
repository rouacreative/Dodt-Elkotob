import type { ModelPaper } from '../types';
import img0 from '../../assets/photos/models/pm2/q01.png';
import img1 from '../../assets/photos/models/pm2/q02.png';
import img2 from '../../assets/photos/models/pm2/q03.png';
import img3 from '../../assets/photos/models/pm2/q04.png';
import img4 from '../../assets/photos/models/pm2/q05.png';
import img5 from '../../assets/photos/models/pm2/q06.png';
import img6 from '../../assets/photos/models/pm2/q07.png';
import img7 from '../../assets/photos/models/pm2/q08.png';
import img8 from '../../assets/photos/models/pm2/q09.png';
import img9 from '../../assets/photos/models/pm2/q10.png';
import img10 from '../../assets/photos/models/pm2/q11.png';
import img11 from '../../assets/photos/models/pm2/q12.png';
import img12 from '../../assets/photos/models/pm2/q13.png';
import img13 from '../../assets/photos/models/pm2/q14.png';
import img14 from '../../assets/photos/models/pm2/q15.png';
import img15 from '../../assets/photos/models/pm2/q16.png';
import img16 from '../../assets/photos/models/pm2/q17.png';
import img17 from '../../assets/photos/models/pm2/q18.png';

export const images: Record<string, string> = {
    'pm2-q01': img0,
    'pm2-q02': img1,
    'pm2-q03': img2,
    'pm2-q04': img3,
    'pm2-q05': img4,
    'pm2-q06': img5,
    'pm2-q07': img6,
    'pm2-q08': img7,
    'pm2-q09': img8,
    'pm2-q10': img9,
    'pm2-q11': img10,
    'pm2-q12': img11,
    'pm2-q13': img12,
    'pm2-q14': img13,
    'pm2-q15': img14,
    'pm2-q16': img15,
    'pm2-q17': img16,
    'pm2-q18': img17,
};

export const paper: ModelPaper = {
    id: "puremath-sec3-m2",
    title: "نموذج الوزارة ٢ — رياضيات بحتة",
    subject: "الرياضيات البحتة",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Pure_Math_AR_3_Secondary_2.pdf",
    questions: [
        {
            n: 1,
            text: "",
            image: "pm2-q01",
            options: [
                "(أ)",
                "(ب)",
                "(ج)",
                "(د)"
            ],
            answer: null,
            why: "إجابة السؤال ده محتاجة مراجعة على صفحة الملف الأصلية، فمش محسوبة في الدرجة.",
            marks: 1,
            scored: false
        },
        {
            n: 2,
            text: "",
            image: "pm2-q02",
            options: [
                "٦٠ ق ٢",
                "٦٠ ق ٢١",
                "٦٠ ق ٢٠",
                "لا يوجد حد خالي من س في هذا المفكوك"
            ],
            answer: 2,
            why: "الحد العام = ٦٠ ق ر × (جذر س)^(٦٠ − ر) × (١/س)^ر = ٦٠ ق ر × س^(٣٠ − ١٫٥ر). الحد الخالي من س لما ٣٠ − ١٫٥ر = ٠ يعني ر = ٢٠، فالقيمة = ٦٠ ق ٢٠.",
            marks: 1,
            scored: true
        },
        {
            n: 3,
            text: "",
            image: "pm2-q03",
            options: [
                "٥",
                "٤√٥",
                "٣√٥",
                "٦"
            ],
            answer: 0,
            why: "م منتصف أ جـ = ((١+٥)/٢، (٣+٧)/٢، (٣+١)/٢) = (٣، ٥، ٢). المتجه ب م = (٣−٠، ٥−١، ٢−٢) = (٣، ٤، ٠)، وطوله = جذر (٩+١٦) = ٥.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "",
            image: "pm2-q04",
            options: [
                "−(١/٢)ص",
                "(٣/٢)ص",
                "−ص",
                "ص"
            ],
            answer: 2,
            why: "٢ص هـ^س = ٣هـ² يعني ص = (٣/٢)هـ^(٢ − س)، ومشتقتها ص′ = −(٣/٢)هـ^(٢ − س) = −ص.",
            marks: 1,
            scored: true
        },
        {
            n: 5,
            text: "",
            image: "pm2-q05",
            options: [
                "١",
                "س",
                "(١/٢)قا²س",
                "(١/٣)قا³س"
            ],
            answer: 1,
            why: "(١ + ظا²س) جتا²س = قا²س × جتا²س = ١، فالتكامل = تكامل دس = س + ثابت.",
            marks: 1,
            scored: true
        },
        {
            n: 6,
            text: "",
            image: "pm2-q06",
            options: [
                "٢٨°",
                "٦٢°",
                "٩٠°",
                "١٢٨°"
            ],
            answer: 0,
            why: "د = (٩، ٤، −٢) و ن = (٣، ٤، ٥). د·ن = ٢٧ + ١٦ − ١٠ = ٣٣، |د| = جذر ١٠١، |ن| = جذر ٥٠. جا الزاوية = ٣٣ ÷ (جذر ١٠١ × جذر ٥٠) ≈ ٠٫٤٦٤ فالنهاية ≈ ٢٨°.",
            marks: 1,
            scored: true
        },
        {
            n: 7,
            text: "",
            image: "pm2-q07",
            options: [
                "(أ)",
                "(ب)",
                "(ج)",
                "(د)"
            ],
            answer: null,
            why: "إجابة السؤال ده محتاجة مراجعة على صفحة الملف الأصلية، فمش محسوبة في الدرجة.",
            marks: 1,
            scored: false
        },
        {
            n: 8,
            text: "",
            image: "pm2-q08",
            options: [
                "−١",
                "صفر",
                "١",
                "٢"
            ],
            answer: 1,
            why: "د(س) = تكامل (١ + جتا٢س) دس = س + (١/٢)جا٢س + ثابت. د(π) = π + ثابت = ٢π يعني ثابت = π. إذن د(−π) = −π + π = صفر.",
            marks: 1,
            scored: true
        },
        {
            n: 9,
            text: "",
            image: "pm2-q09",
            options: [
                "(١/٢)π",
                "(١/٥)π",
                "(٣/١٠)π",
                "(٧/١٠)π"
            ],
            answer: 0,
            why: "الحجم = π × تكامل من ٠ لـ١ لـ (جذر س)² دس = π × تكامل س دس = π × ١/٢ = (١/٢)π.",
            marks: 1,
            scored: true
        },
        {
            n: 10,
            text: "",
            image: "pm2-q10",
            options: [
                "(٠، ٨) صغرى محلية",
                "(٠، ٨) عظمى محلية",
                "(٦، ٠) صغرى محلية",
                "(٠، ٨) نقطة انقلاب"
            ],
            answer: 0,
            why: "٦^(لو₆(س² + ٨)) = س² + ٨، فالدالة س² + ٨ ومشتقتها ٢س اللي بتتغير من سالب لموجب عند س = ٠، فالنقطة (٠، ٨) صغرى محلية.",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "",
            image: "pm2-q11",
            options: [
                "١٦",
                "٨",
                "−٨",
                "−١٢"
            ],
            answer: 0,
            why: "اتجاه ل١ = (−٨، ٥، ٢) واتجاه ل٢ = (٢، ل، م). التعامد يعني −١٦ + ٥ل + ٢م = ٠، يعني ٥ل + ٢م = ١٦.",
            marks: 2,
            scored: true
        },
        {
            n: 12,
            text: "",
            image: "pm2-q12",
            options: [
                "١٣٦",
                "٦٨",
                "−١٣٦/٣",
                "−٦٨"
            ],
            answer: 2,
            why: "الدالة متصلة عند س = ٢ لأن ٤ + ٤ = ٣٠ − ٢٢ = ٨. التكامل = تكامل من ٠ لـ٢ لـ(س² + ٤) + تكامل من ٢ لـ٦ لـ(٣٠ − ١١س) = ٣٢/٣ + (−٥٦) = −١٣٦/٣.",
            marks: 2,
            scored: true
        },
        {
            n: 13,
            text: "",
            image: "pm2-q13",
            options: [
                "−٢",
                "−٣",
                "−٤",
                "−٥"
            ],
            answer: 3,
            why: "من س = ½ص = ع ناخد اتجاه د = (١، ٢، ١)، والمتجه العمودي على المستوي ن = (١، ٢، ل). التوازي يعني د·ن = ٠: ١ + ٤ + ل = ٠ فـ ل = −٥.",
            marks: 2,
            scored: true
        },
        {
            n: 14,
            text: "",
            image: "pm2-q14",
            options: [
                "س + ص + ع = ١٢",
                "س + ٢ص + ع = ١٢",
                "٢س + ص + ع = ١٢",
                "س + ص + ٢ع = ١٢"
            ],
            answer: 2,
            why: "المستقيمان متوازيان لأن اتجاهيهما (−٢، ١، ٣) و(٢، −١، −٣). ن = د١ × (الفرق بين النقطتين (١، −٢، ٠)) = (٦، ٣، ٣) يعني (٢، ١، ١). وبالنقطة (٤، ٣، ١): ٢(س − ٤) + (ص − ٣) + (ع − ١) = ٠ يعني ٢س + ص + ع = ١٢.",
            marks: 2,
            scored: true
        },
        {
            n: 15,
            text: "",
            image: "pm2-q15",
            options: [
                "−١",
                "١",
                "صفر",
                "−٢"
            ],
            answer: 1,
            why: "دص/دع = −٢جا٢ع و دس/دع = ٢جتا٢ع، فدص/دس = −ظا٢ع. المشتقة التانية = −٢قا²٢ع ÷ (٢جتا٢ع) = −قا³٢ع. عند ع = π/٢: جتاπ = −١ فقاπ = −١ وقا³ = −١، والناتج = ١.",
            marks: 2,
            scored: true
        },
        {
            n: 16,
            text: "",
            image: "pm2-q16",
            options: [
                "−٥",
                "−٤",
                "−٣",
                "صفر"
            ],
            answer: 1,
            why: "على الفترة ]١، ٤[ يكون |س| = س، فد(س) = س² − ٤س ومشتقتها ٢س − ٤ = ٠ عند س = ٢. د(٢) = ٤ − ٨ = −٤ وهي أصغر قيمة.",
            marks: 2,
            scored: true
        },
        {
            n: 17,
            text: "",
            image: "pm2-q17",
            options: [
                "±١",
                "±٢",
                "±٣",
                "±√٢"
            ],
            answer: 1,
            why: "الحد الثالث = ١٠ ق ٢ × جـ² = ٤٥جـ² = ١٨٠ يعني جـ² = ٤ فـ جـ = ±٢.",
            marks: 2,
            scored: true
        },
        {
            n: 18,
            text: "",
            image: "pm2-q18",
            options: [
                "]−∞، ٢[",
                "]٢، ∞[",
                "]١، ∞[",
                "ع"
            ],
            answer: 1,
            why: "المنحني محدب لأعلى لما د″ > ٠، يعني د′ تزايدية. من الشكل د′ قطع مكافئ رأسه عند س = ٢ وبيزيد بعد كده، فالمحدب لأعلى على ]٢، ∞[.",
            marks: 2,
            scored: true
        },
        {
            n: 19,
            type: "essay",
            marks: 2,
            section: "ثالثًا: الأسئلة المقالية — كل سؤال من درجتين",
            text: "إذا كان ع = (١ + √٣ ت)^ن، |ع| = ٨، فأوجد السعة الأساسية للعدد المركب ع.",
            options: [],
            answer: null,
            scored: false,
            modelAnswer: "|١ + √٣ ت| = ٢، إذن |ع| = ٢^ن = ٨، ومنها ن = ٣. والصورة القطبية: ١ + √٣ ت = ٢(جتا ٦٠° + ت جا ٦٠°)، إذن ع = ٢³(جتا ١٨٠° + ت جا ١٨٠°)، والسعة الأساسية = ١٨٠° (أو π راديان). معايير التصحيح: درجة لإيجاد ن، ودرجة للسعة الأساسية.",
            why: "معيار (١ + √٣ ت) يساوي ٢ وسعته ٦٠°، وبالرفع للأس ٣ يصبح المعيار ٨ والسعة ١٨٠° وهي داخل المدى الأساسي [٠، ٣٦٠)."
        },
        {
            n: 20,
            type: "essay",
            marks: 2,
            section: "ثالثًا: الأسئلة المقالية — كل سؤال من درجتين",
            text: "إذا كانت د(س) = لو_هـ(س + ٥ لو_هـ س)، فأوجد ميل المماس لمنحنى د(س) عند س = ١.",
            options: [],
            answer: null,
            scored: false,
            modelAnswer: "د′(س) = (١ + ٥/س) ÷ (س + ٥ لو_هـ س). وعند س = ١: د′(١) = (١ + ٥) ÷ (١ + ٠) = ٦. إذن ميل المماس = ٦. معايير التصحيح: درجة لتفاضل دالة لوغاريتمية مركبة، ودرجة للتعويض والنتيجة.",
            why: "مشتقة لو_هـ(ص) هي ص′ ÷ ص، وهنا ص = س + ٥ لو_هـ س فمشتقتها ١ + ٥/س."
        }
    ],
    skipped: "الأسئلة ١٩ و٢٠ مقالية فمش اختيار من متعدد. والسؤالان ١ و٧ منشورين بصورتهما لكن إجابتهما معلّمة «غير محسوب»: الحل المحسوب مش مطابق لأي اختيار مطبوع، فمش هنخمّن. باقي ١٦ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع."
};
