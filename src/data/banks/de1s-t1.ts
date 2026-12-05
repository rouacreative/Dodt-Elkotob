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
            explain: "في نهاية المكالمة الهاتفية نستخدم Auf Wiederhören، أما عند الوداع المباشر فـ Auf Wiedersehen. (ص١٥)"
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
            explain: "مع الضمير du يأخذ الفعل kommen الصيغة kommst. (ص١٥)"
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
            explain: "مع ich تكون الصيغة komme، وحرف الجر aus يعبر عن الأصل: Ich komme aus Finnland. (ص١٥)"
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
            explain: "مع du يصبح heißen صيغة heißt، كما في جدول تصريف الأفعال. (ص١٥)"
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
            explain: "مع Sie (صيغة الاحترام) يبقى الفعل sprechen في صيغة المصدر: Sie sprechen. (ص١٥)"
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
            explain: "السؤال عن شخص يكون بـ Wer، ومعناه من؟. (ص١٥)"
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
            explain: "السؤال عن الاسم مع صيغة الاحترام: Wie heißen Sie؟ (ص١٥)"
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
            explain: "تصريف sein: ich bin, du bist, Sie sind. (ص١٥)"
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
            explain: "تحية الصباح هي Guten Morgen، أما Guten Abend فتحية المساء وGute Nacht عند النوم. (ص١٥)"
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
            explain: "Entschuldigung تعني عذرًا أو المعذرة، ومعها Tut mir leid أي أنا آسف. (ص١٥)"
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
            explain: "حرف الجر aus يُستخدم لذكر بلد الأصل: Ich komme aus Deutschland. (ص٩)"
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
            explain: "مع الاسم المؤنث Mutter نستخدم meine، أما المذكر والمحايد فـ mein. (ص٢٥)"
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
            explain: "في الجمع نستخدم meine مع كل الأسماء: meine Eltern. (ص٢٥)"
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
            explain: "Vater اسم مذكر، فيأخذ mein في حالة الرفع. (ص٢٥)"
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
            explain: "تصريف leben مع ich هو lebe، ومع er/sie lebt. (ص٢٥)"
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
            explain: "مع er/sie يكون الفعل lebt. (ص٢٥)"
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
            explain: "تصريف haben: ich habe, du hast, er hat, ihr habt. (ص٢٥)"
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
            explain: "مع الضمير ihr تكون الصيغة habt. (ص٢٥)"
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
            explain: "الصيغة الرسمية هي Wie geht es Ihnen، أما Wie geht's أو Wie geht es dir فللأصدقاء. (ص٢٥)"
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
            explain: "من حالات الزواج في الدرس: verheiratet وledig وgeschieden وverwitwet، وغير المتزوج هو ledig. (ص٢٥)"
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
            explain: "السؤال عن المكان يكون بـ Wo، مثل Wo wohnen Sie؟ (ص٢٥)"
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
            explain: "النفي مع الأسماء الجمع يكون بـ keine: ich habe keine Kinder. (ص٢٥)"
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
            explain: "أداة النكرة مع الاسم المذكر Apfel هي ein. (ص٣٥)"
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
            explain: "أداة النكرة مع الاسم المؤنث Tomate هي eine. (ص٣٥)"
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
            explain: "أداة النفي مع الاسم المذكر هي kein: Das ist kein Apfel. (ص٣٥)"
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
            explain: "في الجمع تكون أداة النفي keine: Das sind keine Tomaten. (ص٣٥)"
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
            explain: "جمع Apfel هو Äpfel مع تغيير حرف العلة إلى Umlaut. (ص٣٥)"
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
            explain: "جمع Ei هو Eier، مثل Brot → Brote. (ص٣٥)"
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
            explain: "الأسماء المنتهية بـ -chen لا تتغير في الجمع: das Brötchen → die Brötchen. (ص٣٥)"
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
            explain: "تصريف essen: ich esse, du isst, er isst, ihr esst. (ص٣٥)"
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
            explain: "السؤال عن الحاجة يكون: Was brauchen Sie؟ والفعل مع Sie يبقى في صيغة المصدر. (ص٣٥)"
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
            explain: "سؤال نعم/لا يبدأ بالفعل ولا يحتوي أداة استفهام، مثل Haben Sie Tomaten؟ (ص٣٥)"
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
            explain: "من وحدات الكمية في الدرس Kilo وPfund وGramm، ويُقال ein Kilo Kartoffeln. (ص٣٥)"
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
            explain: "Küche اسم مؤنث فيأخذ الأداة die. (ص٤٥)"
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
            explain: "Bad اسم محايد فيأخذ الأداة das. (ص٤٥)"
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
            explain: "Balkon اسم مذكر فيأخذ الأداة der. (ص٤٥)"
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
            explain: "ضمير الاسم المحايد das Bad هو es. (ص٤٥)"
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
            explain: "ضمير الاسم المؤنث die Küche هو sie. (ص٤٥)"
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
            explain: "ضمير الاسم المذكر der Balkon هو er. (ص٤٥)"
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
            explain: "ضمير الجمع die Kinderzimmer هو sie، مع الفعل sind. (ص٤٥)"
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
            explain: "نفي الاسم المذكر يكون بـ kein: Das ist doch kein Stuhl. (ص٤٥)"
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
            explain: "weiß هي البياض، ومن الألوان في الدرس schwarz وrot وgrün وblau وgelb. (ص٤٥)"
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
            explain: "hier تعني هنا، وdort تعني هناك، وهما من ظروف المكان في الدرس. (ص٤٥)"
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
            explain: "من مفردات البحث عن شقة: die ٢-Zimmer-Wohnung أي شقة بغرفتين، ومعها die Miete وdie Kaution. (ص٤٥)"
        }
    ]
};
