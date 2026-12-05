import type { ModelPaper } from '../types';
import img0 from '../../assets/photos/models/phy1/q1.png';
import img1 from '../../assets/photos/models/phy1/q4.png';
import img2 from '../../assets/photos/models/phy1/q5.png';
import img3 from '../../assets/photos/models/phy1/q6.png';
import img4 from '../../assets/photos/models/phy1/q7.png';
import img5 from '../../assets/photos/models/phy1/q8.png';
import img6 from '../../assets/photos/models/phy1/q9.png';
import img7 from '../../assets/photos/models/phy1/q11.png';
import img8 from '../../assets/photos/models/phy1/q12.png';
import img9 from '../../assets/photos/models/phy1/q15.png';
import img10 from '../../assets/photos/models/phy1/q16.png';
import img11 from '../../assets/photos/models/phy1/q17.png';
import img12 from '../../assets/photos/models/phy1/q18.png';
import img13 from '../../assets/photos/models/phy1/q19.png';
import img14 from '../../assets/photos/models/phy1/q20.png';
import img15 from '../../assets/photos/models/phy1/q21.png';
import img16 from '../../assets/photos/models/phy1/q23.png';
import img17 from '../../assets/photos/models/phy1/q27.png';
import img18 from '../../assets/photos/models/phy1/q29.png';
import img19 from '../../assets/photos/models/phy1/q31.png';
import img20 from '../../assets/photos/models/phy1/q32.png';
import img21 from '../../assets/photos/models/phy1/q33.png';
import img22 from '../../assets/photos/models/phy1/q34.png';
import img23 from '../../assets/photos/models/phy1/q35.png';
import img24 from '../../assets/photos/models/phy1/q36.png';
import img25 from '../../assets/photos/models/phy1/q37.png';
import img26 from '../../assets/photos/models/phy1/q38.png';
import img27 from '../../assets/photos/models/phy1/q39.png';
import img28 from '../../assets/photos/models/phy1/q40.png';
import img29 from '../../assets/photos/models/phy1/q41.png';
import img30 from '../../assets/photos/models/phy1/q43.png';
import img31 from '../../assets/photos/models/phy1/q44.png';

export const images: Record<string, string> = {
    'phy1-q1': img0,
    'phy1-q4': img1,
    'phy1-q5': img2,
    'phy1-q6': img3,
    'phy1-q7': img4,
    'phy1-q8': img5,
    'phy1-q9': img6,
    'phy1-q11': img7,
    'phy1-q12': img8,
    'phy1-q15': img9,
    'phy1-q16': img10,
    'phy1-q17': img11,
    'phy1-q18': img12,
    'phy1-q19': img13,
    'phy1-q20': img14,
    'phy1-q21': img15,
    'phy1-q23': img16,
    'phy1-q27': img17,
    'phy1-q29': img18,
    'phy1-q31': img19,
    'phy1-q32': img20,
    'phy1-q33': img21,
    'phy1-q34': img22,
    'phy1-q35': img23,
    'phy1-q36': img24,
    'phy1-q37': img25,
    'phy1-q38': img26,
    'phy1-q39': img27,
    'phy1-q40': img28,
    'phy1-q41': img29,
    'phy1-q43': img30,
    'phy1-q44': img31,
};

