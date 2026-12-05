import type { ModelPaper } from '../types';

export const images: Record<string, string> = {};

export const paper: ModelPaper = {
    id: "bio-sec3-m1",
    title: "نموذج الوزارة ١ — أحياء (إنجليزي)",
    subject: "الأحياء",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_EN_3_Secondary_1.pdf",
    note: "الورقة الرسمية كما هي بالترتيب الإنجليزي: أولاً ٣٢ سؤال اختيار من متعدد بدرجة لكل سؤال، ثانياً ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمنا لأنهما ليسا اختيارًا من متعدد. الورقة مش مكتوب فيها الزمن، فمفيش مؤقت. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة.",
    skipped: "السؤالان ٤٥ و٤٦ مقاليان فمش اختيار من متعدد. والأسئلة ١ و٢ و٥ و٦ و٨ و١٣ و١٦ و٢١ و٣٠ و٣٨ و٤٣ منشورة ومعلّمة «غير محسوب»: ٢ و٥ و١٦ و٣٨ و٤٣ معتمدين على أشكال مش منشورة مع الأسئلة، و٦ و١٣ و٢١ كمان أشكال وتسميات مش مقروءة بدقة من الملف، و١ و٨ و٣٠ فيهم أكتر من قراءة محتملة للإجابة. باقي ٣٣ سؤال إجابتهم محسوبة.",
    questions: [
        {
            n: 1,
            text: "Which one of the following bones HAS NO cavity (depression) into which the head of another bone fits?",
            options: [
                "Ulna",
                "Radius",
                "Scapula",
                "Pelvis"
            ],
            answer: null,
            why: "السؤال بيسأل عن عظمة من غير تجويف يستقر فيه رأس عظمة تانية، والاختيارات كلها (الزند والكعبرة واللوح والحوض) ليها اختلاف في وصف التجويف بين ثلمة وحفرة، ومش عارفين نحدد القراءة المقصودة من غير مراجعة الكتاب، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 2,
            text: "The opposite figure represents the elbow joint. Which structures shown in the figure are characterized by a degree of elasticity and ability to increase in length?",
            options: [
                "Structure 2",
                "Structure 4",
                "Structure 5",
                "Structure 3"
            ],
            answer: -1,
            why: "السؤال معتمد على قراءة شكل مش منشور مع الأسئلة، فمش ممكن الطالب يجيب عليه من النص وحده، وده سبب إنه مش محسوب في الدرجة. التركيب رقم (٤) في الشكل هو العضلة، والعضلة هي اللي بتتميز بدرجة من المرونة والقدرة على الاستطالة (الانقباض والاستطالة)، أما (١) و(٢) فمحفظة المفصل والأربطة و(٣) عظمة الساعد.",
            marks: 1,
            scored: false
        },
        {
            n: 3,
            text: "Which of the following is NOT correct about total movement?",
            options: [
                "Helps living organism to look for its food",
                "Performed by all living organisms",
                "Helps living organism to escape from dangers",
                "Performed by some unicellular organisms"
            ],
            answer: 1,
            why: "الحركة الكلية مش بتيقوم بيها كل الكائنات الحية؛ فيه كائنات ثابتة زي النباتات مش بتتحرك من مكانها، فالعبارة (ب) هي الغلط.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "In skeletal muscles, nuclei are normally found:",
            options: [
                "In the center of the muscle fiber",
                "In the middle of the sarcomere",
                "Close to sarcolemma",
                "Adjacent to myosin filaments"
            ],
            answer: 2,
            why: "الليفة العضلية الهيكلية متعددة الأنوية وأنويتها بتقع ملاصقة للغلاف العضلي (السركوليما) تحت سطح الليفة، مش في النص زي العضلة الملساء.",
            marks: 1,
            scored: true
        },
        {
            n: 5,
            text: "The diagram illustrates the effects of X and Y hormones on biological processes. From the diagram, we conclude that:",
            options: [
                "Both X and Y are activators",
                "Both X and Y are inhibitors",
                "X is an inhibitor, Y is an activator",
                "X is an activator, Y is an inhibitor"
            ],
            answer: -1,
            why: "السؤال معتمد على قراءة شكل مش منشور مع الأسئلة، فمش ممكن الطالب يجيب عليه من النص وحده، وده سبب إنه مش محسوب في الدرجة. في الرسم نشاط الهرمون X بيقل كلما زاد معدل العملية الحيوية (علاقة عكسية = مثبط)، والهرمون Y بيزيد مع زيادة النشاط (علاقة طردية = منشط). الاختيار (ج).",
            marks: 1,
            scored: false
        },
        {
            n: 6,
            text: "From the diagram of endocrine glands X and Y: which of the following is true about them?",
            options: [
                "X hormones affect the liver, and Y hormones affect the exocrine part of gland X.",
                "X hormones affect the liver, and Y hormones affect the endocrine part of gland X.",
                "X and Y hormones affect endocrine glands.",
                "X and Y hormones affect exocrine glands."
            ],
            answer: null,
            why: "تسميات الغدتين (X) و(Y) في الشكل صغيرة ومش واضحة بما يكفي لتحديد الغدة المقصودة بدقة، فالسؤال غير محسوب لحد ما يراجع على الصفحة الأصلية.",
            marks: 1,
            scored: false
        },
        {
            n: 7,
            text: "When urine concentration decreases in an abnormal way:",
            options: [
                "ADH secretion increases",
                "ADH secretion decreases",
                "Aldosterone secretion increases",
                "Aldosterone secretion decreases"
            ],
            answer: 1,
            why: "الهرمون المضاد للإدرار (ADH) هو اللي بيزود إعادة امتصاص الماء في القنوات الجامعة؛ لما إدراره يقل، الماء بيتطرد والبول بيخف تركيزه، فانخفاض تركيز البول غير الطبيعي سببه نقص إفراز ADH.",
            marks: 1,
            scored: true
        },
        {
            n: 8,
            text: "What is the similarity between the reproduction of amoeba under unsuitable conditions and reproduction of plasmodium inside red blood cells?",
            options: [
                "Each of their cells are 2N",
                "Each of their cells are surrounded by a thick coat",
                "The number of divisions before liberation of the produced cells",
                "The type of division used in reproduction"
            ],
            answer: null,
            why: "الاختيارين (ج) و(د) بيوصفوا نفس الفكرة تقريبًا (تجرثم الأميبا وانشطار البلازموديوم: انقسامات متعددة قبل تحرر الخلايا)، ومش قادرين نحدد الاختيار المقصود في الورقة، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 9,
            text: "The sexual reproduction has unique characteristics, from which:",
            options: [
                "The Presence of male and female gametes",
                "Doesn't pass through mitotic division",
                "Occurs in higher plants and animals only",
                "Must pass through meiotic division"
            ],
            answer: 3,
            why: "أهم ما يميز التكاثر الجنسي هو مروره بانقسام اختزالي (ميوزي) لتكوين الأمشاج أحادية الكروموسومات؛ وجود الأمشاج لوحده مش كفاية لأن فيه كائنات بتنتج أمشاج بتكوين لا ميوزي.",
            marks: 1,
            scored: true
        },
        {
            n: 10,
            text: "Which of the following accurately represents the correct sequence of steps of sexual reproduction in bean plant?",
            options: [
                "Pollination - Fertilization - Seed Formation",
                "Seed Formation - Pollination - Fertilization",
                "Fertilization - Pollination - Fruit Formation",
                "Embryo Formation - Fertilization - Pollination"
            ],
            answer: 0,
            why: "في نبات الفول: أولاً التلقيح (انتقال حبوب اللقاح للميسم)، ثم الإخصاب (اتحاد الأمشاج)، ثم تكوين البذور داخل الثمرة. الاختيار (أ).",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "What is the function of the fruit in flowering plants?",
            options: [
                "Protection of seeds and helping their dispersal.",
                "Attraction of insects for pollination.",
                "Formation of ovules and fertilization.",
                "Production of food for the plant seed embryos."
            ],
            answer: 0,
            why: "الثمرة وظيفتها حماية البذور والمساعدة في نشرها؛ جذب الحشرات وظيفة الزهرة، وتكوين البويضات وظيفة المبيض قبل الإخصاب.",
            marks: 1,
            scored: true
        },
        {
            n: 12,
            text: "What is the main reason for the scrotum being located outside the body cavity?",
            options: [
                "Increasing the activity of the seminiferous tubules",
                "Increasing the activity of the epididymis",
                "Increasing the secretion of interstitial cells",
                "Facilitating the sperm exiting from the body"
            ],
            answer: 0,
            why: "تكوين الحيوانات المنوية في الأنابيب المنوية محتاج درجة حرارة أقل من حرارة الجسم، ووجود كيس الصفن خارج تجويف الجسم بيوفر الجو الأبرد ده، فيزود نشاط الأنابيب المنوية.",
            marks: 1,
            scored: true
        },
        {
            n: 13,
            text: "To separate sperms containing the X chromosome (higher in molecular weight) from those containing the Y chromosome, centrifugation is used; the denser sperms settle in the lower layers and the less dense in the upper layers. Study the figure: which of the following layers can be used to produce only males at a high rate?",
            options: [
                "K",
                "L",
                "Both K & M",
                "Both K & L"
            ],
            answer: null,
            why: "السؤال معتمد على ترتيب الطبقات (K, L, M) في الشكل، والشكل مش مقروء بدقة كفاية عندنا، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 14,
            text: "In structural and biochemical immunity, plants produce substances that limit the reproduction and growth of bacteria, which are……….. in order:",
            options: [
                "Cellulose and detoxifying enzymes",
                "Subrin and receptors",
                "Receptors and cellulose",
                "Cutin and phenols"
            ],
            answer: 3,
            why: "المناعة التركيبية في النبات بتمثلها طبقة الكيوتين (والسوبرين) اللي بتمنع دخول البكتيريا، والمناعة الكيميائية بيمثلها الفينولات والإنزيمات المحللة، فالترتيب الصحيح: كيوتين ثم فينولات. الاختيار (د).",
            marks: 1,
            scored: true
        },
        {
            n: 15,
            text: "Which of the following is NOT a component of the immune system?",
            options: [
                "Red blood cells",
                "Spleen",
                "White blood cells.",
                "Tonsils."
            ],
            answer: 0,
            why: "كرات الدم الحمراء وظيفتها نقل الأكسجين ومش من مكونات الجهاز المناعي، أما الطحال واللوزتين وكرات الدم البيضاء فكلها مكونات مناعية.",
            marks: 1,
            scored: true
        },
        {
            n: 16,
            text: "The opposite figure represents a typical antibody. Which of the following is constant in shape and structure in all antibodies?",
            options: [
                "K",
                "M",
                "L",
                "N"
            ],
            answer: -1,
            why: "السؤال معتمد على قراءة شكل مش منشور مع الأسئلة، فمش ممكن الطالب يجيب عليه من النص وحده، وده سبب إنه مش محسوب في الدرجة. في تركيب الجسم المضاد، المنطقة الثابتة (الساق) هي اللي ثابتة الشكل والتركيب في كل الأجسام المضادة، والمناطق المتغيرة عند الأطراف هي اللي بتختلف حسب المولد الضد. الساق مشار إليها بـ N.",
            marks: 1,
            scored: false
        },
        {
            n: 17,
            text: "What is the difference between innate and adaptive immune responses?",
            options: [
                "The adaptive immune system is more rapid in its response than the innate immune system.",
                "The adaptive immune system produces a longer-lasting defense than the innate immune system.",
                "The innate immune system produces a more specific defense than the adaptive immune system.",
                "The innate immune system produces memory cells that are not produced by the adaptive immune system."
            ],
            answer: 1,
            why: "المناعة المكتسبة أبطأ في الاستجابة الأولى لكنها أطول أثرًا وأكثر تخصصًا، وبتكوّن خلايا ذاكرة. فالصح أن المناعة المكتسبة بتنتج دفاعًا أطول أمدًا (ب).",
            marks: 1,
            scored: true
        },
        {
            n: 18,
            text: "What is the importance of the presence of complementary sequence of nitrogenous bases in the two strands of DNA?",
            options: [
                "It allows the two ends of the molecule to join to each other.",
                "It allows each strand to act as a template for the construction of a new strand.",
                "It gives the sugar-phosphate backbones their antiparallel orientation.",
                "It increase the genetics diversity."
            ],
            answer: 1,
            why: "التكامل بين القواعد في الشريطين هو اللي بيسمح لكل شريط إنه يشتغل قالب (template) لبناء شريط جديد مطابق، وده أساس التضاعف ونقل المعلومات.",
            marks: 1,
            scored: true
        },
        {
            n: 19,
            text: "The lagging strand is characterized from the leading strand by the presence of Okazaki fragments. What is the reason of formation of Okazaki fragments?",
            options: [
                "Because the polymerase enzyme only acts in the 3' → 5' direction on the new strand.",
                "Because the polymerase enzyme cannot start synthesizing a new strand without a primer.",
                "Because the two template strands are antiparallel.",
                "Because helicase enzyme separates the two strands of DNA in one direction only."
            ],
            answer: 2,
            why: "لأن شريطي الـDNA متضادان في الاتجاه (antiparallel) والبوليميراز بيبني في اتجاه واحد فقط، فالشريط المتأخر بيتبني في قطع صغيرة متقطعة (قطعات أوكازاكي).",
            marks: 1,
            scored: true
        },
        {
            n: 20,
            text: "What is the importance of the presence of a nuclear membrane around DNA in eukaryotes?",
            options: [
                "Protecting genetic material and making transcription processes precisely.",
                "Facilitating gene transfer to neighboring cells.",
                "Allowing the random increase in the number of chromosomes.",
                "Enhancing the complexity of DNA by binding it to histone proteins."
            ],
            answer: 0,
            why: "الغشاء النووي بيعزل المادة الوراثية ويحميها، وبيسمح بتنظيم النسخ (فصل النسخ عن الترجمة) فبيبقى أدق.",
            marks: 1,
            scored: true
        },
        {
            n: 21,
            text: "From the opposite diagram: which of the following statements is correct about proteins labeled (A) and (B)?",
            options: [
                "Both are regulatory proteins involved in specific reactions.",
                "Both are structural proteins involved in building of the living organism.",
                "Protein (A) is structural and (B) is regulatory.",
                "Protein (A) is regulatory and (B) is structural."
            ],
            answer: null,
            why: "الرسم في الورقة غير واضح عندنا بالقدر اللي يحدد نوع البروتين (A) بدقة، فالسؤال غير محسوب لحد المراجعة على الصفحة الأصلية.",
            marks: 1,
            scored: false
        },
        {
            n: 22,
            text: "If we assume that a cell loses the ability to produce uracil but can still produce thymine normally, which biological process will be directly affected?",
            options: [
                "DNA replication.",
                "Transcription.",
                "Translation.",
                "Genetic mutation repair."
            ],
            answer: 1,
            why: "اليوراسيل قاعدة تخص الـRNA فقط (بديل الثايمين في DNA)، فلو الخلية فقدت القدرة على إنتاجه، النسخ (تكوين RNA) هو اللي هيتأثر مباشرة.",
            marks: 1,
            scored: true
        },
        {
            n: 23,
            text: "What is the most important factor for a successful ligation of a gene to a plasmid after the cutting process in the recombinant DNA production experiment?",
            options: [
                "Plasmid length.",
                "Restriction enzyme activity.",
                "Complementarity of the sticky ends.",
                "Type of bacteria used."
            ],
            answer: 2,
            why: "نجاح اللحام بيعتمد أساسًا على تكامل النهايات اللاصقة (sticky ends) الناتجة من نفس إنزيم القطع، فبتترابط بالتكامل بين القواعد.",
            marks: 1,
            scored: true
        },
        {
            n: 24,
            text: "Three different scientists, each specializing in one of the following branches of geology (geophysics, geochemistry, mineralogy, crystallography), met to undertake...",
            options: [
                "Search for coal in the Eastern Desert",
                "Exploring for platinum near to the south borders",
                "Constructing an industrial facility near the Qattara Depression",
                "Drilling groundwater wells near the New Valley"
            ],
            answer: 1,
            why: "البحث عن البلاتين (فلز نادر) بيعتمد على الجيوكيمياء (تحليل العناصر في العينات) والمعدنية وعلم البلورات، فهو أنسب عمل للثلاثة مع بعض.",
            marks: 1,
            scored: true
        },
        {
            n: 25,
            text: "Which of the following Earth's layers is found in a solid state, but due to extremely high temperature and pressure behaves plastically and allows slow flow?",
            options: [
                "Inner core",
                "Outer core",
                "Asthenosphere",
                "Oceanic crust"
            ],
            answer: 2,
            why: "الغلاف الموري (الأثينوسفير) صلب لكنه لدن بسبب الحرارة والضغط العاليين، فبيتحرك ببطء وهو اللي عليه بتتحرك الألواح.",
            marks: 1,
            scored: true
        },
        {
            n: 26,
            text: "A rock sample contains two parallel sandstone layers separated by a thin basalt layer. Which statement correctly describes the relationship between the sandstone layers?",
            options: [
                "Angular unconformity",
                "Disconformity",
                "Nonconformity",
                "Sedimentary Conformable"
            ],
            answer: 1,
            why: "الطبقين متوازيين (لا يوجد ميل) لكن بينهم سطح تعرية واضح ممثل في طبقة البازلت الرقيقة، وده عدم توافق متقطع (Disconformity).",
            marks: 1,
            scored: true
        },
        {
            n: 27,
            text: "The mineral whose chemical structure is silicon dioxide (SiO2) is characterized by:",
            options: [
                "Constant color",
                "Belonging to the oxides",
                "Metal luster",
                "Has no weak bonding levels"
            ],
            answer: 1,
            why: "ثاني أكسيد السيليكون هو الكوارتز، وبنيته الكيميائية أكسيد (SiO₂) فبينتمي لطائفة الأكاسيد. لونه متغير وليسته غير فلزية، وله مستويات ضعف في الترابط.",
            marks: 1,
            scored: true
        },
        {
            n: 28,
            text: "A cube of halite (sodium chloride) belongs to the cubic crystal system, while a crystal of calcite (calcium carbonate) is a hexagonal prism. Which factor had the greatest influence in determining the different crystal systems for each?",
            options: [
                "The temperature during crystallization",
                "The type of chemical elements that make up the mineral only",
                "The internal atomic structure and the arrangement of the structural units",
                "The pressure exerted on the magma during crystallization"
            ],
            answer: 2,
            why: "النظام البلوري بيتحدد بالتركيب الذكي الداخلي وترتيب الوحدات البنائية في الشبكة البلورية، مش بنوع العناصر لوحده ولا بظروف التبلور.",
            marks: 1,
            scored: true
        },
        {
            n: 29,
            text: "A shiny mineral specimen with a metallic luster, exhibits perfect cubic cleavage, and has a very high specific gravity. Which mineral most closely matches these properties?",
            options: [
                "Graphite",
                "Magnetite",
                "Galena",
                "Calcite"
            ],
            answer: 2,
            why: "الجالينا (كبريتيد الرصاص) ليستها فلزية، وبتنفصم في ثلاث مستويات متعامدة (انفصام مكعبي تام)، وكثافتها النوعية عالية جدًا بسبب الرصاص.",
            marks: 1,
            scored: true
        },
        {
            n: 30,
            text: "In a mountainous area, a rock sequence was observed: granitic rocks at depth, directly above them metamorphic rocks such as gneiss and schist, and at the top horizontal layers of sandstone and limestone containing fossils. Which sequence best represents the correct geological evolution of this area according to the rock cycle?",
            options: [
                "Magma cooling → Sedimentation → Metamorphism",
                "Sedimentation → Metamorphism → rock Melting",
                "Metamorphism → Magma cooling → Sedimentation",
                "Metamorphism → Sedimentation → rock Melting"
            ],
            answer: null,
            why: "التسلسل المنطقي (تبريد الصهير ← تحول ← ترسيب) مش موجود في الاختيارات بترتيبه الصحيح، فالسؤال غير محسوب لحد مراجعة الصفحة الأصلية.",
            marks: 1,
            scored: false
        },
        {
            n: 31,
            text: "When potassium-rich magma intrudes and crystallizes between sedimentary rock layers, it forms a rock that is:",
            options: [
                "Acidic intrusive and massive metamorphic",
                "Acidic volcanic and foliated metamorphic",
                "Lithified sedimentary and basic igneous",
                "Fine-grained sedimentary and ultrabasic igneous"
            ],
            answer: 0,
            why: "الصهير الغني بالبوتاسيوم حمضي، ولما بيتداخل بين طبقات الرسوبيات ويتبلور جوه الأرض بيكوّن صخرًا ناريًا جوفيًا حمضيًا (جرانيت)، والصخر المتحول المتكون بفعل الحرارة حوله كتلي غير مورق. الاختيار (أ).",
            marks: 1,
            scored: true
        },
        {
            n: 32,
            text: "The sedimentary rock composed of a single mineral and showing rhombohedral cleavage is:",
            options: [
                "Limestone",
                "Sandstone",
                "Flint",
                "Gypsum"
            ],
            answer: 0,
            why: "الحجر الجيري بيتكوّن أساسًا من معدن واحد هو الكالسيت، والكالسيت بينفصم انفصامًا معينيًا (rhombohedral).",
            marks: 1,
            scored: true
        },
        {
            n: 33,
            text: "Body position changed automatically when losing balance depending on:",
            options: [
                "A nervous muscular reflex action.",
                "A muscular skeletal reflex action.",
                "A skeletal muscular reflex action.",
                "Reflex action and expansion of ligaments"
            ],
            answer: 2,
            why: "حفظ التوازن وتعديل وضع الجسم بيتم بفعل منعكس عضلي هيكلي: مستقبلات في الأذن الداخلية → مراكز عصبية → عضلات هيكلية تنقبض لتصحيح الوضع.",
            marks: 2,
            scored: true
        },
        {
            n: 34,
            text: "Which of the following causes delays in mental and sexual development?",
            options: [
                "Decrease of TSH in childhood",
                "Decrease of thyroxin in adults",
                "Excess of TSH in childhood",
                "Excess of thyroxin in adults"
            ],
            answer: 0,
            why: "نقص TSH في الطفولة بيقلل إفراز الثيروكسين، ونقص الثيروكسين في سن النمو بيسبب تأخر النمو العقلي والجنسي (القماءة). أما نقصه في البالغين فبيسبب الوذمة المخاطية بدون تأخر نمو.",
            marks: 2,
            scored: true
        },
        {
            n: 35,
            text: "Mature pollen grain contains",
            options: [
                "One nucleus",
                "Two nuclei.",
                "Three nuclei.",
                "Four nuclei."
            ],
            answer: 1,
            why: "حبة اللقاح الناضجة في كاسيات البذور بتحتوي نواتين: نواة أنبوبية ونواة مولدة (تنقسم بعدين لتكوين مشيجين ذكريين).",
            marks: 2,
            scored: true
        },
        {
            n: 36,
            text: "Which of the following characterizes all monocot seeds from dicot seeds?",
            options: [
                "Ovules wall harden to form testa",
                "Has one cotyledon that stores most endosperm",
                "The ovary wall swells and forms the fruit",
                "The integuments of the ovule are fused with the ovary wall"
            ],
            answer: 1,
            why: "بذور ذوات الفلقة الواحدة بتحتوي فلقة واحدة بتخزن معظم السويداء، أما ذوات الفلقتين فبتحتوي فلقتين.",
            marks: 2,
            scored: true
        },
        {
            n: 37,
            text: "The second meiosis occurs during egg formation only when:",
            options: [
                "Fertilization occurs by the sperm.",
                "The sperm succeed in penetrating the ovule.",
                "The egg is released from the ovary.",
                "The ovulation phase of the menstrual cycle begins."
            ],
            answer: 1,
            why: "الانقسام الاختزالي الثاني في تكوين البويضة بيتم فقط بعد نجاح اختراق الحيوان المنوي للبويضة، وبعدها تتحد النواتان في الإخصاب.",
            marks: 2,
            scored: true
        },
        {
            n: 38,
            text: "In the opposite figure, cell number (1) may be:",
            options: [
                "Mature B- cell",
                "Helper T- cell",
                "Plasma B lymphocytes.",
                "Macrophage"
            ],
            answer: -1,
            why: "السؤال معتمد على قراءة شكل مش منشور مع الأسئلة، فمش ممكن الطالب يجيب عليه من النص وحده، وده سبب إنه مش محسوب في الدرجة. الشكل بيوضح خلية بتبتلع المولد الضد وتهضمه وتعرضه للخلية التائية المساعدة — دي الخلية البلعمية الكبيرة (Macrophage).",
            marks: 2,
            scored: false
        },
        {
            n: 39,
            text: "Which of the following lymphoid organs plays a main role in the maturation of acquired immunity cells?",
            options: [
                "Tonsils.",
                "Payer's patches.",
                "Thymus gland.",
                "Spleen"
            ],
            answer: 2,
            why: "الغدة التيموسية هي اللي بتنضج فيها الخلايا التائية الليمفاوية، وهي أساس المناعة المكتسبة الخلوية.",
            marks: 2,
            scored: true
        },
        {
            n: 40,
            text: "What property protects the DNA terminals in prokaryotes?",
            options: [
                "It contains telomeres (satellite DNA).",
                "Its two ends are joined to each other.",
                "It is complexed with histone proteins.",
                "It contains promoters at the beginning of each gene."
            ],
            answer: 1,
            why: "الـDNA في البدائيات حلقي (circular) وطرفاه متصلان ببعضهما، فمفيش أطراف حرة تحتاج حماية بالتيلوميرات زي حقيقيات النواة.",
            marks: 2,
            scored: true
        },
        {
            n: 41,
            text: "A person was exposed to X-rays for a long time, and some of his body cells began to divide abnormally. Which of the following statements is correct about the effect of these rays?",
            options: [
                "Activates cell division.",
                "Affects proteins of the nucleic acid duplication",
                "Causes gene mutations.",
                "Causes duplication of genetic material within the cell."
            ],
            answer: 2,
            why: "أشعة X من المطفرات اللي بتسبب طفرات جينية (تغير في تتابع القواعد) وبتؤدي لانقسام غير منتظم للخلايا، مش بتنشط الانقسام بشكل طبيعي.",
            marks: 2,
            scored: true
        },
        {
            n: 42,
            text: "What is the characteristic of transfer RNA?",
            options: [
                "Carries anticodons for several types of amino acids.",
                "Degrades immediately after transferring the amino acid to the ribosome",
                "Transfers the same amino acid to the ribosome several times.",
                "Complicated with proteins after transcription to maintain a specific structure."
            ],
            answer: 2,
            why: "كل tRNA بيحمل نوعًا واحدًا محددًا من الأحماض الأمينية، وبيقدر ينقل نفس الحمض للرايبوسوم عدة مرات، وده اللي بيسمح بتكرار الحمض في البروتين.",
            marks: 2,
            scored: true
        },
        {
            n: 43,
            text: "What geological structures are indicated by numbers (1) and (2)?",
            options: [
                "(1) Normal fault, (2) nonconformity",
                "(1) Reverse fault, (2) Angular unconformity",
                "(1) disconformity, (2) Syncline fold",
                "(1) Angular unconformity, (2) Anticline fold"
            ],
            answer: -1,
            why: "السؤال معتمد على قراءة شكل مش منشور مع الأسئلة، فمش ممكن الطالب يجيب عليه من النص وحده، وده سبب إنه مش محسوب في الدرجة. الشكل بيوضح طبقات أفقية فوق طبقات مائلة/مطوية (عدم توافق زاوي)، والتركيب (2) طية محدبة (Anticline) لبروزها لأعلى. الاختيار (د).",
            marks: 2,
            scored: false
        },
        {
            n: 44,
            text: "When an old volcano erupts, which of the following may result from old igneous rocks?",
            options: [
                "Volcanic breccia",
                "Volcanic bombs",
                "Batholith",
                "Laccolith"
            ],
            answer: 0,
            why: "البرشيا البركانية بتتكوّن من شظايا صخور بركانية قديمة تلتحم في ثوران جديد، أما القنابل البركانية فمن اللافا الجديدة، والباتوليث واللاكوليث أجسام نارية جوفية.",
            marks: 2,
            scored: true
        }
    ]
};
