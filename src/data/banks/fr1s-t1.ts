import type { Bank } from '../types';

export const bank: Bank = {
    id: "fr1s-t1",
    stage: "المرحلة الثانوية",
    grade: "الصف الأول الثانوي",
    subject: "اللغة الفرنسية",
    term: "الترم الأول",
    unit: "Unité 1 : Voyager autrement + Unité 2 : Sport et alimentation",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الفرنسية (الصف الأول الثانوي) — الترم الأول. الصفحات: الوحدة الأولى: ص٨–٤٥ (Leçon 1 ص٨–١٥، Leçon 2 ص١٦–٢٣، Leçon 3 ص٢٤–٣١، Leçon 4 ص٣٢–٣٩، Point culture ص٤٠–٤١) + الوحدة الثانية: ص٤٦–٧٩ (Leçon 1 ص٤٦–٥٣، Leçon 2 ص٥٤–٦١، Leçon 3 ص٦٢–٦٩، Leçon 4 ص٧٠–٧٧، Point culture ص٧٨–٧٩). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: أسئلة الاستماع (compréhension de l’oral) لم تُدرج التزامًا بتعليمات العمل | تمارين «Vrai ou Faux» و«Répondez aux questions» المكتوبة في الكتاب لم تُنسخ حرفيًا، وبُنيت أسئلة جديدة من نصوص الدروس نفسها | أسئلة الاستماع (compréhension de l’oral) لم تُدرج التزامًا بتعليمات العمل | تمارين «Vrai ou Faux» و«Répondez aux questions» المكتوبة في الكتاب لم تُنسخ حرفيًا، وبُنيت أسئلة جديدة من نصوص الدروس نفسها",
    questions: [
        {
            id: "fr1su1-901",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Types de voyage",
            level: "سهل",
            text: "Quels sont les trois types de voyages présentés dans le forum « Voyageurs du Monde » ?",
            options: [
                "Le camping, la croisière et le safari",
                "Le voyage d’affaires, le pèlerinage et la colonie",
                "Le train, l’avion et le bateau",
                "Le tourisme de masse, le séjour immersif chez l’habitant et le voyage virtuel"
            ],
            answer: 3,
            explain: "المنتدى يعرض ثلاثة أنواع: السياحة الجماعية، والإقامة المندمجة عند السكان المحليين، والسفر الافتراضي داخل ألعاب الفيديو."
        },
        {
            id: "fr1su1-902",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Sophie et Bali",
            level: "متوسط",
            text: "Selon Sophie, quel était le problème de son voyage à Bali ?",
            options: [
                "La nourriture locale ne lui a pas plu",
                "Elle n’a pas vu assez de temples",
                "On voyait plus de touristes que d’habitants",
                "Les hôtels étaient trop chers"
            ],
            answer: 2,
            explain: "صوفي قضت ثلاثة أسابيع في بالي وزارت عشرين معبدًا، لكنها لاحظت أن عدد السياح كان أكبر من عدد السكان، ومع ذلك وجدت الرحلة مريحة."
        },
        {
            id: "fr1su1-903",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Karim en Égypte",
            level: "متوسط",
            text: "Comment Karim a-t-il découvert l’Égypte ?",
            options: [
                "En faisant des circuits organisés",
                "En suivant un guide touristique classique",
                "En visitant uniquement les pyramides",
                "En habitant chez un ami au Caire et en rencontrant des artisans"
            ],
            answer: 3,
            explain: "كريم أقام شهرين عند صديق في القاهرة، وكان يكتشف حيًا جديدًا كل يوم، وتعلّم من حرفي صناعة المصابيح."
        },
        {
            id: "fr1su1-904",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Nina et le jeu",
            level: "متوسط",
            text: "Qu’a fait Nina pendant son « voyage virtuel » ?",
            options: [
                "Elle a photographié des monuments historiques",
                "Elle a appris à coder pour créer une version du temple d’Abou Simbel dans un jeu en ligne",
                "Elle a suivi des cours de français en présentiel",
                "Elle a réservé un billet d’avion pour Montréal"
            ],
            answer: 1,
            explain: "نينا لم تخرج من غرفتها، بل تعلّمت البرمجة لتبني نسخة من معبد أبو سمبل في لعبة على الإنترنت، وزارها لاعبون من ليون ومونتريال."
        },
        {
            id: "fr1su1-905",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Le français de Nina",
            level: "متوسط",
            text: "À quoi le français a-t-il servi à Nina ?",
            options: [
                "À passer un examen de langue",
                "À travailler dans un hôtel",
                "À discuter avec d’autres joueurs du jeu en ligne",
                "À écrire un livre de voyage"
            ],
            answer: 2,
            explain: "نينا قالت إن الفرنسية ساعدتها على التحاور مع اللاعبين الآخرين في اللعبة."
        },
        {
            id: "fr1su1-906",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "L’imparfait",
            level: "متوسط",
            text: "L’imparfait s’emploie pour :",
            options: [
                "raconter une action précise et terminée",
                "exprimer un ordre",
                "décrire une habitude, une atmosphère ou une action qui durait",
                "parler d’une action future certaine"
            ],
            answer: 2,
            explain: "الماضي الناقص (imparfait) يصف العادة والجو العام والحدث المستمر، مثل: «Chaque matin, on prenait le petit-déjeuner»."
        },
        {
            id: "fr1su1-907",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Le passé composé",
            level: "متوسط",
            text: "Le passé composé s’emploie pour :",
            options: [
                "raconter une action précise, un changement, quelque chose qui a commencé et fini",
                "répéter une habitude du passé",
                "décrire une ambiance",
                "donner une définition"
            ],
            answer: 0,
            explain: "الماضي المركب (passé composé) يحكي حدثًا محددًا انتهى، مثل: «J’ai visité vingt temples»."
        },
        {
            id: "fr1su1-908",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Habitude au passé",
            level: "متوسط",
            text: "Quelle phrase exprime une habitude au passé ?",
            options: [
                "J’ai visité vingt temples.",
                "Un artisan m’a appris à fabriquer des lampes.",
                "Je suis resté deux mois en Égypte.",
                "Chaque matin, on prenait le petit-déjeuner à l’hôtel."
            ],
            answer: 3,
            explain: "عبارة «كل صباح كنا نفطر في الفندق» تصف عادة متكررة، فتأخذ الماضي الناقص، أما الأفعال الأخرى فماضٍ مركب أحداثه محددة."
        },
        {
            id: "fr1su1-909",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Connecteurs chronologiques",
            level: "متوسط",
            text: "Quels mots servent à organiser un récit dans le temps ?",
            options: [
                "D’abord, ensuite, puis, finalement",
                "Parce que, à cause de, donc",
                "À mon avis, selon moi, je trouve que",
                "Pourtant, en revanche, contrairement à"
            ],
            answer: 0,
            explain: "روابط الترتيب الزمني مثل «أولًا، ثم، بعد ذلك، أخيرًا» تنظم تعاقب الأحداث في الحكاية."
        },
        {
            id: "fr1su1-910",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Expression du point de vue",
            level: "متوسط",
            text: "Quelle expression sert à donner son point de vue ?",
            options: [
                "Chaque matin",
                "D’abord",
                "Il ne faut pas",
                "À mon avis"
            ],
            answer: 3,
            explain: "لإبداء الرأي تُستخدم تعبيرات مثل «À mon avis» و«Selon moi» و«Je trouve que»."
        },
        {
            id: "fr1su1-911",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Souvenir de voyage",
            level: "متوسط",
            text: "Dans la mission d’écriture de Chloé, le paragraphe qui raconte un souvenir précis utilise :",
            options: [
                "l’impératif",
                "le futur simple",
                "l’imparfait seulement",
                "le passé composé"
            ],
            answer: 3,
            explain: "الفقرة الثانية تحكي ذكرى محددة غيّرت الرحلة، فتستخدم الماضي المركب مع روابط زمنية."
        },
        {
            id: "fr1su1-912",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 1 : Voyager autrement, comment ?",
            topic: "Décrire l’ambiance",
            level: "متوسط",
            text: "Pour décrire l’ambiance d’un voyage, on utilise :",
            options: [
                "les pronoms possessifs",
                "le futur simple",
                "l’imparfait et les connecteurs chronologiques",
                "le passé composé uniquement"
            ],
            answer: 2,
            explain: "وصف الجو والمكان وما كان يحدث كل يوم يحتاج الماضي الناقص مع روابط الترتيب."
        },
        {
            id: "fr1su1-913",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "Maya Bay",
            level: "متوسط",
            text: "Pourquoi Maya Bay a-t-elle été fermée ?",
            options: [
                "Le film La Plage était trop célèbre",
                "Les bateaux déversaient du carburant et les coraux sont morts",
                "Les touristes ont construit des hôtels",
                "Il y avait trop de poissons"
            ],
            answer: 1,
            explain: "خليج مايا أُغلق لأن القوارب كانت تلقي الوقود فمات المرجان، وهو مثال على أثر السياحة الجماعية."
        },
        {
            id: "fr1su1-914",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "Les randonneurs de l’Everest",
            level: "متوسط",
            text: "Que doivent rapporter les randonneurs de l’Everest ?",
            options: [
                "Leurs déchets",
                "Des bouteilles d’oxygène",
                "Des photos souvenirs",
                "Des tentes neuves"
            ],
            answer: 0,
            explain: "متسلقو إيفرست مطالبون بإعادة نفاياتهم معهم، فذلك من صور حماية الجبل من آثار الزوار."
        },
        {
            id: "fr1su1-915",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "Les temples de Louxor",
            level: "متوسط",
            text: "Qu’est-ce qui menace les temples de Louxor ?",
            options: [
                "Les guides touristiques",
                "Les caméras des touristes",
                "Les restaurants trop proches",
                "Le réchauffement climatique et l’humidité"
            ],
            answer: 3,
            explain: "معابد الأقصر تهددها حرارة المناخ ورطوبته، وهو ما يضع التراث في خطر."
        },
        {
            id: "fr1su1-916",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "But de l’article",
            level: "متوسط",
            text: "Quel est le but de l’article sur les impacts du tourisme ?",
            options: [
                "Vendre des voyages en Thaïlande",
                "Critiquer les pyramides d’Égypte",
                "Montrer les impacts négatifs du tourisme",
                "Encourager les gens à ne plus voyager"
            ],
            answer: 2,
            explain: "المقال يعرض الآثار السلبية للسياحة ليُفهم الطلاب أن السفر يحتاج وعيًا، لا أن يمتنعوا عنه."
        },
        {
            id: "fr1su1-917",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "La pollution",
            level: "متوسط",
            text: "Comment le lexique définit-il « la pollution » ?",
            options: [
                "Le nombre de touristes dans un lieu",
                "La présence de déchets ou de substances dangereuses dans la nature",
                "La quantité de CO₂ émise par un vol",
                "L’augmentation de la température de la Terre"
            ],
            answer: 1,
            explain: "التلوث هو وجود نفايات أو مواد خطرة في الطبيعة، ويختلف عن البصمة الكربونية وعن الاحترار."
        },
        {
            id: "fr1su1-918",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "Les déchets",
            level: "متوسط",
            text: "Que sont « les déchets » ?",
            options: [
                "Ce qu’on jette, ce qui n’est plus utile",
                "Un effet positif du voyage",
                "La nature qui nous entoure",
                "Un très grand nombre de touristes"
            ],
            answer: 0,
            explain: "النفايات هي ما يُرمى ولا يبقى له نفع، كالبلاستيك والعلب وبقايا الطعام."
        },
        {
            id: "fr1su1-919",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "Empreinte carbone",
            level: "متوسط",
            text: "Qu’est-ce que « l’empreinte carbone » ?",
            options: [
                "La surface d’un site protégé",
                "La température moyenne d’une région",
                "La quantité de CO₂ émise par un vol, une voiture, etc.",
                "Le nombre de visiteurs d’un musée"
            ],
            answer: 2,
            explain: "البصمة الكربونية هي كمية ثاني أكسيد الكربون التي تنتجها رحلة طيران أو سيارة أو أي نشاط."
        },
        {
            id: "fr1su1-920",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "Cause et conséquence",
            level: "متوسط",
            text: "Quelles expressions introduisent une cause ?",
            options: [
                "Pourtant, en revanche",
                "Donc, alors",
                "Parce que, à cause de",
                "Pour, afin de"
            ],
            answer: 2,
            explain: "تُقدَّم السببية بـ«parce que» و«à cause de»، أما النتيجة فبـ«donc» و«alors»."
        },
        {
            id: "fr1su1-921",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 2 : Le tourisme : chance ou danger ?",
            topic: "Le surtourisme",
            level: "متوسط",
            text: "Qu’est-ce que « le tourisme de masse » ?",
            options: [
                "Un très grand nombre de touristes qui visitent le même endroit",
                "Un séjour dans un écolodge",
                "Un voyage chez l’habitant",
                "Un voyage virtuel dans un jeu"
            ],
            answer: 0,
            explain: "السياحة الجماعية تعني توافد أعداد ضخمة من الزوار إلى المكان نفسه، وهو ما يسبب الضغط على المواقع."
        },
        {
            id: "fr1su1-922",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "Écotourisme",
            level: "سهل",
            text: "Qu’est-ce que l’écotourisme ?",
            options: [
                "Voyager tout en respectant la nature et les populations locales",
                "Voyager uniquement en avion",
                "Voyager sans se soucier de la nature",
                "Voyager dans les hôtels les plus chers"
            ],
            answer: 0,
            explain: "السياحة البيئية هي السفر مع احترام الطبيعة والسكان المحليين، وهي البديل المسؤول عن السياحة الجماعية."
        },
        {
            id: "fr1su1-923",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "Costa Rica",
            level: "متوسط",
            text: "Quelle énergie certains hôtels utilisent-ils au Costa Rica ?",
            options: [
                "Des générateurs bruyants",
                "Du plastique",
                "Du charbon",
                "De l’énergie solaire"
            ],
            answer: 3,
            explain: "في كوستاريكا تعتمد بعض الفنادق على الطاقة الشمسية، وهي ممارسة من ممارسات السياحة البيئية."
        },
        {
            id: "fr1su1-924",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "Parc des Écrins",
            level: "متوسط",
            text: "Que font les randonneurs dans le parc national des Écrins ?",
            options: [
                "Ils jettent leurs déchets dans la nature",
                "Ils cueillent des fleurs",
                "Ils nourrissent les animaux",
                "Ils emportent un sac pour rapporter tous leurs déchets"
            ],
            answer: 3,
            explain: "حديقة إيكرين الفرنسية تنظم جولات «بلا نفايات»، فيحمل كل متنزه كيسًا يعيد فيه نفاياته."
        },
        {
            id: "fr1su1-925",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "M. Gamal",
            level: "متوسط",
            text: "Combien de personnes M. Gamal accepte-t-il au maximum dans ses groupes ?",
            options: [
                "Deux personnes",
                "Cinquante personnes",
                "Vingt personnes",
                "Huit personnes"
            ],
            answer: 3,
            explain: "السيد جمال يحدّ مجموعاته بثمانية أفراد، ويطلب البقاء على المسارات وعدم لمس النقوش."
        },
        {
            id: "fr1su1-926",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "Obligation",
            level: "متوسط",
            text: "Quelle expression exprime l’obligation ?",
            options: [
                "Pourtant / en revanche",
                "Pour / afin de",
                "Il ne faut pas",
                "Il faut / on doit"
            ],
            answer: 3,
            explain: "الإلزام يُعبَّر عنه بـ«il faut» و«on doit»، أما «il ne faut pas» فيعبر عن المنع."
        },
        {
            id: "fr1su1-927",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "Interdiction",
            level: "متوسط",
            text: "Quelle expression exprime l’interdiction ?",
            options: [
                "Il ne faut pas",
                "On doit",
                "Afin de",
                "Il faut"
            ],
            answer: 0,
            explain: "المنع يُصاغ بـ«il ne faut pas»، كما في: «Il ne faut pas toucher les fresques»."
        },
        {
            id: "fr1su1-928",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "Règle d’or",
            level: "متوسط",
            text: "Quelle est la « règle d’or » du texte sur l’écotourisme ?",
            options: [
                "Prendre beaucoup de photos",
                "Laisser chaque lieu aussi propre qu’on l’a trouvé, ou même plus propre",
                "Choisir les hôtels les moins chers",
                "Visiter le plus de sites possible en peu de jours"
            ],
            answer: 1,
            explain: "القاعدة الذهبية هي ترك كل مكان نظيفًا كما وجدناه أو أنظف، وهي جوهر السلوك المسؤول."
        },
        {
            id: "fr1su1-929",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 3 : Voyager sans détruire, c’est possible ?",
            topic: "Comportement responsable",
            level: "متوسط",
            text: "Lequel de ces comportements est responsable selon la leçon ?",
            options: [
                "Rester sur les sentiers balisés",
                "Nourrir les animaux sauvages",
                "Toucher les fresques des tombes",
                "Cueillir les fleurs"
            ],
            answer: 0,
            explain: "السلوك المسؤول هو البقاء على المسارات المعلَّمة وعدم إيذاء النباتات أو الحيوانات أو النقوش."
        },
        {
            id: "fr1su1-930",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Le futur simple",
            level: "متوسط",
            text: "Le futur simple sert à :",
            options: [
                "décrire une action en cours",
                "donner un ordre",
                "raconter une habitude du passé",
                "parler de ce qui se passera dans l’avenir"
            ],
            answer: 3,
            explain: "المستقبل البسيط (futur simple) يُستعمل للحديث عما سيحدث في المستقبل، كتوقعات السفر سنة ٢٠٥٠."
        },
        {
            id: "fr1su1-931",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Avions du futur",
            level: "متوسط",
            text: "Quelles solutions les ingénieurs envisagent-ils pour réduire les émissions des avions ?",
            options: [
                "Augmenter le nombre de vols",
                "Utiliser uniquement du charbon",
                "Utiliser d’autres sources d’énergie et développer des appareils plus économes",
                "Supprimer les aéroports"
            ],
            answer: 2,
            explain: "من الحلول المطروحة: الهيدروجين والكهرباء والوقود الاصطناعي، مع تطوير طائرات أقل استهلاكًا للطاقة."
        },
        {
            id: "fr1su1-932",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Réalité virtuelle",
            level: "متوسط",
            text: "À quoi servira la réalité virtuelle selon le texte ?",
            options: [
                "À visiter des sites comme les pyramides depuis son salon",
                "À transporter les voyageurs",
                "À remplacer les guides touristiques",
                "À construire des hôtels"
            ],
            answer: 0,
            explain: "الواقع الافتراضي سيتيح زيارة الأهرامات أو سور الصين العظيم من المنزل، ويحمي المواقع الهشة من التلف."
        },
        {
            id: "fr1su1-933",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Tourisme de proximité",
            level: "متوسط",
            text: "Qu’est-ce que le tourisme de proximité ?",
            options: [
                "Un tourisme dans les pays lointains",
                "Un tourisme qui privilégie les destinations proches",
                "Un tourisme uniquement virtuel",
                "Un tourisme réservé aux étudiants"
            ],
            answer: 1,
            explain: "سياحة القرب تعني تفضيل وجهات قريبة لتجنّب الرحلات الطويلة، وقد بدأ السيد جمال يقدم مسارات قريبة بالقطار."
        },
        {
            id: "fr1su1-934",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Expression du but",
            level: "متوسط",
            text: "Quelles expressions servent à exprimer le but ?",
            options: [
                "Il ne faut pas",
                "Donc / alors",
                "Parce que / à cause de",
                "Pour / afin de"
            ],
            answer: 3,
            explain: "الغرض يُعبَّر عنه بـ«pour» و«afin de» متبوعين بمصدر، كما في: «Afin de protéger les sites fragiles»."
        },
        {
            id: "fr1su1-935",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Écolodges",
            level: "متوسط",
            text: "En France, les plateformes mettront les voyageurs en relation avec :",
            options: [
                "des chaînes d’hôtels internationales",
                "des écolodges et des guides locaux",
                "des compagnies aériennes",
                "des usines de carburant"
            ],
            answer: 1,
            explain: "منصات فرنسية ستصل المسافرين بنُزل بيئية ومرشدين محليين، في إطار سياحة القرب."
        },
        {
            id: "fr1su1-936",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Voyager moins loin",
            level: "متوسط",
            text: "Que pensent de nombreux experts de l’avenir du voyage ?",
            options: [
                "On voyagera seulement en avion",
                "On voyagera beaucoup plus loin",
                "On voyagera moins loin",
                "On ne voyagera plus du tout"
            ],
            answer: 2,
            explain: "يرى كثير من الخبراء أن الناس سيسافرون مسافات أقصر في المستقبل، حفاظًا على البيئة."
        },
        {
            id: "fr1su1-937",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Leçon 4 : Le voyage de demain !",
            topic: "Protéger les sites",
            level: "متوسط",
            text: "Comment les visites virtuelles peuvent-elles protéger les sites fragiles ?",
            options: [
                "Elles construisent des protections en pierre",
                "Les touristes peuvent découvrir le patrimoine sans le toucher ni l’abîmer",
                "Elles ferment les sites au public",
                "Elles empêchent les gens de voyager"
            ],
            answer: 1,
            explain: "الزيارات الافتراضية تتيح التعرف على التراث دون لمسه أو إتلافه، فتحمي المواقع الهشة."
        },
        {
            id: "fr1su1-938",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Voyage et découverte du monde",
            topic: "Ibn Battouta",
            level: "متوسط",
            text: "Qui est Ibn Battouta ?",
            options: [
                "Un guide touristique égyptien",
                "Un ingénieur du tourisme",
                "Un explorateur et écrivain arabo-berbère né à Tanger",
                "Un écrivain français contemporain"
            ],
            answer: 2,
            explain: "ابن بطوطة مستكشف وكاتب عربي أمازيغي وُلد في طنجة، ويُعد من أكبر الرحالة في التاريخ."
        },
        {
            id: "fr1su1-939",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Voyage et découverte du monde",
            topic: "La Rihla",
            level: "متوسط",
            text: "Comment s’appelle le livre où Ibn Battouta a dicté le récit de ses voyages ?",
            options: [
                "Les forêts de Sibérie",
                "La Rihla (Le Voyage)",
                "Voyageurs du Monde",
                "Le Guide éco-responsable"
            ],
            answer: 1,
            explain: "ابن بطوطة أملى رحلة رحلاته في كتاب شهير اسمه «الرحلة»، يصف فيه المدن والعادات واللقاءات."
        },
        {
            id: "fr1su1-940",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Voyage et découverte du monde",
            topic: "Les voyages d’Ibn Battouta",
            level: "متوسط",
            text: "Quelles régions Ibn Battouta a-t-il parcourues ?",
            options: [
                "L’Antarctique",
                "L’Amérique du Nord et l’Australie",
                "L’Afrique, le Moyen-Orient, l’Inde, la Chine et l’Asie du Sud-Est",
                "L’Europe du Nord uniquement"
            ],
            answer: 2,
            explain: "طاف ابن بطوطة قرابة ثلاثين عامًا في إفريقيا والشرق الأوسط والهند والصين وجنوب شرق آسيا."
        },
        {
            id: "fr1su1-941",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Voyage et découverte du monde",
            topic: "Sylvain Tesson",
            level: "متوسط",
            text: "Qui est Sylvain Tesson ?",
            options: [
                "Un professeur de grammaire",
                "Un explorateur du XIVe siècle",
                "Un écrivain-voyageur français contemporain",
                "Un réalisateur de cinéma"
            ],
            answer: 2,
            explain: "سيلفان تيسون كاتب ورحالة فرنسي معاصر، عرف برحلاته سيرًا على الأقدام وعلى ظهر الخيل وبعزلته في سيبيريا."
        },
        {
            id: "fr1su1-942",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Voyage et découverte du monde",
            topic: "Dans les forêts de Sibérie",
            level: "متوسط",
            text: "De quoi parle le livre « Dans les forêts de Sibérie » ?",
            options: [
                "Des six mois que Tesson a passés seul dans une cabane au bord du lac Baïkal",
                "D’un séjour dans un hôtel au Costa Rica",
                "D’un voyage en avion à hydrogène",
                "D’une traversée du désert en train"
            ],
            answer: 0,
            explain: "الكتاب يحكي ستة أشهر قضاها تيسون وحده في كوخ على بحيرة بايكال، ويصف الطبيعة والصمت وتحوّله الداخلي."
        },
        {
            id: "fr1su1-943",
            unit: "Unité 1 : Voyager autrement",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Voyage et découverte du monde",
            topic: "Vision du voyage",
            level: "متوسط",
            text: "Que défend Sylvain Tesson face à la vitesse et au tourisme de masse ?",
            options: [
                "Un voyage lent, solitaire et respectueux de la nature",
                "Un voyage plus rapide et plus fréquent",
                "Un voyage dans les grands hôtels",
                "Un voyage uniquement virtuel"
            ],
            answer: 0,
            explain: "تيسون يدافع عن سفر بطيء وفردي يحترم الطبيعة، وينتقد الإفراط في التنقل."
        },
        {
            id: "fr1su2-901",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "La course à pied",
            level: "سهل",
            text: "Pourquoi la course à pied est-elle l’une des activités les plus accessibles ?",
            options: [
                "Il faut un entraîneur personnel",
                "Une paire de chaussures adaptées suffit",
                "Il faut une piscine",
                "Il faut un terrain et des partenaires"
            ],
            answer: 1,
            explain: "الجري من أيسر الأنشطة لأن ما يحتاجه حذاء مناسب فقط، وهو غالبًا أقل تكلفة من السباحة أو التنس."
        },
        {
            id: "fr1su2-902",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "La natation",
            level: "متوسط",
            text: "Quel avantage la natation présente-t-elle ?",
            options: [
                "Elle ne demande aucun effort",
                "Elle se pratique sans eau",
                "Elle ne muscle aucun membre",
                "Elle sollicite de nombreux muscles en exerçant moins de pression sur le corps"
            ],
            answer: 3,
            explain: "السباحة تشغّل عضلات كثيرة، ويخفف الماء الضغط على الجسم، فتناسب من يحتاج جهدًا أقل تأثيرًا على المفاصل."
        },
        {
            id: "fr1su2-903",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "La musculation",
            level: "متوسط",
            text: "Que permet la musculation ?",
            options: [
                "Remplacer les sports collectifs",
                "Renforcer les muscles de façon ciblée et adapter les exercices à ses objectifs",
                "Éviter tout conseil d’entraîneur",
                "Développer seulement l’endurance"
            ],
            answer: 1,
            explain: "تمارين القوة تقوّي العضلات بشكل موجّه ويمكن تكييفها حسب الهدف، لكن Technique الصحيحة مهمة في البداية."
        },
        {
            id: "fr1su2-904",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "Sports collectifs",
            level: "متوسط",
            text: "Qu’est-ce que le football développe selon l’article ?",
            options: [
                "La coordination, la communication et l’esprit d’équipe",
                "La force des bras",
                "La mémoire des règles seulement",
                "L’endurance en solitaire"
            ],
            answer: 0,
            explain: "الرياضات الجماعية ككرة القدم تنمّي التناسق والتواصل وروح الفريق، لكنها تحتاج ملعبًا ورفاقًا."
        },
        {
            id: "fr1su2-905",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "L’e-sport",
            level: "متوسط",
            text: "Quelles qualités l’e-sport mobilise-t-il ?",
            options: [
                "La souplesse et l’équilibre",
                "La concentration, la stratégie et la rapidité de réaction",
                "La voix et le chant",
                "La force physique et l’endurance"
            ],
            answer: 1,
            explain: "الرياضة الإلكترونية تعتمد على التركيز والاستراتيجية وسرعة رد الفعل، وتُقام لها منافسات."
        },
        {
            id: "fr1su2-906",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "Le comparatif",
            level: "متوسط",
            text: "Quelle est la forme du comparatif avec un adjectif ?",
            options: [
                "plus de / moins de + nom",
                "plus / moins / aussi + adjectif + que",
                "verbe + le plus",
                "le / la / les plus + adjectif"
            ],
            answer: 1,
            explain: "المقارنة بين عنصرين بالصفة تكون بـ«plus / moins / aussi + صفة + que»."
        },
        {
            id: "fr1su2-907",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "Le superlatif",
            level: "متوسط",
            text: "Quelle est la forme du superlatif avec un adjectif ?",
            options: [
                "le / la / les plus (ou moins) + adjectif",
                "plus + adjectif + que",
                "moins de + nom",
                "autant de + nom + que"
            ],
            answer: 0,
            explain: "التفضيل يُصاغ بـ«le / la / les plus أو moins + الصفة»، كما في: «l’activité la plus adaptée»."
        },
        {
            id: "fr1su2-908",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "Formes irrégulières",
            level: "متوسط",
            text: "Quel est le comparatif irrégulier de « bon » ?",
            options: [
                "le plus bon",
                "mieux",
                "plus bon",
                "meilleur"
            ],
            answer: 3,
            explain: "«bon» شاذة، فمقارنتها «meilleur» وتفضيلها «le meilleur»، أما «bien» فمقارنتها «mieux»."
        },
        {
            id: "fr1su2-909",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 1 : Pratiquer un sport",
            topic: "Comparer des noms",
            level: "متوسط",
            text: "Pour comparer deux noms on utilise :",
            options: [
                "plus de / moins de / autant de + nom + que",
                "le plus de + verbe",
                "plus + adjectif + que",
                "aussi + verbe + que"
            ],
            answer: 0,
            explain: "مقارنة الكميات بين اسمين تكون بـ«plus de / moins de / autant de + اسم + que»."
        },
        {
            id: "fr1su2-910",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 2 : Alimentation et santé",
            topic: "Sophie",
            level: "متوسط",
            text: "Que mange Sophie le matin ?",
            options: [
                "Des chips et un soda",
                "Des céréales complètes, un fruit et un peu de yaourt",
                "Un sandwich et une barre chocolatée",
                "Rien du tout"
            ],
            answer: 1,
            explain: "صوفي تبدأ يومها بحبوب كاملة وفاكهة وقليل من الزبادي، وتحرص على تنويع وجباتها."
        },
        {
            id: "fr1su2-911",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 2 : Alimentation et santé",
            topic: "Karim_gamer",
            level: "متوسط",
            text: "Quelles sont les habitudes alimentaires de Karim pendant les tournois ?",
            options: [
                "Il mange beaucoup de légumes",
                "Il mange trop de sandwichs, de chips et de barres chocolatées",
                "Il prend trois repas équilibrés",
                "Il boit surtout de l’eau"
            ],
            answer: 1,
            explain: "كريم يعترف بأن عاداته غير منتظمة في البطولات: سندويتشات وشيبس وألواح شوكولاتة وكثير من المشروبات الغازية."
        },
        {
            id: "fr1su2-912",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 2 : Alimentation et santé",
            topic: "Hydratation",
            level: "متوسط",
            text: "Que reproche Karim à ses propres habitudes ?",
            options: [
                "Il mange trop de légumes",
                "Il dort trop tôt",
                "Il boit beaucoup de soda et pas assez d’eau",
                "Il boit trop d’eau"
            ],
            answer: 2,
            explain: "كريم يشرب كثيرًا من المشروبات الغازية وقليلًا من الماء، ويعرف أن هذا ليس مثاليًا."
        },
        {
            id: "fr1su2-913",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 2 : Alimentation et santé",
            topic: "Articles partitifs",
            level: "متوسط",
            text: "Quand la quantité n’est pas précisée, on emploie :",
            options: [
                "le / la / les",
                "un / une",
                "beaucoup de",
                "du / de la / de l’ / des"
            ],
            answer: 3,
            explain: "عند عدم تحديد الكمية تُستخدم أدوات التجزئة «du, de la, de l’, des»، كما في: «Je mange du pain»."
        },
        {
            id: "fr1su2-914",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 2 : Alimentation et santé",
            topic: "Quantificateurs",
            level: "متوسط",
            text: "Quelles expressions précisent une quantité ?",
            options: [
                "du / de la / des",
                "pour / afin de",
                "le / la / les",
                "beaucoup de / un peu de / trop de / assez de"
            ],
            answer: 3,
            explain: "الكميات المحددة تُعبَّر عنها بـ«beaucoup de, un peu de, trop de, assez de, pas assez de»."
        },
        {
            id: "fr1su2-915",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 2 : Alimentation et santé",
            topic: "Négation avec quantité",
            level: "متوسط",
            text: "À la forme négative, comment dit-on « Je bois du soda » ?",
            options: [
                "Je ne bois pas du soda",
                "Je ne bois pas de soda",
                "Je ne bois de soda pas",
                "Je bois pas de soda"
            ],
            answer: 1,
            explain: "في النفي تتحول «du» إلى «de»: «Je ne bois pas de soda»، وكذلك «je ne mange jamais de chips»."
        },
        {
            id: "fr1su2-916",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 2 : Alimentation et santé",
            topic: "Alimentation équilibrée",
            level: "متوسط",
            text: "Qu’est-ce qu’une alimentation équilibrée selon le forum ?",
            options: [
                "Uniquement des barres chocolatées",
                "Un seul type d’aliment chaque jour",
                "Une alimentation variée avec des légumes, des féculents, des protéines et de l’eau",
                "Des repas sautés régulièrement"
            ],
            answer: 2,
            explain: "التغذية المتوازنة تعني التنويع: خضروات ونشويات وبروتينات وماء، مع تقليل الشيبس والمشروبات الغازية."
        },
        {
            id: "fr1su2-917",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Avant l’effort",
            level: "متوسط",
            text: "Quel est l’objectif de l’alimentation avant l’effort ?",
            options: [
                "Boire seulement du soda",
                "Arriver avec assez d’énergie, sans inconfort",
                "Manger le plus possible",
                "Sauter tous les repas"
            ],
            answer: 1,
            explain: "قبل الجهد يُستهدف الوصول بطاقة كافية دون انزعاج، فوجبة متنوعة قبل ساعات أفضل من وجبة ثقيلة قبل النشاط مباشرة."
        },
        {
            id: "fr1su2-918",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Féculents",
            level: "متوسط",
            text: "Quels aliments peuvent faire partie du repas avant l’effort ?",
            options: [
                "Les féculents comme le riz, les pâtes, le pain ou la semoule",
                "Les boissons énergisantes",
                "Les sucreries",
                "Les compléments alimentaires seulement"
            ],
            answer: 0,
            explain: "النشويات كالأرز والمعكرونة والخبز والسميد تمدّ الجسم بالطاقة قبل الجهد."
        },
        {
            id: "fr1su2-919",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Pendant l’effort",
            level: "متوسط",
            text: "Que suffit-il souvent de boire pendant une activité courte ou modérée ?",
            options: [
                "Du soda",
                "Du jus très sucré",
                "De l’eau",
                "Rien du tout"
            ],
            answer: 2,
            explain: "في النشاط القصير أو المتوسط يكفي الماء غالبًا، مع الشرب بانتظام وتعديل الكمية حسب الحرارة وشدة الجهد."
        },
        {
            id: "fr1su2-920",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Après l’effort",
            level: "متوسط",
            text: "Que comprend la récupération après l’effort ?",
            options: [
                "Un entraînement plus intense",
                "Le repos, l’hydratation et un repas ou une collation adaptés",
                "L’arrêt total de l’eau",
                "La prise de compléments uniquement"
            ],
            answer: 1,
            explain: "الاستشفاء يشمل الراحة وشرب الماء ووجبة أو وجبة خفيفة مناسبة، فالنشويات تعيد مخزون الطاقة والبروتينات تعتني بالعضلات."
        },
        {
            id: "fr1su2-921",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Les compléments",
            level: "متوسط",
            text: "Que dit le texte à propos des compléments alimentaires ?",
            options: [
                "Ils sont obligatoires pour tous",
                "Ils ne remplacent pas une alimentation variée et doivent être utilisés avec prudence",
                "Ils sont sans aucun risque",
                "Ils remplacent les repas"
            ],
            answer: 1,
            explain: "المكمّلات لا تعوّض الغذاء المتنوع، ويجب استخدامها بحذر."
        },
        {
            id: "fr1su2-922",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Pronoms COD",
            level: "متوسط",
            text: "Quel pronom remplace un COD (personne ou chose, sans préposition) ?",
            options: [
                "le / la / l’ / les",
                "y",
                "lui / leur",
                "en"
            ],
            answer: 0,
            explain: "ضمائر المفعول المباشر هي «le, la, l’, les»، كما في: «Je prépare la collation → Je la prépare»."
        },
        {
            id: "fr1su2-923",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Pronoms COI",
            level: "متوسط",
            text: "Quel pronom remplace un COI introduit par « à » et désignant une personne ?",
            options: [
                "lui / leur",
                "le / la / les",
                "en",
                "y"
            ],
            answer: 0,
            explain: "ضمير المفعول غير المباشر للشخص بعد «à» هو «lui / leur»، كما في: «Il parle aux joueurs → Il leur parle»."
        },
        {
            id: "fr1su2-924",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Le pronom en",
            level: "متوسط",
            text: "Quel pronom remplace un groupe introduit par « de, du, de la, des » ?",
            options: [
                "en",
                "le",
                "leur",
                "y"
            ],
            answer: 0,
            explain: "الضمير «en» يعوّض مجموعة مسبوقة بـ«de» أو أداة تجزئة، كما في: «Nous buvons de l’eau → Nous en buvons»."
        },
        {
            id: "fr1su2-925",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 3 : Sport et performance",
            topic: "Le pronom y",
            level: "متوسط",
            text: "Quel pronom remplace un lieu ou un complément introduit par « à » ?",
            options: [
                "le",
                "leur",
                "en",
                "y"
            ],
            answer: 3,
            explain: "الضمير «y» يعوّض مكانًا أو تكملة بـ«à» لغير الأشخاص، كما في: «Elle va à la salle de sport → Elle y va»."
        },
        {
            id: "fr1su2-926",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 4 : Équilibre de vie",
            topic: "Routine de Léa",
            level: "متوسط",
            text: "Comment étaient les journées de Léa il y a un an ?",
            options: [
                "Parfaitement organisées",
                "Sans aucun écran",
                "Consacrées uniquement au sport",
                "Mal organisées : elle se couchait tard et préparait tout au dernier moment"
            ],
            answer: 3,
            explain: "ليا تصف نفسها قبل سنة: سهر متأخر وتحضير في اللحظة الأخيرة ووقت قليل للحركة والأصدقاء."
        },
        {
            id: "fr1su2-927",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 4 : Équilibre de vie",
            topic: "Le matin",
            level: "متوسط",
            text: "Que fait Léa le matin pour commencer la journée plus calmement ?",
            options: [
                "Elle court une heure",
                "Elle allume les écrans dès le réveil",
                "Elle consulte son téléphone seulement après s’être préparée",
                "Elle saute le petit-déjeuner"
            ],
            answer: 2,
            explain: "ليا تحاول تأجيل النظر إلى الهاتف حتى بعد الاستعداد، لتبدأ يومها بهدوء أكبر."
        },
        {
            id: "fr1su2-928",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 4 : Équilibre de vie",
            topic: "Pendant la journée",
            level: "متوسط",
            text: "Que fait Léa entre les cours ?",
            options: [
                "Elle dort en classe",
                "Elle boit du soda",
                "Elle mange des chips",
                "Elle boit de l’eau et prend un fruit ou un yaourt si elle a faim"
            ],
            answer: 3,
            explain: "بين الحصص تشرب ليا الماء وتأخذ فاكهة أو زبادي إن جاعت، وتدوّن أولوياتها في أجندة."
        },
        {
            id: "fr1su2-929",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 4 : Équilibre de vie",
            topic: "Le soir",
            level: "متوسط",
            text: "Pourquoi Léa prépare-t-elle ses affaires le soir ?",
            options: [
                "Pour éviter les devoirs",
                "Pour dormir plus longtemps le matin",
                "Pour sortir plus tard",
                "Pour réduire le stress du matin"
            ],
            answer: 3,
            explain: "تحضير الأشياء في الليل يقلل توتر الصباح، وهي تحاول أيضًا إطفاء الشاشات قبل النوم."
        },
        {
            id: "fr1su2-930",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 4 : Équilibre de vie",
            topic: "Doubles pronoms",
            level: "متوسط",
            text: "Dans « Je montre ma routine à mon frère », comment remplace-t-on les deux compléments ?",
            options: [
                "Je le lui montre",
                "Je la lui montre",
                "Je lui la montre",
                "Je la le montre"
            ],
            answer: 1,
            explain: "عند اجتماع ضمير المفعول المباشر مع غير المباشر يتقدم المفعول المباشر: «Je la lui montre»."
        },
        {
            id: "fr1su2-931",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 4 : Équilibre de vie",
            topic: "Ordre des pronoms",
            level: "متوسط",
            text: "Dans « Tu me prêtes ton agenda ? », quelle est la forme correcte avec deux pronoms ?",
            options: [
                "Tu le me prêtes ?",
                "Tu me le prêtes ?",
                "Tu le lui prêtes ?",
                "Tu me lui prêtes ?"
            ],
            answer: 1,
            explain: "مع ضميري المتكلم والمفعول المباشر يتقدم «me» على «le»: «Tu me le prêtes»."
        },
        {
            id: "fr1su2-932",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Leçon 4 : Équilibre de vie",
            topic: "Équilibre de vie",
            level: "متوسط",
            text: "Qu’est-ce qu’une routine équilibrée selon Léa ?",
            options: [
                "Une journée sans aucune activité physique",
                "Un emploi du temps très chargé",
                "Quelques habitudes simples qui conviennent à chacun, sans chercher la perfection",
                "Une routine parfaite et identique pour tous"
            ],
            answer: 2,
            explain: "ليا تقول إنها لم تصل إلى روتين مثالي، لكنها وجدت عادات بسيطة تناسبها، وهذا جوهر التوازن."
        },
        {
            id: "fr1su2-933",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Corps, santé et mode de vie",
            topic: "Colette",
            level: "متوسط",
            text: "De quoi parlent les romans de Colette ?",
            options: [
                "Du corps, des sensations, de la nature et de la liberté féminine",
                "Des voyages en avion",
                "De la médecine et des hôpitaux",
                "Du commerce et de l’argent"
            ],
            answer: 0,
            explain: "كوليت كاتبة فرنسية كبيرة كتبت عن الجسد والإحساس والطبيعة وحرية المرأة."
        },
        {
            id: "fr1su2-934",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Corps, santé et mode de vie",
            topic: "La Maison de Claudine",
            level: "متوسط",
            text: "De quoi parle « La Maison de Claudine » ?",
            options: [
                "D’un accident de surf",
                "D’un tournoi d’e-sport",
                "De l’enfance de Colette à la campagne, des odeurs, des goûts et du plaisir simple de vivre",
                "D’un voyage au lac Baïkal"
            ],
            answer: 2,
            explain: "الكتاب يستعيد طفولة كوليت في الريف، ويحتفي بعلاقة حسّية سعيدة بالجسد والطبيعة."
        },
        {
            id: "fr1su2-935",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Corps, santé et mode de vie",
            topic: "Maylis de Kerangal",
            level: "متوسط",
            text: "Quels thèmes intéressent Maylis de Kerangal ?",
            options: [
                "Le corps, l’effort, la médecine et les gestes précis",
                "Les voyages virtuels",
                "L’argent et la mode",
                "Le théâtre classique"
            ],
            answer: 0,
            explain: "مايليس دي كيرانغال روائية معاصرة تهتم بالجسد والجهد والطب والحركات الدقيقة."
        },
        {
            id: "fr1su2-936",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Corps, santé et mode de vie",
            topic: "Réparer les vivants",
            level: "متوسط",
            text: "Que raconte « Réparer les vivants » ?",
            options: [
                "Les heures qui suivent l’accident d’un jeune surfeur et le parcours de son cœur destiné à une transplantation",
                "La vie d’une joueuse de tennis",
                "Un séjour dans un écolodge",
                "L’histoire d’un explorateur du XIVe siècle"
            ],
            answer: 0,
            explain: "الرواية تحكي الساعات التي تلي حادث شاب يمارس ركوب الأمواج، ورحلة قلبه المخصص للزرع."
        },
        {
            id: "fr1su2-937",
            unit: "Unité 2 : Sport et alimentation",
            lesson: "Point culture : Écrivains d’hier et d’aujourd’hui — Corps, santé et mode de vie",
            topic: "Deux visions du corps",
            level: "متوسط",
            text: "Quelle opposition le Point culture met-il en valeur ?",
            options: [
                "Une vision sportive chez Colette et une vision commerciale chez Kerangal",
                "Deux visions identiques du corps",
                "Une vision religieuse et une vision politique",
                "Une vision libre et sensorielle du corps chez Colette et une vision médicalisée chez Maylis de Kerangal"
            ],
            answer: 3,
            explain: "المقارنة بين رؤية كوليت الحسّية الحرة للجسد ورؤية دي كيرانغال الطبية التي ترى الجسد هشًا وثمينًا."
        }
    ]
};
