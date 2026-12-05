import type { ModelPaper } from '../types';

export const images: Record<string, string> = {};

export const paper: ModelPaper = {
    id: "bio-sec3-m2",
    title: "نموذج الوزارة ٢ — أحياء (إنجليزي)",
    subject: "الأحياء",
    year: "sec-3",
    kind: "ministry",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026/Secondry/Secondry3/Term1/Guidance_models_2025_2026/Biology_EN_3_Secondary_2.pdf",
    note: "الورقة الرسمية كما هي بالترتيب الإنجليزي: أولاً ٣٢ سؤال اختيار من متعدد بدرجة لكل سؤال، ثانياً ١٢ سؤال اختيار من متعدد بدرجتين لكل سؤال، ثم سؤالان مقاليان (٤٥ و٤٦) لم يُضمنا. الورقة مش مكتوب فيها الزمن، فمفيش مؤقت. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة.",
    skipped: "السؤالان ٤٥ و٤٦ مقاليان فمش اختيار من متعدد. والأسئلة ٢ و٥ و٨ و٩ و١٣ و١٤ و١٦ و٢٦ و٣٧ و٣٨ و٤٣ منشورة ومعلّمة «غير محسوب»: معظمها معتمد على أشكال أو جداول مش مقروءة بدقة من الملف، و٣٧ الاختيارات فيه مش فيها التوقيت الصحيح لبدء الانقسام الاختزالي الأول. باقي ٣٣ سؤال إجابتهم محسوبة.",
    questions: [
        {
            n: 1,
            text: "The 12th vertebra of the vertebral column, all its processes articulate with other bones EXCEPT:",
            options: [
                "The superior articulating process",
                "The neural spine",
                "The transverse process",
                "The inferior articulating process"
            ],
            answer: 1,
            why: "الناتج الشوكي مش بيتفصل مع عظمة تانية، أما النواتج المفصلية العلوية والسفلية فبتتفصل مع الفقرات اللي فوق وتحتها، والناتج المستعرض في الفقرة الصدرية الـ١٢ بيتفصل مع الضلع الـ١٢.",
            marks: 1,
            scored: true
        },
        {
            n: 2,
            text: "The opposite figure represents a vertebra. Through which one of these structures a part of the central nervous system passes?",
            options: [
                "Structure 2",
                "Structure 3",
                "Structure 4",
                "Structure 5"
            ],
            answer: null,
            why: "السؤال معتمد على أرقام الشكل (الثقب الفقري)، والأرقام مش مقروءة بدقة من الملف، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 3,
            text: "All of the following is correct about the positional motion EXCEPT:",
            options: [
                "It has a role in digestion process",
                "The movement of plastids indicates to its occurrence.",
                "Phototropism and pull movement in plants are examples for it",
                "Performed by most living organisms."
            ],
            answer: 3,
            why: "الحركة الموضعية بتقوم بيها كل الكائنات الحية (مش معظمها)، أما الحركة الكلية فهي اللي بتقوم بيها معظم الكائنات. فالعبارة (د) هي الغلط.",
            marks: 1,
            scored: true
        },
        {
            n: 4,
            text: "The skeletal muscle appears striated under the microscope due to:",
            options: [
                "Presence of alternating dark and light bands",
                "Presence of vertical protein filaments",
                "Presence of horizontal protein filaments",
                "Presence of spaces between muscle fibers"
            ],
            answer: 0,
            why: "المظهر المخطط للعضلة الهيكلية سببه تعاقب الأشرطة الداكنة (الميوسين) والفاتحة (الأكتين) على طول الليفة.",
            marks: 1,
            scored: true
        },
        {
            n: 5,
            text: "From the provided graph: which of the following hormones does hormone X represent?",
            options: [
                "Aldosterone",
                "Calcitonin",
                "Parathormone",
                "ADH"
            ],
            answer: null,
            why: "السؤال معتمد على قراءة منحنى الهرمون X من الرسم، والرسم مش واضح بالقدر الكافي عندنا، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 6,
            text: "Which gland or glands are responsible for increasing glucose levels in both the liver and the hepatic portal vein?",
            options: [
                "Thyroid only",
                "Pancreas only",
                "Thyroid and pancreas",
                "Stomach and small intestine"
            ],
            answer: 2,
            why: "هرمون الثيروكسين بيزود امتصاص الجلوكوز من الأمعاء فيرتفع في الوريد البابي الكبدي، والجلوكاجون من البنكرياس بيزود تحلل الجليكوجين فيرفع جلوكوز الكبد، فالاتنين مسؤولين.",
            marks: 1,
            scored: true
        },
        {
            n: 7,
            text: "Which of the following happens when thyroxin levels in the blood increases?",
            options: [
                "Obesity",
                "Activation of the adenohypophysis of the pituitary",
                "Inhibition of TSH secretion",
                "Muscle spasms"
            ],
            answer: 2,
            why: "زيادة الثيروكسين بتثبط إفراز TSH من الغدة النخامية بالتغذية الراجعة السالبة.",
            marks: 1,
            scored: true
        },
        {
            n: 8,
            text: "The diagram shows the types of reproduction of a living organism and the vital processes it uses. Which of the following represents this living organism and the vital processes X, Y and Z?",
            options: [
                "Yeast — Regeneration / Meiosis / Budding",
                "Hydra — Regeneration / Meiosis / Budding",
                "Carrot plant — Tissue cultures / Fertilization / Artificial parthenogenesis",
                "Plasmodium — Fragmentation / Fertilization / Sporogony"
            ],
            answer: null,
            why: "السؤال جدول معتمد على رسم دورة تكاثر كائن معين، والرسم مش مقروء بدقة من الملف، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 9,
            text: "The following diagram shows the life cycle of bread mould under different environmental conditions. Which of the following represents what is indicated by numbers (1) to (4) respectively?",
            options: [
                "Mitosis - asexual reproduction - meiosis - sexual reproduction",
                "Sexual reproduction - asexual reproduction - zygote formation - mitosis",
                "Asexual reproduction - sexual reproduction - meiosis - meiosis then mitosis",
                "Sexual reproduction - zygote formation - meiosis then mitosis - mitosis"
            ],
            answer: null,
            why: "السؤال معتمد على ترقيم مراحل دورة حياة فطر الخبز في الرسم، والرسم غير واضح عندنا، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 10,
            text: "When a pollen grain transfers from anther of a flower to stigma of another plant flower of the same species, this process is called:",
            options: [
                "Internal fertilization",
                "Cross- pollination",
                "Self-pollination",
                "Vegetative propagation"
            ],
            answer: 1,
            why: "انتقال حبوب اللقاح من متك زهرة إلى ميسم زهرة تانية من نفس النوع اسمه تلقيح خلطي.",
            marks: 1,
            scored: true
        },
        {
            n: 11,
            text: "What is meant by a fruit in a flowering plant?",
            options: [
                "One or more free or fused carpels",
                "Fertilized ovum containing an embryo",
                "The swollen base of the carpel",
                "Mature ovary containing seeds"
            ],
            answer: 3,
            why: "الثمرة هي المبيض الناضج اللي بيحتوي على البذور بعد الإخصاب.",
            marks: 1,
            scored: true
        },
        {
            n: 12,
            text: "What is the direct effect of blockage of the vas deferens?",
            options: [
                "Sperms will not reach the epididymis",
                "Increased sperm production",
                "Sperm will not reach the urethra",
                "Decreased production of the seminal fluid"
            ],
            answer: 2,
            why: "القناة المنوية بتنقل الحيوانات المنوية من البربخ إلى الإحليل، فانسدادها بيمنع وصول الحيوانات المنوية للإحليل.",
            marks: 1,
            scored: true
        },
        {
            n: 13,
            text: "To separate sperm containing the X chromosome (higher in molecular weight) from that containing the Y chromosome, centrifugation is used; the denser sperms settle in the lower layers. Which of the following layers can be used to produce only females at a high rate?",
            options: [
                "L",
                "M",
                "Both K & M",
                "Both L & M"
            ],
            answer: null,
            why: "السؤال معتمد على ترتيب الطبقات في الشكل، والشكل مش مقروء بدقة عندنا، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 14,
            text: "Among the structural immune mechanisms that prevent the spread of pathogens within the plant are:",
            options: [
                "Cork and suberin",
                "Tyloses and hypersensitivity",
                "Gums and insulating cover",
                "Suberin and swollen cell walls"
            ],
            answer: null,
            why: "جدول الاختيارات في الورقة مطبوع مختلط (كل اختيار فيه عمودين)، والقراءة المؤكدة مش متاحة، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 15,
            text: "Which of the following cells mature after leaving the red bone marrow?",
            options: [
                "Mast cells",
                "Eosinophils.",
                "Natural killer cells",
                "T-helper"
            ],
            answer: 3,
            why: "الخلايا التائية المساعدة بتتكون في نخاع العظم الأحمر وبتنضج بعد خروجها في الغدة التيموسية.",
            marks: 1,
            scored: true
        },
        {
            n: 16,
            text: "The opposite figure represents 3D structure of an antibody. Which of the parts lettered (K), (L), (M) and (N) represents the antigen?",
            options: [
                "K",
                "L",
                "M",
                "N"
            ],
            answer: null,
            why: "السؤال معتمد على تسميات الشكل ثلاثي الأبعاد، والتسميات مش مقروءة بدقة من الملف، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 17,
            text: "What is the first type of white blood cells that attack the pathogens when they invade the body?",
            options: [
                "Macrophages only",
                "B-lymphocytes only",
                "Macrophages and B-lymphocytes",
                "Macrophages and helper T- cells"
            ],
            answer: 0,
            why: "الخلايا البلعمية الكبيرة هي أول من يهاجم الميكروب بالبلعمة ويعرض مولد الضد بعدين للخلايا التائية المساعدة.",
            marks: 1,
            scored: true
        },
        {
            n: 18,
            text: "What is the importance of the presence of weak hydrogen bonds between bases?",
            options: [
                "They prevent gene mutations.",
                "They ensure the accuracy of genetic information and facilitate the correction of any errors.",
                "They facilitate separation of the two strands during transcription and replication.",
                "They allow for the carrying of a large amount of genetic information."
            ],
            answer: 2,
            why: "الروابط الهيدروجينية الضعيفة بين القواعد بتسهل فك الشريطين أثناء النسخ والتضاعف من غير كسر الروابط القوية في العمود السكري الفوسفاتي.",
            marks: 1,
            scored: true
        },
        {
            n: 19,
            text: "If a cell is treated with a chemical compound that inhibits ligase enzyme, which of the following is the most likely to happen in the produced cells?",
            options: [
                "Accumulation of disconnected Okazaki fragments on the lagging strand.",
                "Formation of shorter and more frequent Okazaki fragments than usual.",
                "Increased mutation rate in the cell.",
                "Elongation of the lagging strand is lower compared to the leading strand."
            ],
            answer: 0,
            why: "إنزيم الليجاز هو اللي بيلحم قطع أوكازاكي ببعضها، فتثبيطه بيؤدي لتراكم قطع أوكازاكي غير متصلة على الشريط المتأخر.",
            marks: 1,
            scored: true
        },
        {
            n: 20,
            text: "A scientist analyzed a DNA sample and found that it contains histones and several genes with both coding and non-coding sequences. Which of the following organisms possess this sample?",
            options: [
                "Bacteria.",
                "Poliovirus.",
                "Yeast",
                "Bacteriophages."
            ],
            answer: 2,
            why: "وجود الهستونات وتتابعات مشفرة وغير مشفرة من صفات حقيقيات النواة، والخميرة هي الكائن حقيقي النواة الوحيد في الاختيارات.",
            marks: 1,
            scored: true
        },
        {
            n: 21,
            text: "What distinguishes insulin from histones?",
            options: [
                "Produced from the transcription and translation of m-RNA.",
                "Regulates the body's internal environment.",
                "Contains peptide bonds.",
                "Supports and protects cells"
            ],
            answer: 1,
            why: "الأنسولين هرمون منظم لبيئة الجسم الداخلية، أما الهستونات فبروتينات تركيبية بترتبط بالـDNA.",
            marks: 1,
            scored: true
        },
        {
            n: 22,
            text: "Which of the following explains the reason why there is more than one type of RNA in a cell?",
            options: [
                "Copied from different genes on DNA",
                "Arrangement of nitrogen bases is different in each of them",
                "One of them carries the genetic code permanently.",
                "Each of them play a different role in protein synthesis"
            ],
            answer: 3,
            why: "تعدد أنواع الـRNA سببه اختلاف وظيفة كل نوع في تصنيع البروتين: mRNA ناقل الشفرة، وtRNA ناقل الأحماض الأمينية، وrRNA مكون الريبوسوم.",
            marks: 1,
            scored: true
        },
        {
            n: 23,
            text: "If you want to insert a human gene into a bacterial plasmid, what is the first step?",
            options: [
                "Cut the gene and plasmid with the same type of restriction enzyme.",
                "Heat the gene to separate the two strands of nucleic acids",
                "Cut the gene and plasmid with two different types of restriction enzymes.",
                "Use ligase enzyme to join the gene to the plasmid."
            ],
            answer: 0,
            why: "أول خطوة هي قطع الجين والبلازميد بنفس إنزيم القطع عشان النهايات اللاصقة تتكامل، وبعدها يتم اللحم بإنزيم الليجاز.",
            marks: 1,
            scored: true
        },
        {
            n: 24,
            text: "The image in front of you represents Wadi El-Hitan (Valley of the Whales) in Fayoum Governorate. Which branch of geology does not rely on to protect these skeletons?",
            options: [
                "Physical Geology",
                "Paleontology",
                "Structural Geology",
                "Mineralogy and Crystallography"
            ],
            answer: 3,
            why: "حماية الحفريات بتحتاج جيولوجيا طبيعية وعلم حفريات وجيولوجيا تركيبية، أما علم المعادن والبلورات فمالوش علاقة مباشرة بحماية الهياكل العظمية.",
            marks: 1,
            scored: true
        },
        {
            n: 25,
            text: "Which of the following statements is true when comparing continental crust and oceanic crust?",
            options: [
                "The oceanic crust is thinner but denser than the continental crust.",
                "The continental crust is thicker and denser than the oceanic crust.",
                "The continental crust is thinner and less dense than the oceanic crust.",
                "The continental and oceanic crusts have equal thickness and density"
            ],
            answer: 0,
            why: "القشرة المحيطية أرق (٥–١٠ كم) وأعلى كثافة (بازلتية) من القارية اللي بتوصل ٣٠–٧٠ كم وأقل كثافة (جرانيتية).",
            marks: 1,
            scored: true
        },
        {
            n: 26,
            text: "Study the opposite section, then deduce the types of geological structures (A-A) and (X-X):",
            options: [
                "(A-A) Disconformity – (X-X) Normal fault",
                "(A-A) Angular unconformity – (X-X) Reverse fault",
                "(A-A) Angular unconformity – (X-X) Normal fault",
                "(A-A) Disconformity – (X-X) Reverse fault"
            ],
            answer: null,
            why: "السؤال معتمد على قراءة قطاع جيولوجي مرسوم، والقطاع مش مقروء بدقة عندنا، فالسؤال غير محسوب.",
            marks: 1,
            scored: false
        },
        {
            n: 27,
            text: "Which of the following minerals its chemical composition of lead sulfide?",
            options: [
                "Galena",
                "Dolomite",
                "Barite",
                "Magnetite"
            ],
            answer: 0,
            why: "الجالينا كبريتيد الرصاص (PbS)، أما الدولوميت فكربونات كالسيوم ومغنسيوم، والباريت كبريتات باريوم، والماجنتيت أكسيد حديد.",
            marks: 1,
            scored: true
        },
        {
            n: 28,
            text: "A geologist analyzes two samples: sample (A) has three crystal axes of equal length and perpendicular to each other, and sample (B) has three crystal axes of different lengths and perpendicular to each other. What are the two possible crystal systems for the two samples, respectively?",
            options: [
                "The orthorhombic system (A) and the triclinic system (B).",
                "The cubic system (A) and the orthorhombic system (B).",
                "The hexagonal system (A) and the triclinic system (B).",
                "The cubic system (A) and the tetragonal system (B)."
            ],
            answer: 1,
            why: "ثلاث محاور متساوية ومتعامدة = النظام المكعبي، وثلاث محاور مختلفة الطول ومتعامدة = النظام المعيني القائم.",
            marks: 1,
            scored: true
        },
        {
            n: 29,
            text: "A mineral specimen with a vitreous, non-metallic luster that cleaves in three non-perpendicular directions to form a diamond-shaped structure. What is this mineral?",
            options: [
                "Potassium feldspar",
                "Pyrite",
                "Calcite",
                "Gypsum"
            ],
            answer: 2,
            why: "الكالسيت لمعانه زجاجي غير فلزي، وبينفصم في ثلاث مستويات غير متعامدة مكوّنًا أشكالًا معينية.",
            marks: 1,
            scored: true
        },
        {
            n: 30,
            text: "A sandstone rock (sedimentary) was buried deeply at a convergent plate boundary, where both temperature and pressure increased significantly. What is the most probable path of the rock cycle this rock will follow afterward?",
            options: [
                "It will melt directly to form granitic magma",
                "It will become an igneous rock due to the high temperature",
                "It will melt to form basaltic magma, then cool to form a basic igneous rock",
                "It will transform into a metamorphic quartzite, and partial melting may produce magma"
            ],
            answer: 3,
            why: "الحجر الرملي الغني بالكوارتز بيتحول بالحرارة والضغط لصخر الكوارتزيت المتحول، ومع استمرار الحرارة ممكن يحصل انصهار جزئي ينتج صهيرًا.",
            marks: 1,
            scored: true
        },
        {
            n: 31,
            text: "A laccolith containing olivine and amphibole consists of the rock:",
            options: [
                "Dolerite",
                "Basalt",
                "Peridotite",
                "Microgranite"
            ],
            answer: 2,
            why: "الأوليفين والأمفيبول معادن قاعدية فائقة النقص في السيليكا، والصخر الجوفي المكافئ ليها هو البيريدوتيت.",
            marks: 1,
            scored: true
        },
        {
            n: 32,
            text: "- Sedimentary rock in which hydrocarbons are generated - Sedimentary rock in which hydrocarbons are stored and used in cement industry. From the previous it could be concluded that they are respectively sedimentary rocks:",
            options: [
                "Clastic – Chemical",
                "Chemical – Biochemical",
                "Clastic – Clastic",
                "Chemical – Chemical"
            ],
            answer: 0,
            why: "الصخر المصدر لتوليد الهيدروكربونات هو الطفلة (clastic)، وصخر التخزين المستخدم في صناعة الأسمنت هو الحجر الجيري (chemical).",
            marks: 1,
            scored: true
        },
        {
            n: 33,
            text: "In the elbow joint and when bending the arm, a coordination between opposite muscles occurs that affects movement of the joint. What is the part/component responsible for this coordination?",
            options: [
                "Opposite muscles",
                "Ligaments",
                "Joint",
                "Nervous system"
            ],
            answer: 3,
            why: "التنسيق بين العضلات المتضادة بيتم عن طريق الجهاز العصبي اللي بينظم انقباض كل عضلة في التوقيت المناسب.",
            marks: 2,
            scored: true
        },
        {
            n: 34,
            text: "When an increase in ACTH hormone and a decrease in cortisone secretion occur in the blood, this results from a malfunction in:",
            options: [
                "Adrenal cortex",
                "The glandular part of the pituitary gland",
                "Adrenal cortex and the glandular part of the pituitary gland",
                "Cortex and medulla of the adrenal gland"
            ],
            answer: 0,
            why: "نقص الكورتيزون مع ارتفاع ACTH معناه إن الغدة النخامية شغالة وبتحفز، لكن قشرة الكظرية مش قادرة تفرز، فالخلل في قشرة الغدة الكظرية.",
            marks: 2,
            scored: true
        },
        {
            n: 35,
            text: "The function of generative nucleus in the pollen grain is:",
            options: [
                "Formation of the pollen tube",
                "Production of the two male nuclei",
                "Fusion with the egg cell",
                "Fusion with the two embryo sac nuclei"
            ],
            answer: 1,
            why: "النواة المولدة بتنقسم ميتوزيًا لتكوين مشيجين ذكريين هما اللي بيحصل بيهم الإخصاب المزدوج.",
            marks: 2,
            scored: true
        },
        {
            n: 36,
            text: "In dicotyledonous seeds, the two cotyledons work to:",
            options: [
                "Store food needed for the embryo during germination.",
                "Transport food from the ovary wall to the embryo.",
                "Store food needed for the development of the zygote.",
                "Store food needed for embryonic development and seed germination."
            ],
            answer: 3,
            why: "الفلقتان بتخزنان الغذاء اللازم لنمو الجنين وللإنبات لحد ما النبات الصغير يكوّن أوراقه ويبدأ يصنع غذاءه بنفسه.",
            marks: 2,
            scored: true
        },
        {
            n: 37,
            text: "The first meiotic division in human female ovary starts:",
            options: [
                "At puberty",
                "During childhood",
                "After birth",
                "At fertilization"
            ],
            answer: null,
            why: "الانقسام الاختزالي الأول في أنثى الإنسان بيبدأ قبل الولادة في الجنين ويتوقف في الطور التمهيدي الأول، والاختيارات في الورقة مش فيها التوقيت الصحيح، فالسؤال غير محسوب.",
            marks: 2,
            scored: false
        },
        {
            n: 38,
            text: "The figure illustrates the mechanism of humoral immunity. What happens in step (4)?",
            options: [
                "T cells are preparing to release antibodies.",
                "B cells produce large amounts of antibodies.",
                "T cells are converted into activated T cells.",
                "T cells release interleukins."
            ],
            answer: null,
            why: "السؤال معتمد على ترقيم خطوات الشكل، وترتيب الخطوة (٤) مش مقروء بدقة من الملف، فالسؤال غير محسوب.",
            marks: 2,
            scored: false
        },
        {
            n: 39,
            text: "When bacteria enter with inhaled air:",
            options: [
                "Only the innate immune system is activated.",
                "Only the acquired immune system is activated.",
                "The acquired immune system is activated when the innate immune system fails.",
                "Both immune systems are activated at approximately the same time."
            ],
            answer: 3,
            why: "المناعة الطبيعية والمكتسبة بتشتغل مع بعض في نفس الوقت تقريبًا: البلعمة تبدأ فورًا، وفي نفس الوقت بتتعرف مولدات الضد وبيتبدأ تنشيط الخلايا الليمفاوية.",
            marks: 2,
            scored: true
        },
        {
            n: 40,
            text: "What is the importance of the presence of DNA in prokaryotes in a circular joined-end shape?",
            options: [
                "Due to absence of telomeres (satellite DNA).",
                "To facilitate the binding of RNA transcription enzymes.",
                "To facilitate the replication process before cell division.",
                "To protect the DNA terminals from degradation in the cytoplasm."
            ],
            answer: 3,
            why: "الشكل الحلقي بيخلي مفيش أطراف حرة، فبيحمي المادة الوراثية من التحلل بإنزيمات السيتوبلازم.",
            marks: 2,
            scored: true
        },
        {
            n: 41,
            text: "The diagram illustrates one type of mutation known as the Philadelphia chromosome. What causes this mutation?",
            options: [
                "A segment of the chromosome separated and then rejoins after rotating 180°.",
                "An exchange of segments between non-homologous chromosomes.",
                "An addition of a segment to the chromosome.",
                "A loss of a segment from the chromosome."
            ],
            answer: 1,
            why: "كروموسوم فيلادلفيا ناتج عن تبادل قطعة بين كروموسومين غير متماثلين (٩ و٢٢)، وهو نوع من الطفرات الكروموسومية التركيبية.",
            marks: 2,
            scored: true
        },
        {
            n: 42,
            text: "What distinguishes t-RNA from mRNA?",
            options: [
                "It carries the codons for amino acids.",
                "It joins with the small ribosomal subunit.",
                "It degrades during translation.",
                "Is reused during the synthesis of the same polypeptide."
            ],
            answer: 3,
            why: "الـtRNA بيستخدم أكتر من مرة في تصنيع نفس عديد الببتيد، بينما mRNA بيستخدم كقالب مرة واحدة بعدين بيتحلل. وكمان tRNA بيحمل anticodons مش codons.",
            marks: 2,
            scored: true
        },
        {
            n: 43,
            text: "The opposite diagram represents a vertical cross-section of a sedimentary sequence. What are the geological structures with numbers (1) and (2)?",
            options: [
                "(1) Anticline fold, (2) Nonconformity",
                "(1) Syncline fold, (2) Angular unconformity",
                "(1) Angular unconformity, (2) Syncline fold",
                "(1) Disconformity, (2) Anticline fold"
            ],
            answer: null,
            why: "السؤال معتمد على قراءة قطاع رسوبي مرسوم وتحديد التركيبين، والرسم مش مقروء بدقة عندنا، فالسؤال غير محسوب.",
            marks: 2,
            scored: false
        },
        {
            n: 44,
            text: "An igneous rock extending about 250 km resulted from loss of sodium-rich magma heat slowly, it takes the form of:",
            options: [
                "Granite batholith",
                "Microgranite batholith",
                "Granite dike",
                "Microgranite dike"
            ],
            answer: 0,
            why: "الصهير الغني بالصوديوم حمضي، وتبريده البطيء على عمق كبير وبامتداد ٢٥٠ كم بيكوّن باتوليث جرانيتي ضخم.",
            marks: 2,
            scored: true
        }
    ]
};
