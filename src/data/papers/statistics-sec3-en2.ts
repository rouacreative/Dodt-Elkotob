import type { ModelPaper } from '../types';
import img0 from '../../assets/photos/models/st2en/q02.png';
import img1 from '../../assets/photos/models/st2en/q04.png';
import img2 from '../../assets/photos/models/st2en/q19.png';
import img3 from '../../assets/photos/models/st2en/q23.png';

export const images: Record<string, string> = {
    'st2en-q02': img0,
    'st2en-q04': img1,
    'st2en-q19': img2,
    'st2en-q23': img3,
};

export const paper: ModelPaper = {
    id: "statistics-sec3-en2",
    title: "نموذج الوزارة ٢ — إحصاء (إنجليزي)",
    subject: "الإحصاء",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_EN__3_Secondary_2.pdf",
    questions: [
        {
            n: 1,
            text: "If all points in the scatter diagram lie on a straight line with a negative slope, then the correlation coefficient between the two variables equals",
            options: [
                "1",
                "−0.5",
                "zero",
                "−1"
            ],
            answer: 3,
            why: "النقط كلها على خط واحد يبقى الارتباط تام، والميل سالب يبقى عكسي، فمعامل الارتباط = −١.",
            marks: 1,
            scored: true
        },
        {
            n: 2,
            text: "",
            options: [
                "الشكل (أ)",
                "الشكل (ب)",
                "الشكل (ج)",
                "الشكل (د)"
            ],
            answer: 3,
            why: "الارتباط الضعيف = نقط مبعترة من غير اتجاه واضح، وده الشكل (د).",
            marks: 1,
            scored: true,
            image: "st2en-q02"
        },
        {
            n: 3,
            text: "The semi-interquartile range of the data: 20 , 12 , 3 , 8 , 11 , 22 , 13 is",
            options: [
                "4",
                "5",
                "6",
                "7"
            ],
            answer: 2,
            why: "نرتب: ٣، ٨، ١١، ١٢، ١٣، ٢٠، ٢٢. الربيع الأول ٨ والربيع الأعلى ٢٠، فالمدى الربيعي ١٢ ونصفه ٦.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "",
            options: [
                "4.5",
                "5",
                "9",
                "6"
            ],
            answer: 0,
            why: "من الشكل: الربيع الأول ١٥ والربيع الأعلى ٢٤، فالمدى الربيعي ٩ ونصفه ٤٫٥.",
            marks: 1,
            scored: true,
            image: "st2en-q04"
        },
        {
            n: 5,
            text: "If Z is a standard normal random variable, then P(Z ≤ −0.84) =",
            options: [
                "0.2995",
                "0.2005",
                "0.7995",
                "0.3400"
            ],
            answer: 1,
            why: "من الجدول مساحة ما بين الصفر و٠٫٨٤ = ٠٫٢٩٩٥، فـ ٠٫٥ − ٠٫٢٩٩٥ = ٠٫٢٠٠٥.",
            marks: 1,
            scored: true
        },
        {
            n: 6,
            text: "If A and B are two events in the sample space of a random experiment where A ⊂ B , P(A) = 1/3 , P(A ∪ B) = 5/6 , then P(B) =",
            options: [
                "1/2",
                "1/3",
                "1/6",
                "1/12"
            ],
            answer: null,
            why: "أ ⊂ ب يعني أ ∪ ب = ب، فالاحتمال المفروض ٥/٦ ومش من الاختيارات المطبوعة، فمش هنخمّن.",
            marks: 1,
            scored: false
        },
        {
            n: 7,
            text: "If A and B are two events in the sample space of a random experiment where P(A) = 3/4 , P(B) = 1/2 , P(A' ∩ B') = 1/8 , then the probability of occurring both A and B together is",
            options: [
                "1/4",
                "5/8",
                "1/8",
                "3/8"
            ],
            answer: 3,
            why: "ل(أ ∪ ب) = ١ − ل(أ' ∩ ب') = ٧/٨، و ل(أ ∩ ب) = ٣/٤ + ١/٢ − ٧/٨ = ٦/٨ + ٤/٨ − ٧/٨ = ٣/٨.",
            marks: 1,
            scored: true
        },
        {
            n: 8,
            text: "If the marks of students in a school follow a normal distribution with a mean μ = 44 marks and a standard deviation 8 marks, then the percentage of students who obtained at least 50 marks equals",
            options: [
                "12.56",
                "21.26",
                "22.66",
                "25.42"
            ],
            answer: 2,
            why: "صه = (٥٠ − ٤٤) ÷ ٨ = ٠٫٧٥، ومساحة ما بين الصفر و٠٫٧٥ = ٠٫٢٧٣٤، فالنسبة = ٠٫٥ − ٠٫٢٧٣٤ = ٢٢٫٦٦٪.",
            marks: 1,
            scored: true
        },
        {
            n: 9,
            text: "The students' marks in a school follow a normal distribution with a mean μ = 17 marks and a variance 4 marks, if the total number of students in the school is 1000, then the number of students who obtained a mark between 15 and 23 equals",
            options: [
                "840",
                "740",
                "550",
                "483"
            ],
            answer: 0,
            why: "الانحراف المعياري = جذر ٤ = ٢. صه للـ١٥ = −١ (مساحة ٠٫٣٤١٣) وصه للـ٢٣ = ٣ (مساحة ٠٫٤٩٨٧)، فالمجموع ٠٫٨٤ × ١٠٠٠ = ٨٤٠ طالب.",
            marks: 1,
            scored: true
        },
        {
            n: 10,
            text: "If the confidence interval for the mean of a sample is ]73 , 80[ and the standard deviation of the sample is 12.5 at a confidence level of 95%, then the sample size equals",
            options: [
                "49",
                "48",
                "47",
                "46"
            ],
            answer: 0,
            why: "نصف طول الفترة = ٣٫٥، و ١٫٩٦ × (١٢٫٥ ÷ جذر ن) = ٣٫٥ يعني جذر ن = ٧ فـ ن = ٤٩.",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "When calculating the rank correlation coefficient between two variables x and y, if ΣD² = 8.5 , n = 6 , then the correlation between x and y is",
            options: [
                "inverse",
                "perfect direct",
                "nihilistic",
                "direct"
            ],
            answer: 3,
            why: "ر = ١ − [٦ × ٨٫٥ ÷ (٦ × ٣٥)] = ١ − (٥١ ÷ ٢١٠) = ٠٫٧٥٧، يعني ارتباط طردي قوي لكن مش تام.",
            marks: 2,
            scored: true
        },
        {
            n: 12,
            text: "If the regression line equation of y on x is ŷ = 3.2 + 0.5 x and the tabulated value of y when x = 7 is 8 , then the error in estimation when x = 7 equals",
            options: [
                "0.3",
                "0.7",
                "1.2",
                "1.3"
            ],
            answer: 3,
            why: "القيمة المتوقعة = ٣٫٢ + ٠٫٥ × ٧ = ٦٫٧، والخطأ = ٨ − ٦٫٧ = ١٫٣.",
            marks: 2,
            scored: true
        },
        {
            n: 13,
            text: "If the probability of success in a single trial is 0.4, then the probability that success occurs before the third trial is",
            options: [
                "0.64",
                "0.24",
                "0.784",
                "0.4"
            ],
            answer: 0,
            why: "قبل المحاولة الثالثة = نجاح في الأولى أو الثانية = ٠٫٤ + (٠٫٦ × ٠٫٤) = ٠٫٦٤.",
            marks: 2,
            scored: true
        },
        {
            n: 14,
            text: "If the given data represents the marks of 10 students in an exam, then the upper quartile of these marks is (stem and leaf: 1 | 2 3 , 2 | 0 2 2 4 5 8 , 3 | 1 3 , key 2|4 = 24)",
            options: [
                "31",
                "28.75",
                "23",
                "18.25"
            ],
            answer: 1,
            why: "البيانات: ١٢، ١٣، ٢٠، ٢٢، ٢٢، ٢٤، ٢٥، ٢٨، ٣١، ٣٣. الربيع الأعلى ترتيبه ٣(١١) ÷ ٤ = ٨٫٢٥ يعني ٢٨ + ٠٫٢٥ × ٣ = ٢٨٫٧٥.",
            marks: 2,
            scored: true
        },
        {
            n: 15,
            text: "In an experiment of tossing a coin two consecutive times, if the random variable X is defined as “the absolute difference between the number of heads and the number of tails,” then the range of the random variable X is",
            options: [
                "{0 , 2}",
                "{0 , 1}",
                "{1 , 2}",
                "{-1 , 1}"
            ],
            answer: 0,
            why: "صورتين: |٢ − ٠| = ٢، صورة وكتابة: |١ − ١| = ٠، كتابتين: |٠ − ٢| = ٢. فالمدى {٠، ٢}.",
            marks: 2,
            scored: true
        },
        {
            n: 16,
            text: "If A and B are two events in the space of a random experiment S where A ⊂ B , P(B) = 1/2 , P(A ∩ B) = 1/6 , then P(B|A) =",
            options: [
                "1",
                "1/3",
                "2/3",
                "1/4"
            ],
            answer: 0,
            why: "بما إن أ ⊂ ب فـ أ ∩ ب = أ، يعني ل(أ) = ١/٦. و ل(ب|أ) = (١/٦) ÷ (١/٦) = ١.",
            marks: 2,
            scored: true
        },
        {
            n: 17,
            text: "A sample of size 196 has a mean of 20. If its variance is 100, then the confidence interval for the mean μ of the statistical population is ......... at a confidence level of 95%.",
            options: [
                "]18.6 , 21.4[",
                "]18.5 , 21.5[",
                "]18.4 , 21.6[",
                "]18.3 , 21.7["
            ],
            answer: 0,
            why: "σ = ١٠ والخطأ المعياري = ١٠ ÷ ١٤ = ٠٫٧١٤، والخطأ = ١٫٩٦ × ٠٫٧١٤ = ١٫٤، فالفترة ٢٠ ± ١٫٤.",
            marks: 2,
            scored: true
        },
        {
            n: 18,
            text: "In studying the relationship between two variables x and y, if n = 6 , Σx = 73 , Σy = 57 , Σx² = 1041 , Σxy = 804 , then the regression equation of y on x is ŷ =",
            options: [
                "0.703 − 0.723 x",
                "0.723 + 0.703 x",
                "0.703 + 0.723 x",
                "0.723 − 0.703 x"
            ],
            answer: 2,
            why: "ب = (٦ × ٨٠٤ − ٧٣ × ٥٧) ÷ (٦ × ١٠٤١ − ٧٣²) = ٦٦٣ ÷ ٩١٧ = ٠٫٧٢٣، وأ = ٩٫٥ − ٠٫٧٢٣ × ١٢٫١٦٧ = ٠٫٧٠٣. فالمعادلة ٠٫٧٠٣ + ٠٫٧٢٣ س.",
            marks: 2,
            scored: true
        },
        {
            n: 19,
            text: "",
            options: [
                "الشكل (أ)",
                "الشكل (ب)",
                "الشكل (ج)",
                "الشكل (د)"
            ],
            answer: 0,
            why: "البيانات: ١، ٢، ٣، ٤، ٥، ٧، ٩، ١٠، ١١، ١٤، ١٥، ١٦، ٢١، ٢٢، ٢٣. الوسيط ١٠ والربيع الأول ٤ والربيع الأعلى ١٦، وده الشكل (أ).",
            marks: 2,
            scored: true,
            image: "st2en-q19"
        },
        {
            n: 20,
            text: "If A and B are independent events in a random experiment where P(B) = 0.6 , P(A ∪ B) = 0.68 , then P(A) =",
            options: [
                "0.2",
                "0.3",
                "0.5",
                "0.12"
            ],
            answer: 0,
            why: "٠٫٦٨ = ل(أ) + ٠٫٦ − ٠٫٦ ل(أ) يعني ٠٫٤ ل(أ) = ٠٫٠٨ فـ ل(أ) = ٠٫٢.",
            marks: 2,
            scored: true
        },
        {
            n: 21,
            text: "If the probability of a student to success in the history exam is 0.85, and the probability of success in the geography exam is 0.9, and the probability of success in at least one of them is 0.95, then the probability of success in both subjects is",
            options: [
                "0.7",
                "0.8",
                "0.75",
                "1"
            ],
            answer: 1,
            why: "ل(أ ∩ ب) = ٠٫٨٥ + ٠٫٩ − ٠٫٩٥ = ٠٫٨.",
            marks: 2,
            scored: true
        },
        {
            n: 22,
            text: "There are two bottles of guava juice and four bottles of orange juice. If Fares selected two bottles randomly one after the other without replacement, then the probability that both bottles are guava juice is",
            options: [
                "1/15",
                "2/3",
                "0.3",
                "0.4"
            ],
            answer: 0,
            why: "(٢ ÷ ٦) × (١ ÷ ٥) = ٢/٣٠ = ١/١٥.",
            marks: 2,
            scored: true
        },
        {
            n: 23,
            text: "",
            options: [
                "75",
                "50",
                "65",
                "25"
            ],
            answer: 3,
            why: "٦٥ هي الربيع الأعلى، فالنسبة اللي فوقها = ٢٥٪.",
            marks: 2,
            scored: true,
            image: "st2en-q23"
        },
        {
            n: 24,
            text: "A discrete random variable has a mean μ and a standard deviation 3.75, if its coefficient of variation is 2.5% , then μ =",
            options: [
                "150",
                "120",
                "100",
                "80"
            ],
            answer: 0,
            why: "(٣٫٧٥ ÷ μ) × ١٠٠ = ٢٫٥ يعني μ = ٣٫٧٥ ÷ ٠٫٠٢٥ = ١٥٠.",
            marks: 2,
            scored: true
        },
        {
            n: 25,
            text: "If the given data shows the marks of students from two different classes in philosophy (first class stems/leaves: 1|1 , 2|0 0 6 , 3|2 6 6 8 ; second class: 1|1 , 2|2 , 3|2 2 2 4 5 , 4|7 8), then the marks of",
            options: [
                "First class have more dispersion than those of second class",
                "Second class have more dispersion than those of first class",
                "Both classes have the same dispersion",
                "The two classes have no dispersion"
            ],
            answer: 1,
            why: "مدى الفصل الأول من ١١ لـ٣٨ (٢٧)، ومدى الفصل التاني من ١١ لـ٤٨ (٣٧)، فالفصل التاني أكثر تباينًا.",
            marks: 2,
            scored: true
        },
        {
            n: 26,
            text: "A sample size of 49 has a variance of 64. The error in estimation is ........ using a confidence level of 95%.",
            options: [
                "17.92",
                "2.24",
                "2.42",
                "3.92"
            ],
            answer: 1,
            why: "σ = ٨، والخطأ = ١٫٩٦ × (٨ ÷ ٧) = ٢٫٢٤.",
            marks: 2,
            scored: true
        },
        {
            n: 27,
            text: "If the regression line equation of y on x is ŷ = 7 − 0.3 x , then the expected value of y when x = 10 is",
            options: [
                "4",
                "5",
                "6",
                "7"
            ],
            answer: 0,
            why: "٧ − ٠٫٣ × ١٠ = ٤.",
            marks: 2,
            scored: true
        },
        {
            n: 28,
            text: "If Q₁ , Q₂ and Q₃ are the three quartiles of the values: 4 , 5 , 1 , 18 , 15 , 22 , 14 , 11 , 10 , 9 , then Q₁ + Q₂ + Q₃ =",
            options: [
                "31.5",
                "31.25",
                "31",
                "31.75"
            ],
            answer: 2,
            why: "نرتب: ١، ٤، ٥، ٩، ١٠، ١١، ١٤، ١٥، ١٨، ٢٢. الربيع الأول ترتيبه ٢٫٧٥ يعني ٤٫٧٥، والوسيط ١٠٫٥، والربيع الأعلى ترتيبه ٨٫٢٥ يعني ١٥٫٧٥. والمجموع ٣١.",
            marks: 2,
            scored: true
        },
        {
            n: 29,
            text: "If a fair die is rolled twice, then the probability of obtaining two numbers their sum is 7 given that the first roll resulted in 2 equals",
            options: [
                "1/6",
                "1/3",
                "5/6",
                "2/3"
            ],
            answer: 0,
            why: "لو الأولى ٢ يبقى التانية لازم ٥، واحتمالها ١/٦.",
            marks: 2,
            scored: true
        },
        {
            n: 30,
            text: "A non-uniform die was rolled 200 times, and the number 5 appeared 20 times. If the die is rolled 30 times, then the expected number of times 5 will appear is",
            options: [
                "3",
                "4",
                "5",
                "2"
            ],
            answer: 0,
            why: "الحجر غير منتظم، فنقدّر الاحتمال بالتكرار النسبي: ٢٠ ÷ ٢٠٠ = ٠٫١، والعدد المتوقع = ٣٠ × ٠٫١ = ٣.",
            marks: 2,
            scored: true
        },
        {
            n: 31,
            text: "In studying the relationship between two variables x and y, if n = 10 , Σx = 60 , Σy = 70 , Σxy = 374 , Σx² = 406 , Σy² = 536 , then the correlation coefficient between x and y equals",
            options: [
                "1",
                "−1",
                "0.92",
                "−0.9"
            ],
            answer: 1,
            why: "ر = (١٠ × ٣٧٤ − ٦٠ × ٧٠) ÷ جذر[(١٠ × ٤٠٦ − ٣٦٠٠)(١٠ × ٥٣٦ − ٤٩٠٠)] = −٤٦٠ ÷ ٤٦٠ = −١.",
            marks: 2,
            scored: true
        },
        {
            n: 32,
            text: "If f(x) = (1/k)(x + 3) for −3 < x < 3 and zero otherwise is the probability density function of a continuous random variable, then k =",
            options: [
                "18",
                "16",
                "1/18",
                "1/16"
            ],
            answer: 0,
            why: "تكامل (س + ٣) من −٣ لـ٣ = ١٨، ولازم (١/ك) × ١٨ = ١ يعني ك = ١٨.",
            marks: 2,
            scored: true
        },
        {
            n: 33,
            text: "If P(Z ≤ k) = 0.2877 where Z is a standard normal random variable, then k =",
            options: [
                "0.56",
                "−0.56",
                "−0.65",
                "0.65"
            ],
            answer: 1,
            why: "القيمة أقل من النصف يبقى ك سالبة. المساحة من الصفر لـ|ك| = ٠٫٥ − ٠٫٢٨٧٧ = ٠٫٢١٢٣ يعني |ك| = ٠٫٥٦، فـ ك = −٠٫٥٦.",
            marks: 2,
            scored: true
        }
    ],
    skipped: "الأسئلة ٢ و٤ و١٩ و٢٣ منشورة بصورتها من صفحة الملف لأنها أشكال (شكل انتشار وصندوقين). والسؤالان ٣٤ و٣٥ مقاليان فمش اختيار من متعدد. والسؤال ٦ منشور ومعلّم «غير محسوب» لأن الحل المحسوب (٥/٦) مش مطابق لأي اختيار مطبوع، فمش هنخمّن. باقي ٢٨ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع. ملاحظة: جدول اختيارات السؤال ١٤ في الملف مطبوع فيه الحروف غلط، فسردنا الاختيارات بترتيبها الصح."
};
