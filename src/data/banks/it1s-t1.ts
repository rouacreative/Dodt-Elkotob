import type { Bank } from '../types';

export const bank: Bank = {
    id: "it1s-t1",
    stage: "المرحلة الثانوية",
    grade: "الصف الأول الثانوي",
    subject: "اللغة الإيطالية (لغة ثانية)",
    term: "الترم الأول",
    unit: "Unità 1: Parole e lettere + Unità 2: Il ragazzo o la ragazza? + Unità 3: Sei nuova, no? + Unità 4: Di dove sei? + Unità 5: Dove andate di solito? + Unità 6: Perché non venite a casa mia?",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الإيطالية (لغة ثانية) (الصف الأول الثانوي) — الترم الأول. الصفحات: ص٧-ص٢٤ (قُرئ الكتاب من طبقة النص، Progetto italiano Junior 1، الوحدات ١-٣) + ص٢٥-ص٤٦ (قُرئ الكتاب من طبقة النص، Progetto italiano Junior 1، الوحدات ٤-٦). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: Unità 1: Parole e lettere — ص٧-ص١٢: تمارين الاستماع والتهجئة والصور أنشطة أداء لا تصلح كاختيار من متعدد | Unità 2: Il ragazzo o la ragazza? — ص١٣-ص١٨: حوارات الاستماع وتمارين الأرقام المسموعة أنشطة أداء | Unità 3: Sei nuova, no? — ص١٩-ص٢٤: حوارات الفيديو والتمارين الشفهية أنشطة أداء | الوحدات ٤-٦ — ص٢٥-ص٤٦: لم تُقرأ بعد، وستأتي في ملف لاحق | Unità 4: Di dove sei? — ص٢٥-ص٣٠: حوارات الاستماع والفيديو والتمارين الشفهية أنشطة أداء | Unità 5: Dove andate di solito? — ص٣٣-ص٣٧: تمارين الاستماع والألعاب الجماعية أنشطة أداء | Unità 6: Perché non venite a casa mia? — ص٣٩-ص٤٠: قراءة الفوماكوسات والأسئلة الحرة أنشطة أداء",
    questions: [
        {
            id: "it1s-1001",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Quale parola ha il suono «ci» come nella parola «ciao»?",
            options: [
                "cinema",
                "casa",
                "chiavi",
                "musica"
            ],
            answer: 0,
            page: "8",
            explain: "حرفا c+i يعطيان صوت «تش» كما في ciao وcinema، أما ca فصوت «ك» كما في casa."
        },
        {
            id: "it1s-1002",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Quale parola ha il suono «chi»?",
            options: [
                "chiavi",
                "cinema",
                "cena",
                "casa"
            ],
            answer: 0,
            page: "8",
            explain: "المجموعة chi تُنطق «كي» كما في chiavi وChiara."
        },
        {
            id: "it1s-1003",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Quale parola ha il suono «ge» come nella parola «gelato»?",
            options: [
                "Argentina",
                "gatto",
                "gonna",
                "Ungheria"
            ],
            answer: 0,
            page: "8",
            explain: "g+e تُنطق «ج» كما في gelato وArgentina، أما ghi فتُنطق «غي»."
        },
        {
            id: "it1s-1004",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Quale parola ha il suono «ghe»?",
            options: [
                "margherita",
                "gelato",
                "pagina",
                "giusto"
            ],
            answer: 0,
            page: "8",
            explain: "المجموعة ghe تُنطق «غيه» كما في margherita وUngheria."
        },
        {
            id: "it1s-1005",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "سهل",
            text: "Qual è il plurale di «penna»?",
            options: [
                "penne",
                "penni",
                "pennae",
                "pene"
            ],
            answer: 0,
            page: "9",
            explain: "الأسماء المؤنثة المنتهية بـ -a تصبح -e في الجمع كما في matita → matite، ومنها penna → penne."
        },
        {
            id: "it1s-1006",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Qual è il plurale di «notte»?",
            options: [
                "notti",
                "notte",
                "nottes",
                "nottie"
            ],
            answer: 0,
            page: "9",
            explain: "الأسماء المنتهية بـ -e تصبح -i في الجمع كما في studente → studenti، ومنها notte → notti."
        },
        {
            id: "it1s-1007",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Qual è il plurale di «pesce»?",
            options: [
                "pesci",
                "pesce",
                "pesche",
                "peschere"
            ],
            answer: 0,
            page: "9",
            explain: "الاسم المنتهي بـ -e يصبح -i في الجمع كما في studente → studenti، ومنها pesce → pesci."
        },
        {
            id: "it1s-1008",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "سهل",
            text: "Qual è il plurale di «treno»?",
            options: [
                "treni",
                "trenes",
                "trena",
                "trenie"
            ],
            answer: 0,
            page: "9",
            explain: "الأسماء المذكرة المنتهية بـ -o تصبح -i كما في libro → libri، ومنها treno → treni."
        },
        {
            id: "it1s-1009",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Come si dice al plurale «ragazzo italiano»?",
            options: [
                "ragazzi italiani",
                "ragazze italiane",
                "ragazzi italiane",
                "ragazzo italiani"
            ],
            answer: 0,
            page: "9",
            explain: "الاسم والصفة معًا يتغيران في الجمع، والنهاية -o تصبح -i كما في libro → libri: ragazzo italiano → ragazzi italiani."
        },
        {
            id: "it1s-1010",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Quali lettere dell'alfabeto italiano sono di origine straniera?",
            options: [
                "j, k, w, x, y",
                "a, b, c, d, e",
                "h, q, z",
                "s, t, u"
            ],
            answer: 0,
            page: "8",
            explain: "حسب الدرس فإن الحروف j وk وw وx وy تُستخدم في الكلمات ذات الأصل الأجنبي."
        },
        {
            id: "it1s-1011",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "سهل",
            text: "Completa: «La macchina è ___» (rosso)",
            options: [
                "rossa",
                "rosso",
                "rossi",
                "rosse"
            ],
            answer: 0,
            page: "14",
            explain: "الصفة تتبع الاسم المؤنث المفرد: la macchina è rossa."
        },
        {
            id: "it1s-1012",
            unit: "Unità 1: Parole e lettere",
            lesson: "Unità 1: Parole e lettere",
            topic: "Unità 1",
            level: "متوسط",
            text: "Completa: «I libri sono ___» (nuovo)",
            options: [
                "nuovi",
                "nuove",
                "nuovo",
                "nuova"
            ],
            answer: 0,
            page: "14",
            explain: "الصفة مع الاسم المذكر الجمع تصبح nuovi: i libri sono nuovi."
        },
        {
            id: "it1s-1013",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "سهل",
            text: "Come si scrive il numero 3 in italiano?",
            options: [
                "tre",
                "tres",
                "terzo",
                "trenta"
            ],
            answer: 0,
            page: "14",
            explain: "الأرقام من ١ إلى ١٠ في الدرس: uno, due, tre, quattro, cinque."
        },
        {
            id: "it1s-1014",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "سهل",
            text: "Come si scrive il numero 8 in italiano?",
            options: [
                "otto",
                "ottavo",
                "ottanta",
                "nove"
            ],
            answer: 0,
            page: "14",
            explain: "الرقم ثمانية هو otto، ويأتي بعد sette وقبل nove."
        },
        {
            id: "it1s-1015",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Come si scrive il numero 11 in italiano?",
            options: [
                "undici",
                "dodici",
                "ventuno",
                "dieci"
            ],
            answer: 0,
            page: "16",
            explain: "أحد عشر هو undici، ثم dodici وtredici حتى diciannove."
        },
        {
            id: "it1s-1016",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Come si scrive il numero 21 in italiano?",
            options: [
                "ventuno",
                "ventidue",
                "ventitre",
                "ventiuno"
            ],
            answer: 0,
            page: "16",
            explain: "واحد وعشرون هو ventuno، وتُحذف الحركة الأخيرة من venti قبل uno."
        },
        {
            id: "it1s-1017",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Come si scrive il numero 23 in italiano?",
            options: [
                "ventitré",
                "ventitre",
                "ventitres",
                "ventitrenta"
            ],
            answer: 0,
            page: "16",
            explain: "ثلاثة وعشرون هو ventitré مع الأكسنت على الحرف الأخير."
        },
        {
            id: "it1s-1018",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "سهل",
            text: "Come si scrive il numero 30 in italiano?",
            options: [
                "trenta",
                "trentuno",
                "trentina",
                "tredici"
            ],
            answer: 0,
            page: "42",
            explain: "الأرقام من ٣٠ إلى ١٠٠ في الدرس: trenta (٣٠)، trentuno (٣١)، quarantacinque (٤٥)، cinquanta (٥٠)."
        },
        {
            id: "it1s-1019",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Come si scrive il numero 15 in italiano?",
            options: [
                "quindici",
                "cinquanta",
                "cinque",
                "quattordici"
            ],
            answer: 0,
            page: "16",
            explain: "خمسة عشر هو quindici، ويأتي بعد quattordici (١٤) في جدول الأرقام."
        },
        {
            id: "it1s-1020",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Che cosa chiede la domanda «Quanti anni hai?»",
            options: [
                "l'età di una persona",
                "il nome di una persona",
                "la città di una persona",
                "la scuola di una persona"
            ],
            answer: 0,
            page: "15",
            explain: "السؤال Quanti anni hai؟ يسأل عن العمر، والجواب مثل Ho 12 anni."
        },
        {
            id: "it1s-1021",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Come si chiede il permesso di uscire dall'aula?",
            options: [
                "Posso andare in bagno?",
                "Come si scrive?",
                "Può ripetere, per favore?",
                "Di dove sei?"
            ],
            answer: 0,
            page: "17",
            explain: "من عبارات الفصل في الدرس: Posso andare in bagno؟ أي هل يمكنني الذهاب إلى الحمام؟"
        },
        {
            id: "it1s-1022",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Come si chiede all'insegnante di ripetere?",
            options: [
                "Può ripetere, per favore?",
                "Posso andare in bagno?",
                "Come si scrive?",
                "Quanti anni ha?"
            ],
            answer: 0,
            page: "17",
            explain: "لطلب الإعادة نقول Può ripetere, per favore؟ بصيغة الاحترام."
        },
        {
            id: "it1s-1023",
            unit: "Unità 2: Il ragazzo o la ragazza?",
            lesson: "Unità 2: Il ragazzo o la ragazza?",
            topic: "Unità 2",
            level: "متوسط",
            text: "Come si chiede come si scrive una parola?",
            options: [
                "Come si scrive?",
                "Come ti chiami?",
                "Dove abiti?",
                "Quanti anni hai?"
            ],
            answer: 0,
            page: "17",
            explain: "السؤال Come si scrive؟ يُستخدم لطلب كتابة أو تهجئة كلمة."
        },
        {
            id: "it1s-1024",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "سهل",
            text: "Completa il presente: «io ___» (lavorare)",
            options: [
                "lavoro",
                "lavori",
                "lavora",
                "lavorano"
            ],
            answer: 0,
            page: "22",
            explain: "مع الضمير io ينتهي الفعل بـ -o كما في prendo وdormo في جدول التصريف، فيصبح io lavoro."
        },
        {
            id: "it1s-1025",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Completa il presente: «noi ___» (lavorare)",
            options: [
                "lavoriamo",
                "lavorate",
                "lavorano",
                "lavoro"
            ],
            answer: 0,
            page: "22",
            explain: "مع noi تكون النهاية -iamo: noi lavoriamo."
        },
        {
            id: "it1s-1026",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Completa il presente: «loro ___» (prendere)",
            options: [
                "prendono",
                "prendete",
                "prende",
                "prendiamo"
            ],
            answer: 0,
            page: "22",
            explain: "مع loro في الأفعال المنتهية بـ -ere تكون النهاية -ono: prendono."
        },
        {
            id: "it1s-1027",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "سهل",
            text: "Completa il presente: «tu ___» (dormire)",
            options: [
                "dormi",
                "dormo",
                "dorme",
                "dormite"
            ],
            answer: 0,
            page: "22",
            explain: "تصريف dormire: io dormo, tu dormi, lei dorme."
        },
        {
            id: "it1s-1028",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Completa il presente: «lei ___» (dormire)",
            options: [
                "dorme",
                "dormi",
                "dormo",
                "dormono"
            ],
            answer: 0,
            page: "26",
            explain: "مع lei تكون النهاية -e: lei dorme."
        },
        {
            id: "it1s-1029",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Completa il presente: «voi ___» (prendere)",
            options: [
                "prendete",
                "prendiamo",
                "prendono",
                "prende"
            ],
            answer: 0,
            page: "22",
            explain: "مع voi في الأفعال المنتهية بـ -ere تكون النهاية -ete: prendete."
        },
        {
            id: "it1s-1030",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Quale di questi verbi appartiene alla terza coniugazione?",
            options: [
                "dormire",
                "lavorare",
                "prendere",
                "abitare"
            ],
            answer: 0,
            page: "22",
            explain: "الأفعال المنتهية بـ -ire مثل dormire تنتمي إلى التصريف الثالث."
        },
        {
            id: "it1s-1031",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Quale di questi verbi appartiene alla seconda coniugazione?",
            options: [
                "prendere",
                "lavorare",
                "dormire",
                "studiare"
            ],
            answer: 0,
            page: "22",
            explain: "الأفعال المنتهية بـ -ere مثل prendere تنتمي إلى التصريف الثاني."
        },
        {
            id: "it1s-1032",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Qual è la desinenza della prima coniugazione con «noi»?",
            options: [
                "-iamo",
                "-ate",
                "-ano",
                "-ete"
            ],
            answer: 0,
            page: "22",
            explain: "في التصريف الأول يأخذ noi النهاية -iamo كما في lavoriamo."
        },
        {
            id: "it1s-1033",
            unit: "Unità 3: Sei nuova, no?",
            lesson: "Unità 3: Sei nuova, no?",
            topic: "Unità 3",
            level: "متوسط",
            text: "Qual è la desinenza della prima coniugazione con «loro»?",
            options: [
                "-ano",
                "-ono",
                "-iamo",
                "-ate"
            ],
            answer: 0,
            page: "22",
            explain: "في التصريف الأول يأخذ loro النهاية -ano كما في lavorano، أما -ono فللتصريف الثاني."
        },
        {
            id: "it1s-2001",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "سهل",
            text: "Come si chiede a una persona di dove è?",
            options: [
                "Di dove sei?",
                "Che lavoro fa?",
                "Quanti anni hai?",
                "Come si scrive?"
            ],
            answer: 0,
            page: "26",
            explain: "السؤال Di dove sei؟ يسأل عن مكان الأصل، ويُجاب عنه مثل Sono di Bari."
        },
        {
            id: "it1s-2002",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "متوسط",
            text: "Come si chiede il lavoro a una persona adulta, con la forma di cortesia?",
            options: [
                "Che lavoro fa?",
                "Che lavoro fai?",
                "Dove abiti?",
                "Di dove sei?"
            ],
            answer: 0,
            page: "26",
            explain: "بصيغة الاحترام نسأل Che lavoro fa؟، ويُجاب عنه مثل È architetto."
        },
        {
            id: "it1s-2003",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "متوسط",
            text: "Come si chiede da quanto tempo qualcuno è in un posto?",
            options: [
                "Da quanto tempo siete qui?",
                "Dove abitate?",
                "Che ore sono?",
                "Quanti anni ha?"
            ],
            answer: 0,
            page: "26",
            explain: "السؤال Da quanto tempo...؟ يسأل عن المدة، ويُجاب عنه مثل Siamo qui da due mesi."
        },
        {
            id: "it1s-2004",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "سهل",
            text: "Qual è una risposta possibile alla domanda «Di dove sei?»",
            options: [
                "Sono di Bari.",
                "È architetto.",
                "Fuori città.",
                "Siamo qui da due mesi."
            ],
            answer: 0,
            page: "26",
            explain: "الإجابة عن الأصل تكون بـ Sono di + المدينة، كما في جدول الدرس."
        },
        {
            id: "it1s-2005",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "متوسط",
            text: "Completa la risposta: «Che lavoro fa?» – «___ architetto.»",
            options: [
                "È",
                "Sono",
                "Sei",
                "Siamo"
            ],
            answer: 0,
            page: "26",
            explain: "الإجابة عن المهنة تكون بفعل essere مع صيغة الاحترام: È architetto."
        },
        {
            id: "it1s-2006",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "متوسط",
            text: "Quale forma si usa con una persona adulta che non conosci?",
            options: [
                "Lei",
                "tu",
                "voi",
                "noi"
            ],
            answer: 0,
            page: "27",
            explain: "في الإيطالية نستخدم صيغة الاحترام Lei مع الكبار والغرباء، أما tu فللأصدقاء."
        },
        {
            id: "it1s-2007",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "متوسط",
            text: "Completa: «Noi ___ qui da due mesi.» (verbo essere)",
            options: [
                "siamo",
                "siete",
                "sono",
                "sei"
            ],
            answer: 0,
            page: "26",
            explain: "مع noi يأخذ essere الصيغة siamo، كما في الإجابة Siamo qui da due mesi."
        },
        {
            id: "it1s-2008",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "متوسط",
            text: "Che cosa significa la domanda «Dove abitate?»",
            options: [
                "السؤال عن مكان السكن",
                "السؤال عن العمل",
                "السؤال عن العمر",
                "السؤال عن الأصل"
            ],
            answer: 0,
            page: "26",
            explain: "الفعل abitare يعني يسكن، والسؤال عن مكان السكن، ويُجاب عنه مثل Fuori città."
        },
        {
            id: "it1s-2009",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "متوسط",
            text: "Completa: «Voi ___ Chiara, vero?» (verbo essere)",
            options: [
                "siete",
                "siamo",
                "sono",
                "sei"
            ],
            answer: 0,
            page: "26",
            explain: "مع voi يأخذ essere الصيغة siete، كما في Tu sei Chiara, vero؟ في صيغة الجمع."
        },
        {
            id: "it1s-2010",
            unit: "Unità 4: Di dove sei?",
            lesson: "Unità 4: Di dove sei?",
            topic: "Unità 4",
            level: "سهل",
            text: "Come si chiede il nome a un coetaneo?",
            options: [
                "Come ti chiami?",
                "Che lavoro fa?",
                "Di dove sei?",
                "Dove abitate?"
            ],
            answer: 0,
            page: "26",
            explain: "السؤال Come ti chiami؟ يسأل عن الاسم، ويُجاب عنه مثل Io mi chiamo Paolo."
        },
        {
            id: "it1s-2011",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "سهل",
            text: "Completa il presente: «io ___» (andare)",
            options: [
                "vado",
                "vai",
                "va",
                "andiamo"
            ],
            answer: 0,
            page: "36",
            explain: "الفعل andare فعل شاذ: io vado, tu vai, lui/lei va."
        },
        {
            id: "it1s-2012",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Completa il presente: «noi ___» (andare)",
            options: [
                "andiamo",
                "andate",
                "vanno",
                "vado"
            ],
            answer: 0,
            page: "36",
            explain: "مع noi يصبح الفعل andare: andiamo، كما في andiamo al cinema."
        },
        {
            id: "it1s-2013",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Completa il presente: «loro ___» (andare)",
            options: [
                "vanno",
                "andate",
                "andiamo",
                "va"
            ],
            answer: 0,
            page: "36",
            explain: "مع loro تكون الصيغة vanno، وهي من الصيغ الشاذة في andare."
        },
        {
            id: "it1s-2014",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Completa il presente: «io ___» (venire)",
            options: [
                "vengo",
                "vieni",
                "viene",
                "veniamo"
            ],
            answer: 0,
            page: "36",
            explain: "الفعل venire فعل شاذ: io vengo, tu vieni, lui/lei viene."
        },
        {
            id: "it1s-2015",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Completa il presente: «loro ___» (venire)",
            options: [
                "vengono",
                "venite",
                "veniamo",
                "viene"
            ],
            answer: 0,
            page: "36",
            explain: "مع loro تكون الصيغة vengono."
        },
        {
            id: "it1s-2016",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Completa il presente: «tu ___» (venire)",
            options: [
                "vieni",
                "vengo",
                "viene",
                "venite"
            ],
            answer: 0,
            page: "36",
            explain: "مع tu تكون الصيغة vieni، كما في Vieni con noi؟"
        },
        {
            id: "it1s-2017",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Quale di questi verbi è irregolare al presente?",
            options: [
                "andare",
                "lavorare",
                "abitare",
                "studiare"
            ],
            answer: 0,
            page: "36",
            explain: "andare وvenire وfare وuscire من الأفعال الشاذة في الوحدة الخامسة."
        },
        {
            id: "it1s-2018",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Come si accetta un invito?",
            options: [
                "Con piacere!",
                "Mi dispiace, ma non posso.",
                "Purtroppo non posso.",
                "No, grazie, devo..."
            ],
            answer: 0,
            page: "38",
            explain: "من عبارات قبول الدعوة: Con piacere وVolentieri وD'accordo، أما Mi dispiace فمن عبارات الرفض."
        },
        {
            id: "it1s-2019",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "متوسط",
            text: "Come si rifiuta un invito in modo gentile?",
            options: [
                "Mi dispiace, ma non posso.",
                "Con piacere!",
                "Volentieri!",
                "Perché no?"
            ],
            answer: 0,
            page: "38",
            explain: "الرفض المهذب يكون بـ Mi dispiace, ma non posso أو Purtroppo non posso."
        },
        {
            id: "it1s-2020",
            unit: "Unità 5: Dove andate di solito?",
            lesson: "Unità 5: Dove andate di solito?",
            topic: "Unità 5",
            level: "سهل",
            text: "Quale espressione si usa per invitare qualcuno?",
            options: [
                "Perché non vieni con noi?",
                "Mi dispiace, ma non posso.",
                "Purtroppo non posso.",
                "No, grazie."
            ],
            answer: 0,
            page: "38",
            explain: "من عبارات الدعوة في الدرس: Vieni...؟ وVuoi venire...؟ وPerché non...؟"
        },
        {
            id: "it1s-2021",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "سهل",
            text: "Qual è il numero ordinale di 1?",
            options: [
                "primo",
                "uno",
                "secondo",
                "terzo"
            ],
            answer: 0,
            page: "41",
            explain: "الأعداد الترتيبية تبدأ بـ primo ثم secondo وterzo، والأعداد الأصلية uno وdue."
        },
        {
            id: "it1s-2022",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Qual è il numero ordinale di 3?",
            options: [
                "terzo",
                "tresimo",
                "triplo",
                "tre"
            ],
            answer: 0,
            page: "41",
            explain: "الترتيبي الثالث هو terzo، ويأتي بعد secondo وقبل quarto."
        },
        {
            id: "it1s-2023",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Qual è il numero ordinale di 5?",
            options: [
                "quinto",
                "cinquantesimo",
                "cinque",
                "quarantesimo"
            ],
            answer: 0,
            page: "41",
            explain: "الترتيبي الخامس هو quinto، والسادس sesto."
        },
        {
            id: "it1s-2024",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Qual è il numero ordinale di 10?",
            options: [
                "decimo",
                "diecimo",
                "diesimo",
                "decimoprimo"
            ],
            answer: 0,
            page: "41",
            explain: "الترتيبي العاشر هو decimo، وبعده undicesimo وdodicesimo."
        },
        {
            id: "it1s-2025",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Qual è il numero ordinale di 11?",
            options: [
                "undicesimo",
                "undici",
                "decimo primo",
                "undicisimo"
            ],
            answer: 0,
            page: "41",
            explain: "من الرقم ١١ فصاعدًا تنتهي الأعداد الترتيبية بـ -esimo: undicesimo."
        },
        {
            id: "it1s-2026",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Come si dice l'ora 9:15?",
            options: [
                "Sono le nove e un quarto",
                "Sono le nove e mezzo",
                "Sono le otto e un quarto",
                "Sono le nove meno un quarto"
            ],
            answer: 0,
            page: "43",
            explain: "الربع بعد الساعة يُقال e un quarto كما في Sono le undici e un quarto، وعلى النمط نفسه تُقال ٩:١٥: Sono le nove e un quarto."
        },
        {
            id: "it1s-2027",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Che ora è «mezzogiorno»?",
            options: [
                "le dodici",
                "le nove",
                "le sei",
                "l'una"
            ],
            answer: 0,
            page: "43",
            explain: "mezzogiorno تعني منتصف النهار أي الثانية عشرة، أما mezzanotte فمنتصف الليل."
        },
        {
            id: "it1s-2028",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Come si dice l'ora 7:45?",
            options: [
                "Sono le otto meno un quarto",
                "Sono le sette e un quarto",
                "Sono le otto e mezzo",
                "Sono le sette meno un quarto"
            ],
            answer: 0,
            page: "43",
            explain: "عند الاقتراب من الساعة نستخدم meno: Sono le otto meno un quarto أي الثامنة إلا ربعًا."
        },
        {
            id: "it1s-2029",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Completa: «Vado ___ cinema.»",
            options: [
                "al",
                "in",
                "a",
                "da"
            ],
            answer: 0,
            page: "42",
            explain: "قبل cinema نستخدم الأداة المركبة al: al cinema، ومثلها al mare وal bar."
        },
        {
            id: "it1s-2030",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Completa: «Vado ___ Italia.»",
            options: [
                "in",
                "a",
                "al",
                "da"
            ],
            answer: 0,
            page: "42",
            explain: "قبل أسماء الدول نستخدم in: in Italia وin Spagna."
        },
        {
            id: "it1s-2031",
            unit: "Unità 6: Perché non venite a casa mia?",
            lesson: "Unità 6: Perché non venite a casa mia?",
            topic: "Unità 6",
            level: "متوسط",
            text: "Completa: «Vado ___ Roma.»",
            options: [
                "a",
                "in",
                "al",
                "per"
            ],
            answer: 0,
            page: "42",
            explain: "قبل أسماء المدن نستخدم a: a Roma وa Parigi."
        }
    ]
};
