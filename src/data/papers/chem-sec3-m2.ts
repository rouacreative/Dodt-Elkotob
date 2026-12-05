import type { ModelPaper } from '../types';

export const images: Record<string, string> = {
};

export const paper: ModelPaper = {
    id: "chem-sec3-m2",
    title: "نموذج الوزارة ٢ — كيمياء (إنجليزي)",
    subject: "الكيمياء",
    year: "sec-3",
    kind: "ministry",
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
        },
        {
            n: 6,
            text: "Which of the following pairs of salts can be distinguished by using hydrochloric acid?",
            options: [
                "Na3PO4 and Na2SO3",
                "NaBr and NaCl",
                "NaNO3 and NaI",
                "Na2CO3 and NaHCO3"
            ],
            answer: 0,
            why: "حمض الهيدروكلوريك بيفاعل مع كبريتيت الصوديوم ويطلّع غاز ثانى أكسيد الكبريت بريحته النفاذة، لكنه مابيديش غاز مع الفوسفات، فبيفرّق بينهم. باقى الأزواج الاتنين فيهم بيدوا نفس النتيجة (غاز أو أكسيد نيتريك) فمش بيتفرقوا بالحمض.",
            scored: true
        },
        {
            n: 9,
            text: "Salt solution (X) reacted with silver nitrate solution forming a white precipitate, and with ammonium carbonate solution forming a white precipitate. Which of the following represents salt (X)?",
            options: [
                "Calcium chloride",
                "Calcium phosphate",
                "Sodium chloride",
                "Lead (II) nitrate"
            ],
            answer: 0,
            why: "كلوريد الكالسيوم بيدى مع نترات الفضة راسب أبيض من كلوريد الفضة، ومع كربونات الأمونيوم راسب أبيض من كربونات الكالسيوم. فوسفات الكالسيوم مش بيذوب أصلًا، وكلوريد الصوديوم مابيديش راسب مع الكربونات، ونترات الرصاص مابيديش راسب مع نترات الفضة.",
            scored: true
        },
        {
            n: 10,
            text: "From the experiment shown in the figure: a solution containing Al3+, Fe3+ and Cl- is treated with excess sodium hydroxide, giving a precipitate and a solution in test tube (B). Which of the following represents some of the contents of test tube (B)?",
            options: [
                "Al3+(aq), Na+(aq), AlO2-(aq), Cl-(aq)",
                "Al(OH)3(s), Fe3+(aq), AlO2-(aq), Cl-(aq)",
                "Fe(OH)3(s), Fe3+(aq), Al3+(aq), AlO2-(aq)",
                "Fe(OH)3(s), Na+(aq), AlO2-(aq), Cl-(aq)"
            ],
            answer: 3,
            why: "مع زيادة هيدروكسيد الصوديوم: هيدروكسيد الحديد الثالث بيفضل راسب بنى محمر، وهيدروكسيد الألومنيوم بيذوب فى الزيادة ويكوّن أيون ألومينات AlO2-، وفى المحلول كمان أيونات الصوديوم والكلوريد.",
            scored: true
        },
        {
            n: 11,
            text: "Which of the following equations represents a process where the rate of the forward reaction is equal to the rate of the backward reaction?",
            options: [
                "AgNO3(aq) + NaCl(aq) = AgCl(s) + NaNO3(aq)",
                "HCl(aq) + H2O(l) = H3O+(aq) + Cl-(aq)",
                "N2(g) + 3H2(g) = 2NH3(g) in an open vessel",
                "CH3COOH(aq) + H2O(l) = CH3COO-(aq) + H3O+(aq)"
            ],
            answer: 3,
            why: "الاتزان بيتحقق فى تفاعل انعكاسى معدل التفاعل الطردى فيه بيساوى العكسى. حمض الإيثانويك ضعيف وبيتأين تأينًا جزئيًا انعكاسيًا فبيوصل لاتزان، أما الترسيب فبيكتمل، وحمض الهيدروكلوريك قوى بيتأين كليًا، والتفاعل فى وعاء مفتوح بيطير منه النشادر فمش بيتزن.",
            scored: true
        },
        {
            n: 16,
            text: "In the following equilibrium reaction: 2NO2(g) = N2(g) + 2O2(g). The total pressure at equilibrium is 3.2 atm, the partial pressure of NO2 is 2 atm, and the partial pressure of O2 is 1 atm. Which of the following represents the value of Kp for the reaction?",
            options: [
                "0.1",
                "0.2",
                "0.05",
                "5"
            ],
            answer: 2,
            why: "ضغط N2 = ٣٫٢ − (٢ + ١) = ٠٫٢ ضغط جوى. وKp = (pN2 × pO2²) ÷ pNO2² = (٠٫٢ × ١) ÷ ٤ = ٠٫٠٥.",
            scored: true
        },
        {
            n: 19,
            text: "An electric current is passed through a copper (II) nitrate solution using a pure copper electrode connected to the positive pole of the battery and an iron electrode connected to the negative pole. Which of the following is true when the electric current is passed?",
            options: [
                "The concentration of nitrate ions in the solution increases while the concentration of copper ions remains constant.",
                "Copper ions are reduced at the cathode, and the solution remains electrically neutral.",
                "The concentration of copper ions increases while the concentration of nitrate ions in the solution decreases.",
                "The copper at the anode is oxidized, and the total charge of the solution becomes positive."
            ],
            answer: 1,
            why: "الأنود نحاس بيسيح ويتأكسد Cu → Cu2+ + 2e، وعند الكاثود أيونات النحاس بتختزل وتترسب، فتركيز أيونات النحاس ثابت تقريبًا وتركيز النترات ثابت، والمحلول بيفضل متعادل كهربيًا.",
            scored: true
        },
        {
            n: 20,
            text: "Three electrolytic cells are connected in series, each containing inert electrodes and the following electrolytes: molten Al2O3, molten Mg3N2 and molten NaCl. Which of the following represents the ratio between the volumes of the gases emitted from these cells (oxygen : nitrogen : chlorine)?",
            options: [
                "2 : 3 : 1",
                "0.166 : 0.250 : 0.330",
                "1 : 2 : 3",
                "0.250 : 0.166 : 0.500"
            ],
            answer: 3,
            why: "الخلايا على التوالى فكمية الكهرباء واحدة. عدد مولات الغاز = Q ÷ (nF): الأكسجين ٤ إلكترونات للمول، النيتروجين ٦، الكلور ٢. فالنسبة ١/٤ : ١/٦ : ١/٢ = ٠٫٢٥٠ : ٠٫١٦٦ : ٠٫٥٠٠.",
            scored: true
        },
        {
            n: 21,
            text: "The following reaction occurs in a galvanic half-cell: X(n+) + ne- = X. Which of the following represents element (X) and the use of this cell?",
            options: [
                "Hg, ear phones",
                "Pb, medical devices",
                "H2, drinking water for astronauts",
                "O2, spacecraft"
            ],
            answer: 2,
            why: "صف H2 (خلية الوقود) مشهور بأنه بيدى ماء صالح للشرب لرواد الفضاء، لكن صف الزئبق كمان ممكن يتحلّى على سماعات الأذن، ففيه أكتر من احتمال صح والسؤال غير محسوب.",
            scored: false
        },
        {
            n: 27,
            text: "Two compounds (X, Y) have the following formulas: X is C2H5C(CH3)=CH2 and Y is CH3CH=C(CH3)2. Which of the following is the IUPAC name for the compounds formed by the addition of hydrogen bromide to compounds X and Y?",
            options: [
                "2-bromo-2-methyl pentane and 2-bromo-2-methyl butane",
                "2-bromo-2-methyl pentane and 2-bromo-3-methyl pentane",
                "2-bromo-4-methyl butane and 1-bromo-3-methyl butane",
                "2-bromo-3-methyl butane and 2-bromo-2-methyl butane"
            ],
            answer: 0,
            why: "الإضافة بتمشى على قاعدة ماركونيكوف (الهيدروجين على الكربون اللى عليه هيدروجين أكتر): X (٢-ميثيل-١-بنتين) بيدى ٢-برومو-٢-ميثيل بنتان، وY (٢-ميثيل-٢-بيوتين) بيدى ٢-برومو-٢-ميثيل بيوتان.",
            scored: true
        },
        {
            n: 33,
            text: "All of the following are intermetallic compounds except:",
            options: [
                "Cementite",
                "Brass",
                "Duralumin",
                "Lead and gold"
            ],
            answer: 3,
            why: "السمنتيت والبراس والدورالومين مركبات بين فلزية (سبائك)، أما الرصاص والذهب فمابيتسبكوش مع بعض ومابيكوّنوش مركب بين فلزى.",
            scored: true
        },
        {
            n: 35,
            text: "44.8 g of potassium hydroxide was dissolved in water to make 500 mL of solution. 10 mL of this solution was titrated using 0.2 M sulphuric acid. Which of the following represents the volume of the consumed acid? [K=39, H=1, O=16]",
            options: [
                "8 mL",
                "40 mL",
                "180 mL",
                "160 mL"
            ],
            answer: 1,
            why: "كتلة المول KOH = ٥٦ جم، فعدد المولات = ٤٤٫٨ ÷ ٥٦ = ٠٫٨ مول فى ٥٠٠ مل أى ١٫٦ مولر. فى ١٠ مل فيه ٠٫٠١٦ مول KOH، و2KOH + H2SO4 يعنى عدد مولات الحمض ٠٫٠٠٨، والحجم = ٠٫٠٠٨ ÷ ٠٫٢ = ٠٫٠٤ لتر = ٤٠ مل.",
            scored: true
        },
        {
            n: 36,
            text: "1.437 g of ZnSO4.xH2O was dissolved in water, and then barium chloride solution was added, and 1.165 g of barium sulphate precipitated. Which of the following represents the molecular formula of hydrated zinc sulphate? [Zn=65.4, Ba=137.3, S=32, O=16]",
            options: [
                "ZnSO4.5H2O",
                "ZnSO4.6H2O",
                "ZnSO4.7H2O",
                "ZnSO4.8H2O"
            ],
            answer: 2,
            why: "كتلة مول BaSO4 = ٢٣٣٫٣ جم، فعدد المولات = ١٫١٦٥ ÷ ٢٣٣٫٣ = ٠٫٠٠٥ مول = عدد مولات الملح المتهدرت. كتلة المول = ١٫٤٣٧ ÷ ٠٫٠٠٥ = ٢٨٧٫٤ جم، وZnSO4 = ١٦١٫٤، فالماء = ١٢٦ جم = ٧ مولات، أى ZnSO4.7H2O.",
            scored: true
        },
        {
            n: 23,
            text: "The following are general formulas for halogenated derivatives of some hydrocarbons and the uses of one of their isomers. All of the following are true regarding the type of halogenated derivative and the use of one of its isomers except: a) CnHnCl2n+1 - Saturated: was used as an anesthetic. b) CnHn+1Cln+1 - Saturated: used in dry cleaning. c) CnHn+1Cln-1 - Unsaturated: used in carpet manufacturing. d) CnHn-1Cl - Unsaturated: used in the preparation of phenol.",
            options: [
                "a",
                "b",
                "c",
                "d"
            ],
            answer: 1,
            why: "كلوروفورم CHCl3 (n=1) مشبع وكان يستخدم مخدرًا ✓، وكلوريد الفينيل C2H3Cl غير مشبع ويدخل في صناعة السجاد (PVC) ✓، وكلوروبنزين C6H5Cl غير مشبع ويستخدم في تحضير الفينول ✓. أما مذيب التنظيف الجاف فهو رباعي كلورو الإيثيلين C2Cl4 وهو غير مشبع، فالاختيار (b) هو الخاطئ.",
            scored: true
        },
        {
            n: 24,
            text: "All of the following are true regarding the chemical formula and name according to the IUPAC system except: a) (CH3)3CC(CH3)3 - 2,2,3,3-tetramethyl butane. b) (CH3)2C=C(CH3)2 - 3,2-dimethyl-2-butene. c) (CH3)3CC(C2H5)3 - 3,3-diethyl-2,2-dimethyl pentane. d) (CH3)3CCH2C2H - 4,4-dimethyl-2-butene.",
            options: [
                "a",
                "b",
                "c",
                "d"
            ],
            answer: 1,
            why: "المركب (CH3)2C=C(CH3)2 اسمه الصحيح 2,3-dimethyl-2-butene وليس 3,2- (قاعدة أقل مجموع ترقيم)، لكن الاختيار (d) كما طُبع في الورقة صيغته ناقصة واسمه أيضًا غير صحيح، فالسؤال به أكثر من خلل مطبعي ولذلك غير محسوب.",
            scored: false
        },
        {
            n: 25,
            text: "Which of the following represents the number of alkene isomers containing an ethyl group and with the molecular formula C5H10?",
            options: [
                "6",
                "5",
                "4",
                "3"
            ],
            answer: 3,
            why: "ألكينات C5H10 التي تحتوي مجموعة إيثيل: 1-بنتين CH2=CHCH2CH2CH3 و2-بنتين CH3CH=CHCH2CH3 و2-ميثيل-1-بيوتين CH2=C(CH3)CH2CH3، أي ٣ متماكبات.",
            scored: true
        },
        {
            n: 29,
            text: "Which of the following processes is correct for obtaining a compound with the formula CnHnO from the compound C7H6O2?",
            options: [
                "Basic hydrolysis",
                "Dehydration",
                "Acid hydrolysis",
                "Neutralization"
            ],
            answer: 2,
            why: "C7H6O2 هو فورمات الفينيل (إستر الفينول مع حمض الفورميك)، والتحلل المائي الحمضي يعطي الفينول C6H6O (الصيغة CnHnO حيث n=6) وحمض الفورميك، بينما التحلل القلوي يعطي ملح الفينوكسيد وليس الفينول نفسه.",
            scored: true
        },
        {
            n: 37,
            text: "From the opposite figure, every 50 mL of solution contains 2 x 10-4 mol of solute. Which of the following represents the value of Ksp for Mg(OH)2 salt?",
            options: [
                "4 x 10-6",
                "2.5 x 10-7",
                "1.6 x 10-8",
                "8 x 10-5"
            ],
            answer: 1,
            why: "الذوبانية s = ٢×١٠⁻⁴ ÷ ٠٫٠٥ = ٤×١٠⁻³ مول/لتر. Mg(OH)2 يعطي Mg2+ + 2OH- فـ Ksp = 4s³ = ٤×(٤×١٠⁻³)³ = ٢٫٥٦×١٠⁻⁷ ≈ ٢٫٥×١٠⁻⁷.",
            scored: true
        },
        {
            n: 38,
            text: "From the electrolytic cells shown (cell 1: electrodes A and C, emf = 1.2 V; cell 2: electrodes C and B, emf = 0.8 V): Which of the following represents a cell consisting of two electrodes: (B) as anode and (A) as cathode?",
            options: [
                "A spontaneous reaction occurs, emf = +2 V",
                "A non-spontaneous reaction occurs, emf = -1.2 V",
                "A non-spontaneous reaction occurs, emf = -2 V",
                "A spontaneous reaction occurs, emf = +1.2 V"
            ],
            answer: 0,
            why: "من اتجاه الأسهم وهجرة أيونات الجسر الملحي: C أنود أمام A (١٫٢ فولت) وB أنود أمام C (٠٫٨ فولت)، فالنشاط B > C > A. خلية B أنود وA كاثود تلقائية وجهدها ١٫٢ + ٠٫٨ = +٢ فولت.",
            scored: true
        },
        {
            n: 40,
            text: "All of the following can be used to distinguish between ethyl alcohol and phenol except:",
            options: [
                "Bromine water",
                "Sodium",
                "FeCl3 solution",
                "Acidified potassium permanganate"
            ],
            answer: 1,
            why: "الصوديوم يتفاعل مع الاثنين (إيثوكسيد صوديوم وفينوكسيد صوديوم مع تصاعد H2) فلا يميز بينهما. أما ماء البروم فيعطي راسبًا أبيض مع الفينول، وFeCl3 يعطي لونًا بنفسجيًا مع الفينول، وKMnO4 المحمض يتأكسد به الإيثانول ويختفي لونه.",
            scored: true
        },
        {
            n: 41,
            text: "Three hydrocarbon derivatives: Compound (1) reacts with dilute hydrochloric acid and does not react with sodium hydroxide solution. Compound (2) reacts with both compound (1) and sodium hydroxide solution under suitable conditions. Compound (3) reacts with sodium hydroxide solution and does not react with hydrochloric acid. All of the following are true except:",
            options: [
                "The general formula of compound (1) is CnH2n+2O",
                "The general formula of compound (2) is CnH2nO2",
                "Iron (III) chloride is used for detect the third compound",
                "The third compound is prepared by oxidizing the first compound"
            ],
            answer: 3,
            why: "(1) كحول CnH2n+2O يتفاعل مع الأحماض الهلجنة ولا يتفاعل مع NaOH ✓، (2) حمض كربوكسيلي CnH2nO2 يتفاعل مع الكحول (أسترة) ومع NaOH ✓، (3) فينول يتفاعل مع NaOH ولا يتفاعل مع HCl ويُكشف بـ FeCl3 ✓. والفينول يُحضَّر بأكسدة الكيومين (أيزوبروبيل بنزين) وليس بأكسدة الكحول، فالعبارة (d) هي الخاطئة.",
            scored: true
        },
        {
            n: 43,
            text: "From the following diagram: a hydrocarbon (X) that contains two hydrogen atoms undergoes catalytic hydration to give (Y) with formula CnH2nO, then H2 over a catalyst gives (Z) with formula CnH2n+2O, then dehydration gives (W). Which of the following is true for compounds (W, Z, Y, X)?",
            options: [
                "Compound (X) reacts by addition in one step.",
                "Compound (Y) is propanal.",
                "Compound (Z) is a primary alcohol.",
                "Compound (W) reacts with sodium metal."
            ],
            answer: 2,
            why: "X أسيتيلين (هيدروكربون به ذرتا هيدروجين فقط)، إماهته الحفزية تعطي أسيتالدهيد Y (C2H4O)، وهدرجته تعطي الإيثانول Z وهو كحول أولي ✓، وتجفيفه يعطي الإيثيلين W الذي لا يتفاعل مع الصوديوم. والأسيتيلين يتفاعل بالإضافة على خطوتين وليس خطوة واحدة.",
            scored: true
        },
        {
            n: 44,
            text: "A carboxylic acid with the formula C3H6O3 undergoes the following reactions: Reaction (1) reacts as an acid with methanol. Reaction (2) reacts as an alcohol with acetic acid. Which of the following represents the products of reactions (1) and (2) respectively?",
            options: [
                "CH3CH(OCOCH3)COOH and CH3CH(OH)COOCH3",
                "CH3CH(OH)COOCH3 and CH3CH(OCOCH3)COOH",
                "CH3COOCH3 and CH3CH(OH)COOH",
                "CH3CH(OH)COOCH3 and CH3COOCH3"
            ],
            answer: 1,
            why: "C3H6O3 هو حمض اللاكتيك CH3CH(OH)COOH. كحمض مع الميثانول يتأستر مجموعته الكربوكسيلية فيعطي CH3CH(OH)COOCH3، وككحول مع حمض الأسيتيك تتأستر مجموعته الهيدروكسيلية فيعطي CH3CH(OCOCH3)COOH.",
            scored: true
        },
    ],
    skipped: "السؤالان ٤٥ و٤٦ في الورقة مقاليان (تفاعلات ومعادلات وأسماء مركبات) وليسا اختيارًا من متعدد فلم يُنشرا. والأسئلة ٢١ و٢٤ و٣٢ منشورة ومعلّمة «غير محسوب» لوجود أكثر من قراءة أو خلل مطبعي في الورقة."
};
