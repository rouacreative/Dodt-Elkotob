import type { ModelPaper } from '../types';
import img0 from '../../assets/photos/models/phy2/q2.png';
import img1 from '../../assets/photos/models/phy2/q3.png';
import img2 from '../../assets/photos/models/phy2/q4.png';
import img3 from '../../assets/photos/models/phy2/q5.png';
import img4 from '../../assets/photos/models/phy2/q6.png';
import img5 from '../../assets/photos/models/phy2/q7.png';
import img6 from '../../assets/photos/models/phy2/q10.png';
import img7 from '../../assets/photos/models/phy2/q11.png';
import img8 from '../../assets/photos/models/phy2/q12.png';
import img9 from '../../assets/photos/models/phy2/q15.png';
import img10 from '../../assets/photos/models/phy2/q17.png';
import img11 from '../../assets/photos/models/phy2/q18.png';
import img12 from '../../assets/photos/models/phy2/q20.png';
import img13 from '../../assets/photos/models/phy2/q21.png';
import img14 from '../../assets/photos/models/phy2/q22.png';
import img15 from '../../assets/photos/models/phy2/q23.png';
import img16 from '../../assets/photos/models/phy2/q25.png';
import img17 from '../../assets/photos/models/phy2/q26.png';
import img18 from '../../assets/photos/models/phy2/q28.png';
import img19 from '../../assets/photos/models/phy2/q30.png';
import img20 from '../../assets/photos/models/phy2/q32.png';
import img21 from '../../assets/photos/models/phy2/q33.png';
import img22 from '../../assets/photos/models/phy2/q34.png';
import img23 from '../../assets/photos/models/phy2/q35.png';
import img24 from '../../assets/photos/models/phy2/q36.png';
import img25 from '../../assets/photos/models/phy2/q37.png';
import img26 from '../../assets/photos/models/phy2/q38.png';
import img27 from '../../assets/photos/models/phy2/q39.png';
import img28 from '../../assets/photos/models/phy2/q40.png';
import img29 from '../../assets/photos/models/phy2/q41.png';
import img30 from '../../assets/photos/models/phy2/q43.png';
import img31 from '../../assets/photos/models/phy2/q44.png';

export const images: Record<string, string> = {
    'phy2-q2': img0,
    'phy2-q3': img1,
    'phy2-q4': img2,
    'phy2-q5': img3,
    'phy2-q6': img4,
    'phy2-q7': img5,
    'phy2-q10': img6,
    'phy2-q11': img7,
    'phy2-q12': img8,
    'phy2-q15': img9,
    'phy2-q17': img10,
    'phy2-q18': img11,
    'phy2-q20': img12,
    'phy2-q21': img13,
    'phy2-q22': img14,
    'phy2-q23': img15,
    'phy2-q25': img16,
    'phy2-q26': img17,
    'phy2-q28': img18,
    'phy2-q30': img19,
    'phy2-q32': img20,
    'phy2-q33': img21,
    'phy2-q34': img22,
    'phy2-q35': img23,
    'phy2-q36': img24,
    'phy2-q37': img25,
    'phy2-q38': img26,
    'phy2-q39': img27,
    'phy2-q40': img28,
    'phy2-q41': img29,
    'phy2-q43': img30,
    'phy2-q44': img31,
};

