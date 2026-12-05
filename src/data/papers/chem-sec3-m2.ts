import type { ModelPaper } from '../types';

export const images: Record<string, string> = {
};

export const paper: ModelPaper = {
    id: "chem-sec3-m2",
    title: "نموذج الوزارة ٢ — كيمياء",
    subject: "الكيمياء",
    year: "sec-3",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Chemistry_EN_3_Secondary_2.pdf",
    questions: [
        {
            n: 1,
            text: "Which of the following represents the correct order of ions of some elements according to their magnetic attraction?",
            options: [
                "Fe2+ > Ti4+ > Mn2+",
                "Mn2+ > Fe2+ > Ti4+",
                "Mn2+ > Ti4+ > Fe2+",
                "Ti4+ > Mn2+ > Fe2+"
            ],
            answer: 1,
            why: "الترتيب حسب الجذب المغناطيسى بعدد الإلكترونات الفردية: Mn2+ (٥) ثم Fe2+ (٤) ثم Ti4+ (صفر).",
            scored: true
        },
        {
            n: 2,
            text: "Which of the following represents the product of the chemical processes used to dress iron ore before reduction?",
            options: [
                "A decrease in the mass of the ore and a decrease in iron percentage.",
                "A decrease in the mass of the ore and increase volume of ore.",
                "A decrease in the percentage of impurities and a decrease in the percentage of iron.",
                "A decrease in the percentage of impurities and an increase in the percentage of iron."
            ],
            answer: 3,
            why: "تجهيز الخام (التكسير والتحميص والغسل) بيقلل نسبة الشوائب ويزود نسبة الحديد.",
            scored: true
        },
        {
            n: 3,
            text: "Which of the following expresses the reaction for preparing the reducing agent for iron ore in one of the furnaces?",
            options: [
                "Water vapor with coke",
                "Hydrogen gas with coke",
                "Carbon dioxide with methane",
                "Water vapor and carbon dioxide with methane"
            ],
            answer: 0,
            why: "بخار الماء مع فحم الكوك بيدى خليط CO + H2 اللى بيشتغل كعامل مختزل لخام الحديد فى فرن مدركس.",
            scored: true
        },
        {
            n: 4,
            text: "Which of the following represents the correct order of the processes required to obtain black oxide of iron from FeCl3?",
            options: [
                "Addition of alkaline solution - thermal decomposition - reduction",
                "Thermal decomposition - oxidation - addition of alkaline solution",
                "Addition of alkaline solution - reduction - thermal decomposition",
                "Thermal decomposition - reduction - addition of alkaline solution"
            ],
            answer: 0,
            why: "FeCl3 + محلول قلوى → Fe(OH)3، وبالتحلل الحرارى → Fe2O3، وبالاختزال الجزئى → Fe3O4 (الأكسيد الأسود). الترتيب: قلوى - تحلل حرارى - اختزال.",
            scored: true
        },
        {
            n: 5,
            text: "Which of the following represents the correct order of the processes performed on limonite ore to obtain steel?",
            options: [
                "Roasting - addition of carbon - reduction",
                "Reduction - addition of manganese - roasting",
                "Roasting - reduction - addition of carbon",
                "Purification of the ore - sintering - reduction"
            ],
            answer: 2,
            why: "الليمونيت: تحميص → اختزال → إضافة كربون للوصول للصلب.",
            scored: true
        },
        {
            n: 7,
            text: "Which of the following cannot be used to distinguish between a calcium carbonate precipitate and a silver phosphate precipitate?",
            options: [
                "The difference in the color of each precipitate",
                "Addition of water with dissolved carbon dioxide",
                "Addition of ammonium hydroxide solution (NH4OH)",
                "Addition of acidified KMnO4 solution to each of them"
            ],
            answer: 3,
            why: "اللون مختلف (كربونات كالسيوم أبيض وفوسفات فضة أصفر)، وماء + CO2 بيذيب الكربونات، وNH4OH بيذيب فوسفات الفضة. إنما KMnO4 المحمض مش بيفرّق بينهم.",
            scored: true
        },
        {
            n: 8,
            text: "A mixture of hydrogen sulphide and sulphur dioxide gases is released from a factory. -Which of the following solutions can be used, to get rid of these gases separately?",
            options: [
                "Sodium chloride solution followed by lead (II) acetate",
                "Hydrochloric acid followed by acidified potassium permanganate",
                "Lead (II) nitrate solution followed by copper sulphate solution",
                "Lead (II) acetate solution followed by acidified potassium"
            ],
            answer: 3,
            why: "H2S بيترسب مع أسيتات الرصاص (PbS)، وSO2 بيتأكسد ويتلون مع برمنجنات البوتاسيوم المحمضة.",
            scored: true
        },
        {
            n: 12,
            text: "Hydrocyanic acid solution is in equilibrium according to the following equation: HCN (aq) + H2O(l) ⇌ H3O + (aq) + CN- (aq) -Which of the following occurs when a few drops of HCl are added to this solution?",
            options: [
                "The degree of acid dissociation increases.",
                "The concentration of the CN- ion increases.",
                "The degree of acid dissociation decreases.",
                "The equilibrium state is unaffected."
            ],
            answer: 2,
            why: "إضافة HCl بتزود [H3O+] فيزحزح الاتزان ناحية HCN، فدرجة التأين تقل.",
            scored: true
        },
        {
            n: 13,
            text: "From the following equilibrium reaction: 2X2(g) + Y2(g) ⇌ 2X2Y(g) + heat. Which of the following is correct regarding its effect on this reaction?",
            options: [
                "Adding (X2) increases the concentration of the products and increases the Amount of energy released.",
                "Adding (Y2) increases the concentration of the products and increases the Amount of energy absorbed.",
                "Withdrawing heat from the reaction increases the value of the equilibrium constant",
                "Increasing the heat in the reaction decreases the value of the equilibrium constant"
            ],
            answer: 0,
            why: "إضافة X2 بتزحزح الاتزان ناحية النواتج وبتزيد الحرارة المنطلقة (أ صح). لكن سحب الحرارة بيزح الاتزان ناحية النواتج فبيزيد ثابت الاتزان (ج صح)، وزيادة الحرارة بتقلل ثابت الاتزان (د صح). السؤال فيه أكتر من اختيار صحيح فمش محسوب.",
            scored: false
        },
        {
            n: 14,
            text: "Which of the following reactions is the fastest?",
            options: [
                "A 10 g magnesium ribbon with 25 mL of 0.2 M H2SO4 at room temperature.",
                "A 5 g magnesium ribbon with 50 mL of 0.1 M H2SO4 at 35°C.",
                "A 10 g magnesium powder with 50 mL of 0.1 M H2SO4 at room temperature.",
                "A 5 g magnesium powder with 25 mL of 0.2 M H2SO4 at 35°C."
            ],
            answer: 3,
            why: "أسرع تفاعل: مسحوق (مساحة سطح أكبر) + أعلى تركيز (0.2 M) + أعلى درجة حرارة (35°م).",
            scored: true
        },
        {
            n: 15,
            text: "Solution (X) has a hydrogen ion concentration [H⁺] of 1.0 x 10⁻⁹ M at 25°C. -Which of the following represents solution X?",
            options: [
                "A solution of a base, pOH has a value of 9.",
                "A solution of an acid, pOH has a value of 5.",
                "A solution of a base, pH has a value of 9.",
                "A solution of an acid, pH has a value of 5."
            ],
            answer: 2,
            why: "[H+] = 10⁻⁹ يعنى pH = 9 وpOH = 5، فالمحلول قاعدى.",
            scored: true
        },
        {
            n: 17,
            text: "A galvanic cell is formed from electrodes (X) and (Y). Electrons transfer toward electrode Y during operation. Which of the following is correct?",
            options: [
                "Reduction potential of (X) is less than the reduction potential of (Y)",
                "Oxidation potential of (X) is less than the oxidation potential of (Y)",
                "Electrode (X) is the positive electrode of the cell.",
                "Anions flow across the bridge towards electrode (Y)"
            ],
            answer: 0,
            why: "الإلكترونات بتتجه للكاثود Y، يعنى Y هو القطب الموجب وجهد اختزاله أعلى من X.",
            scored: true
        },
        {
            n: 18,
            text: "The standard potentials of electrodes (X) and (Y) are as follows: X(s) + 2H+(1M) → X2+(aq) + H2(g), E° = +0.76 V; Y(s) → Y3+(aq) + 3e-, E° = +1.66 V. Which of the following is correct for an electrochemical cell formed from (X) and (Y)?",
            options: [
                "The anode is X and the emf value is +0.9 V",
                "The anode is Y and the emf value is +0.9 V",
                "The anode is X and the emf value is +2.42 V",
                "The anode is Y and the emf value is +2.42 V"
            ],
            answer: 1,
            why: "X جهد أكسدته +0.76 وY +1.66، فـY هو الأنود، وemf = 1.66 − 0.76 = +0.90 فولت.",
            scored: true
        },
        {
            n: 22,
            text: "Which of the following is correct during the discharge of a lithium ion cell?",
            options: [
                "Lithium ions move from positive electrode to negative electrode.",
                "Electrons move from positive electrode to negative electrode.",
                "Lithium ions move to the negative electrode.",
                "Lithium ions move to the positive electrode."
            ],
            answer: 3,
            why: "أثناء تفريغ خلية أيون الليثيوم، أيونات Li+ بتنتقل للقطب الموجب.",
            scored: true
        },
        {
            n: 26,
            text: "Which of the following is the IUPAC name of the alcohol produced by the alkaline hydrolysis of 2-bromo-3-methylbutane?",
            options: [
                "2-Methyl-1-butanol",
                "3-Methyl-1-butanol",
                "2-Methyl-2-butanol",
                "3-Methyl-2-butanol"
            ],
            answer: 3,
            why: "التحلل القلوى لـ2-برومو-3-ميثيل بيوتان بيدى 3-ميثيل-2-بيوتانول.",
            scored: true
        },
        {
            n: 28,
            text: "Which of the following represents the correct order of the processes required to obtain the simplest aromatic carboxylic acid from the simplest aliphatic hydrocarbon?",
            options: [
                "Halogenation – Alkaline hydrolysis – Complete oxidation.",
                "Strong heating and rapid cooling – Polymerization – Alkylation – Nitration.",
                "Strong heating and rapid cooling – Polymerization – Alkylation – Oxidation.",
                "Halogenation – Alkaline hydrolysis – Complete oxidation."
            ],
            answer: 2,
            why: "ميثان → تسخين شديد وتبريد سريع → إيثاين → بلمرة (ثلاثية) → بنزين → ألكلة → أكسدة → حمض البنزويك.",
            scored: true
        },
        {
            n: 30,
            text: "Which of the following is the correct order of processes required to obtain 1,2-dimethylcyclohexane from a compound with the molecular formula C6H6O?",
            options: [
                "Neutralization - Fractional distillation - Catalytic reforming - Reduction",
                "Heating with zinc - Alkylation – Fridle Crafts reaction - Oxidation",
                "Neutralization - Alkylation - Dehydration – Fridle Crafts reaction",
                "Heating with zinc - Alkylation – Fridle Crafts reaction - Hydrogenation"
            ],
            answer: 3,
            why: "فينول → تسخين مع الزنك → بنزين → ألكلة → تفاعل فريدل كرافتس → هدرجة → 1,2-ثنائى ميثيل حلزونى الهكسان.",
            scored: true
        },
        {
            n: 31,
            text: "Which of the following pairs of compounds can be used to produce a polymer (in only three chemical processes) used in the manufacture of arteries and heart valves?",
            options: [
                "Ethylene and para methyl toluene",
                "Ethylene glycol and Terphthalic acid",
                "Ethanol and para methyl toluene",
                "Acetylene and ethanol"
            ],
            answer: 1,
            why: "بوليمر الصمامات والشرايين هو البولى إستر من إيثيلين جليكول وحمض التيريفثاليك.",
            scored: true
        },
        {
            n: 32,
            text: "Compound (A): an organic acid that reacts with oxygenated mineral acids and does not react with halogenated acids. Compound (B): an organic compound CnH2nO that is oxidized to an acid used in the manufacture of insecticides and perfumes. Which of the following describes the use of the compound resulting from the reaction of (A) and (B) in an acidic or basic medium?",
            options: [
                "Explosives manufacturing",
                "Electrical equipment",
                "Disinfectant manufacturing",
                "Heart valve manufacturing"
            ],
            answer: 2,
            why: "مفيش معطيات كافية لتحديد ناتج تفاعل (A) و(B) بدقة من الاختيارات، فالسؤال غير محسوب.",
            scored: false
        },
        {
            n: 34,
            text: "Coke plays a role in extracting zinc from its ores according to the equation 2ZnO + C → 2Zn + CO. Which of the following materials plays the same role as coke in extracting iron?",
            options: [
                "A mixture of (CO + H2)",
                "Methane gas",
                "Coke",
                "A mixture of (CO2 + H2O)"
            ],
            answer: 0,
            why: "فحم الكوك بيعمل كعامل مختزل، واللى بيلعب نفس الدور فى استخلاص الحديد هو خليط CO + H2.",
            scored: true
        },
        {
            n: 39,
            text: "In the following spontaneous reaction: Ni(s) + CuCl2(aq) → Cu(s) + NiCl2(aq). Which of the following is correct?",
            options: [
                "Copper ion is a strong reducing agent.",
                "Solutions of copper salts can be stored in nickel containers.",
                "Solutions of nickel salts can be stored in a copper container.",
                "Chloride ion is a strong oxidizing agent."
            ],
            answer: 2,
            why: "التفاعل تلقائى يعنى النيكل أنشط من النحاس، فمحاليل أملاح النيكل تنفع تتخزن فى وعاء نحاسى.",
            scored: true
        },
        {
            n: 42,
            text: "Which of the following represents the correct order of processes required to obtain a saturated hydrocarbon from an alcohol that is not oxidized by normal oxidizing agents?",
            options: [
                "Dehydration of ethanol at 180°C followed by hydrogenation",
                "Dehydration of 1-propanol with sulphuric acid at 180°C",
                "Dehydration of 2-methyl-2-propanol followed by hydrogenation",
                "Dehydration of 2-propanol with sulphuric acid at 180°C"
            ],
            answer: 2,
            why: "الكحول اللى مش بيتأكسد بعوامل الأكسدة العادية هو كحول ثالثى: نزع ماء ثم هدرجة بيدّى ألكان مشبع.",
            scored: true
        }
    ],
    skipped: "الأسئلة اللي فيها رسومات أو جداول أو نص ناقص (١٠، ١١، ١٩، ٢٥، ٣٧، ٣٨، ٤١، ٤٣ وغيرها) مش منشورة لحد ما تراجع على صفحة الـPDF. والسؤال ٣٢ منشور ومعلّم «غير محسوب»."
};
