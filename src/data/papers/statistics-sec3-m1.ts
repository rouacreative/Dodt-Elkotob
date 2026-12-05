import type { ModelPaper } from '../types';
import img0 from '../../assets/photos/models/st1en/q02.png';
import img1 from '../../assets/photos/models/st1en/q04.png';
import img2 from '../../assets/photos/models/st1en/q19.png';
import img3 from '../../assets/photos/models/st1en/q23.png';

export const images: Record<string, string> = {
    'st1en-q02': img0,
    'st1en-q04': img1,
    'st1en-q19': img2,
    'st1en-q23': img3,
};

export const paper: ModelPaper = {
    id: "statistics-sec3-m1",
    title: "نموذج الوزارة ١ — إحصاء (إنجليزي)",
    subject: "الإحصاء",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Statistics_EN__3_Secondary_1.pdf",
    questions: [
        {
            n: 1,
            text: "If the two points (11.5 , 10) and (6.5 , 5) lie on the regression line y on x, then the correlation between x and y is:",
            options: [
                "perfect",
                "inverse",
                "direct",
                "nihilistic"
            ],
            answer: 0,
            why: "الميل = (١٠ − ٥) ÷ (١١٫٥ − ٦٫٥) = ١. النقط على خط واحد وميله موجب، فمعامل الارتباط = ١ يعني ارتباط تام طردي.",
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
            answer: 1,
            why: "الارتباط الصفري = نقط مبعترة من غير أي اتجاه، وده الشكل (ب).",
            marks: 1,
            scored: true,
            image: "st1en-q02"
        },
        {
            n: 3,
            text: "The semi-interquartile range for the following data: 12 , 13 , 20 , 22 , 22 , 24 , 25 , 25 , 31 and 33 is",
            options: [
                "4.125",
                "18.25",
                "23",
                "26.5"
            ],
            answer: 0,
            why: "الربيع الأول ترتيبه (١٠ + ١) ÷ ٤ = ٢٫٧٥ يعني ١٨٫٢٥، والربيع الأعلى ترتيبه ٨٫٢٥ يعني ٢٦٫٥. المدى الربيعي = ٨٫٢٥ ونصفه = ٤٫١٢٥.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "",
            options: [
                "2",
                "3",
                "5",
                "7.5"
            ],
            answer: 2,
            why: "من الشكل: الربيع الأول ١٤ والربيع الأعلى ٢٤، فالمدى الربيعي ١٠ ونصفه ٥.",
            marks: 1,
            scored: true,
            image: "st1en-q04"
        },
        {
            n: 5,
            text: "If X is a normal random variable whose mean is μ and its standard deviation is σ, then P(X ≤ μ + 1.2σ) =",
            options: [
                "0.8849",
                "0.3849",
                "0.6151",
                "0.1151"
            ],
            answer: 0,
            why: "صه = ١٫٢، ومساحة ما بين الصفر و١٫٢ = ٠٫٣٨٤٩، فـ ٠٫٥ + ٠٫٣٨٤٩ = ٠٫٨٨٤٩.",
            marks: 1,
            scored: true
        },
        {
            n: 6,
            text: "If a ball is drawn randomly from a box containing 3 white balls, 5 red balls and 7 green balls, then the probability that the selected ball is white or green equals:",
            options: [
                "1/5",
                "7/15",
                "2/3",
                "1/2"
            ],
            answer: 2,
            why: "الأبيض والأخضر = ٣ + ٧ = ١٠ كورة من ١٥، فالاحتمال = ١٠/١٥ = ٢/٣.",
            marks: 1,
            scored: true
        },
        {
            n: 7,
            text: "If A, B are two mutually exclusive events, P(A) = 1/3 , P(B) = 1/2 , then P(A' ∩ B') =",
            options: [
                "1/6",
                "1/5",
                "1/4",
                "1/3"
            ],
            answer: 0,
            why: "ل(أ ∪ ب) = ١/٣ + ١/٢ = ٥/٦، و ل(أ' ∩ ب') = ١ − ٥/٦ = ١/٦.",
            marks: 1,
            scored: true
        },
        {
            n: 8,
            text: "If the weights of a group of the experimental animals follow a normal distribution whose mean is μ gm. and its standard deviation is 10 gm. and known that P(X ≥ 180) = 0.1587, then the mean μ = ........ gm",
            options: [
                "160",
                "170",
                "180",
                "190"
            ],
            answer: 1,
            why: "المساحة من الصفر لـ١٨٠ = ٠٫٥ − ٠٫١٥٨٧ = ٠٫٣٤١٣ يعني صه = ١، فـ μ = ١٨٠ − ١٠ = ١٧٠.",
            marks: 1,
            scored: true
        },
        {
            n: 9,
            text: "If a sample of size (n) has standard deviation 15.6 and estimation error at confidence level 95% is 2.548, then the value of n =",
            options: [
                "144",
                "12",
                "95",
                "196"
            ],
            answer: 0,
            why: "١٫٩٦ × (١٥٫٦ ÷ جذر ن) = ٢٫٥٤٨ يعني ١٥٫٦ ÷ جذر ن = ١٫٣، فجذر ن = ١٢ و ن = ١٤٤.",
            marks: 1,
            scored: true
        },
        {
            n: 10,
            text: "A study was conducted on a sample of females about pulse rate. If the sample size was 49, the standard deviation for the female population was σ = 12.5, using a confidence level of 95%, then the estimation error =",
            options: [
                "1.5",
                "2.5",
                "3.5",
                "4.5"
            ],
            answer: 2,
            why: "الخطأ = ١٫٩٦ × (١٢٫٥ ÷ جذر ٤٩) = ١٫٩٦ × ١٫٧٨٦ = ٣٫٥.",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "When calculating the Spearman's rank correlation coefficient (r) between two variables x and y, if ΣD² = 35 , n = 6 , then r =",
            options: [
                "-1",
                "1",
                "0",
                "2"
            ],
            answer: 2,
            why: "ر = ١ − [٦ × ٣٥ ÷ (٦ × (٣٦ − ١))] = ١ − (٢١٠ ÷ ٢١٠) = صفر.",
            marks: 2,
            scored: true
        },
        {
            n: 12,
            text: "If the regression line equation of y on x is: ŷ = 0.2 x + 3 and the value table of y when x = 5 is 4.6 , then the error in the value of y =",
            options: [
                "0.4",
                "0.6",
                "4",
                "8.6"
            ],
            answer: 1,
            why: "القيمة المتوقعة = ٠٫٢ × ٥ + ٣ = ٤، والخطأ = ٤٫٦ − ٤ = ٠٫٦.",
            marks: 2,
            scored: true
        },
        {
            n: 13,
            text: "If the probability of success in a single trial is 0.2, then the probability that it will take more than four trails to see the first success equals",
            options: [
                "0.4096",
                "0.4915",
                "0.5904",
                "0.6723"
            ],
            answer: 0,
            why: "أكثر من ٤ محاولات يعني مفيش نجاح في أول ٤: ٠٫٨⁴ = ٠٫٤٠٩٦.",
            marks: 2,
            scored: true
        },
        {
            n: 14,
            text: "From the opposite stem and leaf diagram: 5 | 0 9 , 6 | 1 5 7 8 8 9 , 8 | 3 3 5 7 , 9 | 0 1 5 (key 6|1 = 61). Then Q1 − Q2 + Q3 =",
            options: [
                "91",
                "83",
                "73",
                "65"
            ],
            answer: 1,
            why: "البيانات: ٥٠، ٥٩، ٦١، ٦٥، ٦٧، ٦٨، ٦٨، ٦٩، ٨٣، ٨٣، ٨٥، ٨٧، ٩٠، ٩١، ٩٥. الوسيط ٦٩، والربيع الأول ٦٥ (وسيط النصف الأدنى)، والربيع الأعلى ٨٧ (وسيط النصف الأعلى). فـ ٦٥ − ٦٩ + ٨٧ = ٨٣.",
            marks: 2,
            scored: true
        },
        {
            n: 15,
            text: "In the experiment of tossing a coin three consecutive times, and X represents the discrete random variable that represents “the number of heads × the number of tails”, then the range of X is",
            options: [
                "{2 , 0}",
                "{2 , 1 , 3}",
                "{0 , 1 , 3}",
                "{2 , 1 , 0}"
            ],
            answer: 0,
            why: "ثلاث صور: ٣ × ٠ = ٠، صورتين وكتابة: ٢ × ١ = ٢، صورة وكتابتين: ١ × ٢ = ٢، ثلاث كتابات: ٠ × ٣ = ٠. فالمدى {٠، ٢}.",
            marks: 2,
            scored: true
        },
        {
            n: 16,
            text: "If P(A) = 0.45 , P(B) = 0.6 , P(A|B) = 0.6 , then P(B|A) =",
            options: [
                "0.2",
                "0.4",
                "0.6",
                "0.8"
            ],
            answer: 3,
            why: "ل(أ ∩ ب) = ٠٫٦ × ٠٫٦ = ٠٫٣٦، و ل(ب|أ) = ٠٫٣٦ ÷ ٠٫٤٥ = ٠٫٨.",
            marks: 2,
            scored: true
        },
        {
            n: 17,
            text: "If a sample of size (49) has a mean 60 and variance 144 at confidence level 95%, then the confidence interval for the population mean μ =",
            options: [
                "]56.64 , 63.36[",
                "]54.64 , 61.36[",
                "]51.64 , 58.36[",
                "]56.64 , 61.36["
            ],
            answer: 0,
            why: "σ = ١٢، والخطأ = ١٫٩٦ × (١٢ ÷ ٧) = ٣٫٣٦، فالفترة ٦٠ ± ٣٫٣٦ يعني ]٥٦٫٦٤، ٦٣٫٣٦[.",
            marks: 2,
            scored: true
        },
        {
            n: 18,
            text: "If (x) is the income and (y) is the consumption (in thousand LE): Σx = 120 , Σy = 100 , Σx² = 720 , Σy² = 418 , Σx y = 516 , n = 40, then the predicted value of consumption (y) when the income is 100 thousand LE equals",
            options: [
                "700.6",
                "70.6",
                "600.7",
                "60.7"
            ],
            answer: 3,
            why: "ب = (٤٠ × ٥١٦ − ١٢٠ × ١٠٠) ÷ (٤٠ × ٧٢٠ − ١٢٠²) = ٨٦٤٠ ÷ ١٤٤٠٠ = ٠٫٦. أ = (١٠٠ ÷ ٤٠) − ٠٫٦ × (١٢٠ ÷ ٤٠) = ٢٫٥ − ١٫٨ = ٠٫٧. ص^ = ٠٫٧ + ٠٫٦ س، وعند س = ١٠٠ يبقى ٦٠٫٧.",
            marks: 2,
            scored: true
        },
        {
            n: 19,
            text: "",
            options: [
                "109.75",
                "73.25",
                "66",
                "29.5"
            ],
            answer: 0,
            why: "البيانات: ٢٧، ٢٧، ٢٩، ٣١، ٣٢، ٣٥، ٣٨، ٤٠، ٤٣، ٤٤، ٤٧، ٤٩. الربيع الأول ترتيبه ٣٫٢٥ يعني ٢٩٫٥، والوسيط ٣٦٫٥، والربيع الأعلى ترتيبه ٩٫٧٥ يعني ٤٣٫٧٥. والمجموع ١٠٩٫٧٥.",
            marks: 2,
            scored: true,
            image: "st1en-q19"
        },
        {
            n: 20,
            text: "If A and B are two independent events such that: P(A'|B) = 0.3 , then P(A') =",
            options: [
                "0.3",
                "0.5",
                "0.7",
                "0.8"
            ],
            answer: 0,
            why: "ل(أ|ب) = ١ − ٠٫٣ = ٠٫٧، والاستقلال يعني ل(أ) = ٠٫٧، فـ ل(أ') = ٠٫٣.",
            marks: 2,
            scored: true
        },
        {
            n: 21,
            text: "To get a job in a company, a person has to pass two exams: theoretical and practical. If the probability to succeed in the theoretical exam is 0.75, the probability to succeed in the practical exam is 0.6 and the probability to succeed in both of them is 0.5, then the probability of success in at least one of the two exams =",
            options: [
                "0.85",
                "0.5",
                "0.45",
                "0.4"
            ],
            answer: 0,
            why: "ل(أ ∪ ب) = ٠٫٧٥ + ٠٫٦ − ٠٫٥ = ٠٫٨٥.",
            marks: 2,
            scored: true
        },
        {
            n: 22,
            text: "A and B are two independent events of sample space S for a random experiment, P(A) = 2 P(B) = x , P(A∪B) = 7/9 , then the value of x =",
            options: [
                "2/9",
                "2/3",
                "7/9",
                "1/3"
            ],
            answer: 1,
            why: "س + س/٢ − س²/٢ = ٧/٩ يعني ٩س² − ٢٧س + ١٤ = صفر، والحل المقبول س = ٢/٣ (الحل التاني ٧/٣ أكبر من الواحد).",
            marks: 2,
            scored: true
        },
        {
            n: 23,
            text: "",
            options: [
                "The range of the data = 15",
                "Q₁ = 24",
                "The median = 18",
                "Q₃ − Q₂ = 6"
            ],
            answer: 1,
            why: "من الشكل: المدى = ٢٧ − ١٢ = ١٥ ✓، الوسيط = ١٨ ✓، والربيع الأعلى − الوسيط = ٢٤ − ١٨ = ٦ ✓. لكن الربيع الأول = ١٤ مش ٢٤، فالعبارة (ب) هي الغلط.",
            marks: 2,
            scored: true,
            image: "st1en-q23"
        },
        {
            n: 24,
            text: "X is a discrete random variable its range is {0 , 1 , 2 , 3} and its probability distribution is given by the function f(x) = (1/14)(a + x), the value of a =",
            options: [
                "1",
                "2",
                "3",
                "4"
            ],
            answer: 1,
            why: "مجموع الاحتمالات = (١/١٤)[(أ) + (أ+١) + (أ+٢) + (أ+٣)] = (١/١٤)(٤أ + ٦) = ١، يعني ٤أ = ٨ فـ أ = ٢.",
            marks: 2,
            scored: true
        },
        {
            n: 25,
            text: "The following data represents the marks Ahmed and Mona get in a weekly mathematics test, where the test is out of 50. Ahmed: 37 , 45 , 31 , 36 , 35 , 40 , 41 , 42 , 40 , 45 , 50. Mona: 42 , 23 , 45 , 37 , 41 , 34 , 37 , 45 , 46 , 48 , 45. Which of the following statements is correct?",
            options: [
                "Mona's marks are more divergent than Ahmed's marks",
                "The median for Ahmed's marks is more than the median for Mona's marks",
                "The mode for Mona's marks = 37",
                "The mode for Ahmed's marks = 19"
            ],
            answer: 0,
            why: "درجات منى فيها ٢٣ وسط درجات عالية، فتباينها أكبر من أحمد. وسيط أحمد ٤٠ ووسيط منى ٤٢، ومنوال منى ٤٥، فالتلات خيارات التانية غلط.",
            marks: 2,
            scored: true
        },
        {
            n: 26,
            text: "Sample size is 50 and its variance is 100 , using a confidence level of 95 %, then the estimation error for calculating the population mean ≈",
            options: [
                "27.7",
                "20.79",
                "2.77",
                "0.392"
            ],
            answer: 2,
            why: "σ = ١٠، والخطأ = ١٫٩٦ × (١٠ ÷ جذر ٥٠) = ١٫٩٦ × ١٫٤١٤ = ٢٫٧٧.",
            marks: 2,
            scored: true
        },
        {
            n: 27,
            text: "If the regression line equation is: ŷ = 8 − 0.2 x , then the value of y expected when x = 5 is:",
            options: [
                "3.2",
                "6",
                "7",
                "9"
            ],
            answer: 2,
            why: "ص^ = ٨ − ٠٫٢ × ٥ = ٨ − ١ = ٧.",
            marks: 2,
            scored: true
        },
        {
            n: 28,
            text: "From the ascending frequency table: upper boundaries 22 , 27 , 32 , 37 , 42 , 47 , 52 and ascending cumulative frequency 0 , 9 , 12 , 22 , 30 , 42 , 50. The median for the data =",
            options: [
                "32.25",
                "38.875",
                "45.125",
                "12.875"
            ],
            answer: 1,
            why: "ن = ٥٠ فالوسيط عند الترتيب ٢٥، واللي واقع في الفئة ٣٧–٤٢ (تكرارها ٨ وتراكمها قبلها ٢٢): ٣٧ + [(٢٥ − ٢٢) ÷ ٨] × ٥ = ٣٨٫٨٧٥.",
            marks: 2,
            scored: true
        },
        {
            n: 29,
            text: "If P(A) = 0.3 , P(B) = 0.5 , A ⊂ B , A ≠ B , then P(A|B) + P(B|A) =",
            options: [
                "0.2",
                "0.8",
                "1.5",
                "1.6"
            ],
            answer: 3,
            why: "بما إن أ ⊂ ب فـ ل(أ ∩ ب) = ٠٫٣. ل(أ|ب) = ٠٫٣ ÷ ٠٫٥ = ٠٫٦، و ل(ب|أ) = ٠٫٣ ÷ ٠٫٣ = ١، فالمجموع ١٫٦.",
            marks: 2,
            scored: true
        },
        {
            n: 30,
            text: "Osama tossed an irregular coin 200 times and the number of times a head appears is 140 times. If Osama tossed the coin 20 times again, then the variance of times the head appeared when Osama threw the coin 20 times =",
            options: [
                "14",
                "7",
                "0.7",
                "4.2"
            ],
            answer: 3,
            why: "الاحتمال = ١٤٠ ÷ ٢٠٠ = ٠٫٧، والتباين = ن × ل × (١ − ل) = ٢٠ × ٠٫٧ × ٠٫٣ = ٤٫٢.",
            marks: 2,
            scored: true
        },
        {
            n: 31,
            text: "If Σx = 14 , Σy = 9 , Σx² = 252 , Σy² = 171 , Σx y = 192 , n = 7 , then Pearson's correlation coefficient between x and y equals",
            options: [
                "0.9",
                "0.8",
                "0.7",
                "0.6"
            ],
            answer: 0,
            why: "ر = (٧ × ١٩٢ − ١٤ × ٩) ÷ جذر[(٧ × ٢٥٢ − ١٤²)(٧ × ١٧١ − ٩²)] = ١٢١٨ ÷ جذر(١٥٦٨ × ١١١٦) = ١٢١٨ ÷ ١٣٢٢٫٨ = ٠٫٩٢ ≈ ٠٫٩.",
            marks: 2,
            scored: true
        },
        {
            n: 32,
            text: "Let X be a discrete random variable with mean μ = 3, its probability distribution is given by the table: x = 0 , 2 , k , 4 and f(x) = m , 2m , 1/3 , 5m. Then the value of m k =",
            options: [
                "4",
                "3 1/12",
                "3",
                "1/4"
            ],
            answer: 3,
            why: "مجموع الاحتمالات: م + ٢م + ١/٣ + ٥م = ١ يعني ٨م = ٢/٣ فـ م = ١/١٢. والمتوسط: ٢×٢م + ك×(١/٣) + ٤×٥م = ٣ يعني ٤م + ك/٣ + ٢٠م = ٣، وبالتعويض ٢ + ك/٣ = ٣ فـ ك = ٣. إذن م ك = ١/٤.",
            marks: 2,
            scored: true
        },
        {
            n: 33,
            text: "Let X be a continuous random variable with the following density function: f(x) = (1/50)(17 − 2x) for 1 ≤ x ≤ 6 and zero otherwise. Then P(2 ≤ X ≤ 5) =",
            options: [
                "0.6",
                "0.26",
                "0.14",
                "0.4"
            ],
            answer: 0,
            why: "التكامل من ٢ لـ٥ لـ(١٧ − ٢س) = [١٧س − س²] = (٨٥ − ٢٥) − (٣٤ − ٤) = ٦٠ − ٣٠ = ٣٠، وبالقسمة على ٥٠ يبقى ٠٫٦.",
            marks: 2,
            scored: true
        }
    ],
    skipped: "الأسئلة ٢ و٤ و١٩ و٢٣ منشورة بصورتها من صفحة الملف لأنها أشكال (شكل انتشار وصندوقين). والسؤالان ٣٤ و٣٥ مقاليان فمش اختيار من متعدد. الـ٣٣ سؤال المنشورين إجابتهم محسوبة ومطابقة لاختيار مطبوع."
};