export const paper: ModelPaper = {
    id: "physics-sec3-m1",
    title: "نموذج الوزارة ١ — فيزياء",
    subject: "الفيزياء",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Physics_EN_3_Secondary_1.pdf",
    questions: [
        {
            n: 1,
            text: "In the figure: which of the following choices correctly expresses the relations between the electric potentials of the points W, X, Y, and Z?",
            image: "phy1-q1",
            options: [
                "جهد النقطة W أكبر من جهد النقطة Z، وجهد النقطة X أصغر من جهد النقطة Y",
                "جهد النقطة W أصغر من جهد النقطة Z، وجهد النقطة X أكبر من جهد النقطة Y",
                "جهد النقطة W أكبر من جهد النقطة Z، وجهد النقطة X أكبر من جهد النقطة Y",
                "جهد النقطة W أصغر من جهد النقطة Z، وجهد النقطة X أصغر من جهد النقطة Y"
            ],
            answer: 2,
            why: "W هو القطب الموجب فجهده أعلى من Z، والتيار بيخرج من W ويمر في المقاومة من X إلى Y، فجهد X أعلى من جهد Y.",
            marks: 1,
            scored: true
        },
        {
            n: 2,
            text: "The figure shows two wires made of two different materials. Wire X: length 5 m, resistance 2.5 Ω, cross-sectional area 0.5 cm². Wire Y: length 10 m, resistance 5 Ω, cross-sectional area 0.1 cm². The ratio between the resistivity of the material of wire X and that of wire Y = ......",
            options: [
                "١/٢",
                "٢/١",
                "١/٥",
                "٥/١"
            ],
            answer: 3,
            why: "ρ = م أ ÷ ل. للسلك X: ٢٫٥ × ٠٫٥ ÷ ٥ = ٠٫٢٥. وللسلك Y: ٥ × ٠٫١ ÷ ١٠ = ٠٫٠٥. والنسبة ٠٫٢٥ ÷ ٠٫٠٥ = ٥ يعني ٥/١.",
            marks: 1,
            scored: true
        },
        {
            n: 3,
            text: "When a metal wire is reshaped to a length of one-third of its original length without changing its temperature, then the electric conductivity of its material ......",
            options: [
                "ينقص لثلث قيمته الأصلية",
                "يقل لتسع قيمته الأصلية",
                "يزيد لتسعة أمثال قيمته الأصلية",
                "يفضل ثابت"
            ],
            answer: 3,
            why: "التوصيلية الكهربية خاصية للمادة نفسها وبتعتمد على نوع المادة ودرجة الحرارة، والطول مش بيأثر عليها، فتفضل ثابتة.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "The diagram shows four closed electric circuits. In which circuit will the ammeter reading be the lowest? (All batteries and ammeters used are identical.)",
            image: "phy1-q4",
            options: [
                "الدائرة (W)",
                "الدائرة (X)",
                "الدائرة (Y)",
                "الدائرة (Z)"
            ],
            answer: 2,
            why: "دائرة (Y) قنطرة متزنة: النسبة بين الذراعين ١ : ٤ في الجهتين، فمفيش فرق جهد بين طرفي الفرع اللي فيه الأميتر وقراءته صفر، وده أقل قراءة.",
            marks: 1,
            scored: true
        },
        {
            n: 5,
            text: "The figure represents a long wire at position (1) through which an electric current of intensity (I). The magnetic flux density at the point P is (B₁). Then the wire is rotated to reach position (2) and then position (3). The arrangement of magnitude of flux density at the point P, when the same current passes through the wire in all three positions, is ......",
            image: "phy1-q5",
            options: [
                "B₁ > B₂ > B₃",
                "B₃ > B₂ > B₁",
                "B₁ > B₃ > B₂",
                "B₂ > B₃ > B₁"
            ],
            answer: 1,
            why: "كثافة الفيض تزيد لما السلك يقرب من النقطة. المسافة العمودية من P للسلك أكبر ما تكون في الوضع ١ وأصغر ما تكون في الوضع ٣، فـ B₃ > B₂ > B₁.",
            marks: 1,
            scored: true
        },
        {
            n: 6,
            text: "Two metal rings in the same plane, each carrying an electric current as shown in the figure. If you know the direction of the resultant of magnetic field at the point C is perpendicular to the page plane and directed outward, which of the following is correct?",
            image: "phy1-q6",
            options: [
                "I₂ > I₁",
                "2I₂ > I₁ > I₂",
                "I₂ = I₁",
                "I₁ > 2I₂"
            ],
            answer: 3,
            why: "نصف قطر الحلقة الخارجية ٢r والداخلية r، فكثافة فيض الخارجية عند المركز I₁ ÷ ٤r والداخلية I₂ ÷ ٢r. التياران عكس بعض والمحصلة للخارج، يعني فيض الخارجية هو الغالب: I₁ ÷ ٤r > I₂ ÷ ٢r يعني I₁ > 2I₂.",
            marks: 1,
            scored: true
        },
        {
            n: 7,
            text: "The shown figure shows a battery of negligible internal resistance connected with an electric resistance (R), a solenoid of ohmic resistance (R) and an electric lamp (X) with filament's resistance (R). If the lamp filament (X) burns out, then the magnetic flux density at the midpoint of the solenoid's length ......",
            image: "phy1-q7",
            options: [
                "يقل",
                "يزيد",
                "ينعدم",
                "يفضل ثابت"
            ],
            answer: 1,
            why: "المصباح متوصل على التوازي مع فرع الملف. قبل الانقطاع: المقاومة الكلية = R + (R ∥ R) = ١٫٥R والتيار في الملف نص التيار الكلي = V ÷ ٣R. بعد الانقطاع: المقاومة الكلية = ٢R والتيار في الملف = V ÷ ٢R، وده أكبر فكثافة الفيض تزيد.",
            marks: 1,
            scored: true
        },
        {
            n: 8,
            text: "The figure represents two long wires (X, Y) and a metal ring at the same plane, with a direct current of intensity (I) passing through each of them. Which of the following changes causes an increase in the net magnetic flux density generated by the three currents at the center of the ring (C)?",
            image: "phy1-q8",
            options: [
                "اختفاء التيار في الحلقة",
                "عكس اتجاه التيار المار في السلك X",
                "تحريك السلك Y ناحية يمين الصفحة",
                "عكس اتجاه التيار المار في السلكين Y و X معًا"
            ],
            answer: 2,
            why: "فيض السلكين متساويان ومتعاكسان عند المركز فيلغيان بعض. فيض الحلقة للداخل. تحريك السلك Y بعيدًا بيقلل فيضه اللي للخارج، فالمحصلة للداخل تزيد.",
            marks: 1,
            scored: true
        },
        {
            n: 9,
            text: "The figure shows a long straight wire and a metal semi-circular ring, each carrying a direct current. The direction of the resultant magnetic field generated due to the two currents at the point P is ......",
            image: "phy1-q9",
            options: [
                "عمودي على الصفحة للداخل",
                "عمودي على الصفحة للخارج",
                "موازي للصفحة ناحية اليمين",
                "موازي للصفحة ناحية اليسار"
            ],
            answer: 0,
            why: "السلك المستقيم بيمر بتيار لأسفل، فمجاله عند P (على يمينه) للداخل. ونصف الحلقة بيولد مجال عند مركزها P للداخل كمان، فالمحصلة عمودية على الصفحة للداخل.",
            marks: 1,
            scored: true
        },
        {
            n: 10,
            text: "Two metal wires X, Y made from the same material, their lengths are L, 2L respectively, they have the same cross-sectional area, and each is wound into a circular coil with a radius of r, and each of them was connected to a direct current source with a potential difference between its two terminals V. The ratio between the magnetic flux density at their centers Bx/By equals ......",
            options: [
                "١/١",
                "١/٢",
                "٢/١",
                "١/٤"
            ],
            answer: 0,
            why: "مقاومة Y ضعف مقاومة X (الطول ضعف)، فتيارها نص التيار. وعدد لفّات Y ضعف عدد لفّات X. وكثافة الفيض ∝ عدد اللفّات × التيار، فالزيادة في اللفّات بتلغي النقص في التيار، والنسبة ١/١.",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "The figure shows two long parallel straight wires, if the total magnetic flux density at the point P equals B. Therefore, the magnetic force acting on a unit length of wire (1) equals ......",
            image: "phy1-q11",
            options: [
                "BI",
                "٢BI",
                "BI/٢",
                "BI/٤"
            ],
            answer: 0,
            why: "المجال عند P ناتج من السلكين ومقداره B، وبما إن المسافة من P للسلك (١) هي d ومن السلك (٢) هي d، فالمجال اللي بيعمله السلك (٢) عند السلك (١) بيساوي نفس المقدار B. والقوة على وحدة الطول = B×I = BI.",
            marks: 1,
            scored: true
        },
        {
            n: 12,
            text: "In which of the following figures is the direction of the magnetic force acting on the wire placed in the magnetic field parallel to the page and directed to the right side?",
            image: "phy1-q12",
            options: [
                "الشكل A",
                "الشكل B",
                "الشكل C",
                "الشكل D"
            ],
            answer: 3,
            why: "في الشكل D التيار لأسفل والمجال داخل الصفحة، وبقاعدة اليد اليمنى القوة تكون موازية للصفحة وناحية اليمين. أما A فالقوة لداخل الصفحة، وB لأعلى، وC لأسفل.",
            marks: 1,
            scored: true
        },
        {
            n: 13,
            text: "A student moved a magnet towards a solenoid connected to a sensitive galvanometer and let it settle in the middle of the solenoid. The galvanometer pointer momentarily deflected and then returned to zero as soon as the magnet settled. What is the correct explanation for the pointer returning to zero?",
            options: [
                "The magnet stopped functioning as a source of magnetic field.",
                "Vanishing of the attractive force between the magnet and the coil.",
                "Vanishing the relative velocity between magnet and the coil.",
                "The coil's resistance to induced current becomes very high when the magnet is stationary."
            ],
            answer: 2,
            why: "التيار المستحث بيتولد بس لما الفيض المغناطيسي اللي بيقطع الملف يتغير، وده بيحصل بسبب الحركة. لما المغناطيس يستقر بتبقى السرعة النسبية صفر، فالفيض مايتغيرش والتيار المستحث ينعدم والمؤشر يرجع للصفر.",
            marks: 1,
            scored: true
        },
        {
            n: 14,
            text: "Two rings (X) and (Y) are made from the same material, where the diameter of ring X is double the diameter of ring Y. The two rings are placed perpendicular inside a magnetic field, its flux density changing with a constant rate. Which of the following choices correctly expresses the relationship between the induced electromotive force (emf) generated in the two rings?",
            options: [
                "(emf_Y) = (emf_X)",
                "٢(emf_Y) = (emf_X)",
                "٤(emf_Y) = (emf_X)",
                "٠٫٥(emf_Y) = (emf_X)"
            ],
            answer: 2,
            why: "القوة الدافعة المستحثة = معدل تغير الفيض = (مساحة الحلقة × معدل تغير كثافة الفيض). مساحة الحلقة بتتناسب مع مربع نصف القطر، وقطر X ضعف قطر Y، فمساحة X أربع أمثال مساحة Y، إذن emf_X = ٤ emf_Y.",
            marks: 1,
            scored: true
        },
        {
            n: 15,
            text: "A metal rod moves in a magnetic field with a flux density of B to generate an induced electromotive force between the two ends of the rod. Which of the following figures will generate an induced electromotive force identical to that shown in the corresponding figure?",
            image: "phy1-q15",
            options: [
                "الشكل A",
                "الشكل B",
                "الشكل C",
                "الشكل D"
            ],
            answer: 3,
            why: "القوة الدافعة = B × الطول × السرعة. الطول في D = ٢L والسرعة ٠٫٥v فالناتج B L v زي الشكل الأصلي، والمجال للخارج مع حركة لأسفل بيدّي نفس اتجاه القوة الدافعة (الطرف الشمال أعلى جهد). أما A فنفس المقدار لكن الاتجاه معاكس.",
            marks: 1,
            scored: true
        },
        {
            n: 16,
            text: "In the diagram, when the magnet moves in the direction shown, the point of the highest potential is ......",
            image: "phy1-q16",
            options: [
                "النقطة (a)",
                "النقطة (b)",
                "النقطة (X)",
                "النقطة (Y)"
            ],
            answer: null,
            why: "المغناطيس بيبعد عن الملف، فحسب لينز الملف بيجذب القطب الشمالي، يعني الوش القريب من المغناطيس يبقى قطبه جنوبي والوش البعيد (ناحية Y) شمالي. المجال جوه الملف بيتجه ناحية الوش الشمالي، ومنه بنحدد اتجاه التيار المستحث في اللفّات، والطرف اللي التيار بيخرج منه هو الأعلى جهدًا. اتجاه لفّات الملف في الرسم مش واضح بشكل قاطع، عشان كده السؤال مش محسوب في الدرجة.",
            marks: 1,
            scored: false
        },
        {
            n: 17,
            text: "In the figure, a wire YZ is placed in a magnetic field and slides on two metal rods rightward at a constant velocity v, such that the potential of point (1) is higher than the potential of point (2). Which of the following choices describes the direction of the magnetic field?",
            image: "phy1-q17",
            options: [
                "موازٍ لمستوى الصفحة ناحية اليسار",
                "موازٍ لمستوى الصفحة ناحية أعلى",
                "عمودي على مستوى الصفحة للداخل",
                "عمودي على مستوى الصفحة للخارج"
            ],
            answer: 3,
            why: "لما جهد (١) أعلى من (٢) يبقى التيار في الدائرة الخارجية من (١) إلى (٢) عبر الجلفانومتر، وبالتالي جوه السلك YZ من Z إلى Y (لأسفل). والقوة المغناطيسية على الشحنة الموجبة لازم تكون لأسفل: v لليمين، فالمجال لازم يكون عمودي على الصفحة للخارج.",
            marks: 1,
            scored: true
        },
        {
            n: 18,
            text: "The diagram shows a primary coil of 6 turns connected to a battery of emf 10 Vb of negligible internal resistance and a rheostat, while the secondary coil of 4 turns is connected to a battery of emf Vb and a lamp. If the resistance taken from the rheostat is reduced, an induced emf of 3Vb is generated in the primary coil. Assuming that the rate of change of magnetic flux through the primary coil is equal to the rate of change of magnetic flux through the secondary coil, the brightness of the lamp ......",
            image: "phy1-q18",
            options: [
                "تزيد ٤ مرات",
                "تزيد ١٦ مرة",
                "تزيد ٩ مرات",
                "تبقى ثابتة"
            ],
            answer: 2,
            why: "القوة الدافعة المستحثة في الملف الابتدائي = عدد لفّاته × معدل تغير الفيض: ٦ × معدل التغير = ٣Vb، إذن معدل التغير = ٠٫٥Vb. والقوة الدافعة المستحثة في الملف الثانوي = ٤ × ٠٫٥Vb = ٢Vb، فبيبقى الجهد الكلي على المصباح Vb + ٢Vb = ٣Vb، والتيار بيزيد ٣ مرات، والقدرة (اللمعان) بتزيد ٩ مرات.",
            marks: 1,
            scored: true
        },
        {
            n: 19,
            text: "The figure represents the relationship between the magnetic flux (Φm) which penetrates a coil and the time (t). Which of the following correctly describes the position of the coil and the induced electromotive force?",
            image: "phy1-q19",
            options: [
                "عند النقطة A: الملف عمودي على المجال، والقوة الدافعة المستحثة أكبر قيمة",
                "عند النقطة B: الملف عمودي على المجال، والقوة الدافعة المستحثة تساوي صفرًا",
                "عند النقطة C: الملف موازٍ للمجال، والقوة الدافعة المستحثة تساوي صفرًا",
                "عند النقطة D: الملف موازٍ للمجال، والقوة الدافعة المستحثة أكبر قيمة"
            ],
            answer: 3,
            why: "القوة الدافعة المستحثة = معدل تغير الفيض، ودي أكبر قيمة عند لحظة مرور الفيض بالصفر (B وD)، والفيض بيكون صفر لما مستوى الملف يبقى موازيًا للمجال. عند D الملف موازٍ للمجال والقوة الدافعة أكبر قيمة، فده الاختيار الصحيح.",
            marks: 1,
            scored: true
        },
        {
            n: 20,
            text: "The following figures represent four graphs of currents produced from different sources, each connected to a hot wire ammeter. The correct order for graphs according to the hot wire ammeter reading is ......",
            image: "phy1-q20",
            options: [
                "W > Y > X > Z",
                "X > Y > Z > W",
                "W > Z > Y > X",
                "W > Z = Y > X"
            ],
            answer: 2,
            why: "الأميتر الحراري بيقيس القيمة الفعالة. X تيار مستمر ٠٫٥I₀، وZ مستمر I₀، وW متردد قيمته العظمى ٢I₀ فالفعالة ٢I₀/√٢ ≈ ١٫٤I₀، وY متردد قيمته العظمى I₀ فالفعالة ٠٫٧I₀. الترتيب: W > Z > Y > X.",
            marks: 1,
            scored: true
        },
        {
            n: 21,
            text: "In the shown electric circuit, when the switch (K) is closed, the phase angle between the total voltage and the current of the source ...... (Neglect the ohmic resistance in the circuit)",
            image: "phy1-q21",
            options: [
                "يقل",
                "يزيد",
                "يزيد ثم يقل",
                "يبقى ثابتًا"
            ],
            answer: 3,
            why: "بقفل المفتاح بيتلغى الملف الثاني من الدائرة فتقل المحاثة والمفاعلة الحثية، لكن مقاومة الدائرة الأومية مهملة (صفر)، فزاوية الطور = ٩٠° في الحالتين والتيار متأخر عن الجهد بربع دورة. يعني الزاوية تبقى ثابتة.",
            marks: 1,
            scored: true
        },
        {
            n: 22,
            text: "A solenoid with a self-inductance coefficient (L) is connected with a battery whose electromotive force is 20V, a current of (5A) passes through the circuit, and when the battery was replaced with an AC source of effective value (20V), a current of (4A) passes through the circuit. So the ratio between the ohmic resistance of the coil and its inductive reactance is equal to ......",
            options: [
                "٤/٣",
                "٣/٤",
                "٤/٥",
                "٥/٤"
            ],
            answer: 0,
            why: "مع البطارية (تيار مستمر) المفاعلة الحثية = صفر، فالمقاومة R = ٢٠/٥ = ٤ أوم. ومع المصدر المتردد المعاوقة Z = ٢٠/٤ = ٥ أوم، وZ² = R² + X_L²، إذن X_L = ٣ أوم، والنسبة R/X_L = ٤/٣.",
            marks: 1,
            scored: true
        },
        {
            n: 23,
            text: "The graph represents the relationship between the intensity of electromagnetic radiation (I) and wavelength (λ) for three glowing bodies; the ratio between the wavelengths associated with the maximum radiation intensity are respectively λ_z : λ_y : λ_x = ......",
            image: "phy1-q23",
            options: [
                "٤ : ٥ : ٦",
                "٦ : ٥ : ٤",
                "٨ : ١٠ : ١٢",
                "١٥ : ١٢ : ١٠"
            ],
            answer: 3,
            why: "حسب قانون فين الطول الموجي عند أقصى شدة إشعاع بيتناسب عكسيًا مع درجة الحرارة المطلقة: λ_z : λ_y : λ_x = ١/٤٠٠٠ : ١/٥٠٠٠ : ١/٦٠٠٠. بالضرب في ٦٠٠٠٠: ١٥ : ١٢ : ١٠.",
            marks: 1,
            scored: true
        },
        {
            n: 24,
            text: "The table shows the mass and speed of three particles A, B, C: A is an electron (mₑ) moving with speed v, B is a proton (m_p) moving with speed v, C is a proton (m_p) moving with speed 2v. Arrange the three particles according to the wavelength associated with the motion of each particle. (Note that the mass of the proton m_p is greater than the mass of the electron mₑ)",
            options: [
                "λ_C < λ_B < λ_A",
                "λ_B < λ_C < λ_A",
                "λ_C < λ_B = λ_A",
                "λ_C = λ_B < λ_A"
            ],
            answer: 0,
            why: "طول الموجة المصاحبة للحركة λ = h/(mv). كتلة البروتون أكبر من كتلة الإلكترون، فطول موجة البروتون أقل من طول موجة الإلكترون عند نفس السرعة (λ_B < λ_A)، والجسيم C بروتون بسرعة مضاعفة فطول موجته نص طول موجة B، إذن λ_C < λ_B < λ_A.",
            marks: 1,
            scored: true
        },
        {
            n: 25,
            text: "In Compton effect, when a gamma-ray photon collides with a free electron, they both scattered. Which of the following proves that the photon has a particle nature?",
            options: [
                "The electron's charge is constant before and after the collision.",
                "The electron's momentum increases after the collision.",
                "The mass of the electron before the collision is equal to the mass of the electron after the collision.",
                "The speed of the photon before the collision is equal to the speed of the photon after the collision."
            ],
            answer: 1,
            why: "ظاهرة كومبتون بتوضح إن الفوتون ليه كمية حركة، لأن الإلكترون بعد التصادم كمية حركته بتزيد نتيجة نقل كمية الحركة من الفوتون. ده بيثبت الطبيعة الجسيمية للفوتون.",
            marks: 1,
            scored: true
        },
        {
            n: 26,
            text: "According to Bohr's model of the hydrogen atom, if the energy of the third level is (-E), the energy of the first level is ......",
            options: [
                "−E/٣",
                "−٣E",
                "−E/٩",
                "−٩E"
            ],
            answer: 3,
            why: "طاقة المستوى في نموذج بور E_n = −١٣٫٦/n²، فالمستوى الثالث = −١٣٫٦/٩ = −E، يعني E = ١٣٫٦/٩. والمستوى الأول = −١٣٫٦ = −٩E.",
            marks: 1,
            scored: true
        },
        {
            n: 27,
            text: "The opposite diagram represents the excitation of an electron in a hydrogen atom from the first level to the third level. Which of the following figures represents the possible probability of the resulting line spectrum for the return of the electron from the third level to the first level? (Note that the direction of increasing wavelength in each figure is towards the right)",
            image: "phy1-q27",
            options: [
                "الشكل 1",
                "الشكل 2",
                "الشكل 3",
                "الشكل 4"
            ],
            answer: 0,
            why: "العودة من المستوى الثالث للأول ممكنة بثلاث انتقالات: ٣→١ و٣→٢ و٢→١، فبيطلع ٣ خطوط. وأكبر فرق طاقة (٣→١) بيدي أقصر طول موجي، وأقل فرق طاقة (٣→٢) بيدي أطول طول موجي، فالخطين بتوع ٣→١ و٢→١ قريبين جدًا من بعض عند الأطوال الموجية الصغيرة، والثالث بعيد ناحية اليمين. ده الشكل ١.",
            marks: 1,
            scored: true
        },
        {
            n: 28,
            text: "A beam of red laser light can travel a greater distance than a beam of normal blue light of the same intensity because ......",
            options: [
                "a red laser photon has greater energy than a normal blue light photon.",
                "the equivalent mass of a red laser photon is less than the equivalent mass of a normal blue light photon.",
                "the speed of a red laser beam is equal to the speed of a normal blue light beam.",
                "the angle of divergence of the red laser beam is smaller than the angle of divergence of a normal blue light beam."
            ],
            answer: 3,
            why: "شعاع الليزر بيتميز بقدرة عالية على الاتجاهية (زاوية انفراج صغيرة جدًا)، فطاقته تفضل مركزة في حزمة رفيعة ويمشي مسافة أطول، أما الضوء الأزرق العادي فبينفرج بسرعة.",
            marks: 1,
            scored: true
        },
        {
            n: 29,
            text: "If the level in an atom E₁ represents the ground state, E₂ represents a normal excited state, and E₃ expresses a meta-stable level. The state from which a laser can be produced is represented by ......",
            image: "phy1-q29",
            options: [
                "الشكل (A)",
                "الشكل (B)",
                "الشكل (C)",
                "الشكل (D)"
            ],
            answer: 3,
            why: "إنتاج الليزر محتاج انقلابًا سكانيًا: عدد الذرات في المستوى شبه المستقر E₃ أكبر من عددها في المستوى E₂ اللي تحته. وده اللي موجود في الشكل (D).",
            marks: 1,
            scored: true
        },
        {
            n: 30,
            text: "In a helium-neon laser, the population inversion state of neon gas atoms in the metastable energy level is due to ......",
            options: [
                "The percentage of neon atoms is much lower than that of helium atoms.",
                "The presence of two reflective mirrors to amplify the number of photons.",
                "Inelastic collision between excited helium atoms and unexcited neon atoms.",
                "The presence of a high potential difference that excites neon atoms inside the tube to higher energy levels."
            ],
            answer: 2,
            why: "في ليزر الهيليوم-نيون ذرات الهيليوم بتتهيج بالتفريغ الكهربي وترتفع لمستوى شبه مستقر، وبعدين بتصطدم تصادمًا غير مرن بذرات النيون غير المتهيجة فتنقلها لنفس المستوى شبه المستقر، وبكده بيحصل الانقلاب السكاني في النيون.",
            marks: 1,
            scored: true
        },
        {
            n: 31,
            text: "The figure represents two electric circuits. If the diode's resistance in forward bias is equal to R and is infinite in the case of reverse bias, the ratio between the current intensity in each circuit I₂/I₁ = ......",
            image: "phy1-q31",
            options: [
                "1/2",
                "1/1",
                "2/1",
                "4/1"
            ],
            answer: 2,
            why: "في الدائرة (٢) البطارية موجبتها ناحية الشمال، فالتيار بيدخل الفرعين من الشمال ويلاقي الدايود العلوي في الاتجاه الأمامي، فالمقاومة الكلية = R + R = 2R و I₂ = V/2R. أما في الدائرة (١) الموجب ناحية اليمين، فالدايود اللي بيتحيز أماميًا هو السفلي، فالمقاومة الكلية = 3R + R = 4R و I₁ = V/4R. إذن I₂/I₁ = (V/2R) ÷ (V/4R) = 2.",
            marks: 1,
            scored: true
        },
        {
            n: 32,
            text: "The diagram shows some logic gates connected to each other. The number of possibilities for the output to be (high) is ......",
            image: "phy1-q32",
            options: [
                "٠",
                "١",
                "٢",
                "٣"
            ],
            answer: 2,
            why: "البوابة العليا AND بمدخلات (NOT A) و B، والسفلية AND بمدخلات A و (NOT B)، والخرج OR بينهم، يعني الخرج = A XOR B. وبيبقى عاليًا في حالتين: (A=٠, B=١) و (A=١, B=٠).",
            marks: 1,
            scored: true
        },
        {
            n: 33,
            text: "In the electric circuit shown in the figure, the relationship between the readings of the three voltmeters is ......",
            image: "phy1-q33",
            options: [
                "V₁ > V₂ > V₃",
                "V₁ > V₃ > V₂",
                "V₃ = V₂ > V₁",
                "V₁ = V₂ = V₃"
            ],
            answer: 0,
            why: "المقاومة R اللي عليها V₁ متصلة على التوالي، وبعدها فرعين متوازيين: العلوي R والسفلي 2R. المقاومة الكلية = R + (2R/3) = 5R/3، والتيار الكلي = 3V/5R، فقراءة V₁ = 3V/5. الجهد على الفرعين المتوازيين = 2V/5، فقراءة V₂ = 2V/5، وتيار الفرع السفلي = V/5R فقراءة V₃ = V/5. إذن V₁ > V₂ > V₃.",
            marks: 2,
            scored: true
        },
        {
            n: 34,
            text: "The figure represents two electric circuits (1 and 2). Which of the following statements is true?",
            image: "phy1-q34",
            options: [
                "قراءة الفولتميتر في الدائرة (١) أكبر من قراءته في الدائرة (٢) بمقدار ٦ فولت",
                "قراءة الفولتميتر في الدائرة (٢) أكبر من قراءته في الدائرة (١) بمقدار ٦ فولت",
                "النسبة بين قراءة الفولتميتر في الدائرة (١) إلى قراءته في الدائرة (٢) تساوي ٦ فولت",
                "النسبة بين قراءة الفولتميتر في الدائرة (١) إلى قراءته في الدائرة (٢) تساوي ٣ فولت"
            ],
            answer: 0,
            why: "في الدائرة (١) البطاريتين متعاكستين، فشدة التيار = (٩ − ٦)/(١ + ١) = ١٫٥ أمبير، والفولتميتر على بطارية ٦ فولت بيقرأ ٦ + ١٫٥×١ = ٧٫٥ فولت (التيار بيدخل فيها عكس اتجاهها). في الدائرة (٢) البطاريتين متساعدتين، فشدة التيار = (٩ + ٦)/٢ = ٧٫٥ أمبير، والقراءة = ٦ − ٧٫٥ = ١٫٥ فولت. الفرق = ٦ فولت والدائرة (١) أكبر.",
            marks: 2,
            scored: true
        },
        {
            n: 35,
            text: "The graph shows the relationship between the maximum potential difference (V) that can be measured by a voltmeter and the resistance of the voltage multiplier (R_m). If you know that a voltmeter consists of a galvanometer with a coil resistance (Rg) and a voltage multiplier (R_m), can be changed, then the value of the galvanometer resistance is equal to ......",
            image: "phy1-q35",
            options: [
                "٤٥ أوم",
                "٩٠ أوم",
                "٥٠ أوم",
                "١٠٠ أوم"
            ],
            answer: 2,
            why: "من الرسم: عند R_m = ٢٠٠ أوم تكون V = 5Vg، وعند R_m = ٣٠٠ أوم تكون V = 7Vg، فالميل = 2Vg/100 = Vg/50، ومنها V = Vg + (Vg/50)R_m. وبمقارنتها بقانون مضاعف الجهد V = Vg(1 + R_m/Rg) نجد Rg = ٥٠ أوم.",
            marks: 2,
            scored: true
        },
        {
            n: 36,
            text: "The figure represents an ohmmeter consisting of a galvanometer with a resistance Rg, a fixed resistance Rc, a variable resistance Rv, a battery V_B with negligible internal resistance, and a uniform scale. When K₁ is closed only, the pointer deflects to the position x; when K₂ is closed only, the pointer deflects to the position z; and when K₂ and K₃ are closed together the pointer deflects at the position y, then the ratio R₁/R₂ is equal to ......",
            image: "phy1-q36",
            options: [
                "١/٣",
                "٢/٣",
                "٣/١",
                "٣/٢"
            ],
            answer: null,
            why: "مواضع المؤشر x و y و z مرسومة على تدريج الأوميتر بدون أرقام أو نسب واضحة في الصفحة، فمقدرناش نحدد النسبة بدقة من الرسم. السؤال ده محتاج مراجعة من المعلّم أو الرجوع لصورة أوضح.",
            marks: 2,
            scored: false
        },
        {
            n: 37,
            text: "The figure shows two metallic conductors (X) and (Y) were pulled by hand on a frictionless surface until their velocity reached (v), then they were left to move freely within a magnetic field as shown in the figure. What happens to the velocity of the two conductors as they enter the magnetic field at the same velocity?",
            image: "phy1-q37",
            options: [
                "سرعة X تبقى ثابتة / سرعة Y تزيد",
                "سرعة X تبقى ثابتة / سرعة Y تقل",
                "سرعة X تزيد / سرعة Y تبقى ثابتة",
                "سرعة X تقل / سرعة Y تبقى ثابتة"
            ],
            answer: 3,
            why: "الموصل X ملفوف في حلقة مقفولة، فلما يتحرك في المجال المغناطيسي بيتولد فيه تيار حثي، والتيار ده بيعمل قوة مغناطيسية بتقاوم الحركة فسرعته تقل. أما Y فحلقته مفتوحة (فيها فتحة)، فمفيش تيار حثي ولا قوة معاكسة، فسرعته تفضل ثابتة.",
            marks: 2,
            scored: true
        },
        {
            n: 38,
            text: "The figure represents two transformers X and Y, so if the efficiency of each of the two transformers is equal to 80%, the ratio between the power output at the secondary coil of the transformer (Y) to the power supplied to the primary coil in the transformer (X) is equal to ......",
            image: "phy1-q38",
            options: [
                "٠٫٤",
                "٠٫٦٤",
                "٠٫٨",
                "٠٫٨٤"
            ],
            answer: 1,
            why: "كل محول كفاءته ٨٠٪، والقدرة الخارجة من X هي الداخلة لـ Y. إذن النسبة = ٠٫٨ × ٠٫٨ = ٠٫٦٤.",
            marks: 2,
            scored: true
        },
        {
            n: 39,
            text: "The figure shows an oscillating circuit has a capacitor with capacitance 25/π μF and inductor with self-inductance coefficient 1/π H. When the key K₁ is opened and key K₂ is closed, then after a time of 5 ms from the moment of switch K₂ is closed, capacitor C becomes ...... (Assuming that there is no loss of energy)",
            image: "phy1-q39",
            options: [
                "غير مشحون",
                "مشحون جزئيًا",
                "مشحون تمامًا بشحنة معكوسة",
                "مشحون تمامًا بنفس الشحنة"
            ],
            answer: 2,
            why: "الزمن الدوري T = 2π√(LC) = 2π√((1/π)×(25/π)×10⁻⁶) = 2π×(5×10⁻³/π) = ٠٫٠١ ثانية = ١٠ مللي ثانية. والزمن المعطى ٥ مللي ثانية = T/2، أي نصف دورة، فالمكثف بيترجع يشحن تمامًا لكن بشحنة معكوسة.",
            marks: 2,
            scored: true
        },
        {
            n: 40,
            text: "The figure represents AC circuit containing a group of capacitors and two switches K₁ and K₂ are opened. What happens to the potential difference between the two ends of capacitor 2μF when switch K₁ is closed only, and again when switch K₂ is closed only?",
            image: "phy1-q40",
            options: [
                "تزيد / تزيد",
                "تقل / تقل",
                "تزيد / تقل",
                "تقل / تزيد"
            ],
            answer: 2,
            why: "والسويتشين مفتوحين: المكثف 2μF متصل على التوالي مع 6μF العلوي، فالجهد عليه = V×(1٫5/2) = ٠٫٧٥V. لما K₁ يتقفل: النقطة الوسطى بتتوصل بالطرف الأيمن، فالمكثف 2μF بيبقى على طرفي المصدر مباشرة وجهدُه = V، أي زاد. لما K₂ يتقفل لوحده: المكثف 6μF الأوسط بيتوصل على التوازي مع 2μF، فالسعة بين الطرفين تبقى 8μF على التوالي مع 6μF، والجهد على 2μF يقل إلى نحو ٠٫٤٣V.",
            marks: 2,
            scored: true
        },
        {
            n: 41,
            text: "The figure represents an alternating current source with a frequency (f) connected to several negligible ohmic resistance inductors as shown. The potential difference between points a and b is equal to ......",
            image: "phy1-q41",
            options: [
                "V_ab = 4IπLf",
                "V_ab = 2IπLf",
                "V_ab = ½IπLf",
                "V_ab = ¼IπLf"
            ],
            answer: 0,
            why: "التيار I اللي في الشكل هو تيار الفرع 3L. المفاعلة الحثية للفرع 3L = 2πf(3L) = 6πLf، فالجهد على المجموعة المتوازية = 6πLfI، ومنه تيار الفرع L = 6πLfI/(2πfL) = 3I. إذن التيار الكلي الداخل للمجموعة = I + 3I = 4I، والجهد بين a و b هو الجهد على الملف ½L = 4I × 2πf(½L) = 4IπLf.",
            marks: 2,
            scored: true
        },
        {
            n: 42,
            text: "An electron microscope is used to examine two different viruses (x and y). Dimensions of the virus x is four times the dimensions of the virus (y), the ratio between the potential difference between the cathode and anode required to examine virus x to the potential difference between the cathode and anode required to examine virus y is equal to ......",
            image: null,
            options: [
                "1/2",
                "1/16",
                "1/4",
                "1/8"
            ],
            answer: 1,
            why: "الطول الموجي للإلكترون يتناسب عكسيًا مع الجذر التربيعي لفرق الجهد (λ ∝ 1/√V)، ولازم الطول الموجي يكون في حدود أبعاد الجسم، فـ V ∝ 1/d². وبما أن أبعاد x أربعة أمثال y، إذن V_x/V_y = 1/16.",
            marks: 2,
            scored: true
        },
        {
            n: 43,
            text: "The following figure shows light emitted from a tungsten lamp passing through a cold gas, then through a prism. A spectrum is formed on the photographic plate. Which of the following choices correctly describes the type of spectrum formed on the photographic plate, and the transitions of gas atoms between their energy levels?",
            image: "phy1-q43",
            options: [
                "طيف انبعاث / انتقال من مستويات طاقة أقل إلى أعلى",
                "طيف انبعاث / انتقال من مستويات طاقة أعلى إلى أقل",
                "طيف امتصاص / انتقال من مستويات طاقة أقل إلى أعلى",
                "طيف امتصاص / انتقال من مستويات طاقة أعلى إلى أقل"
            ],
            answer: 2,
            why: "ضوء المصباح التنجستن طيف متصل، ولما يعدي على غاز بارد يمتص الغاز الأطوال الموجية اللي بتوافق فروق الطاقة بين مستوياته، فيطلع طيف امتصاص (طيف متصل وعليه خطوط سوداء). والذرة بتمتص الفوتون فبتنتقل من مستوى طاقة أقل إلى مستوى أعلى.",
            marks: 2,
            scored: true
        },
        {
            n: 44,
            text: "In the transistor circuit shown in the figure, when the value of resistance R_B is decreased, what happens to the reading of the milliammeter (mA) and voltmeter (V)?",
            image: "phy1-q44",
            options: [
                "قراءة الميلي أميتر تقل / قراءة الفولتميتر تزيد",
                "قراءة الملي أميتر تزيد / قراءة الفولتميتر تقل",
                "قراءة الميلي أميتر تقل / قراءة الفولتميتر تقل",
                "قراءة الميلي أميتر تزيد / قراءة الفولتميتر تزيد"
            ],
            answer: 1,
            why: "لما R_B تقل، تيار القاعدة يزيد، وبالتالي تيار المجمع (قراءة الملي أميتر) يزيد. وجهد المجمع-الباعث V_CE = V_CC − I_C R_C، فبزيادة I_C الفولتميتر بيقرأ أقل.",
            marks: 2,
            scored: true
        }
    ],
    skipped: "السؤالان ٤٥ و٤٦ مقاليان (حساب) فمش اختيار من متعدد. والسؤالان ١٦ و٣٦ منشوران بصورتهما ومعلّمان «غير محسوب»: في ١٦ اتجاه لفّ الملف مش واضح من الشكل، وفي ٣٦ مواضع المؤشر على تدريج الأوميتر مش مقروءة بدقة. باقي ٤٢ سؤال إجابتهم محسوبة ومطابقة لاختيار مطبوع. أسئلة الأشكال (٣٢ سؤال) منشورة بصورة الشكل من صفحة الملف، والإجابة والشرح من دودة الكتب."
};
