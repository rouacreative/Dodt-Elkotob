import type { Bank } from '../types';

export const bank: Bank = {
    id: "de2s-t1",
    stage: "المرحلة الثانوية",
    grade: "الصف الثاني الثانوي",
    subject: "اللغة الألمانية (لغة ثانية)",
    term: "الترم الأول",
    unit: "الفصل الدراسي الأول",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الألمانية (لغة ثانية) (الصف الثاني الثانوي) — الترم الأول. الصفحات: ص٨-ص٥٧ (الكتاب صور بلا طبقة نص، قُرئت الصفحات كصور وبنص آلي، وأُيدت صفحات القواعد ١٥ و٢٥ و٣٥ و٤٥ و٥٥). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: Lektion 5: Mein Tag — ص٨-ص٩، ص١٦-ص١٧: صفحتا الافتتاح والZwischenspiel صور وحوارات استماع بلا نص كافٍ لبناء أسئلة مؤكدة | Lektion 6: Freizeit — ص١٨، ص٢٦-ص٢٧: صفحة الافتتاح وتمارين الاستماع والتسوق الشفهية لا تصلح للاختيار من متعدد بلا صوت | Lektion 7: Lernen - ein Leben lang — ص٢٨، ص٣٦-ص٣٧: الافتتاح وحوارات الاستماع والتمثيل أنشطة أداء لا تُقاس باختيار من متعدد | Lektion 8: Beruf und Arbeit — ص٣٨، ص٤٦-ص٤٧: الافتتاح وقراءة إعلانات التوظيف الحرة أنشطة مفتوحة الإجابة | Lektion 9: In einer fremden Stadt — ص٤٨-ص٤٩، ص٥٦-ص٥٧: الافتتاح وحوارات الاستماع في الفندق وأسئلة الدليل المفتوحة لا تُحوَّل إلى سؤال واحد صحيح",
    questions: [
        {
            id: "de2s-1001",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "سهل",
            text: "Es ist 7:04 Uhr. Wie sagt man diese Uhrzeit inoffiziell?",
            options: [
                "kurz nach sieben",
                "kurz vor sieben",
                "Viertel nach sieben",
                "halb acht"
            ],
            answer: 0,
            page: "10",
            explain: "الكتاب يعطي ٧:٠٤ Uhr بمعنى kurz nach sieben، أي بعد السابعة بقليل."
        },
        {
            id: "de2s-1002",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Wie sagt man «١٤:٤٥» بالصيغة الرسمية (offiziell)?",
            options: [
                "vierzehn Uhr fünfundvierzig",
                "Viertel vor drei",
                "halb drei",
                "vierzehn Uhr fünfzehn"
            ],
            answer: 0,
            page: "14",
            explain: "الوقت الرسمي يُقرأ بالساعات والدقائق: vierzehn Uhr fünfundvierzig، أما Viertel vor drei فهي الصيغة غير الرسمية."
        },
        {
            id: "de2s-1003",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Was bedeutet «halb drei»?",
            options: [
                "2:30",
                "3:30",
                "2:45",
                "3:15"
            ],
            answer: 0,
            page: "14",
            explain: "في الألمانية halb drei تعني الثانية والنصف، أي ١٤:٣٠ Uhr في التوقيت الرسمي."
        },
        {
            id: "de2s-1004",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "سهل",
            text: "Ergänze: «Ich ___ die Wohnung auf.»",
            options: [
                "räume",
                "räumt",
                "aufräume",
                "räumen"
            ],
            answer: 0,
            page: "11",
            explain: "الفعل aufräumen فعل منفصل، ومع ich يصبح räume ويبقى auf في نهاية الجملة."
        },
        {
            id: "de2s-1005",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "سهل",
            text: "Ergänze: «Anton ___ früh auf.»",
            options: [
                "steht",
                "stehe",
                "aufsteht",
                "stehen"
            ],
            answer: 0,
            page: "11",
            explain: "الفعل aufstehen منفصل: Anton steht früh auf، والجزء auf في آخر الجملة."
        },
        {
            id: "de2s-1006",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "سهل",
            text: "Ergänze: «Timo kauft im Supermarkt ___.»",
            options: [
                "ein",
                "auf",
                "an",
                "aus"
            ],
            answer: 0,
            page: "11",
            explain: "الفعل einkaufen منفصل، فيأتي الجزء ein في نهاية الجملة: Timo kauft im Supermarkt ein."
        },
        {
            id: "de2s-1007",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Ergänze: «Corinna ___ fern.»",
            options: [
                "sieht",
                "sehe",
                "siehst",
                "fernsehen"
            ],
            answer: 0,
            page: "11",
            explain: "الفعل fernsehen منفصل: مع er/sie يصبح sieht، ويأتي fern في النهاية."
        },
        {
            id: "de2s-1008",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Welche Präposition steht vor der Uhrzeit: «___ acht Uhr»?",
            options: [
                "um",
                "am",
                "in",
                "von"
            ],
            answer: 0,
            page: "15",
            explain: "مع الساعة نستخدم um: um acht Uhr، أما مع اليوم فـ am ومع الوقت الممتد von ... bis."
        },
        {
            id: "de2s-1009",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Welche Präposition steht vor der Tageszeit: «___ Morgen»?",
            options: [
                "am",
                "um",
                "in",
                "an"
            ],
            answer: 0,
            page: "15",
            explain: "مع أوقات اليوم نستخدم am: am Morgen, am Abend، والاستثناء الوحيد in der Nacht."
        },
        {
            id: "de2s-1010",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Ergänze: «Am Morgen ___ Robert Musik.»",
            options: [
                "hört",
                "höre",
                "hören",
                "gehört"
            ],
            answer: 0,
            page: "13",
            explain: "عندما تبدأ الجملة بظرف الوقت يبقى الفعل في الموضع الثاني: Am Morgen hört Robert Musik."
        },
        {
            id: "de2s-1011",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Ergänze: «Du ___ viel.» (Verb: arbeiten)",
            options: [
                "arbeitest",
                "arbeitet",
                "arbeite",
                "arbeiten"
            ],
            answer: 0,
            page: "15",
            explain: "مع du يأخذ الفعل arbeiten الصيغة arbeitest لأنه ينتهي بـ t."
        },
        {
            id: "de2s-1012",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "سهل",
            text: "Welche Tageszeit liegt zwischen Vormittag und Nachmittag?",
            options: [
                "der Mittag",
                "der Abend",
                "die Nacht",
                "der Morgen"
            ],
            answer: 0,
            page: "13",
            explain: "ترتيب أوقات اليوم في الدرس: am Morgen, am Vormittag, am Mittag, am Nachmittag, am Abend, in der Nacht."
        },
        {
            id: "de2s-1013",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "سهل",
            text: "Ergänze: «Von Montag ___ Freitag.»",
            options: [
                "bis",
                "um",
                "am",
                "vor"
            ],
            answer: 0,
            page: "12",
            explain: "للتعبير عن فترة زمنية نستخدم von ... bis: von Montag bis Freitag."
        },
        {
            id: "de2s-1014",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 5: Mein Tag",
            topic: "Lektion 5",
            level: "متوسط",
            text: "Was machen Sie, wenn die Praxis «von 8.30 bis 16.30 Uhr» geöffnet ist?",
            options: [
                "Man kann die Praxis zwischen halb neun und halb fünf besuchen.",
                "Die Praxis ist nur am Morgen offen.",
                "Die Praxis ist die ganze Nacht offen.",
                "Die Praxis ist am Samstag und Sonntag offen."
            ],
            answer: 0,
            page: "14",
            explain: "Öffnungszeiten تُقرأ من ... bis، أي من الثامنة والنصف صباحًا إلى الرابعة والنصف عصرًا."
        },
        {
            id: "de2s-1015",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "سهل",
            text: "Ergänze: «Es ___ 25 Grad.»",
            options: [
                "sind",
                "ist",
                "hat",
                "haben"
            ],
            answer: 0,
            page: "20",
            explain: "التعبير عن الدرجات في الدرس: Es sind ٢٥ Grad، أما الجملة الوصفية فهي Es ist warm."
        },
        {
            id: "de2s-1016",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "سهل",
            text: "Ergänze: «Die Sonne ___.»",
            options: [
                "scheint",
                "regnet",
                "schneit",
                "ist"
            ],
            answer: 0,
            page: "20",
            explain: "وصف الطقس: Die Sonne scheint، وEs regnet، وEs schneit."
        },
        {
            id: "de2s-1017",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "سهل",
            text: "Welche Jahreszeit kommt nach dem Sommer?",
            options: [
                "der Herbst",
                "der Frühling",
                "der Winter",
                "der Sommer"
            ],
            answer: 0,
            page: "20",
            explain: "ترتيب الفصول: der Frühling, der Sommer, der Herbst, der Winter."
        },
        {
            id: "de2s-1018",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Welches Wort bedeutet «الشمال»?",
            options: [
                "der Norden",
                "der Süden",
                "der Osten",
                "der Westen"
            ],
            answer: 0,
            page: "20",
            explain: "الجهات الأربع في الدرس: im Norden, im Süden, im Osten, im Westen."
        },
        {
            id: "de2s-1019",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze im Akkusativ: «Ich nehme ___ Salat.»",
            options: [
                "einen",
                "ein",
                "eine",
                "einer"
            ],
            answer: 0,
            page: "25",
            explain: "Salat اسم مذكر، وفي حالة النصب يأخذ einen: Ich nehme einen Salat."
        },
        {
            id: "de2s-1020",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze die Negation: «Ich habe ___ Anzug.»",
            options: [
                "keinen",
                "kein",
                "keine",
                "nicht"
            ],
            answer: 0,
            page: "25",
            explain: "نفي الاسم المذكر في حالة النصب يكون بـ keinen: Ich habe keinen Anzug."
        },
        {
            id: "de2s-1021",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze: «Hast du das Geld nicht dabei?» – «___ , da ist es ja!»",
            options: [
                "Doch",
                "Ja",
                "Nein",
                "Nicht"
            ],
            answer: 0,
            page: "22",
            explain: "إذا كان السؤال منفيًا والإجابة إيجابية نستخدم doch، أما ja فمع السؤال غير المنفي."
        },
        {
            id: "de2s-1022",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze: «___ du gern Fußball?» (Verb: spielen)",
            options: [
                "Spielst",
                "Spielt",
                "Spielen",
                "Spiele"
            ],
            answer: 0,
            page: "22",
            explain: "السؤال بـ du: Spielst du gern Fußball؟ والإجابة Ich spiele gern Fußball."
        },
        {
            id: "de2s-1023",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze: «___ Sie keine Cola?» (Verb: möchten)",
            options: [
                "Möchten",
                "Möchte",
                "Möchtest",
                "Möchtet"
            ],
            answer: 0,
            page: "22",
            explain: "مع صيغة الاحترام Sie يبقى الفعل möchten كما هو: Möchten Sie keine Cola؟"
        },
        {
            id: "de2s-1024",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze: «Er ___ eine Suppe.» (Verb: nehmen)",
            options: [
                "nimmt",
                "nehmt",
                "nehme",
                "nehmen"
            ],
            answer: 0,
            page: "25",
            explain: "تصريف nehmen: ich nehme, du nimmst, er/sie nimmt."
        },
        {
            id: "de2s-1025",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze: «Du ___ sehr lange.» (Verb: schlafen)",
            options: [
                "schläfst",
                "schlaft",
                "schläft",
                "schlafe"
            ],
            answer: 0,
            page: "25",
            explain: "تصريف schlafen: ich schlafe, du schläfst, er/sie schläft."
        },
        {
            id: "de2s-1026",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "متوسط",
            text: "Ergänze: «Ihr ___ viele Bücher.» (Verb: lesen)",
            options: [
                "lest",
                "liest",
                "lesen",
                "leset"
            ],
            answer: 0,
            page: "25",
            explain: "تصريف lesen: ich lese, du liest, ihr lest, sie lesen."
        },
        {
            id: "de2s-1027",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "سهل",
            text: "Was ist das Gegenteil von «Es ist warm»?",
            options: [
                "Es ist kalt",
                "Es ist schön",
                "Es ist windig",
                "Es ist bewölkt"
            ],
            answer: 0,
            page: "20",
            explain: "من تعبيرات الطقس المتقابلة: Es ist warm وEs ist kalt، ومعها Es ist bewölkt وEs ist windig."
        },
        {
            id: "de2s-1028",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 6: Freizeit",
            topic: "Lektion 6",
            level: "سهل",
            text: "Ergänze: «Meine Hobbys ___ lesen und schwimmen.»",
            options: [
                "sind",
                "ist",
                "habe",
                "hat"
            ],
            answer: 0,
            page: "23",
            explain: "السؤال عن الهوايات: Was sind deine Hobbys؟ والإجابة Meine Hobbys sind lesen und schwimmen."
        },
        {
            id: "de2s-1029",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "سهل",
            text: "Ergänze: «Er ___ sehr gut Gitarre spielen.»",
            options: [
                "kann",
                "können",
                "kannst",
                "könnt"
            ],
            answer: 0,
            page: "30",
            explain: "تصريف können: ich kann, du kannst, er/sie kann، ويأتي الفعل الثاني في نهاية الجملة."
        },
        {
            id: "de2s-1030",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Welches Modalverb drückt eine Fähigkeit aus?",
            options: [
                "können",
                "wollen",
                "müssen",
                "dürfen"
            ],
            answer: 0,
            page: "30",
            explain: "können تعبر عن القدرة: Sie können aber gut Gitarre spielen. أما wollen فللرغبة، مثل Ich will noch schlafen."
        },
        {
            id: "de2s-1031",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "سهل",
            text: "Ergänze: «Ich ___ noch schlafen.»",
            options: [
                "will",
                "willst",
                "wollen",
                "wollt"
            ],
            answer: 0,
            page: "31",
            explain: "تصريف wollen: ich will, du willst, er/sie will، وتأتي في الموضع الثاني والفعل الأصلي في النهاية."
        },
        {
            id: "de2s-1032",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Ergänze: «Ihr ___ einen Karatekurs machen.»",
            options: [
                "wollt",
                "will",
                "wollen",
                "willst"
            ],
            answer: 0,
            page: "31",
            explain: "مع الضمير ihr تكون صيغة wollen هي wollt."
        },
        {
            id: "de2s-1033",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Ergänze das Perfekt: «Wir ___ ein Diktat geschrieben.»",
            options: [
                "haben",
                "sind",
                "hat",
                "seid"
            ],
            answer: 0,
            page: "32",
            explain: "معظم الأفعال تكوّن الماضي التام مع haben: wir haben geschrieben."
        },
        {
            id: "de2s-1034",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Ergänze das Perfekt: «Ich ___ Deutsch gelernt.»",
            options: [
                "habe",
                "bin",
                "hat",
                "ist"
            ],
            answer: 0,
            page: "35",
            explain: "الفعل lernen يكوّن الماضي التام مع haben: ich habe gelernt."
        },
        {
            id: "de2s-1035",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Wie lautet das Partizip Perfekt von «sprechen»?",
            options: [
                "gesprochen",
                "gesprecht",
                "gesprechen",
                "gesprochenen"
            ],
            answer: 0,
            page: "35",
            explain: "من جدول الدرس: sprechen – er spricht – er hat gesprochen."
        },
        {
            id: "de2s-1036",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Wie lautet das Partizip Perfekt von «lesen»?",
            options: [
                "gelesen",
                "gesprecht",
                "gegessen",
                "gelest"
            ],
            answer: 0,
            page: "35",
            explain: "من جدول الدرس: lesen – er liest – er hat gelesen."
        },
        {
            id: "de2s-1037",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Wie lautet das Partizip Perfekt von «arbeiten»?",
            options: [
                "gearbeitet",
                "gearbeit",
                "gearbetet",
                "arbeitet"
            ],
            answer: 0,
            page: "35",
            explain: "الأفعال المنتهية بـ t أو d تأخذ ge...et: arbeiten – er hat gearbeitet."
        },
        {
            id: "de2s-1038",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Ergänze das Perfekt mit sein: «Sie ___ zwei Wochen nach England gefahren.»",
            options: [
                "ist",
                "hat",
                "sind",
                "haben"
            ],
            answer: 0,
            page: "35",
            explain: "أفعال الحركة مثل fahren وgehen وkommen تكوّن الماضي التام مع sein: sie ist gefahren."
        },
        {
            id: "de2s-1039",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Wie lautet das Partizip Perfekt von «gehen»?",
            options: [
                "gegangen",
                "gegeht",
                "geht",
                "gegangt"
            ],
            answer: 0,
            page: "35",
            explain: "من جدول الدرس: gehen – er geht – er ist gegangen."
        },
        {
            id: "de2s-1040",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "متوسط",
            text: "Welche Verben bilden das Perfekt mit «sein»?",
            options: [
                "gehen, fahren, kommen",
                "lernen, machen, hören",
                "lesen, essen, schreiben",
                "arbeiten, spielen, sprechen"
            ],
            answer: 0,
            page: "35",
            explain: "أفعال الحركة مثل gehen وfahren وkommen تكوّن الماضي التام مع sein: er ist gegangen / gefahren / gekommen."
        },
        {
            id: "de2s-1041",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 7: Lernen - ein Leben lang",
            topic: "Lektion 7",
            level: "سهل",
            text: "Ergänze: «Ich finde, Grammatik ___ sehr wichtig.»",
            options: [
                "ist",
                "sind",
                "hat",
                "wird"
            ],
            answer: 0,
            page: "34",
            explain: "للتعبير عن أهمية شيء ما: Ich finde, Grammatik ist sehr wichtig، أو Ich finde sie nicht so wichtig."
        },
        {
            id: "de2s-1042",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "سهل",
            text: "Wie lautet die weibliche Form von «der Lehrer»?",
            options: [
                "die Lehrerin",
                "die Lehrer",
                "die Lehrerinen",
                "die Lehrfrau"
            ],
            answer: 0,
            page: "45",
            explain: "لتحويل المهن إلى المؤنث نضيف اللاحقة -in: der Lehrer – die Lehrerin، والجمع die Lehrerinnen."
        },
        {
            id: "de2s-1043",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Wie lautet die weibliche Form von «der Kaufmann»?",
            options: [
                "die Kauffrau",
                "die Kaufmannin",
                "die Kaufleute",
                "die Kauffraus"
            ],
            answer: 0,
            page: "45",
            explain: "الأسماء المنتهية بـ -mann تأخذ في المؤنث -frau: der Kaufmann – die Kauffrau."
        },
        {
            id: "de2s-1044",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Ergänze das Präteritum von «sein»: «Ich ___ in Italien.»",
            options: [
                "war",
                "bin",
                "wart",
                "ware"
            ],
            answer: 0,
            page: "42",
            explain: "ماضي sein في الدرس: ich war, du warst, er/sie war, wir waren."
        },
        {
            id: "de2s-1045",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Ergänze das Präteritum von «haben»: «Er ___ eine gute Idee.»",
            options: [
                "hatte",
                "hat",
                "hattest",
                "hatten"
            ],
            answer: 0,
            page: "42",
            explain: "ماضي haben: ich hatte, du hattest, er/sie hatte، كما في قصة Jan Kästner."
        },
        {
            id: "de2s-1046",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Ergänze: «Wir ___ 30 Grad.» (Präteritum von haben)",
            options: [
                "hatten",
                "haben",
                "hatte",
                "wart"
            ],
            answer: 0,
            page: "42",
            explain: "مع wir يكون ماضي haben هو hatten: Wir hatten ٣٠ Grad."
        },
        {
            id: "de2s-1047",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Ergänze: «Ich bin ___ drei Jahren nach Deutschland gekommen.»",
            options: [
                "vor",
                "seit",
                "für",
                "in"
            ],
            answer: 0,
            page: "41",
            explain: "vor + Dativ تعبر عن نقطة في الماضي: vor drei Jahren، أما seit فللمدة المستمرة حتى الآن."
        },
        {
            id: "de2s-1048",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Ergänze: «Ich wohne ___ einem Monat in München.»",
            options: [
                "seit",
                "vor",
                "für",
                "um"
            ],
            answer: 0,
            page: "45",
            explain: "seit + Dativ تعبر عن مدة بدأت في الماضي وما زالت مستمرة: seit einem Monat."
        },
        {
            id: "de2s-1049",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Ergänze: «Ich suche ___ ein Jahr ein Praktikum.»",
            options: [
                "für",
                "vor",
                "seit",
                "um"
            ],
            answer: 0,
            page: "43",
            explain: "نقول Ich suche für ein Jahr ein Praktikum، فـ für تُستخدم لمدة الشيء المطلوب: für einen Monat, für ein Jahr, für eine Woche."
        },
        {
            id: "de2s-1050",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "سهل",
            text: "Wie antwortet man auf die Frage «Was bist du von Beruf?»",
            options: [
                "Ich bin Student.",
                "Ich heiße Student.",
                "Ich habe Student.",
                "Ich komme Student."
            ],
            answer: 0,
            page: "40",
            explain: "للإجابة عن المهنة: Ich bin ... von Beruf، أو Ich arbeite als ..."
        },
        {
            id: "de2s-1051",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Was bedeutet «Ich bin zurzeit arbeitslos»?",
            options: [
                "أنا بلا عمل حاليًا",
                "أنا أعمل حاليًا",
                "أنا طالب حاليًا",
                "أنا في إجازة حاليًا"
            ],
            answer: 0,
            page: "40",
            explain: "arbeitslos تعني بلا عمل، ومن التعبيرات المجاورة: Ich bin angestellt وIch bin selbstständig."
        },
        {
            id: "de2s-1052",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Ergänze: «Ich mache eine Ausbildung ___ Hotelfachfrau.»",
            options: [
                "als",
                "wie",
                "für",
                "von"
            ],
            answer: 0,
            page: "40",
            explain: "نقول eine Ausbildung als ... أي التدريب على مهنة معينة: als Hotelfachfrau."
        },
        {
            id: "de2s-1053",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "متوسط",
            text: "Wie sagt man das Jahr «1994» auf Deutsch?",
            options: [
                "neunzehnhundertvierundneunzig",
                "eintausendneunhundertvierundneunzig",
                "neunzehnvierundneunzig",
                "vierzehnhundertneunundneunzig"
            ],
            answer: 0,
            page: "41",
            explain: "السنوات تُقرأ بالمئات: 1994 تُكتب في الكتاب 19hundert94، أي neunzehnhundertvierundneunzig، و2004 هي 2tausend4، أي zweitausendvier."
        },
        {
            id: "de2s-1054",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 8: Beruf und Arbeit",
            topic: "Lektion 8",
            level: "سهل",
            text: "Wer betreut die Passagiere im Flugzeug?",
            options: [
                "die Flugbegleiterin",
                "die Verkäuferin",
                "die Programmiererin",
                "die Schäferin"
            ],
            answer: 0,
            page: "40",
            explain: "من أسماء المهن في الدرس die Flugbegleiterin أي المضيفة الجوية، ومعها der Journalist وder Programmierer."
        },
        {
            id: "de2s-1055",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Ergänze: «Du ___ unbedingt in die Allianz Arena gehen.»",
            options: [
                "musst",
                "muss",
                "müssen",
                "müsst"
            ],
            answer: 0,
            page: "50",
            explain: "تصريف müssen: ich muss, du musst, er/sie muss، والفعل الأصلي في نهاية الجملة."
        },
        {
            id: "de2s-1056",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Ergänze: «Hier ___ man nicht telefonieren.»",
            options: [
                "darf",
                "dürfen",
                "darfst",
                "dürft"
            ],
            answer: 0,
            page: "52",
            explain: "مع man يأتي الفعل في صيغة er: man darf، وتُستخدم للتعبير عن المسموح والممنوع."
        },
        {
            id: "de2s-1057",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Ergänze: «___ wir fernsehen?»",
            options: [
                "Dürfen",
                "Darf",
                "Dürft",
                "Dürfe"
            ],
            answer: 0,
            page: "52",
            explain: "سؤال الاستئذان مع wir: Dürfen wir fernsehen؟"
        },
        {
            id: "de2s-1058",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Was bedeutet das Pronomen «man»?",
            options: [
                "جميع الناس عمومًا",
                "رجل واحد فقط",
                "أنا شخصيًا",
                "أنت وحدك"
            ],
            answer: 0,
            page: "50",
            explain: "man تعني الشخص عمومًا أو كل الناس: man = generell (alle, jede Person)، وهي ليست Mann أي الرجل."
        },
        {
            id: "de2s-1059",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Imperativ mit du: «___ das Fenster zu!» (Verb: machen)",
            options: [
                "Mach",
                "Mache Sie",
                "Macht",
                "Machen"
            ],
            answer: 0,
            page: "51",
            explain: "صيغة الأمر مع du من machen هي Mach: Mach das Fenster zu!"
        },
        {
            id: "de2s-1060",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Imperativ mit ihr: «___ leise!» (Verb: sein)",
            options: [
                "Seid",
                "Sei",
                "Seien Sie",
                "Sein"
            ],
            answer: 0,
            page: "51",
            explain: "فعل sein في الأمر: (du) Sei leise!, (ihr) Seid leise!, (Sie) Seien Sie leise!"
        },
        {
            id: "de2s-1061",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Imperativ mit Sie: «___ leise!» (Verb: sein)",
            options: [
                "Seien Sie",
                "Seid",
                "Sei",
                "Sind Sie"
            ],
            answer: 0,
            page: "51",
            explain: "صيغة الأمر الرسمية مع Sie: Seien Sie leise، وتأتي الفعل قبل الضمير."
        },
        {
            id: "de2s-1062",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "سهل",
            text: "Ergänze: «Der Dom ist ___ 22 Uhr geöffnet.»",
            options: [
                "bis",
                "um",
                "seit",
                "vor"
            ],
            answer: 0,
            page: "53",
            explain: "لتحديد موعد الإغلاق نستخدم von ... bis: Der Dom ist von ٦ bis ٢٢ Uhr geöffnet."
        },
        {
            id: "de2s-1063",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Was bedeutet «Halbpension» im Hotel?",
            options: [
                "Frühstück und Abendessen",
                "nur Frühstück",
                "Frühstück, Mittagessen und Abendessen",
                "nur Mittagessen"
            ],
            answer: 0,
            page: "54",
            explain: "Halbpension تعني فطورًا وعشاءً، أما Vollpension فتشمل الوجبات الثلاث."
        },
        {
            id: "de2s-1064",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Was bedeutet «Vollpension»?",
            options: [
                "Frühstück, Mittagessen und Abendessen",
                "nur Frühstück",
                "Frühstück und Abendessen",
                "nur Abendessen"
            ],
            answer: 0,
            page: "54",
            explain: "Vollpension تعني الإقامة مع الفطور والغداء والعشاء، وHalbpension مع الفطور والعشاء فقط."
        },
        {
            id: "de2s-1065",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "سهل",
            text: "Wie bittet man höflich darum, etwas zu wiederholen?",
            options: [
                "Können Sie das bitte wiederholen?",
                "Was kostet das?",
                "Wie spät ist es?",
                "Wo ist der Bahnhof?"
            ],
            answer: 0,
            page: "54",
            explain: "عند عدم الفهم نقول Können Sie das bitte wiederholen؟ أو Können Sie das bitte erklären؟"
        },
        {
            id: "de2s-1066",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Ergänze: «Man muss die Fahrkarte ___.»",
            options: [
                "stempeln",
                "stempelt",
                "gestempelt",
                "zu stempeln"
            ],
            answer: 0,
            page: "50",
            explain: "بعد müssen يأتي الفعل في صيغة المصدر في نهاية الجملة: Man muss die Fahrkarte stempeln."
        },
        {
            id: "de2s-1067",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "سهل",
            text: "Der «Steffl» ist der südliche Turm des Stephansdoms. Wie hoch ist er?",
            options: [
                "137 Meter",
                "173 Meter",
                "70 Meter",
                "37 Meter"
            ],
            answer: 0,
            page: "53",
            explain: "يذكر الدليل أن ارتفاع البرج الجنوبي ١٣٧ مترًا، ويصعد الزائر بالدرج إلى نحو ٧٠ مترًا."
        },
        {
            id: "de2s-1068",
            unit: "الفصل الدراسي الأول",
            lesson: "Lektion 9: In einer fremden Stadt",
            topic: "Lektion 9",
            level: "متوسط",
            text: "Wie lange dauert eine Domführung im Stephansdom?",
            options: [
                "etwa 30 Minuten",
                "etwa 60 Minuten",
                "etwa 45 Minuten",
                "etwa 90 Minuten"
            ],
            answer: 0,
            page: "53",
            explain: "مكتوب في الدليل: Domführungen (ganzjährig, Dauer: etwa ٣٠ Minuten)."
        }
    ]
};