export const paper: ModelPaper = {
    id: "physics-sec3-m2",
    title: "نموذج الوزارة ٢ — فيزياء",
    subject: "الفيزياء",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_2.pdf",
    questions: [
        {
            n: 1,
            text: "A metal wire made of a certain material, its length (L), cross-sectional area (A) if wire's resistance is (R), which of the following choices will lead to obtain the highest electric resistance value without changing the wire's temperature or material type?",
            options: [
                "سلك تم شده بانتظام لضعف طوله الأصلي",
                "سلك تم شده بانتظام لثلاثة أمثال طوله الأصلي",
                "استبدال السلك بسلك آخر طوله أربعة أمثال طوله الأصلي ومساحة مقطعه هي A نفسها",
                "استبدال السلك بسلك آخر طوله ستة أمثال طوله الأصلي ومساحة مقطعه هي A نفسها"
            ],
            answer: 1,
            why: "السلك اللي بيتمدد بانتظام حجمه بيفضل ثابت، فلو الطول اتضاعف ٣ مرات مساحة المقطع بتقل ٣ مرات، والمقاومة بتزيد ٩ مرات. أما استبدال السلك بسلك أطول بنفس مساحة المقطع فالمقاومة بتزيد بنسبة الطول بس (٤ أو ٦ أمثال). فأكبر قيمة هي ٩R في الاختيار B.",
            marks: 1,
            scored: true
        },
        {
            n: 2,
            text: "The figure shows part of a closed electric circuit. Using the data shown, the ratio between the reading of voltmeter V1 and the reading of voltmeter V2 = ......",
            image: "phy2-q2",
            options: [
                "1/2",
                "3/4",
                "1/1",
                "2/3"
            ],
            answer: 3,
            why: "المقاومتان 4R و2R على التوالي في الفرع العلوي (6R)، والفرع السفلي فيه 3R، والفرعان متوازيان بين نفس النقطتين. قراءة V1 على 4R = تيار الفرع العلوي × 4R، وقراءة V2 على 3R = فرق الجهد الكلي بين النقطتين = تيار الفرع العلوي × 6R. إذن النسبة = 4/6 = 2/3.",
            marks: 1,
            scored: true
        },
        {
            n: 3,
            text: "The figure represents a closed electric circuit; therefore, the equivalent external resistance of the circuit is equal to...",
            image: "phy2-q3",
            options: [
                "٩ Ω",
                "٦ Ω",
                "٤ Ω",
                "١ Ω"
            ],
            answer: 2,
            why: "السلك الرأسي على اليمين واصل بين طرفي المقاومتين 8Ω، فالمقاومتان متقفلتان (short) ومش داخلين في المقاومة المكافئة. يتبقى 3Ω و6Ω متوازيتين = 2Ω، ومعاهم 2Ω على التوالي في فرع البطارية = 4Ω.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "The diagram shows a closed electric circuit containing several resistors, a battery with negligible internal resistance, and an opened switch K. What happens to the readings of voltmeters V1, V2, and V3 when switch K is closed?",
            image: "phy2-q4",
            options: [
                "V1 ثابتة، V2 تزيد، V3 تقل",
                "V1 تزيد، V2 تقل، V3 تزيد",
                "V1 تقل، V2 تقل، V3 تزيد",
                "V1 تقل، V2 تزيد، V3 تقل"
            ],
            answer: 3,
            why: "قبل الغلق المقاومة الكلية 4R وبعد الغلق 3R، فالتيار الكلي بيزيد. V1 بيقيس فرق الجهد على فرع المصدر = VB − I·R فيقل. V2 على المقاومة R اللي في مسار التيار الكلي = I·R فيزيد. V3 على الفرع السفلي: قبل الغلق = I×2R = VB/2، وبعد الغلق = I×R = VB/3 فيقل.",
            marks: 1,
            scored: true
        },
        {
            n: 5,
            text: "The figure represents two long, parallel, straight wires. An electric current passes through each of them. When the direction of current flow in one of the two wires is reversed, the total magnetic flux density at the point P decreased to half, then the ratio I2/I1 is equal......",
            image: "phy2-q5",
            options: [
                "2/3",
                "3/2",
                "1/2",
                "2/1"
            ],
            answer: 0,
            why: "المسافة من P للسلك (1) هي d وللسلك (2) هي 2d، والمجالان قبل القلب في نفس الاتجاه فبيتجمعوا: B = k(I1/d + I2/2d). بعد قلب اتجاه أحد السلكين بيتطرحوا والقيمة بقت نص: I1/d − I2/2d = ½(I1/d + I2/2d). بالحل I1 = 1.5 I2، إذن I2/I1 = 2/3.",
            marks: 1,
            scored: true
        },
        {
            n: 6,
            text: "In the opposite figure, a solenoid is connected to a battery whose electromotive force is (VB), its internal resistance (r). When moving the slider from position X to position Y, then the magnetic flux density at a point on the midpoint of the solenoid's axis ......",
            image: "phy2-q6",
            options: [
                "يزيد",
                "لا يتغير",
                "يقل لكنه لا ينعدم",
                "ينعدم"
            ],
            answer: 0,
            why: "المقاومة الداخلة في الدائرة هي الجزء من الريوستات بين الطرف Y ونقطة تلامس الزالق. تحريك الزالق من X إلى Y بيقصّر الجزء ده، فالمقاومة تقل والتيار يزيد، ومجال الملف اللولبي يزيد لأن B ∝ I.",
            marks: 1,
            scored: true
        },
        {
            n: 7,
            text: "In the shown electrical circuit, a metal wire is connected to a closed electrical circuit containing a battery with an electromotive force VB, negligible internal resistance, and two variable resistors (R1) and (R2). The wire is placed in a uniform external magnetic field (B). Which of the following actions causes a decrease in the magnetic force acting on the wire XY?",
            image: "phy2-q7",
            options: [
                "R1 تزيد و R2 تزيد",
                "R1 تزيد و R2 تقل",
                "R1 تقل و R2 تزيد",
                "R1 تقل و R2 تقل"
            ],
            answer: 1,
            why: "قوة المجال المغناطيسي على السلك XY = B·I·L، فبتقل لو التيار المار في السلك قل. R1 على التوالي مع البطارية، فزيادتها بتقلل التيار الكلي والتيار المار في XY. وR2 متوازية مع السلك XY، فكل ما R2 تقل بتسحب تيار أكتر وتقلل التيار المار في السلك. فالإجابة: R1 تزيد و R2 تقل.",
            marks: 1,
            scored: true
        },
        {
            n: 8,
            text: "The ratio between the magnetic torque (τ) that affects a coil carrying a current placed in a uniform magnetic field of flux density (B), where the coil's plane makes an angle 60° with the magnetic field lines, and the dipole moment (m) when the same coil's plane makes an angle of 30° with the same magnetic field equals......",
            options: [
                "B/√3",
                "√3 B",
                "B/2",
                "√3 B/2"
            ],
            answer: 2,
            why: "العزم τ = m·B·sin(الزاوية بين العمودي على مستوى الملف والمجال). مستوى الملف مع المجال 60° معناه العمودي مع المجال 30°، إذن τ = mB sin30° = mB/2، والنسبة τ/m = B/2.",
            marks: 1,
            scored: true
        },
        {
            n: 9,
            text: "Two galvanometers A and B, pointer of each of them deflects by the same angle when an electric current passes through each of them of value 2I and I respectively, then the sensitivity of galvanometer (A) ...... the sensitivity of galvanometer (B)",
            options: [
                "ضعف",
                "نصف",
                "تساوي",
                "ربع"
            ],
            answer: 1,
            why: "الحساسية = زاوية الانحراف ÷ شدة التيار. نفس الزاوية مع ضعف التيار معناها حساسية أقل: SA = θ/2I و SB = θ/I، إذن SA = ½ SB.",
            marks: 1,
            scored: true
        },
        {
            n: 10,
            text: "Moving coil galvanometer; its coil resistance R, once connected to a shunt R to form an ammeter (1) and connected again to a shunt of resistance R/3 to form an ammeter (2) as shown. The correct choice represents the angle of deflection of the galvanometer pointer in both galvanometers when the current passes through, as shown in the diagram above......",
            image: "phy2-q10",
            options: [
                "الجهاز (1): θ — الجهاز (2): 4θ",
                "الجهاز (1): θ — الجهاز (2): 2θ",
                "الجهاز (1): 2θ — الجهاز (2): 3θ",
                "الجهاز (1): 2θ — الجهاز (2): 2θ"
            ],
            answer: 1,
            why: "في الأميتر (1) الشنت = R = مقاومة الجلفانومتر، فالتيار بيتقسم بالتساوي وتيار الجلفانومتر = I/2. في الأميتر (2) الشنت = R/3، والتيار الكلي 4I بيتقسم: الجلفانومتر بياخد 4I × (R/3)/(R + R/3) = I. يعني التيار في الجلفانومتر اتضاعف، فالانحراف يتضاعف: θ ثم 2θ.",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "The graph represents the relationship between the maximum voltage difference to be measured by a voltmeter (V) and a multiplier resistance (Rm) whose resistance can be changed. If the used galvanometer in the voltmeter is converted into an ammeter to measure maximum current 1 A, the value of the shunt that needed to be connected between the terminals of the galvanometer equals......",
            image: "phy2-q11",
            options: [
                "٢٠ Ω",
                "٢٥ Ω",
                "٥٠ Ω",
                "١٠٠ Ω"
            ],
            answer: 1,
            why: "من الرسم: عند Rm = 0 القراءة 20 فولت، وعند Rm = 200 القراءة 60 فولت. الفرق 40 فولت على 200Ω معناه Ig = 0.2 أمبير، ومنها Rg = 20/0.2 = 100Ω. لتحويله لأميتر يقيس 1 أمبير: Rsh = Ig·Rg/(I − Ig) = (0.2×100)/(1 − 0.2) = 25Ω.",
            marks: 1,
            scored: true
        },
        {
            n: 12,
            text: "A simple ohmmeter consisting of a battery of negligible internal resistance and a galvanometer (Rg = 0.25 R0) and fixed resistance (Rc = 0.75 R0), when the two ends of the ohmmeter are touched before the unknown resistance (Rx) is placed, the galvanometer gives the maximum deflection. Which of the following figures represents the correct scale for an ohmmeter to measure unknown resistance Rx (in terms of R0)?",
            image: "phy2-q12",
            options: [
                "الشكل A",
                "الشكل B",
                "الشكل C",
                "الشكل D"
            ],
            answer: 2,
            why: "المقاومة الكلية للجهاز = 0.25R0 + 0.75R0 = R0. نسبة الانحراف = R0/(R0+Rx): عند Rx = 3R0 تكون ¼ التدريج، وعند Rx = R0 تكون ½ التدريج (المنتصف)، وعند Rx = R0/3 تكون ¾. الشكل C هو اللي بيطابق ده.",
            marks: 1,
            scored: true
        },
        {
            n: 13,
            text: "Two metallic rings have the same diameter, and are made of same material, one of them from a thick wire while the other from a thin wire, when moving a magnet perpendicular to the plane of the two rings with the same speed. Which of the following choices correctly express the induced current and the induced electromotive force generated in the two rings?",
            options: [
                "التيار المستحث متساوٍ في الحلقتين، والقوة الدافعة الكهربية المستحثة متساوية في الحلقتين",
                "التيار المستحث أكبر في حلقة السلك السميك، والقوة الدافعة الكهربية متساوية في الحلقتين",
                "التيار المستحث متساوٍ في الحلقتين، والقوة الدافعة الكهربية أكبر في حلقة السلك السميك",
                "التيار المستحث أكبر في حلقة السلك السميك، والقوة الدافعة الكهربية أكبر في حلقة السلك السميك"
            ],
            answer: 1,
            why: "القوة الدافعة المستحثة بتعتمد على معدل التغير في الفيض ومساحة الحلقة، والاتنين متساويين في الحلقتين (نفس القطر ونفس السرعة) فـ emf متساوية. أما التيار I = emf/R فمقاومة السلك السميك أقل، فالتيار فيه أكبر.",
            marks: 1,
            scored: true
        },
        {
            n: 14,
            text: "On increasing the magnetic field passing normally through a fixed metal ring and directed out of the page. The induced current generated in the ring will be......",
            options: [
                "عمودي على قطر الحلقة وناحية خارج الصفحة",
                "في اتجاه قطر الحلقة",
                "في اتجاه دوران عقارب الساعة",
                "عكس اتجاه دوران عقارب الساعة"
            ],
            answer: 2,
            why: "الفيض خارج من الصفحة وبيزيد، فالتأثير المغناطيسي المستحث بيقاوم الزيادة ويكون داخل الصفحة. وبقاعدة اليد اليمنى، التيار المستحث بيدور في اتجاه عقارب الساعة.",
            marks: 1,
            scored: true
        },
        {
            n: 15,
            text: "The figure shows a part of a closed circuit that includes a wire moving normally on a magnetic field direction, causing an induced current to flow in the wire. If the direction of flow of electrons through the wire is upward, then the direction of movement of the wire is......",
            image: "phy2-q15",
            options: [
                "ناحية اليسار",
                "ناحية اليمين",
                "لأسفل",
                "لأعلى"
            ],
            answer: 1,
            why: "حركة الإلكترونات لأعلى معناها أن التيار الاصطلاحي لأسفل. المجال خارج من الصفحة. القوة المغناطيسية على التيار = I·L×B وتكون ناحية اليسار، وهي بتقاوم الحركة، فالحركة تكون ناحية اليمين (emf = B·L·v واتجاه التيار = اتجاه v×B).",
            marks: 1,
            scored: true
        },
        {
            n: 16,
            text: "A circuit contains an induction coil, a neon lamp, and a switch connected to a DC source. The spark (illumination) of the neon lamp when the circuit is opened is much brighter than when the circuit is closed because......",
            options: [
                "معامل الحث الذاتي يزيد عند فتح الدائرة",
                "الزمن اللي بياخده التيار عشان يضمحل أقل بكتير من الزمن اللي بياخده عشان يكبر",
                "التغير في الفيض المغناطيسي عند فتح المفتاح أكبر بكتير من التغير بعد غلقه",
                "معدل التغير الزمني للتيار عند الفتح أقل بكتير من معدل التغير بعد الغلق"
            ],
            answer: 1,
            why: "القوة الدافعة المستحثة = −L × (معدل تغير التيار). عند الفتح التيار بيضمحل بسرعة كبيرة (زمن الاضمحلال صغير جدًا) فمعدل التغير كبير، وبالتالي الجهد المستحث كبير ويولّد شرارة أقوى. أما التغير الكلي في الفيض فمش أكبر، ومعامل الحث الذاتي ما بيتغيرش.",
            marks: 1,
            scored: true
        },
        {
            n: 17,
            text: "The figure represents a solenoid its ohmic resistance R, it has a metal core, and the coil is connected to an alternating current generator. Which of the following choices will reduce the temperature of the coil core?",
            image: "phy2-q17",
            options: [
                "تقليل تردد المولد الكهربي (الدينامو)",
                "زيادة تردد المولد الكهربي (الدينامو)",
                "زيادة عدد لفات ملف المولد",
                "استبدال سلك ملف المولد بسلك مقاومته النوعية أكبر"
            ],
            answer: 0,
            why: "سخونة القلب المعدني سببها التيارات الدوامية المستحثة فيه، وهي بتزيد بزيادة معدل تغير الفيض أي بزيادة التردد. فتقليل التردد بيقلل التيارات الدوامية والحرارة.",
            marks: 1,
            scored: true
        },
        {
            n: 18,
            text: "The figure shows an electric motor coil connected to a battery of a variable electromotive force and a variable resistance (Rv), rotates between the two poles of a U-shaped magnet. What will happen to the average rotation speed of motor after increasing the electromotive force only and another time after increasing the variable resistance only?",
            image: "phy2-q18",
            options: [
                "زيادة المقاومة المتغيرة: السرعة تزيد — زيادة القوة الدافعة: السرعة تقل",
                "زيادة المقاومة المتغيرة: السرعة تزيد — زيادة القوة الدافعة: السرعة تزيد",
                "زيادة المقاومة المتغيرة: السرعة تقل — زيادة القوة الدافعة: السرعة تقل",
                "زيادة المقاومة المتغيرة: السرعة تقل — زيادة القوة الدافعة: السرعة تزيد"
            ],
            answer: 3,
            why: "سرعة الموتور بتزيد بزيادة التيار المار في الملف. زيادة المقاومة المتغيرة بتقلل التيار فالسرعة تقل، وزيادة القوة الدافعة بتزيد التيار فالسرعة تزيد.",
            marks: 1,
            scored: true
        },
        {
            n: 19,
            text: "A non-ideal voltage step-down transformer consists of two coils, primary and secondary. If the efficiency of the transformer is 90%, which of the following statements is correct?",
            options: [
                "تيار الملف الثانوي = (1/10) × تيار الملف الابتدائي",
                "القوة الدافعة الكهربية للملف الثانوي = (10/9) × القوة الدافعة للملف الابتدائي",
                "عدد لفات الملف الثانوي = (10/9) × عدد لفات الملف الابتدائي",
                "القدرة الكهربية المفقودة داخل المحول = (1/10) × القدرة الكهربية المغذية للملف الابتدائي"
            ],
            answer: 3,
            why: "الكفاءة 90% معناها أن 90% من القدرة الداخلة بتنتقل للثانوي، و10% بتفقد داخل المحول (حرارة). يعني القدرة المفقودة = 1/10 القدرة المغذاة للملف الابتدائي. باقي الاختيارات بتوصف محول رافع أو نسب مش لازمة.",
            marks: 1,
            scored: true
        },
        {
            n: 20,
            text: "In the electric circuit shown, when the switch K is closed and a current of 1A passes, the pointers of the two ammeters (x, y) will deflect at equal angles. Then, when a current of 2A passes, the pointer of the moving-coil ammeter (x) will deflect from its previous position by angle θ. The pointer of the hot wire ammeter (y) will deflect by an angle equal to ...... from its previous position.",
            image: "phy2-q20",
            options: [
                "θ",
                "2θ",
                "3θ",
                "4θ"
            ],
            answer: 2,
            why: "الأميتر ذو الملف المتحرك انحرافه ∝ التيار: عند 1A كان α وعند 2A بقى 2α، فالتغير θ = α. الأميتر السلكي الساخن انحرافه ∝ مربع التيار: عند 1A كان α وعند 2A بقى 4α، فالتغير = 3α = 3θ.",
            marks: 1,
            scored: true
        },
        {
            n: 21,
            text: "In the circuit shown, a capacitor with a capacitance of (C) connected to an AC dynamo of frequency (f) and a hot wire ammeter with negligible ohmic resistance such that the reading of the hot wire ammeter was (I). The correct action that leads to increase the hot wire ammeter reading to (2I) is .....................",
            image: "phy2-q21",
            options: [
                "زيادة تردد ملف الدينامو إلى (2f).",
                "تقليل تردد ملف الدينامو إلى (f/2).",
                "توصيل مكثف سعته (C) على التوالي مع المكثف الموجود.",
                "توصيل مكثف سعته (C) على التوازي مع المكثف الموجود."
            ],
            answer: null,
            marks: 1,
            scored: false,
            why: "السؤال فيه إجابتين صح: التيار في دائرة مكثف I = V × 2πfC، فزيادة التردد لضعف (اختيار A) بتضاعف التيار، وتوصيل مكثف C كمان على التوازي (اختيار D) بيضاعف السعة الكلية فبيضاعف التيار برضه. عشان كده مش بنحسبه في الدرجة بدل ما نختار واحد منهم على غير أساس."
        },
        {
            n: 22,
            text: "In the electric circuit shown, to make total voltage and the current are in phase, the value of the capacitance of the capacitor and voltmeter reading should be …………….. and ……………………. respectively.",
            image: "phy2-q22",
            options: [
                "٢٢٠ فولت، ٦٫٩ ميكروفاراد",
                "صفر، ١٧٫٤ ميكروفاراد",
                "صفر، ٦٫٩ ميكروفاراد",
                "٢٢٠ فولت، ١٧٫٤ ميكروفاراد"
            ],
            answer: 2,
            marks: 1,
            scored: true,
            why: "الملف مقاومته صفر، والجهد والتيار في نفس الطور معناه الرنين: X_L = X_C. و X_L = 2πfL = 2π × ٣٥٠ × ٠٫٠٣ ≈ ٦٦ أوم، فـ C = 1/(2πfX_C) = 1/(2π × ٣٥٠ × ٦٦) ≈ ٦٫٩ ميكروفاراد. وعند الرنين فرق الجهد على الملف والمكثف مع بعض بصفر، فالفولتميتر بيقرأ صفر. الإجابة: صفر و٦٫٩ ميكروفاراد (الاختيار C). ملاحظة: الاختيارات مطبوعة بترتيب (قراءة الفولتميتر، السعة) رغم إن نص السؤال بيقول (السعة، القراءة)."
        },
        {
            n: 23,
            text: "The figure shows the incidence of two monochromatic light beams (X) and (Y) on the cathode of a photoelectric cell, and the work function of the cathode material is E_w. Which of the following statements is correct?",
            image: "phy2-q23",
            options: [
                "أقصى طاقة حركة للإلكترون الأول ضعف أقصى طاقة حركة للإلكترون الثاني",
                "أقصى طاقة حركة للإلكترون الأول تساوي أقصى طاقة حركة للإلكترون الثاني",
                "أقصى سرعة للإلكترون الأول = (1/√2) أقصى سرعة للإلكترون الثاني",
                "أقصى سرعة للإلكترون الأول = √2 أقصى سرعة للإلكترون الثاني"
            ],
            answer: 2,
            marks: 1,
            scored: true,
            why: "طاقة الفوتون في الشعاع X = 3E_w فطاقة حركة الإلكترون الأول = 3E_w − E_w = 2E_w، والشعاع Y = 5E_w فطاقة الحركة = 4E_w. يعني طاقة حركة التاني ضعف الأول، والسرعة ∝ جذر طاقة الحركة، فسرعة الأول = (1/√2) سرعة التاني. الاختيار C."
        },
        {
            n: 24,
            text: "Two photons A and B, if the energy of photon A is 8 eV and the ratio of the momentum of photon A to the momentum of photon B is 2/3, then the energy of photon B is given by........................",
            options: [
                "٥٫٣٣ إلكترون فولت",
                "١٢ إلكترون فولت",
                "٢٤ إلكترون فولت",
                "١٦ إلكترون فولت"
            ],
            answer: 1,
            marks: 1,
            scored: true,
            why: "طاقة الفوتون = كمية حركته × سرعة الضوء (E = pc)، فنسبة الطاقات = نسبة كميات الحركة: ٨/E_B = ٢/٣ → E_B = ٨ × ٣/٢ = ١٢ إلكترون فولت. الاختيار B."
        },
        {
            n: 25,
            text: "The table shows the mass and speed of four particles. The correct relationship between wavelengths associated with particles motion is .................",
            image: "phy2-q25",
            options: [
                "λ₁ = λ₄ > λ₂ > λ₃",
                "λ₁ = λ₂ > λ₄ > λ₃",
                "λ₂ > λ₁ = λ₃ > λ₄",
                "λ₁ > λ₄ = λ₂ > λ₃"
            ],
            answer: 2,
            marks: 1,
            scored: true,
            why: "طول الموجة المرتبط بالجسيم λ = h/(mv). حاصل ضرب الكتلة في السرعة: الأول 4mv، التاني 3mv، التالت 4mv، الرابع 9mv. اللي حاصل ضربه أصغر طول موجته أكبر: التاني أكبر طول موجة، وبعده الأول والتالت متساويين، والرابع أصغر طول موجة. يعني λ₂ > λ₁ = λ₃ > λ₄، الاختيار C."
        },
        {
            n: 26,
            text: "The figure represents the standing wave associated with the movement of an electron in a hydrogen atom at one of the atom's energy levels. If the radius of the orbit in which the electron revolves is r. The wavelength of the standing wave associated with the electron's motion is given by the relationship..............",
            image: "phy2-q26",
            options: [
                "λ = 2πr/3",
                "λ = 3πr/2",
                "λ = 3πr/4",
                "λ = πr/2"
            ],
            answer: 0,
            marks: 1,
            scored: true,
            why: "محيط المدار = 2πr، والموجة الواقفة بتلف حوالين المدار بعدد صحيح من أنصاف الأطوال الموجية. الشكل فيه ٣ حلقات يعني ٣ أنصاف أطوال موجية: ٣ × (λ/2) = 2πr، ومنها λ = 2πr/3. الاختيار A."
        },
        {
            n: 27,
            text: "In the spectrum of the hydrogen atom, the ratio between the shortest wavelength in the Balmer series and the shortest wavelength in the Lyman series is equal to ...........",
            options: [
                "٠٫٢٥",
                "٠٫٥",
                "٢",
                "٤"
            ],
            answer: 3,
            marks: 1,
            scored: true,
            why: "أقصر طول موجة في أي متسلسلة عند الانتقال من n = ∞ إلى المستوى n: λ = n²/R. فمتسلسلة بالمر (n = 2) أقصر طول = 4/R، وليمان (n = 1) = 1/R، والنسبة = ٤. (بالأرقام: ٣٦٤٫٦ نانومتر ÷ ٩١٫٢ نانومتر = ٤.) الاختيار D."
        },
        {
            n: 28,
            text: "Which of the following graphs represents the relationship between the intensity of ordinary light rays (I) and the square of the distance (d²) that is covered by the light rays from the source?",
            image: "phy2-q28",
            options: [
                "الشكل A",
                "الشكل B",
                "الشكل C",
                "الشكل D"
            ],
            answer: 1,
            marks: 1,
            scored: true,
            why: "شدة الضوء بتقل بتربيع المسافة: I ∝ 1/d²، يعني العلاقة بين I و d² منحنى هابط (قطع زائد) مش خط مستقيم. الشكل B."
        },
        {
            n: 29,
            text: "The population inversion process for occurrence of a helium-Neon laser the number of neon atoms in higher excited levels must be .............. the number of neon atoms in the lower excited levels.",
            options: [
                "أكبر من",
                "أقل من",
                "مساوي لـ",
                "نصف"
            ],
            answer: 0,
            marks: 1,
            scored: true,
            why: "الانقلاب السكاني معناه إن عدد الذرات في مستوى الطاقة الأعلى أكبر من عددها في المستوى الأقل، عشان الانبعاث المستحث يغلب الامتصاص ويطلع شعاع الليزر. الاختيار A."
        },
        {
            n: 30,
            text: "Which of the following graphs represents the relationship between phase differences between two laser beams after their reflection from the body and the path difference between the two reflected waves?",
            image: "phy2-q30",
            options: [
                "الشكل A",
                "الشكل B",
                "الشكل C",
                "الشكل D"
            ],
            answer: 3,
            marks: 1,
            scored: true,
            why: "فرق الطور = 2π × (فرق المسار)/λ، يعني علاقة خطية طردية: خط مستقيم بيزيد مع فرق المسار ويوصل ٢π عند فرق مسار = λ. الشكل D هو الوحيد اللي بيزيد ويوصل ٢π عند λ (الرسم مطبوع مش خارج من الصفر بدقة، بس هو الشكل الصح)."
        },
        {
            n: 31,
            text: "When a germanium crystal is doped with an element that has fewer electrons in its outer energy level than the germanium atom has, so the majority charge carriers are ............",
            options: [
                "إلكترونات",
                "فجوات",
                "أيونات موجبة",
                "أيونات سالبة"
            ],
            answer: 1,
            marks: 1,
            scored: true,
            why: "الجرمانيوم رباعي التكافؤ؛ إضافة عنصر إلكتروناته الخارجية أقل (ثلاثي) بتعمل شوائب مستقبلة (نوع p) والفجوات بتبقى حاملات الشحنة الأغلبية. الاختيار B."
        },
        {
            n: 32,
            text: "Which of the following figures illustrates the reverse bias of pn junction (diode)?",
            image: "phy2-q32",
            options: [
                "الشكل (A)",
                "الشكل (B)",
                "الشكل (C)",
                "الشكل (D)"
            ],
            answer: 2,
            marks: 1,
            scored: true,
            why: "الانحياز العكسي معناه طرف p (الأنود) على جهد أقل من طرف n (الكاتود). في الشكل (C) الأنود عند −٥ فولت والكاتود متصل بطرف عند صفر فولت، فدا انحياز عكسي. في باقي الأشكال الأنود أعلى من الكاتود يعني انحياز أمامي."
        },
        {
            n: 33,
            text: "Using the data shown on circuits (1) and (2). Which of the following choices is correct?",
            image: "phy2-q33",
            options: [
                "A₁ أكبر من A₂، و V₁ أصغر من V₃، و V₂ أصغر من V₄",
                "A₁ أكبر من A₂، و V₁ أكبر من V₃، و V₂ أكبر من V₄",
                "A₁ أصغر من A₂، و V₁ أصغر من V₃، و V₂ أصغر من V₄",
                "A₁ أصغر من A₂، و V₁ أكبر من V₃، و V₂ أكبر من V₄"
            ],
            answer: 3,
            marks: 2,
            scored: true,
            why: "الدائرة (1): البطاريتين متعاكستين (القطب الموجب للاتنين ناحية الشمال) فالقوة الدافعة الصافية ١٠ − ٦ = ٤ فولت والتيار = ٤/(٧ + ٠٫٥ + ٠٫٥) = ٠٫٥ أمبير. الدائرة (2): البطاريتين مساعدين لبعض = ١٦ فولت والتيار = ٢ أمبير، يعني A₁ < A₂. وقراءة V₁ = ١٠ − ٠٫٥ × ٠٫٥ = ٩٫٧٥ فولت مقابل V₃ = ١٠ − ٢ × ٠٫٥ = ٩ فولت، فـ V₁ > V₃. والبطارية التانية في (1) بتتشحن فقراءتها ٦ + ٠٫٥ × ٠٫٥ = ٦٫٢٥ فولت مقابل V₄ = ٦ − ٢ × ٠٫٥ = ٥ فولت، فـ V₂ > V₄. الاختيار D."
        },
        {
            n: 34,
            text: "The shown figure represents a part of a closed electric circuit, if the potential difference between the two points A and B equal 16 V (VA – VB = 16 V), so the intensity of the current passing through the resistor 2 Ω will be equal .........",
            image: "phy2-q34",
            options: [
                "٢٫٥ أمبير",
                "٣٫٥ أمبير",
                "٤ أمبير",
                "صفر"
            ],
            answer: 1,
            marks: 2,
            scored: true,
            why: "بطارية ٩ فولت قطبها الموجب ناحية الشمال، وبطارية ٣ فولت قطبها الموجب ناحية اليمين. لو فرق الجهد بين طرفي فرع ٢ أوم = x: من ناحية A، x = ١٦ − ٨I₁، ومن مسار بطارية ٩ فولت، x = ٩ + I₂، وتيار المقاومة ٢ أوم هو I₃ = x/2، وبكيرشوف I₁ = I₂ + I₃. بالتعويض x = ٧ فولت، فـ I₃ = ٧/٢ = ٣٫٥ أمبير. الاختيار B."
        },
        {
            n: 35,
            text: "The opposite figure shows two metal rings (X and Y) are in the same plane, have a common center (C). An electric current passes through each of them; its intensity (I) through the ring (Y) and its intensity (2I) through the ring (X). Some changes were made to them separately as follows: I- Increasing the intensity of the current passing through the ring Y to 2I. II- Reverse the direction of current flow in the ring X. III- Rotating the Y-ring at a 180° about the axis of rotation. Which of the previous actions leads to ...?",
            image: "phy2-q35",
            options: [
                "الزيادة: عكس اتجاه التيار في X — التلاشي: زيادة تيار Y لـ 2I",
                "الزيادة: عكس اتجاه التيار في X — التلاشي: زيادة تيار Y لـ 2I ولف الحلقة Y بـ١٨٠°",
                "الزيادة: زيادة تيار Y لـ 2I — التلاشي: عكس اتجاه التيار في X ولف الحلقة Y بـ١٨٠°",
                "الزيادة: لف الحلقة Y بـ١٨٠° — التلاشي: زيادة تيار Y لـ 2I وعكس اتجاه التيار في X"
            ],
            answer: 2,
            marks: 2,
            scored: true,
            why: "التيارين بيلفّوا في نفس الاتجاه (مع عقارب الساعة) فالمجالين عند المركز في نفس الاتجاه وبيتجمعوا، ومقدارهم متساوي: B_X = μ₀(2I)/(2 × 2r) = μ₀I/2r و B_Y = μ₀I/2r. زيادة تيار Y لضعف بتضاعف B_Y فالمجال الكلي بيزيد (العملية I). عكس اتجاه التيار في X بيقلب B_X فيلاشي المجال (II)، ولف الحلقة Y بـ١٨٠° حول محورها بيقلب اتجاه مجالها فيلاشي هو كمان (III). الاختيار C."
        },
        {
            n: 36,
            text: "The figure opposite shows two long, straight, parallel wires (X) and (Y), placed in a uniform external magnetic field of density B. The ratio between the magnetic force acting on the two wires (X) and Y respectively F_X / F_Y is … … … .",
            image: "phy2-q36",
            options: [
                "أكبر من واحد",
                "أقل من واحد",
                "يساوي واحد",
                "ممكن يكون أكبر أو أقل من واحد"
            ],
            answer: 2,
            marks: 2,
            scored: true,
            why: "القوة على كل سلك من المجال الخارجي F = B × I × L، والتيار I نفسه في السلكين والطول اللي في المجال نفسه، فالقوتين متساويتين والنسبة = ١. الاختيار C."
        },
        {
            n: 37,
            text: "The figure represents an electric conductor (AB) that is moving in a magnetic field in the shown direction. Which of the following statements correctly describes the relation between the electric potential of the four points A, B, C and D?",
            image: "phy2-q37",
            options: [
                "جهد A أعلى من B، و B أعلى من C، و C أعلى من D",
                "جهد B أعلى من C، و C أعلى من D، و D أعلى من A",
                "جهد C أعلى من D، و D أعلى من A، و A أعلى من B",
                "جهد D أعلى من A، و A أعلى من B، و B أعلى من C"
            ],
            answer: 1,
            marks: 2,
            scored: true,
            why: "السلك بيتحرك لليمين والمجال داخل الصفحة، والقوة على الشحنات الموجبة (v × B) لأعلى، يعني B هي القطب الموجب و A السالب. التيار في الدائرة الخارجية بيمشي من B إلى C (٣R) إلى D (R) إلى A (٢R)، والجهد بينزل مع اتجاه التيار: B > C > D > A. الاختيار B."
        },
        {
            n: 38,
            text: "The following graph illustrates the relationship between the instantaneous induced electromotive force (ε) generated in the coil of an alternating current dynamo during a complete cycle. The time period during which the average induced electromotive force (emf) during the rotation of the dynamo coil is equal to its value during the period (op) is ……………..",
            image: "phy2-q38",
            options: [
                "خلال الفترة (pm)",
                "خلال الفترة (om)",
                "خلال الفترة (on)",
                "خلال الفترة (qn)"
            ],
            answer: 3,
            marks: 2,
            scored: true,
            why: "متوسط القوة الدافعة خلال ربع الدورة (op) = 2ε_max/π ≈ ٠٫٦٤ ε_max. الفترة (qn) هي الربع الأخير اللي بيغطي نفس مقدار المساحة تحت المنحنى (بإشارة معاكسة)، فمتوسطها نفس المقدار: 2ε_max/π. أما (pm) و(on) فمتوسطهم صفر، و(om) = 2ε_max/3π. الاختيار D."
        },
        {
            n: 39,
            text: "The figure shows an alternating current circuit (RL) in series, if the potential difference across the coil is twice as the potential difference across the resistor, then the frequency of the source is equal to...............",
            image: "phy2-q39",
            options: [
                "١٠ هرتز",
                "٢٠ هرتز",
                "٥٠ هرتز",
                "٢٠٠ هرتز"
            ],
            answer: 3,
            marks: 2,
            scored: true,
            why: "مقاومة الملف أومي صفر، ففرق الجهد عليه = I × X_L. ولو الفرق عليه ضعف الفرق على المقاومة يبقى X_L = ٢R = ٤٠ أوم. و X_L = 2πfL، يعني ٤٠ = 2πf/(10π) = f/5، ومنها f = ٢٠٠ هرتز. الاختيار D."
        },
        {
            n: 40,
            text: "In the two circuits shown in the figure, the ohmic resistance of the coils and the mutual induction between them are neglected, then the ratio I₁ / I₂ = .........",
            image: "phy2-q40",
            options: [
                "1/1",
                "2/1",
                "1/2",
                "4/1"
            ],
            answer: 1,
            marks: 2,
            scored: true,
            why: "الدائرة (1): ملفين L على التوازي (= L/2) مع ملف L على التوالي، فالمكافئة ١٫٥L، و X₁ = 2πf × ١٫٥L = 3πfL، والتيار I₁ = V/(3πfL). الدائرة (2): ملفين 2L على التوازي (= L) مع 2L على التوالي، فالمكافئة ٣L، و X₂ = 2π(2f) × ٣L = 12πfL، والتيار I₂ = 2V/(12πfL) = V/(6πfL). النسبة I₁/I₂ = ٢. الاختيار B."
        },
        {
            n: 41,
            text: "The figure represents an AC circuit containing several capacitors, an open switch K and an alternating current source. When switch K is closed, the current flowing through the circuit will be……",
            image: "phy2-q41",
            options: [
                "يتضاعف",
                "ينصف",
                "لا يتغير",
                "يزيد ٤ مرات"
            ],
            answer: 2,
            marks: 2,
            scored: true,
            why: "والمفتاح مفتوح: فرعين متوازيين، وكل فرع فيه C و 2C على التوالي = 2C/3، فالسعة المكافئة = 4C/3. ولما K يتقفل بيوصل نقطتي المنتصف: بيبقى عندنا C و C على التوازي = 2C، و 2C و 2C على التوازي = 4C، والاتنين على التوالي = (2C × 4C)/(6C) = 4C/3. السعة المكافئة ما اتغيرتش فالتيار ما بيتغيرش. الاختيار C."
        },
        {
            n: 42,
            text: "In an electron microscope, if you know that the wavelength associated the motion of the electron beam equals λ. When the potential difference between the cathode and the anode equal V. If the wavelength associated the beam becomes 0.5λ, so the potential difference used to accelerate the electron beam.....................",
            options: [
                "يزيد بمقدار 4V",
                "يقل إلى V/4",
                "يزيد إلى √2 V",
                "يزيد بمقدار 3V"
            ],
            answer: null,
            marks: 2,
            scored: false,
            why: "طول الموجة λ = h/√(2meV) يعني λ ∝ 1/√V، فلما الطول يبقى نص λ لازم فرق الجهد يبقى ٤ أمثال V، يعني يزيد من V إلى 4V (زيادة ٣V). الاختيار A مكتوب «يزيد بمقدار 4V» (وده معناه 5V) والاختيار D مكتوب «يزيد بمقدار 3V». الصياغة المطبوعة ملخبطة، فمش بنحسب السؤال بدل ما نخمّن الاختيار المقصود."
        },
        {
            n: 43,
            text: "The following diagrams represent a photon collides with a free (stationary) electron. What is the relations between the kinetic energy of the scattered electron in each of the three cases?",
            image: "phy2-q43",
            options: [
                "KE_X أكبر من KE_Y، و KE_Y تساوي KE_Z",
                "KE_Y أكبر من KE_Z، و KE_Z أكبر من KE_X",
                "KE_Y أكبر من KE_X، و KE_X أكبر من KE_Z",
                "KE_X أكبر من KE_Z، و KE_Z أكبر من KE_Y"
            ],
            answer: 3,
            marks: 2,
            scored: true,
            why: "طاقة حركة الإلكترون المكتسبة = طاقة الفوتون الساقط − طاقة الفوتون المتشتت = hc(1/λ − 1/λ′). الحالة X: hc(1/λ − 1/1.2λ) = ٠٫١٦٧hc/λ. الحالة Y: hc(1/2λ − 1/2.2λ) = ٠٫٠٤٥hc/λ. الحالة Z: hc(1/3λ − 1/3.5λ) = ٠٫٠٤٨hc/λ. يعني KE_X > KE_Z > KE_Y. الاختيار D."
        },
        {
            n: 44,
            text: "In the diagram: Four unknown logic gates. From the truth table (A = 0, B = 1 → Out = 1, and A = 1, B = 1 → Out = 0) the correct choice representing gates (1) and (2)",
            image: "phy2-q44",
            options: [
                "البوابة (1): OR — البوابة (2): AND",
                "البوابة (1): AND — البوابة (2): OR",
                "البوابة (1): OR — البوابة (2): OR",
                "البوابة (1): AND — البوابة (2): AND"
            ],
            answer: null,
            marks: 2,
            scored: false,
            why: "من جدول الحقيقة: عند A = ١ و B = ١ الخرج = ٠، فالبوابة (1) لازم تكون AND (لو كانت OR كان الخرج فضل ١). إنما نوع البوابة (2) مش بيتحدد من الصفين المطبوعين: البوابة اللي تحت (من غير رقم) بتاخد B وخرج البوابة (1)، والبوابة الأخيرة لازم تكون NOT عشان الخرج يقلب، والاختيارين (AND) و(OR) للبوابة (2) بيدّوا نفس الخرج في الحالتين. فمش بنحسب السؤال ونكتفي بالملاحظة."
        }
    ],
    skipped: "السؤالان ٤٥ و٤٦ مقاليان فمش اختيار من متعدد. والسؤال ٢١ منشور ومعلّم «غير محسوب» لأن الاختيارين A و D كل واحد فيهم بيضاعف قراءة الأميتر الحراري (زيادة التردد لضعف بتضاعف ω، وتوصيل مكثف C على التوازي بيضاعف السعة) فالسؤال له إجابتان صح. والسؤال ٤٢ معلّم «غير محسوب» لأن صياغة الاختيارات ملخبطة: فرق الجهد لازم يبقى ٤ أمثال V (زيادة ٣V) والاختيار A بيقول «يزيد بمقدار 4V» وD بيقول «يزيد بمقدار 3V». والسؤال ٤٤ معلّم «غير محسوب» لأن البوابة (1) لازم تكون AND لكن نوع البوابة (2) مش بيتحدد من صفين جدول الحقيقة. باقي ٤١ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع. أسئلة الأشكال (٣٢ سؤال) منشورة بصورة الشكل من صفحة الملف، والإجابة والشرح من دودة الكتب."
};
