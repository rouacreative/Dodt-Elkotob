import type { ModelPaper } from '../types';

export const images: Record<string, string> = {
};

export const paper: ModelPaper = {
    id: "chem-sec3-m1",
    title: "نموذج الوزارة ١ — كيمياء",
    subject: "الكيمياء",
    year: "sec-3",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_1.pdf",
    questions: [
        {
            n: 1,
            text: "An element from the first transition series, one of its compounds is used in dyes. - Which of the following choices represents the electronic structure of this element's ion in this compound?",
            options: [
                "[18Ar] 4s1 3d5",
                "[18Ar] 3d3",
                "[18Ar] 4s2 3d3",
                "[18Ar] 3d2"
            ],
            answer: 1,
            why: "العنصر من السلسلة الانتقالية الأولى اللي مركباته بتستخدم فى الصبغات هو الكروم، وأيون Cr3+ توزيعه [Ar]3d3.",
            scored: true
        },
        {
            n: 2,
            text: "Which of the following expresses the electronic distribution of a non-transition element ion?",
            options: [
                "X3+: [Ne]3s2,3p6",
                "Y2+: [Ar] 3d6",
                "Z2+: [Ne] 3s2, 3p6",
                "W3+: [Kr] 4d7"
            ],
            answer: 2,
            why: "أيون العنصر غير الانتقالى لازم مافيهوش تحت مستوى d ممتلئ جزئيًا: Z2+ توزيعه [Ne]3s2 3p6 زى Ca2+.",
            scored: true
        },
        {
            n: 3,
            text: "Four test tubes X, Y, Z and W, each contain a salt solution as shown in the following table: X: Mn(NO3)2, Y: Fe(NO3)3, Z: Ti(NO3)3, W: V(NO3)5. Which of these tubes should be covered in order to not change the composition of the solution inside it?",
            options: [
                "X",
                "Y",
                "Z",
                "W"
            ],
            answer: 2,
            why: "محلول Ti3+ بيتأكسد بسرعة بأكسجين الهواء لـ Ti4+، فلازم يتغطى عشان تركيبه مايتغيرش.",
            scored: true
        },
        {
            n: 4,
            text: "Two consecutive transition elements (X) and (Y), from the first transition series contain the same number of electrons in the (3d) subshell. Which of the following is true?",
            options: [
                "The effective nuclear charge of element (X) is greater than the effective nuclear Charge of element (Y)",
                "The radius of element (X) is smaller than the radius of element (Y)",
                "The radius of element (X) is equal to the radius of element (Y)",
                "The repulsion between the (3d) electrons of element (X) is less than the repulsion"
            ],
            answer: 0,
            why: "الصيغة فيها لبس: العنصرين المتتاليين بنفس عدد إلكترونات 3d هما Cr وMn، ومفيش اختيار بيطابق قاعدة نصف القطر والشحنة النووية الفعالة بشكل واضح، فالسؤال غير محسوب.",
            scored: false
        },
        {
            n: 6,
            text: "Which of the following expresses the effect of the gas produced by (the reaction of dilute hydrochloric acid with sodium sulphite)?",
            options: [
                "It turns a paper wet with potassium dichromate solution to green.",
                "It does not remove the color of acidified potassium permanganate solution.",
                "It turns a paper wet with lead acetate solution to black.",
                "It turns a paper wet with starch to yellow."
            ],
            answer: 0,
            why: "حمض الهيدروكلوريك المخفف مع كبريتيت الصوديوم بيطلّع SO2، وSO2 بيرجّع ثانى كرومات البوتاسيوم للأخضر (Cr3+).",
            scored: true
        },
        {
            n: 7,
            text: "Which of the following reactions produces a precipitate?",
            options: [
                "Hydrogen sulphide gas with lead (II) acetate solution",
                "Sodium thiosulphate solution with brown iodine solution",
                "Sulphur dioxide gas with acidified potassium dichromate solution",
                "Sodium nitrite solution with acidified potassium permanganate solution"
            ],
            answer: 0,
            why: "كبريتيد الهيدروجين مع أسيتات الرصاص بيدى راسب PbS أسود.",
            scored: true
        },
        {
            n: 12,
            text: "In the following equilibrium reaction: Ca(OH)2(s) ⇌ CaO(s) + H2O (v) Which of the following changes leads to an increase in the mass of calcium oxide?",
            options: [
                "Reducing the mass of calcium oxide by half",
                "Withdrawal 10 mL of water vapor",
                "Doubling the mass of calcium hydroxide",
                "Adding 10 mL of water vapor"
            ],
            answer: 1,
            why: "سحب 10 مللى بخار مياه بيقلل النواتج فيزحزح الاتزان ناحية تكوين CaO، فتزيد كتلته.",
            scored: true
        },
        {
            n: 14,
            text: "Test tubes (A) and (B) each contain a saturated calcium carbonate solution. CaCO3(s) ⇌ Ca2+ 2- (aq) - In tube (A), a few drops of hydrochloric acid were added. - In tube (B), a few drops of calcium chloride solution were added. - Which of the following is true?",
            options: [
                "The amount of precipitate gradually increases in (A) and gradually decreases in (B)",
                "The amount of precipitate gradually decreases in (A) and gradually increases in (B)",
                "The amount of precipitate gradually increases in both tubes.",
                "The amount of precipitate gradually decreases in both tubes."
            ],
            answer: 1,
            why: "إضافة HCl بتستهلك CO3^2- فيذوب الراسب (يقل) فى (A)، وإضافة CaCl2 بتزيد أيون Ca2+ المشترك فيزيد الراسب فى (B).",
            scored: true
        },
        {
            n: 15,
            text: "Drops of solution (X) were added to a quantity of distilled water, and a Decrease in the POH value of the water was observed. - Which of the following describes solution (X)?",
            options: [
                "Base pOH has a value of 8",
                "Acid pOH has a value of 5",
                "Base pH has a value of 8",
                "Acid pH has a value of 5"
            ],
            answer: 2,
            why: "نقص pOH معناه زيادة [OH-]، يعنى المحلول قاعدى وpOH أقل من 7: قاعدة pH=8 (pOH=6).",
            scored: true
        },
        {
            n: 17,
            text: "A few drops of Na2S solution were added to the cathode half-cell in a Daniel cell. - Which of the following is correct?",
            options: [
                "The (emf) of the cell increases.",
                "The cell consumption time decreases.",
                "The concentration of Cu2+ cations increases.",
                "The current reverses and the (emf) value decreases."
            ],
            answer: 3,
            why: "Na2S بيرسّب Cu2+ كـ CuS فتركيز Cu2+ بيقل، فجهد الكاثود وemf بيقلوا لحد ما التيار ينعكس.",
            scored: true
        },
        {
            n: 18,
            text: "In the following reaction: 5Cl- + 8H+ + MnO4- → Cl2 + 4H2O + Mn2+  (Cl2/2Cl- = +1.36 V, Mn2+/Mn7+ = -1.52 V). Which of the following represents the type and value of (emf) of the reaction?",
            options: [
                "Spontaneous, emf = + 0.16",
                "Non-spontaneous, emf = - 2.88 V",
                "Spontaneous and, emf = - 0.16 V",
                "Non-spontaneous, emf = + 2.88 V"
            ],
            answer: 3,
            why: "الحساب: emf = 1.36 − (−1.52) = +2.88 فولت وتفاعل تلقائى، لكن مفيش اختيار بيقول «تلقائى +2.88»، فأقرب اختيار (د) ناقص فيه وصف التلقائية، فالسؤال غير محسوب.",
            scored: false
        },
        {
            n: 20,
            text: "The standard reduction potentials of three metals are: A = -0.44 V, B = +0.34 V, C = +0.8 V. When metals (A) and (B) are each covered with a layer of metal (C), which of the following best describes the type of protection?",
            options: [
                "Anodic protection for (A), and cathodic protection for (B)",
                "Cathodic protection for (A), and cathodic protection for (B)",
                "Anodic protection for (A), and anodic protection for (B)",
                "Cathodic protection for (A), and anodic protection for (B)"
            ],
            answer: 2,
            why: "جهد C أعلى من A وB، يعنى C أقل نشاطًا، فتغطية المعدن بمعدن أقل نشاطًا = حماية أنودية للاتنين.",
            scored: true
        },
        {
            n: 22,
            text: "Three metals (A, B, and C), are ordered according to their reducing agent Strength as follows: [A > B > C] -When purifying metal (B), which contains impurities of (A) and (C), using an electrolytic cell containing an electrolyte solution of (B2+) ions (under suitable conditions)",
            options: [
                "Metal (C) is oxidized during the purification process.",
                "Metal (C) is reduced during the purification process.",
                "Metal (A) is oxidized at the anode and (C) is deposited at the anode.",
                "Metal (A) is reduced at the anode and (C) is deposited at the cathode."
            ],
            answer: 2,
            why: "فى تنقية B: الشوائب الأنشط (A) بتتأكسد وتدوب فى المحلول عند الأنود، والأقل نشاطًا (C) بتترسب كطين أنودى.",
            scored: true
        },
        {
            n: 24,
            text: "Three organic compounds (A), (B) and (C), each containing two carbon atoms. Compound (A): saturated hydrocarbon that can be liquefied by pressure and cooling. Compound (B): characterized by the presence of one hydrogen bond between each two molecules. Compound (C): characterized by two hydrogen bonds between each pair of molecules. Which of the following represents the correct order of chemical processes required to obtain a saturated hydrocarbon with a boiling point lower than that of compound (A)?",
            options: [
                "Halogenation of (A) - alkaline hydrolysis – neutralization-dry distillation",
                "Complete oxidation of (B)- addition of sodium hydroxide- dry distillation",
                "Reduction of (C) - dehydration - catalytic hydrogenation",
                "Reaction of (B) and (C) - hydrolysis in an acidic medium - oxidation of the product"
            ],
            answer: 0,
            why: "الطريق المقصود هو هلجنة (A) → تحلل قاعدى → تمييز → تقطير جاف للوصول لألكان أقل فى درجة الغليان، لكن الخطوات مكتوبة ناقصة فى النموذج، فالسؤال غير محسوب.",
            scored: false
        },
        {
            n: 27,
            text: "Which of the following expresses the correct order of chemical processes necessary to obtain an organic compound used as antifreeze from cane sugar?",
            options: [
                "Hydrolysis – alcoholic fermentation – dehydration/140°C – addition of Hydrogen peroxide",
                "Alcoholic fermentation – hydrolysis – dehydration/180°C – Bayer reaction",
                "Hydrolysis – alcoholic fermentation – dehydration/180°C – addition of Hydrogen peroxide",
                "Hydrolysis – alcoholic fermentation – dehydration/80°C – addition of"
            ],
            answer: 2,
            why: "مانع التجمد = إيثيلين جليكول: تحلل السكر → تخمر كحولى → نزع ماء عند 180°م → إضافة H2O2.",
            scored: true
        },
        {
            n: 32,
            text: "Which of the following expresses the correct order of chemical processes necessary to prepare a substance used in printing inks from the compound resulting from the catalytic hydration of the simplest alkyne?",
            options: [
                "Reduction – esterification – Acidic hydrolysis– thermal cracking",
                "Oxidation – dry distillation – neutralization –passing water vapor",
                "Reduction – dehydration – hydrogenation – Halogenation",
                "Oxidation – neutralization – dry distillation – thermal cracking"
            ],
            answer: 3,
            why: "أبسط ألكاين (إيثاين) بالتميؤ الحفزى بيدى إيثانال، وبعد أكسدة وتمييز وتقطير جاف وتكسير حرارى بنوصل للكربون المستخدم فى أحبار الطباعة.",
            scored: true
        },
        {
            n: 33,
            text: "Which of the following solutions can be added to a solution containing cations (Al3+, Fe2+, Ca2+) to precipitate only one of these cations?",
            options: [
                "Sodium carbonate",
                "An abundance of sodium hydroxide",
                "An abundance of ammonium hydroxide",
                "Potassium chloride"
            ],
            answer: 1,
            why: "زيادة هيدروكسيد الصوديوم بترسّب Fe2+ فقط، لأن Al3+ بيذوب كألومينات وCa2+ مايترسبش.",
            scored: true
        },
        {
            n: 34,
            text: "Two consecutive elements (X, Y) from the first transition series, element (X) has the highest oxidation state in the series. Which of the following is correct?",
            options: [
                "Element (Y) is diamagnetic and its atom contains 6 unpaired electrons",
                "Element (X) is diamagnetic and its atom contains 6 unpaired electrons.",
                "The Y2+ ion is paramagnetic and contains 4 unpaired electrons.",
                "The X3+ ion is paramagnetic and contains 5 unpaired electrons."
            ],
            answer: 2,
            why: "X هو المنجنيز (أعلى حالة تأكسد +7) وY هو الحديد؛ أيون Fe2+ له 4 إلكترونات فردية فهو بارامغناطيسى.",
            scored: true
        },
        {
            n: 35,
            text: "When adding 200 mL of 0.2 M sulphuric acid to 300 mL of 0.2M calcium hydroxide according to the following equation: H2SO4 + Ca(OH)2 → CaSO4 + 2H2O - Which of the following expresses the concentration of the remaining substance without reaction?",
            options: [
                "0.080 M",
                "0.040 M",
                "0.066 M",
                "0.0100 M"
            ],
            answer: 1,
            why: "مولات الحمض = 0.04 ومولات القاعدة = 0.06، فيفضل 0.02 مول قاعدة فى 0.5 لتر = 0.04 مولار.",
            scored: true
        },
        {
            n: 36,
            text: "Which of the following reactions has a (Kc) value equal to the concentration of the products?",
            options: [
                "C (s) + O2(g) ⇌ CO2(g)",
                "CaCO3(s) ⇌CaO (s) + CO2(g)",
                "H2(g) + O2(g) ⇌2H2O (g)",
                "N2(g) + 3H2(g) ⇌ 2NH3(g)"
            ],
            answer: 1,
            why: "فى CaCO3(s) ⇌ CaO(s) + CO2(g) الحالة الصلبة مابتظهرش فى Kc، فـ Kc = [CO2] = تركيز الناتج.",
            scored: true
        },
        {
            n: 37,
            text: "5 L of saturated zinc sulphide (ZnS) solution was cooled from 60°C to 25°C, and 1.53 x 10-5 g of the salt precipitated. If you know that the solubility product Ksp of the salt at 25°C is 1 x 10-21, which of the following expresses the solubility product constant (Ksp) of ZnS at 60°C? (ZnS = 97 g/mol)",
            options: [
                "1 X 10-15",
                "1 X 10-21",
                "3.16X10-8",
                "3.16X10-11"
            ],
            answer: 0,
            why: "الذائبية عند 25°م = 3.16×10⁻⁸ مولار، والمترسب بيزود الذائبية عند 60°م لـ 6.32×10⁻⁸، فـ Ksp = (6.32×10⁻⁸)² ≈ 4×10⁻¹⁵، أقرب اختيار (أ).",
            scored: true
        },
        {
            n: 38,
            text: "When plating a jug with a layer of silver its mass 26.25 g by passing an electric current of 25 amperes through an electrolyte containing silver ions, which of the following is the time required to complete this process? (Ag = 108 g/mol)",
            options: [
                "14.2 minutes",
                "15.2 minutes",
                "15.6 minutes",
                "13.2 minutes"
            ],
            answer: 2,
            why: "مولات الفضة = 26.25 ÷ 108 = 0.243 مول، والشحنة = 0.243 × 96500 = 23458 كولوم، والزمن = 23458 ÷ 25 = 938 ثانية ≈ 15.6 دقيقة.",
            scored: true
        },
        {
            n: 41,
            text: "The following processes were carried out on organic substance (X) in order (complete oxidation - neutralization - dry distillation - catalytic reforming - complete hydrogenation), and the corresponding compound was one of the products. Which of the following compounds could be substance (X)?",
            options: [
                "3, 4-dimethyl-1-heptanol",
                "2, 3-dimethyl-1-hexanol",
                "3, 4-dimethyl-1-hexanol",
                "3, 5-dimethyl-1-heptanol"
            ],
            answer: 2,
            why: "سلسلة التفاعلات (أكسدة كاملة → تمييز → تقطير جاف → إصلاح حفزى → هدرجة كاملة) مش كافية لتحديد الصيغة بدقة من الاختيارات، فالسؤال غير محسوب.",
            scored: false
        },
        {
            n: 42,
            text: "Which of the following expresses the correct order of chemical processes necessary to obtain an organic substance used as a food preservative and prevents the growth of fungi?",
            options: [
                "Trimerization of acetylene - Halogenation in presence of a catalyst - Alkaline hydrolysis - reduction",
                "Catalytic reformation of hexane - alkylation - oxidation - neutralization",
                "Reduction of phenol - alkylation - oxidation - reduction",
                "Fractional distillation of coal tar - Halogenation in presence of a catalyst –"
            ],
            answer: 0,
            why: "المادة الحافظة المانعة للفطريات = بنزوات الصوديوم، ومفيش اختيار بيوصف طريقها الصح من قطران الفحم، فالسؤال غير محسوب.",
            scored: false
        }
    ],
    skipped: "الأسئلة اللي فيها رسومات أو جداول أو نص مش سليم (١٠، ١١، ١٩، ٢١، ٢٣، ٢٥، ٢٦، ٢٨، ٢٩، ٣٠، ٤٠، ٤٤) مش منشورة لحد ما تراجع على صفحة الـPDF. والأسئلة ٤، ١٨، ٢٤، ٤١، ٤٢ منشورة ومعلّمة «غير محسوب»."
};
