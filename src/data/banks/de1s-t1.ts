import type { Bank } from '../types';

export const bank: Bank = {
    id: "de1s-t1",
    stage: "المرحلة الثانوية",
    grade: "الصف الأول الثانوي",
    subject: "اللغة الألمانية (لغة ثانية)",
    term: "الترم الأول",
    unit: "الفصل الدراسي الأول",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الألمانية (لغة ثانية) (الصف الأول الثانوي) — الترم الأول. الصفحات: ص٧-ص٤٧ (الكتاب صور بلا طبقة نص، قُرئت الصفحات كصور وبنص آلي، وأُيدت صفحات القواعد ١٥ و٢٥ و٣٥ و٤٥ بالصور). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: Lektion 1: Guten Tag. Mein Name ist ... — ص١٠-ص١٤: تمارين الاستماع والbuchstabieren والأشكال المصورة لا تصلح كاختيار من متعدد بلا صوت | Lektion 2: Familie und Freunde — ص١٨-ص٢٤: حوارات الاستماع وتمارين ملء الاستمارات أنشطة أداء | Lektion 3: Essen und Trinken — ص٢٨-ص٣٤: تمارين الاستماع وأسعار مسموعة وتمارين السوق الشفهية | Lektion 4: Meine Wohnung — ص٣٨-ص٤٤: تمارين الاستماع ووصف الصور وإعلانات الشقق الحرة",
    questions: [
        {
            id: "de1s-1001",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "سهل",
            text: "Was sagt man beim Abschied am Telefon?",
            options: [
                "Auf Wiederhören.",
                "Guten Morgen.",
                "Freut mich.",
                "Wie bitte?"
            ],
            answer: 0,
            "page": "8",
            explain: "في نهاية المكالمة الهاتفية نستخدم Auf Wiederhören، أما عند الوداع المباشر فـ Auf Wiedersehen."
        },
        {
            id: "de1s-1002",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Ergänze: «Woher ___ du?»",
            options: [
                "kommst",
                "komme",
                "kommen",
                "kommt"
            ],
            answer: 0,
            "page": "8",
            explain: "مع الضمير du يأخذ الفعل kommen الصيغة kommst."
        },
        {
            id: "de1s-1003",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "سهل",
            text: "Ergänze: «Ich ___ aus Finnland.»",
            options: [
                "komme",
                "kommst",
                "kommen",
                "kommt"
            ],
            answer: 0,
            "page": "8",
            explain: "مع ich تكون الصيغة komme، وحرف الجر aus يعبر عن الأصل: Ich komme aus Finnland."
        },
        {
            id: "de1s-1004",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Ergänze: «Du ___ Timo.» (Verb: heißen)",
            options: [
                "heißt",
                "heiße",
                "heißen",
                "heißt du"
            ],
            answer: 0,
            "page": "8",
            explain: "مع du يصبح heißen صيغة heißt، كما في جدول تصريف الأفعال."
        },
        {
            id: "de1s-1005",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Ergänze: «Sie ___ gut Deutsch.» (Verb: sprechen)",
            options: [
                "sprechen",
                "spricht",
                "sprechst",
                "spreche"
            ],
            answer: 0,
            "page": "8",
            explain: "مع Sie (صيغة الاحترام) يبقى الفعل sprechen في صيغة المصدر: Sie sprechen."
        },
        {
            id: "de1s-1006",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Ergänze: «___ ist das?» – «Das ist Frau Huber.»",
            options: [
                "Wer",
                "Wie",
                "Woher",
                "Was"
            ],
            answer: 0,
            "page": "8",
            explain: "السؤال عن شخص يكون بـ Wer، ومعناه من؟."
        },
        {
            id: "de1s-1007",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "سهل",
            text: "Ergänze: «Wie ___ Sie?»",
            options: [
                "heißen",
                "heißt",
                "heiße",
                "heiß"
            ],
            answer: 0,
            "page": "8",
            explain: "السؤال عن الاسم مع صيغة الاحترام: Wie heißen Sie؟"
        },
        {
            id: "de1s-1008",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Welche Form des Verbs «sein» gehört zu «du»?",
            options: [
                "bist",
                "bin",
                "sind",
                "ist"
            ],
            answer: 0,
            "page": "8",
            explain: "تصريف sein: ich bin, du bist, Sie sind."
        },
        {
            id: "de1s-1009",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "سهل",
            text: "Was sagt man am Morgen?",
            options: [
                "Guten Morgen.",
                "Guten Abend.",
                "Gute Nacht.",
                "Auf Wiedersehen."
            ],
            answer: 0,
            "page": "8",
            explain: "تحية الصباح هي Guten Morgen، أما Guten Abend فتحية المساء وGute Nacht عند النوم."
        },
        {
            id: "de1s-1010",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Welche Wendung benutzt man, um sich zu entschuldigen?",
            options: [
                "Entschuldigung.",
                "Freut mich.",
                "Vielen Dank.",
                "Auf Wiederhören."
            ],
            answer: 0,
            "page": "8",
            explain: "Entschuldigung تعني عذرًا أو المعذرة، ومعها Tut mir leid أي أنا آسف."
        },
        {
            id: "de1s-1011",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Ergänze: «Ich komme ___ Deutschland.»",
            options: [
                "aus",
                "in",
                "bei",
                "von"
            ],
            answer: 0,
            "page": "8",
            explain: "حرف الجر aus يُستخدم لذكر بلد الأصل: Ich komme aus Deutschland."
        },
        {
            id: "de1s-1012",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "سهل",
            text: "Ergänze: «Das ist ___ Mutter.»",
            options: [
                "meine",
                "mein",
                "meinen",
                "meiner"
            ],
            answer: 0,
            "page": "18",
            explain: "مع الاسم المؤنث Mutter نستخدم meine، أما المذكر والمحايد فـ mein."
        },
        {
            id: "de1s-1013",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Das sind ___ Eltern.»",
            options: [
                "meine",
                "mein",
                "meiner",
                "meines"
            ],
            answer: 0,
            "page": "18",
            explain: "في الجمع نستخدم meine مع كل الأسماء: meine Eltern."
        },
        {
            id: "de1s-1014",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "سهل",
            text: "Ergänze: «Das ist ___ Vater.»",
            options: [
                "mein",
                "meine",
                "meiner",
                "meinen"
            ],
            answer: 0,
            "page": "18",
            explain: "Vater اسم مذكر، فيأخذ mein في حالة الرفع."
        },
        {
            id: "de1s-1015",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Ich ___ in Zürich.» (Verb: leben)",
            options: [
                "lebe",
                "lebst",
                "lebt",
                "leben"
            ],
            answer: 0,
            "page": "18",
            explain: "تصريف leben مع ich هو lebe، ومع er/sie lebt."
        },
        {
            id: "de1s-1016",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Er ___ in Berlin.» (Verb: leben)",
            options: [
                "lebt",
                "lebe",
                "lebst",
                "leben"
            ],
            answer: 0,
            "page": "18",
            explain: "مع er/sie يكون الفعل lebt."
        },
        {
            id: "de1s-1017",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Du ___ ein Kind.» (Verb: haben)",
            options: [
                "hast",
                "habe",
                "hat",
                "habt"
            ],
            answer: 0,
            "page": "18",
            explain: "تصريف haben: ich habe, du hast, er hat, ihr habt."
        },
        {
            id: "de1s-1018",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Ihr ___ zwei Kinder.» (Verb: haben)",
            options: [
                "habt",
                "hast",
                "haben",
                "hat"
            ],
            answer: 0,
            "page": "18",
            explain: "مع الضمير ihr تكون الصيغة habt."
        },
        {
            id: "de1s-1019",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Wie fragt man eine erwachsene Person formell nach dem Befinden?",
            options: [
                "Wie geht es Ihnen?",
                "Wie geht's?",
                "Wie geht es dir?",
                "Wie heißt du?"
            ],
            answer: 0,
            "page": "18",
            explain: "الصيغة الرسمية هي Wie geht es Ihnen، أما Wie geht's أو Wie geht es dir فللأصدقاء."
        },
        {
            id: "de1s-1020",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Ich bin nicht verheiratet, ich bin ___.»",
            options: [
                "ledig",
                "verheiratet",
                "geschieden",
                "verwitwet"
            ],
            answer: 0,
            "page": "18",
            explain: "من حالات الزواج في الدرس: verheiratet وledig وgeschieden وverwitwet، وغير المتزوج هو ledig."
        },
        {
            id: "de1s-1021",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "سهل",
            text: "Ergänze: «___ wohnen Sie?»",
            options: [
                "Wo",
                "Wer",
                "Was",
                "Wie"
            ],
            answer: 0,
            "page": "18",
            explain: "السؤال عن المكان يكون بـ Wo، مثل Wo wohnen Sie؟"
        },
        {
            id: "de1s-1022",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Haben Sie Kinder?» – «Nein, ich habe ___ Kinder.»",
            options: [
                "keine",
                "kein",
                "nicht",
                "eine"
            ],
            answer: 0,
            "page": "18",
            explain: "النفي مع الأسماء الجمع يكون بـ keine: ich habe keine Kinder."
        },
        {
            id: "de1s-1023",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "سهل",
            text: "Ergänze: «Das ist ___ Apfel.»",
            options: [
                "ein",
                "eine",
                "einen",
                "der"
            ],
            answer: 0,
            "page": "28",
            explain: "أداة النكرة مع الاسم المذكر Apfel هي ein."
        },
        {
            id: "de1s-1024",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "سهل",
            text: "Ergänze: «Das ist ___ Tomate.»",
            options: [
                "eine",
                "ein",
                "einen",
                "kein"
            ],
            answer: 0,
            "page": "28",
            explain: "أداة النكرة مع الاسم المؤنث Tomate هي eine."
        },
        {
            id: "de1s-1025",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Ergänze die Negation: «Das ist ___ Apfel, das ist eine Birne.»",
            options: [
                "kein",
                "keine",
                "nicht",
                "ein"
            ],
            answer: 0,
            "page": "28",
            explain: "أداة النفي مع الاسم المذكر هي kein: Das ist kein Apfel."
        },
        {
            id: "de1s-1026",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Ergänze die Negation: «Das sind ___ Tomaten.»",
            options: [
                "keine",
                "kein",
                "nicht",
                "eine"
            ],
            answer: 0,
            "page": "28",
            explain: "في الجمع تكون أداة النفي keine: Das sind keine Tomaten."
        },
        {
            id: "de1s-1027",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Wie lautet der Plural von «der Apfel»?",
            options: [
                "die Äpfel",
                "die Apfeln",
                "die Apfels",
                "die Äpfeln"
            ],
            answer: 0,
            "page": "28",
            explain: "جمع Apfel هو Äpfel مع تغيير حرف العلة إلى Umlaut."
        },
        {
            id: "de1s-1028",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Wie lautet der Plural von «das Ei»?",
            options: [
                "die Eier",
                "die Eis",
                "die Eien",
                "die Eies"
            ],
            answer: 0,
            "page": "28",
            explain: "جمع Ei هو Eier، مثل Brot → Brote."
        },
        {
            id: "de1s-1029",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Wie lautet der Plural von «das Brötchen»?",
            options: [
                "die Brötchen",
                "die Brötchens",
                "die Brötcher",
                "die Brötche"
            ],
            answer: 0,
            "page": "28",
            explain: "الأسماء المنتهية بـ -chen لا تتغير في الجمع: das Brötchen → die Brötchen."
        },
        {
            id: "de1s-1030",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Ergänze: «Du ___ gern Fisch.» (Verb: essen)",
            options: [
                "isst",
                "esse",
                "esst",
                "essen"
            ],
            answer: 0,
            "page": "28",
            explain: "تصريف essen: ich esse, du isst, er isst, ihr esst."
        },
        {
            id: "de1s-1031",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Ergänze: «Was ___ Sie?» – «Salz, bitte.»",
            options: [
                "brauchen",
                "brauche",
                "braucht",
                "brauchen Sie"
            ],
            answer: 0,
            "page": "28",
            explain: "السؤال عن الحاجة يكون: Was brauchen Sie؟ والفعل مع Sie يبقى في صيغة المصدر."
        },
        {
            id: "de1s-1032",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Welcher Satz ist eine Ja-/Nein-Frage?",
            options: [
                "Haben Sie Tomaten?",
                "Was brauchen Sie?",
                "Wo ist der Markt?",
                "Wie heißen Sie?"
            ],
            answer: 0,
            "page": "28",
            explain: "سؤال نعم/لا يبدأ بالفعل ولا يحتوي أداة استفهام، مثل Haben Sie Tomaten؟"
        },
        {
            id: "de1s-1033",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "سهل",
            text: "Ergänze die Mengenangabe: «Ein ___ Kartoffeln, bitte.»",
            options: [
                "Kilo",
                "Gramm",
                "Liter",
                "Stück"
            ],
            answer: 0,
            "page": "28",
            explain: "من وحدات الكمية في الدرس Kilo وPfund وGramm، ويُقال ein Kilo Kartoffeln."
        },
        {
            id: "de1s-1034",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Küche»?",
            options: [
                "die",
                "der",
                "das",
                "den"
            ],
            answer: 0,
            "page": "38",
            explain: "Küche اسم مؤنث فيأخذ الأداة die."
        },
        {
            id: "de1s-1035",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Bad»?",
            options: [
                "das",
                "der",
                "die",
                "den"
            ],
            answer: 0,
            "page": "38",
            explain: "Bad اسم محايد فيأخذ الأداة das."
        },
        {
            id: "de1s-1036",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Balkon»?",
            options: [
                "der",
                "die",
                "das",
                "den"
            ],
            answer: 0,
            "page": "38",
            explain: "Balkon اسم مذكر فيأخذ الأداة der."
        },
        {
            id: "de1s-1037",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Ergänze das Pronomen: «Das Bad? ___ ist dort.»",
            options: [
                "Es",
                "Er",
                "Sie",
                "Wir"
            ],
            answer: 0,
            "page": "38",
            explain: "ضمير الاسم المحايد das Bad هو es."
        },
        {
            id: "de1s-1038",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Ergänze das Pronomen: «Die Küche? ___ ist dort.»",
            options: [
                "Sie",
                "Er",
                "Es",
                "Ihr"
            ],
            answer: 0,
            "page": "38",
            explain: "ضمير الاسم المؤنث die Küche هو sie."
        },
        {
            id: "de1s-1039",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Ergänze das Pronomen: «Der Balkon? ___ ist dort.»",
            options: [
                "Er",
                "Es",
                "Sie",
                "Ihr"
            ],
            answer: 0,
            "page": "38",
            explain: "ضمير الاسم المذكر der Balkon هو er."
        },
        {
            id: "de1s-1040",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Ergänze das Pronomen: «Die Kinderzimmer? ___ sind dort.»",
            options: [
                "Sie",
                "Es",
                "Er",
                "Ihr"
            ],
            answer: 0,
            "page": "38",
            explain: "ضمير الجمع die Kinderzimmer هو sie، مع الفعل sind."
        },
        {
            id: "de1s-1041",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Ergänze die Negation: «Das ist doch ___ Stuhl, das ist ein Sofa.»",
            options: [
                "kein",
                "keine",
                "nicht",
                "ein"
            ],
            answer: 0,
            "page": "38",
            explain: "نفي الاسم المذكر يكون بـ kein: Das ist doch kein Stuhl."
        },
        {
            id: "de1s-1042",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welche Farbe bedeutet «الأبيض»?",
            options: [
                "weiß",
                "schwarz",
                "rot",
                "grün"
            ],
            answer: 0,
            "page": "38",
            explain: "weiß هي البياض، ومن الألوان في الدرس schwarz وrot وgrün وblau وgelb."
        },
        {
            id: "de1s-1043",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welches Adverb bedeutet «هنا»?",
            options: [
                "hier",
                "dort",
                "oben",
                "links"
            ],
            answer: 0,
            "page": "38",
            explain: "hier تعني هنا، وdort تعني هناك، وهما من ظروف المكان في الدرس."
        },
        {
            id: "de1s-1044",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Welche Wohnung hat zwei Zimmer?",
            options: [
                "die 2-Zimmer-Wohnung",
                "die Ferienwohnung",
                "die Kaution",
                "die Monatsmiete"
            ],
            answer: 0,
            "page": "38",
            explain: "من مفردات البحث عن شقة: die ٢-Zimmer-Wohnung أي شقة بغرفتين، ومعها die Miete وdie Kaution."
        },
        {
            id: "de1s-1045",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Adresse»?",
            options: [
                "die",
                "der",
                "das",
                "den"
            ],
            answer: 0,
            "page": "8",
            explain: "Adresse اسم مؤنث فيأخذ الأداة die، وهو من مفردات البيانات الشخصية في الدرس."
        },
        {
            id: "de1s-1046",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Land»?",
            options: [
                "der",
                "die",
                "den",
                "das"
            ],
            answer: 3,
            "page": "8",
            explain: "Land اسم محايد فيأخذ الأداة das، ومعه في القائمة Telefon وFax."
        },
        {
            id: "de1s-1047",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Welcher Artikel gehört zu «Vorname»?",
            options: [
                "das",
                "den",
                "der",
                "die"
            ],
            answer: 2,
            "page": "8",
            explain: "Vorname اسم مذكر فيأخذ der، أما Familienname فهو مذكر أيضًا وAdresse مؤنثة."
        },
        {
            id: "de1s-1048",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Welche Frage ist die höfliche (formelle) Form?",
            options: [
                "Woher kommst Sie?",
                "Woher kommen Sie?",
                "Woher kommst du?",
                "Woher kommen du?"
            ],
            answer: 1,
            "page": "8",
            explain: "مع صيغة الاحترام Sie يبقى الفعل في صيغة المصدر: Woher kommen Sie؟ أما مع du فالصيغة kommst."
        },
        {
            id: "de1s-1049",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Ergänze: «Ich spreche Russisch und ___ bisschen Polnisch.»",
            options: [
                "ein",
                "eine",
                "einen",
                "einem"
            ],
            answer: 0,
            "page": "8",
            explain: "التعبير الثابت هو ein bisschen بمعنى قليلًا، ويأتي بعده اسم اللغة أو الصفة."
        },
        {
            id: "de1s-1050",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 1: Guten Tag. Mein Name ist ...",
            topic: "Lektion 1",
            level: "متوسط",
            text: "Ergänze: «Was ___ du?» – «Ich spreche Arabisch.»",
            options: [
                "sprechen",
                "spreche",
                "sprecht",
                "sprichst"
            ],
            answer: 3,
            "page": "8",
            explain: "مع du يأخذ sprechen الصيغة sprichst بتغيير حرف العلة، كما في جدول التصريف بالدرس."
        },
        {
            id: "de1s-1051",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Bruder»?",
            options: [
                "das",
                "den",
                "der",
                "die"
            ],
            answer: 2,
            "page": "18",
            explain: "Bruder اسم مذكر فيأخذ der، ومعه Vater وSohn، أما Schwester وMutter فمؤنثتان."
        },
        {
            id: "de1s-1052",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Schwester»?",
            options: [
                "den",
                "die",
                "der",
                "das"
            ],
            answer: 1,
            "page": "18",
            explain: "Schwester اسم مؤنث فيأخذ die، وجمعها Schwestern."
        },
        {
            id: "de1s-1053",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Kind»?",
            options: [
                "das",
                "der",
                "die",
                "den"
            ],
            answer: 0,
            "page": "18",
            explain: "Kind اسم محايد فيأخذ das، وجمعه Kinder، ومعه Baby."
        },
        {
            id: "de1s-1054",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Wie antwortet man, wenn es weder sehr gut noch schlecht geht?",
            options: [
                "Sehr gut.",
                "Danke, gut.",
                "Guten Tag.",
                "Es geht."
            ],
            answer: 3,
            "page": "18",
            explain: "على سؤال Wie geht's؟ تأتي الإجابة Es geht بمعنى الحال مقبولة، أما sehr gut وgut فتعنيان أن الحال جيدة."
        },
        {
            id: "de1s-1055",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Ich wohne ___ der Schweiz.»",
            options: [
                "von",
                "nach",
                "in",
                "aus"
            ],
            answer: 2,
            "page": "18",
            explain: "للحديث عن مكان الإقامة نستخدم in: ich wohne in der Schweiz، أما aus فللأصل والجنسية."
        },
        {
            id: "de1s-1056",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 2: Familie und Freunde",
            topic: "Lektion 2",
            level: "متوسط",
            text: "Ergänze: «Woher kommst du?» – «___ Spanien.»",
            options: [
                "Nach",
                "Aus",
                "In",
                "Bei"
            ],
            answer: 1,
            "page": "18",
            explain: "السؤال بـ Woher عن الأصل يُجاب بحرف الجر aus: aus Spanien."
        },
        {
            id: "de1s-1057",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Milch»?",
            options: [
                "die",
                "der",
                "das",
                "den"
            ],
            answer: 0,
            "page": "28",
            explain: "Milch اسم مؤنث فيأخذ die، ومعه Butter وSahne، أما Käse وKaffee فمذكران."
        },
        {
            id: "de1s-1058",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Brot»?",
            options: [
                "der",
                "die",
                "den",
                "das"
            ],
            answer: 3,
            "page": "28",
            explain: "Brot اسم محايد فيأخذ das، ومعه Brötchen وEi، أما Kuchen فمذكر."
        },
        {
            id: "de1s-1059",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Käse»?",
            options: [
                "das",
                "den",
                "der",
                "die"
            ],
            answer: 2,
            "page": "28",
            explain: "Käse اسم مذكر فيأخذ der، ومعه Saft وReis وZucker في قائمة الأطعمة."
        },
        {
            id: "de1s-1060",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Welcher Artikel gehört zu «Flasche»?",
            options: [
                "den",
                "die",
                "der",
                "das"
            ],
            answer: 1,
            "page": "28",
            explain: "Flasche اسم مؤنث فيأخذ die، ومعها Dose وPackung، أما Becher فمذكر."
        },
        {
            id: "de1s-1061",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Welcher Artikel gehört zu «Becher»?",
            options: [
                "der",
                "die",
                "das",
                "den"
            ],
            answer: 0,
            "page": "28",
            explain: "Becher اسم مذكر فيأخذ der، وهو من وحدات الكمية في الدرس."
        },
        {
            id: "de1s-1062",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Wie lautet der Plural von «die Tomate»?",
            options: [
                "die Tomate",
                "die Tomäte",
                "die Tomatens",
                "die Tomaten"
            ],
            answer: 3,
            "page": "28",
            explain: "جمع Tomate هو Tomaten بزيادة n فقط، ومعه Banane → Bananen وBirne → Birnen."
        },
        {
            id: "de1s-1063",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Ergänze: «Ich trinke ___ Tee.» (أحب الشاي)",
            options: [
                "gestern",
                "gerner",
                "gern",
                "gern nicht"
            ],
            answer: 2,
            "page": "28",
            explain: "للتعبير عن التفضيل نستخدم gern بعد الفعل: ich trinke gern Tee، وللنفي nicht gern."
        },
        {
            id: "de1s-1064",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 3: Essen und Trinken",
            topic: "Lektion 3",
            level: "متوسط",
            text: "Ergänze: «Was ___ das?» – «Es kostet zwei Euro.»",
            options: [
                "gekostet",
                "kostet",
                "kosten",
                "kost"
            ],
            answer: 1,
            "page": "28",
            explain: "الفاعل هنا es مفرد، فيأخذ الفعل kosten الصيغة kostet."
        },
        {
            id: "de1s-1065",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Schrank»?",
            options: [
                "der",
                "die",
                "das",
                "den"
            ],
            answer: 0,
            "page": "38",
            explain: "Schrank اسم مذكر فيأخذ der، وجمعه Schränke."
        },
        {
            id: "de1s-1066",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Sofa»?",
            options: [
                "der",
                "die",
                "den",
                "das"
            ],
            answer: 3,
            "page": "38",
            explain: "Sofa اسم محايد فيأخذ das، ومعه Bett وZimmer."
        },
        {
            id: "de1s-1067",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "سهل",
            text: "Welcher Artikel gehört zu «Kühlschrank»?",
            options: [
                "das",
                "den",
                "der",
                "die"
            ],
            answer: 2,
            "page": "38",
            explain: "Kühlschrank اسم مذكر فيأخذ der، ومعه Herd وFernseher في قائمة الأجهزة."
        },
        {
            id: "de1s-1068",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Welcher Artikel gehört zu «Waschmaschine»?",
            options: [
                "den",
                "die",
                "der",
                "das"
            ],
            answer: 1,
            "page": "38",
            explain: "Waschmaschine اسم مؤنث فيأخذ die، ومعه في قائمة الأجهزة Lampe وToilette، أما Herd وSchrank فمذكران."
        },
        {
            id: "de1s-1069",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Ergänze: «Die Wohnung ___ mir sehr gut.»",
            options: [
                "gefällt",
                "gefallen",
                "gefällst",
                "gefalle"
            ],
            answer: 0,
            "page": "38",
            explain: "الفعل gefallen مع الفاعل المفرد die Wohnung يأخذ الصيغة gefällt: die Wohnung gefällt mir."
        },
        {
            id: "de1s-1070",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Was ist das Gegenteil von «teuer»?",
            options: [
                "hell",
                "neu",
                "groß",
                "billig"
            ],
            answer: 3,
            "page": "38",
            explain: "من صفات الوصف في الدرس: billig رخيص وهي عكس teuer غالي، ومقابل hell هو dunkel."
        },
        {
            id: "de1s-1071",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Im Text steht: «Ich habe drei Kinder, Sabine ist vier, Klaus fünf und Maria sieben Jahre alt.» Wie viele Töchter hat der Mann?",
            options: [
                "eins",
                "vier",
                "zwei",
                "drei"
            ],
            answer: 2,
            "page": "38",
            explain: "البنات Sabine وMaria، والابن Klaus، إذن عدد البنات اثنتان من بين ثلاثة أطفال."
        },
        {
            id: "de1s-1072",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Im Text steht: «Das Haus hat zwei Badezimmer mit Toiletten.» Wie viele Badezimmer hat das Haus?",
            options: [
                "vier",
                "zwei",
                "eins",
                "drei"
            ],
            answer: 1,
            "page": "38",
            explain: "الجملة تنص صراحة على وجود حمامين مع مرحاضين، وواحد للوالدين والآخر للأطفال."
        },
        {
            id: "de1s-1073",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 4: Meine Wohnung",
            topic: "Lektion 4",
            level: "متوسط",
            text: "Im Text steht: «Wir essen gern im Wohnzimmer.» Wo isst die Familie gern?",
            options: [
                "im Wohnzimmer",
                "in der Küche",
                "im Schlafzimmer",
                "auf dem Balkon"
            ],
            answer: 0,
            "page": "38",
            explain: "النص يقول إن الأسرة تحب الأكل في غرفة المعيشة، والمطبخ صغير وفيه الأجهزة فقط."
        }
    ]
};
