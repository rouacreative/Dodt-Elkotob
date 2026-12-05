import type { ModelPaper } from '../types';

export const images: Record<string, string> = {
};

export const paper: ModelPaper = {
    id: "chem-sec3-m1",
    title: "نموذج الوزارة ١ — كيمياء (إنجليزي)",
    subject: "الكيمياء",
    year: "sec-3",
    kind: "ministry",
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
        },
        {
            n: 5,
            text: "Which of the following describes the change that occurs to siderite ore when heated in air?",
            options: [
                "Its mass increases and the percentage of iron in it increases.",
                "Its mass decreases and the percentage of iron in it increases.",
                "Its mass decreases and the percentage of iron in it decreases.",
                "Its mass increases and the percentage of iron in it decreases."
            ],
            answer: 1,
            why: "السيدريت FeCO3 لما يتسخن فى الهوا بيتحول لأكسيد حديد Fe2O3 ويتصاعد CO2، فوزن المول الواحد من الحديد يقل من ١١٦ جم (FeCO3) لـ ٨٠ جم (نصيب الحديد من Fe2O3)، ونسبة الحديد تزيد من ٤٨٪ لـ ٧٠٪.",
            scored: true
        },
        {
            n: 8,
            text: "When hot concentrated sulphuric acid reacts with salt (X), a gas that is difficult to be oxidized by the acid is released, and when the same acid reacts with salt (Y), a gas that is partially oxidized is released. Salts (X) and (Y) are:",
            options: [
                "Sodium chloride and sodium iodide",
                "Sodium bromide and sodium iodide",
                "Sodium nitrate and sodium carbonate",
                "Sodium chloride and sodium sulphate"
            ],
            answer: 0,
            why: "غاز يصعب أكسدته = HCl من كلوريد الصوديوم، والغاز اللى بيتأكسد جزئيًا هو HBr من بروميد الصوديوم. الاختيار اللى فيه NaCl + NaBr مش موجود فى الاختيارات، فالإجابة مش مؤكدة والسؤال غير محسوب.",
            scored: false
        },
        {
            n: 9,
            text: "When barium chloride solution is added to salt solution (X), a white precipitate forms that dissolves in dilute acids, and when lead (II) acetate solution is added to salt solution (Y), a white precipitate forms. Which of the following expresses the anions of salts (X) and (Y)?",
            options: [
                "Phosphate and sulphate",
                "Phosphate and sulphide",
                "Sulphate and phosphate",
                "Chloride and sulphate"
            ],
            answer: 0,
            why: "راسب BaCl2 الأبيض اللى يذوب فى الأحماض المخففة = فوسفات (فوسفات الباريوم يذوب، أما كبريتات الباريوم مش بتذوب)، وراسب أسيتات الرصاص الأبيض = كبريتات رصاص PbSO4، فالأيونين فوسفات وكبريتات.",
            scored: true
        },
        {
            n: 10,
            text: "From the following diagram: a cation X2+ is added to sodium carbonate solution and a white precipitate forms; dilute sulphuric acid is added to the precipitate and a white precipitate remains. Which of the following represents cation X2+?",
            options: [
                "Ca2+",
                "Cu2+",
                "Mg2+",
                "Fe2+"
            ],
            answer: 0,
            why: "الراسب الأول أبيض (كربونات)، والراسب التانى بعد حمض الكبريتيك المخفف أبيض برضه = كبريتات كالسيوم قليلة الذوبان. كربونات النحاس خضراء/زرقاء وكربونات الحديد مخضرّة، وكبريتات الماغنسيوم بتذوب فمافيش راسب، فالأيون هو Ca2+.",
            scored: true
        },
        {
            n: 13,
            text: "50 mL of a 0.2 M ammonium hydroxide (NH4OH) solution was diluted by adding 450 mL of distilled water. What is the degree of dissociation (a) of the solution after dilution? (Ammonia ionization constant Kb = 1.8 x 10^-5)",
            options: [
                "0.03",
                "0.0095",
                "0.2",
                "0.0009"
            ],
            answer: 0,
            why: "التركيز بعد التخفيف = (٥٠ × ٠٫٢) ÷ ٥٠٠ = ٠٫٠٢ مولر، ودرجة التفكك = جذر (Kb ÷ C) = جذر (١٫٨×١٠⁻⁵ ÷ ٠٫٠٢) = جذر (٩×١٠⁻⁴) = ٠٫٠٣.",
            scored: true
        },
        {
            n: 16,
            text: "In the following balanced reaction: C(s) + CO2(g) <-> 2CO(g). If the total pressure of this system at equilibrium is 40 atm and the partial pressure of carbon monoxide is 31.6 atm, then the value of Kp for this system is equal to:",
            options: [
                "8.487",
                "3.760",
                "118.87",
                "131.98"
            ],
            answer: 2,
            why: "ضغط CO2 = ٤٠ − ٣١٫٦ = ٨٫٤ ضغط جوى، وKp = (pCO)² ÷ pCO2 = (٣١٫٦)² ÷ ٨٫٤ ≈ ١١٨٫٨٧ (الكربون الصلب مش بيدخل فى Kp).",
            scored: true
        },
        {
            n: 19,
            text: "The following table shows the components of two galvanic cells and the standard potential value for each: cell (1) anode X and cathode Ag with emf 0.80 V; cell (2) anode Y and cathode Ag with emf 1.56 V. If a galvanic cell with electrodes (X, Y) is formed, the emf of the cell is equal to:",
            options: [
                "+2.36 V",
                "-2.36 V",
                "+0.76 V",
                "-0.76 V"
            ],
            answer: 2,
            why: "من الخلية (١): E° للفضة ٠٫٨٠ فـ E°X = ٠٫٨٠ − ٠٫٨٠ = صفر. ومن الخلية (٢): E°Y = ٠٫٨٠ − ١٫٥٦ = −٠٫٧٦. الخلية (X, Y) فيها X أنود وY كاثود، فالقوة الدافعة = صفر − (−٠٫٧٦) = +٠٫٧٦ فولت.",
            scored: true
        },
        {
            n: 21,
            text: "When bauxite ore is analyzed electrically, which of the following statements describes the result of the reaction?",
            options: [
                "Hydrogen gas evolves at the cathode and oxygen gas evolves at the anode.",
                "Aluminium metal is deposited at the cathode and oxygen gas is formed at the anode.",
                "Aluminium metal is deposited at the cathode and hydrogen gas is formed at the anode.",
                "Oxygen gas evolves at the cathode and hydrogen gas rises at the anode."
            ],
            answer: 1,
            why: "استخلاص الألومنيوم من البوكسيت بالتحليل الكهربى فى الكريوليت المنصهر: الألومنيوم بيتكوّن عند الكاثود والأكسجين عند الأنود (٢Al2O3 ← ٤Al + ٣O2)، مافيش هيدروجين لأن المصهور مافيهوش ماء.",
            scored: true
        },
        {
            n: 23,
            text: "(A), (B), (C) are three hydrocarbons: (A) is a gas and one of the components of oven gas with the smaller ratio in hot countries. (B) contains the same number of carbon atoms as (A) but its molecular formula has two atoms less. (C) is unsaturated and its molecular formula has two hydrogen atoms less than (B). Which of the following represents the products of complete hydrogenation in the presence of a catalyst for each of the above compounds?",
            options: [
                "Propane, propane, propane",
                "Butane, propane, propene",
                "Butane, cyclopropane, propyne",
                "Propane, propene, propyne"
            ],
            answer: 0,
            why: "(A) بروبان C3H8، (B) بروبين C3H6، (C) بروباين C3H4. الهدرجة الكاملة بتحوّل الروابط المزدوجة والثلاثية لروابط فردية، فالثلاثة كلهم بيتحولوا لبروبان C3H8.",
            scored: true
        },
        {
            n: 25,
            text: "A monobasic carboxylic acid (containing a number of carboxyl groups equal to the number of carbon atoms) is added to an alcohol and gives a compound with a freezing point of -110.5 C. Which of the following expresses the number of isomers of the resulting compound that have the same functional group?",
            options: [
                "0",
                "1",
                "2",
                "3"
            ],
            answer: 0,
            why: "نص السؤال فى الورقة الأصلى مش مكتمل (وصف الحمض والكحول مش واضح)، فمش ممكن نحدد الإستر المقصود. السؤال غير محسوب.",
            scored: false
        },
        {
            n: 28,
            text: "Three organic acids that do not contain a carboxyl group: (A) a weak solid acid with a characteristic odour at room temperature, (B) can be prepared by reacting benzene with a mineral acid by substitution, (C) is used as an antiseptic in the treatment of burns. Which of the following describes the above acids?",
            options: [
                "Acid (A) can be prepared from acid (B) by complete oxidation in the presence of a dehydrating agent.",
                "Acid (B) can be prepared from acid (A) by adding concentrated nitric acid in the presence of sulphuric acid.",
                "Acid (C) can be prepared from acid (B) by adding concentrated nitric acid and sulphuric acid.",
                "Acid (B) can be prepared from acid (A) by adding zinc and heating, then adding concentrated sulphuric acid."
            ],
            answer: 2,
            why: "(A) فينول (حمض كربوليك)، (B) حمض بنزين سلفونيك من تفاعل البنزين مع حمض الكبريتيك المركز، (C) حمض البيكريك. حمض البيكريك بيتحضر من حمض البنزين سلفونيك بالنترة بحمض نيتريك مركز فى وجود كبريتيك مركز، فالإجابة (C).",
            scored: true
        },
        {
            n: 29,
            text: "Which of the following compounds burns in an abundance of oxygen to produce 3 mol of water vapour and 3 mol of carbon dioxide?",
            options: [
                "Propane",
                "Cyclopropane",
                "Propanol",
                "Propanal"
            ],
            answer: 1,
            why: "٣ مول CO2 معناها ٣ ذرات كربون، و٣ مول ماء معناها ٦ ذرات هيدروجين، يعنى C3H6 = سيكلوبروبان. البروبان C3H8 بيدى ٤ مول ماء والبروبانول بيدى ٤ كمان.",
            scored: true
        },
        {
            n: 30,
            text: "Which of the following correctly describes the role of sodium hydroxide in the preparation of paraffins and the role of concentrated sulphuric acid in the preparation of olefins, respectively?",
            options: [
                "Removing water from alcohols in the preparation of olefins and acting as a flux in the preparation of paraffins.",
                "Removing the carboxylate group in the preparation of olefins and removing water in the preparation of paraffins.",
                "Removing the carboxylate group in the preparation of paraffins and removing water in the preparation of olefins.",
                "Absorbing water vapour in the preparation of paraffins and neutralizing acid vapours in the preparation of olefins."
            ],
            answer: 2,
            why: "البارافينات بتتحضر بالتقطير الجاف لملح الصوديوم مع الجيرى (الصودا) اللى بيشيل مجموعة الكربوكسيلات، والأوليفينات بتتحضر بنزع الماء من الكحولات بحمض الكبريتيك المركز.",
            scored: true
        },
        {
            n: 40,
            text: "Three organic compounds (A), (B) and (C) have the molecular formula C4H8O2. (A) reacts with sodium hydroxide on cold. (B) does not react with sodium hydroxide on cold. (C) undergoes esterification and produces the simplest alcohol. Which of the following is correct?",
            options: [
                "A: butyric acid, B: ethyl ethanoate",
                "C: methyl propanoate, B: methyl propanoate",
                "A: 2-methyl propanoic acid, C: ethyl ethanoate",
                "C: methyl propanoate, B: butanoic acid"
            ],
            answer: 0,
            why: "(A) بتتفاعل مع الصودا الكاوية على البارد فهى حمض كربوكسيلى (بيوتريك أو ٢-ميثيل بروبانويك)، (B) مش بتتفاعل فهى إستر (أسيتات الإيثيل)، (C) إستر بيتحلل لميثانول أبسط كحول فتبقى ميثيل بروبيونات. الاختيار الوحيد اللى مافيهوش غلط هو (a).",
            scored: true
        },
        {
            n: 43,
            text: "The general formula C4H10O represents three alcoholic isomers (A), (B) and (C). (A) contains two methyl groups, (B) contains three methyl groups, (C) contains one methyl group. Which of the following expresses the correct IUPAC name for the product of adding acidified potassium permanganate to each of (A), (B) and (C)?",
            options: [
                "(A) 2-butanone, (B) 2-methyl-2-propanoic, (C) no reaction",
                "(A) 2-methyl-2-propanoic, (B) no reaction, (C) 2-butanone",
                "(A) no reaction, (B) 2-methyl-2-propanoic, (C) 2-butanone",
                "(A) 2-methyl propanoic acid, (B) no reaction, (C) butanoic acid"
            ],
            answer: 3,
            why: "(A) فيها مجموعتى ميثيل = ٢-ميثيل-١-بروبانول (كحول أولى) فبتتأكسد لحمض ٢-ميثيل بروبانويك، (B) فيها ٣ مجموعات ميثيل = ٢-ميثيل-٢-بروبانول (كحول ثالثى) فمافيش أكسدة، (C) فيها مجموعة ميثيل واحدة = ١-بيوتانول فبتتأكسد لحمض البيوتانويك.",
            scored: true
        },
        {
            n: 44,
            text: "Which of the following alcohols oxidizes with acidified potassium dichromate, and when dehydrated with concentrated sulphuric acid at 180 C does not give 2-methyl-1-butene?",
            options: [
                "2,2-dimethyl-2-butanol",
                "2,2-dimethyl-1-propanol",
                "2-methyl-2-propanol",
                "2-methyl-1-butanol"
            ],
            answer: 1,
            why: "٢٫٢-ثنائى ميثيل-١-بروبانول كحول أولى فبيتأكسد بثنائى كرومات البوتاسيوم المحمضة، ونزع الماء منه بيدى ٢-ميثيل-٢-بيوتين مش ٢-ميثيل-١-بيوتين. الكحولين الثالثيين مش بيتأكسدوا، و٢-ميثيل-١-بيوتانول بيدى ٢-ميثيل-١-بيوتين.",
            scored: true
        },
        {
            n: 11,
            text: "From the following graphs of concentration against time for a reversible reaction: graph (X) shows the products' concentration ending higher than the reactants', and graph (Y) shows the two concentrations ending equal. Which of the following statements is correct?",
            options: [
                "Graph (X): Kc = 1, the backward reaction is the predominant.",
                "Graph (Y): Kc = 1, the forward reaction is the predominant.",
                "Graph (X): Kc > 1, the forward reaction is the predominant.",
                "Graph (Y): Kc > 1, the backward reaction is the predominant."
            ],
            answer: 2,
            why: "فى الرسم (X) تركيز النواتج استقر أعلى من تركيز المتفاعلات، فـ Kc أكبر من ١ والتفاعل الطردى هو السائد. أما (Y) فالتركيزين بيتساووا عند الاتزان فـ Kc = ١.",
            scored: true
        },
        {
            n: 26,
            text: "From the following diagram: organic acid (A) + NaOH gives salt (B); salt (B) undergoes process (C) to give (D) with the formula CnH2n+2O; complete oxidation of (D) gives (E) with the formula CnH2nO2. If you know that organic acid (A) causes muscle contraction when its level in the body increases, which of the following expresses the correct name for each of (D) and (E) and the name of process (C)?",
            options: [
                "D: propanol, E: propanoic acid, C: dry distillation",
                "D: ethanol, E: ethanoic acid, C: dehydration",
                "D: ethanol, E: ethanoic acid, C: dry distillation",
                "D: propanol, E: propanoic acid, C: dehydration"
            ],
            answer: 2,
            why: "الحمض العضوى اللى زيادته فى الجسم بتسبب تقلص العضلات هو حمض اللاكتيك، ومع الصودا الكاوية بيدى ملح الصوديوم (B). العملية (C) لازم تبدأ من الملح، فهى التقطير الجاف (مش نزع الماء اللى بيبدأ من كحول)، والناتج كحول إيثيلى (D) اللى أكسدته الكاملة بتديه حمض الإيثانويك (E).",
            scored: true
        },
        {
            n: 31,
            text: "Study the following compound: a benzene ring carrying a carboxyl group, a hydroxyl group and an ester linkage with glycine. Which of the following expresses the correct results when conducting the following experiments on this compound? (1) addition of sodium bicarbonate, (2) reduction with hydrogen then addition of iron III chloride solution, (3) hydrolysis in an acidic medium.",
            options: [
                "Effervescence occurs and a gas evolves that clouds lime water; the solution turns purple; benzoic acid is formed.",
                "No effervescence occurs; the solution turns purple; acetic acid is formed.",
                "No effervescence occurs; the colour does not change; glycine is formed.",
                "Effervescence occurs and a gas rises that clouds lime water; the solution turns purple; glycine is formed."
            ],
            answer: 3,
            why: "المركب فيه مجموعة كربوكسيل حرة فبيكوّن فوران مع بيكربونات الصوديوم وتتصاعد CO2 اللى بتعكّر ماء الجير، وفيه رابطة فينول بتدى اللون البنفسجى مع كلوريد الحديد الثالث، والتحلل المائى الحمضى للإستر بيفصل الحمض الفينولى وجليسين.",
            scored: true
        },
        {
            n: 39,
            text: "The following figure shows two galvanic cells: cell (1) has electrodes (A) and (B) with emf 0.90 V, and cell (2) has electrodes (C) and (B) with emf 1.11 V; the electrons flow from (A) to (B) in cell (1) and from (C) to (B) in cell (2). Which of the following is correct for the electrodes (A, B, C)?",
            options: [
                "(A) is the strongest reducing agent.",
                "(C) has the lowest oxidation potential.",
                "(B) is the least active electrode.",
                "(C) electrode mass increases."
            ],
            answer: 2,
            why: "الإلكترونات بتتحرك من (A) لـ (B) ومن (C) لـ (B)، يعنى (B) هو الكاثود فى الخليتين وده معناه إنه أقل الفلزات نشاطًا (أعلى جهد اختزال). ومن فرق الجهد: جهد B أعلى من A بـ ٠٫٩٠ وأعلى من C بـ ١٫١١، فـ C هو الأنشط وأقوى عامل مختزل وكتلته بتقل لأنه أنود.",
            scored: true
        },
    ],
    skipped: "السؤالين ٤٥ و٤٦ مقالى. والأسئلة ٨ و٢٥ نصها فى الورقة الأصلى مش مكتمل. والأسئلة ٤ و١٨ و٢٤ و٤١ و٤٢ منشورة ومعلّمة «غير محسوب»."
};
