import type { ModelPaper } from '../types';

export const images: Record<string, string> = {};

export const paper: ModelPaper = {
    id: "de-sec3-m1",
    title: "نموذج ١ — ألماني لغة ثانية (بأسلوب الوزارة)",
    "kind": "ours",
    subject: "اللغة الألمانية (لغة ثانية)",
    year: "sec-3",
    sourceUrl: "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Deutsch_language_Sec3.pdf",
    note: "لا توجد ورقة نموذج رسمية للغة الألمانية (لغة ثانية) في فولدر نماذج الوزارة، فبحثنا بالأسماء المتوقعة ولم نجدها، فاستُعير شكل أقرب ورقة رسمية من العائلة نفسها (التاريخ والجغرافيا): ٤٤ سؤالاً موضوعياً بالاختيار من متعدد، ثم سؤالان مقاليان لم يُضمَّنا. والشكل مُستعار وليس شكلاً وزارياً لهذه المادة، والورقة المستعارة لا تذكر درجات ولا زمناً، فلم يُسجَّل زمن، وجُعلت درجة كل سؤال واحدة على سبيل التوحيد. المحتوى كله من كتاب الطالب Schritte international (Ausgabe Ägypten)، الصف الثالث الثانوي: Lektion 10 «Gesundheit» (أعضاء الجسم، التعبير عن الألم والمرض، صيغ الأمر، حجز المواعيد وإلغاؤها) وLektion 11 «In der Stadt unterwegs» (السؤال عن الطريق ووصفه، وسائل النقل، حروف الجر المكانية مع Dativ وAkkusativ، المحطات والاستعلامات). والنموذج الثاني يغطي Lektionen 12–14. والإجابات والشروح من إعداد دودة الكتب وليست إجابات الوزارة. والمؤقت اللي بيشتغل مؤقت الموقع (٣٠ دقيقة) مش زمن من ورقة.",
    skipped: "لا توجد ورقة رسمية لهذه المادة، فلم يُحذف سؤال مقالي من ورقة وزارة؛ لكن الشكل المستعار يتضمن بندين مقاليين، وقد استُبعدا لأن الأسئلة كلها اختيار من متعدد. ولم يُحذف أي درس من درسي Lektion 10 و١١ التي يغطيها النموذج.",
    sections: [
        {
            title: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        }
    ],
    questions: [
        {
            n: 1,
            text: "Ergänzen Sie: Ich habe starke Kopfschmerzen. ....... Kopf tut sehr weh.",
            options: [
                "Meinen",
                "Mein",
                "Meiner",
                "Meine"
            ],
            answer: 1,
            why: "Possessivartikel zu ich, Nominativ maskulin: mein Kopf (Lektion 10, Grammatik 1).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 2,
            text: "Ergänzen Sie: Wie siehst du denn aus? ....... Fuß ist ja ganz dick!",
            options: [
                "Deine",
                "Deinen",
                "Deiner",
                "Dein"
            ],
            answer: 3,
            why: "Possessivartikel zu du, Nominativ maskulin: dein Fuß.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 3,
            text: "Ergänzen Sie: Timo ist krank. ....... Ohren tun sehr weh.",
            options: [
                "Seine",
                "Ihre",
                "Seinen",
                "Sein"
            ],
            answer: 0,
            why: "Possessivartikel zu er und Plural: seine Ohren (Timo = er).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 4,
            text: "Ergänzen Sie: Corinna arbeitet zu viel. ....... Augen sind ganz rot.",
            options: [
                "Ihren",
                "Ihre",
                "Seine",
                "Ihr"
            ],
            answer: 1,
            why: "Possessivartikel zu sie (Corinna) und Plural: ihre Augen.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 5,
            text: "Ergänzen Sie: Wir haben eine Praxis in der Stadt. ....... Praxis ist neu.",
            options: [
                "Unser",
                "Unsere",
                "Eure",
                "Unseren"
            ],
            answer: 1,
            why: "Possessivartikel zu wir, feminin: unsere Praxis.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 6,
            text: "Ergänzen Sie: Florian und Simon, wie geht es euch? ....... Ohren tun noch weh?",
            options: [
                "Ihre",
                "Euer",
                "Euren",
                "Eure"
            ],
            answer: 3,
            why: "Possessivartikel zu ihr (Plural, informell), feminin/Plural: eure Ohren.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 7,
            text: "Der Akkusativ von «mein Fuß» ist",
            options: [
                "mein Fuß",
                "meiner Fuß",
                "meinen Fuß",
                "meinem Fuß"
            ],
            answer: 2,
            why: "Nur der Akkusativ maskulin ändert sich: meinen Fuß, deinen Fuß, seinen Fuß (Lektion 10).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 8,
            text: "Ergänzen Sie: Meine Augen ....... weh.",
            options: [
                "tuen",
                "tut nicht",
                "tut",
                "tun"
            ],
            answer: 3,
            why: "Bei Plural steht tun: meine Augen tun weh, mein Kopf tut weh.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 9,
            text: "Ergänzen Sie: Mein Bein ....... sehr weh.",
            options: [
                "getan",
                "tun",
                "tust",
                "tut"
            ],
            answer: 3,
            why: "Bei Singular steht tut: mein Bein tut sehr weh (Lektion 10, Schritt A).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 10,
            text: "Welches Wort ist ein Körperteil?",
            options: [
                "der Schmerz",
                "das Rezept",
                "der Termin",
                "der Rücken"
            ],
            answer: 3,
            why: "Der Rücken ist ein Körperteil; Termin, Rezept und Schmerz gehören zum Thema Arztbesuch, sind aber keine Körperteile.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 11,
            text: "Der Plural von «das Auge» ist",
            options: [
                "die Augen",
                "die Auges",
                "die Auge",
                "die Äugen"
            ],
            answer: 0,
            why: "das Auge – die Augen, wie in «Meine Augen tun weh».",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 12,
            text: "Der Plural von «der Fuß» ist",
            options: [
                "die Füsse",
                "die Füße",
                "die Fußs",
                "die Füßen"
            ],
            answer: 1,
            why: "der Fuß – die Füße (Umlaut im Plural).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 13,
            text: "Der Plural von «die Hand» ist",
            options: [
                "die Handen",
                "die Hände",
                "die Hands",
                "die Händer"
            ],
            answer: 1,
            why: "die Hand – die Hände.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 14,
            text: "Ergänzen Sie: Du ....... drei Tabletten nehmen, hat der Arzt gesagt.",
            options: [
                "sollst",
                "soll",
                "sollen",
                "sollt"
            ],
            answer: 0,
            why: "Konjugation von sollen: ich soll, du sollst, er soll, wir sollen, ihr sollt, sie sollen.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 15,
            text: "Ergänzen Sie: Ihr ....... viel Tee trinken und im Bett bleiben.",
            options: [
                "soll",
                "sollt",
                "sollst",
                "sollen"
            ],
            answer: 1,
            why: "Bei ihr (Plural) steht sollt: ihr sollt viel Tee trinken.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 16,
            text: "In dem Satz «Sie sollen zu Hause bleiben» steht das Verb «bleiben»",
            options: [
                "an der zweiten Position",
                "am Ende des Satzes",
                "am Anfang des Satzes",
                "direkt nach dem Subjekt"
            ],
            answer: 1,
            why: "Das ist die Satzklammer: das Modalverb sollen steht an Position 2, der Infinitiv am Ende.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 17,
            text: "«Der Doktor sagt, Sie sollen eine Woche zu Hause bleiben» bedeutet",
            options: [
                "Der Arzt fragt, ob Sie zu Hause bleiben.",
                "Der Arzt sagt, Sie bleiben schon eine Woche zu Hause.",
                "Der Arzt empfiehlt, eine Woche nicht zur Arbeit oder Schule zu gehen.",
                "Der Arzt verbietet, eine Woche zu schlafen."
            ],
            answer: 2,
            why: "sollen drückt hier einen Rat oder eine Empfehlung aus (Lektion 10, Schritt C).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 18,
            text: "Ergänzen Sie: ....... Sie eine Woche zu Hause!",
            options: [
                "Bleiben",
                "Bleibt",
                "Bleib",
                "Bleibe"
            ],
            answer: 0,
            why: "Höfliche Aufforderung an Sie: Bleiben Sie eine Woche zu Hause!",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 19,
            text: "Ergänzen Sie: ....... vorsichtig, Kinder!",
            options: [
                "Seid",
                "Sei",
                "Sind",
                "Sein"
            ],
            answer: 0,
            why: "Aufforderung an mehrere Personen (ihr): Seid vorsichtig! (Lektion 10, Wichtige Wendungen).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 20,
            text: "Ergänzen Sie: Ich brauche einen ....... . Können Sie mir helfen?",
            options: [
                "Terminen",
                "Termine",
                "Termins",
                "Termin"
            ],
            answer: 3,
            why: "«Ich brauche einen Termin» ist die Wendung aus Lektion 10; nach «einen» steht der Akkusativ singular Termin.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 21,
            text: "«Ich muss den Termin absagen» bedeutet",
            options: [
                "Ich möchte einen neuen Termin machen.",
                "Ich komme später zum Termin.",
                "Ich kann zum Termin nicht kommen.",
                "Ich bin schon beim Termin."
            ],
            answer: 2,
            why: "absagen = cancel; «verschieben» bedeutet dagegen, den Termin auf einen anderen Zeitpunkt zu legen.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 22,
            text: "«Ich möchte den Termin bitte verschieben» bedeutet",
            options: [
                "Ich möchte den Termin bestätigen.",
                "Ich möchte den Termin absagen.",
                "Ich möchte einen anderen Tag oder eine andere Uhrzeit für den Termin.",
                "Ich möchte den Termin bezahlen."
            ],
            answer: 2,
            why: "verschieben = postpone: der Termin findet später statt, er wird nicht gestrichen.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 23,
            text: "Ergänzen Sie: Ich fahre ....... Bus in die Stadt.",
            options: [
                "mit dem",
                "mit das",
                "mit der",
                "mit den"
            ],
            answer: 0,
            why: "Die Präposition mit steht mit dem Dativ: mit dem Bus, mit dem Zug, mit dem Auto.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 24,
            text: "Ergänzen Sie: Ich fahre ....... U-Bahn zur Schule.",
            options: [
                "mit der",
                "mit die",
                "mit dem",
                "mit den"
            ],
            answer: 0,
            why: "die U-Bahn ist feminin, im Dativ wird daraus der: mit der U-Bahn.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 25,
            text: "Ergänzen Sie: Wir fahren ....... Auto ans Meer.",
            options: [
                "mit der",
                "mit dem",
                "mit des",
                "mit den"
            ],
            answer: 1,
            why: "das Auto ist neutral, im Dativ dem: mit dem Auto.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 26,
            text: "Ergänzen Sie: Die Lehrerin fährt ....... Kindern ins Museum.",
            options: [
                "mit der",
                "mit die",
                "mit den",
                "mit dem"
            ],
            answer: 2,
            why: "Plural im Dativ nach mit: mit den Kindern.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 27,
            text: "Ergänzen Sie: Die Schule ist nicht weit. Ich gehe ....... Fuß.",
            options: [
                "an",
                "mit",
                "auf",
                "zu"
            ],
            answer: 3,
            why: "Die Wendung heißt zu Fuß gehen (Lektion 11, A4).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 28,
            text: "Ergänzen Sie: Wir sind ....... Buchladen.",
            options: [
                "vor den",
                "vor das",
                "vor dem",
                "vor der"
            ],
            answer: 2,
            why: "Auf die Frage Wo? steht der Dativ: vor dem Buchladen (Lektion 11, B1).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 29,
            text: "Ergänzen Sie: Hanna wartet ....... Bäckerei.",
            options: [
                "vor den",
                "vor die",
                "vor der",
                "vor dem"
            ],
            answer: 2,
            why: "die Bäckerei ist feminin, im Dativ der: vor der Bäckerei.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 30,
            text: "«an + dem» wird zu",
            options: [
                "an dem",
                "ans",
                "am",
                "im"
            ],
            answer: 2,
            why: "Die Kurzform von an + dem ist am, zum Beispiel am Bahnhof.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 31,
            text: "«in + dem» wird zu",
            options: [
                "im",
                "ins",
                "in dem",
                "am"
            ],
            answer: 0,
            why: "Die Kurzform von in + dem ist im, zum Beispiel im Kino.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 32,
            text: "«bei + dem» wird zu",
            options: [
                "beim",
                "ben",
                "bei dem",
                "beim dem"
            ],
            answer: 0,
            why: "Die Kurzform von bei + dem ist beim, zum Beispiel beim Arzt.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 33,
            text: "Ergänzen Sie: Ich gehe ....... Buchladen.",
            options: [
                "zum",
                "zur",
                "nach",
                "im"
            ],
            answer: 0,
            why: "Auf die Frage Wohin? steht zu + Dativ: zu dem Buchladen = zum Buchladen.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 34,
            text: "Ergänzen Sie: Ich gehe ....... Post.",
            options: [
                "zur",
                "nach",
                "in der",
                "zum"
            ],
            answer: 0,
            why: "die Post ist feminin, zu + der = zur: zur Post.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 35,
            text: "Ergänzen Sie: Im Sommer fahren wir ....... Italien.",
            options: [
                "zum",
                "nach",
                "zu",
                "in"
            ],
            answer: 1,
            why: "Bei Ländern ohne Artikel steht nach: nach Italien, nach Berlin (Lektion 11, Grammatik 3).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 36,
            text: "Ergänzen Sie: Im Winter fahren wir ....... Schweiz.",
            options: [
                "nach",
                "zum",
                "zu der",
                "in die"
            ],
            answer: 3,
            why: "Die Schweiz hat einen Artikel, deshalb in + Akkusativ: in die Schweiz.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 37,
            text: "Ergänzen Sie: Entschuldigung, ich suche ....... Bahnhof.",
            options: [
                "das",
                "der",
                "dem",
                "den"
            ],
            answer: 3,
            why: "suchen steht mit dem Akkusativ: ich suche den Bahnhof (Lektion 11, A3).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 38,
            text: "Ergänzen Sie: Wo ist hier ....... Kindergarten?",
            options: [
                "den",
                "dem",
                "der",
                "die"
            ],
            answer: 2,
            why: "Auf die Frage Wo ist ...? steht der Nominativ: wo ist hier der Kindergarten?",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 39,
            text: "«Gehen Sie geradeaus, dann die zweite Straße rechts» bedeutet",
            options: [
                "Sie gehen zurück und dann links.",
                "Sie nehmen die zweite Straße links.",
                "Sie gehen bis zur zweiten Ampel und dann geradeaus.",
                "Sie gehen immer geradeaus und biegen in die zweite Straße nach rechts ein."
            ],
            answer: 3,
            why: "geradeaus = straight on, die zweite Straße rechts = in die zweite Straße nach rechts (Lektion 11, A1).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 40,
            text: "«Tut mir leid, ich bin auch fremd hier» bedeutet",
            options: [
                "Ich verstehe die Frage nicht.",
                "Ich kenne die Stadt auch nicht.",
                "Ich wohne hier schon lange.",
                "Ich bin der Lehrer hier."
            ],
            answer: 1,
            why: "fremd sein = nicht von hier sein; so antwortet man, wenn man den Weg nicht erklären kann.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 41,
            text: "«Das ist viel zu weit. Fahren Sie mit dem Taxi» sagt man, wenn",
            options: [
                "man den Weg nicht kennt",
                "der Weg sehr kurz ist",
                "man kein Geld hat",
                "der Weg zu Fuß zu lang ist"
            ],
            answer: 3,
            why: "viel zu weit = far too far; dann rät man zum Taxi (Lektion 11, A4).",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 42,
            text: "Ergänzen Sie: Wann ....... der nächste Zug nach Kairo?",
            options: [
                "fahrt",
                "gehen",
                "geht",
                "geht es"
            ],
            answer: 2,
            why: "Die Wendung aus Lektion 11 lautet: Wann geht der nächste Zug nach ...?",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 43,
            text: "Ergänzen Sie: Auf welchem ....... fährt der Zug ab?",
            options: [
                "Koffer",
                "Gleis",
                "Straße",
                "Fahrkarte"
            ],
            answer: 1,
            why: "Der Zug fährt auf einem Gleis ab; die Frage heißt: Auf welchem Gleis fährt der Zug ab?",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        },
        {
            n: 44,
            text: "Ergänzen Sie: Sie müssen in Kairo ....... .",
            options: [
                "abfahren",
                "aussteigen",
                "umsteigen",
                "einsteigen"
            ],
            answer: 2,
            why: "umsteigen = change trains; «Sie müssen in ... umsteigen» ist die Auskunft am Schalter.",
            scored: true,
            marks: 1,
            section: "أولاً: الأسئلة الموضوعية (الاختيار من متعدد)"
        }
    ]
};
