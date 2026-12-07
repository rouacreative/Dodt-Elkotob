import type { ModelPaper } from '../types';

export const images: Record<string, string> = {
};

export const paper: ModelPaper = {
    "id": "sec-2--german-2--spec-paper-1",
    "kind": "ours",
    "title": "Deutsch (zweite Fremdsprache) - 2. Klasse Sekundarstufe - 1. Semester - Modellprüfung nach der ministeriellen Spezifikation",
    "subject": "اللغة الألمانية-لغة أجنبية ثانية",
    "year": "sec-2",
    "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
    "minutes": 90,
    "sections": [
        {
            "title": "I. Texterfassung",
            "marks": 12
        },
        {
            "title": "II. Alltagssituationen",
            "marks": 5
        },
        {
            "title": "III. Grammatik",
            "marks": 6
        },
        {
            "title": "IV. Schriftlicher Ausdruck",
            "marks": 7
        }
    ],
    "note": "Modellprüfung, nicht vom Ministerium herausgegeben. Die Tabelle für die 2. Klasse Sekundarstufe druckt: 30 Punkte, 1,5 Stunden (90 Minuten), Stoff Lektionen L5/L6/L7 (A,B,C) aus Schritte international A1/2. Punkte wie gedruckt: I. Texterfassung 12 (Text 1: 4 MCQ x1 = 4; Text 2: 4 offene Fragen x2 = 8), II. Alltagssituationen 5 (5x1), III. Grammatik 6 (6x1), IV. Schriftlicher Ausdruck 7 (E-Mail A 3 + Aufsatz B 4). 12+5+6+7 = 30, pro Abschnitt nachgerechnet. Fragenzahl: 4+4+5+6+2 = 21. Die Tabelle schreibt bei II „Wähle die zwei richtigen Antworten aus!“, beschreibt aber darunter 5 MCQs mit je einer richtigen Antwort; ich habe eine richtige Antwort pro Frage genommen und nenne hier den Widerspruch. Text 1 ist laut Tabelle auf höchstens 90 Wörter begrenzt; der Text hier hat etwa 70. QUELLE OCR: Das Lehrbuch ist ein Scan ohne Textebene. Gelesen wurden die Seiten 10-13, 28-33 und 48-53 mit 300 dpi und dem deutschen OCR-Modell. Benutzbar waren vor allem S. 33 (Perfekt-Bericht) und S. 53 (Informationsbroschüre Stephansdom); S. 30, 31, 32, 50, 51, 52 trugen die Grammatik. S. 28, 48 und 49 sind fast nur Bilder. Qualität: auf den zwei benutzten Textseiten waren etwa 7 Wörter falsch erkannt (z. B. „Steiil“ statt „Steffl“, „Dawer: cu.“ statt „Dauer: ca.“, „15.0 Uhr“ statt „15.00 Uhr“, „Karatckurs“, „sicben“), alle aus dem Zusammenhang eindeutig und korrigiert; keine Seite war unbrauchbar, und keine Antwort stützt sich auf eine unklare Stelle. Beide Lesetexte sind echte Lehrbuchtexte (S. 53 und S. 33), nichts erfunden, damit jede Antwort eine gedruckte Seite hat. Die Modellantworten der offenen Aufgaben sind von mir formuliert.",
    "questions": [
        {
            "n": 1,
            "text": "Was ist der Stephansdom?",
            "image": null,
            "options": [
                "Ein Museum in München",
                "Eine bekannte Sehenswürdigkeit in Wien",
                "Ein Bahnhof in Berlin",
                "Ein Hotel in Salzburg"
            ],
            "answer": 1,
            "why": "Text 1: Informationsbroschüre Stephansdom, Lektion 7, Lehrbuch S. 53 (etwa 70 Wörter, OCR gelesen). „eine bekannte Sehenswürdigkeit in Wien“.",
            "passage": "Der Stephansdom ist eine bekannte Sehenswürdigkeit in Wien. Der südliche Turm - die Wiener nennen ihn „Steffl“ - hat eine Höhe von 137 Metern. Über eine Treppe kommt man bis in rund 70 Meter Höhe. Von dort hat man einen phantastischen Blick auf das Zentrum von Wien. Domführungen (ganzjährig, Dauer: ca. 30 Minuten): Montag bis Samstag 10.30 Uhr und 15.00 Uhr, Sonn- und Feiertage 15.00 Uhr.",
            "passageId": "de-s53",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "I. Texterfassung"
        },
        {
            "n": 2,
            "text": "Wie hoch ist der südliche Turm?",
            "image": null,
            "options": [
                "15 Meter",
                "70 Meter",
                "30 Meter",
                "137 Meter"
            ],
            "answer": 3,
            "why": "Text 1: Informationsbroschüre Stephansdom, Lektion 7, Lehrbuch S. 53 (etwa 70 Wörter, OCR gelesen). „hat eine Höhe von 137 Metern“.",
            "passage": "Der Stephansdom ist eine bekannte Sehenswürdigkeit in Wien. Der südliche Turm - die Wiener nennen ihn „Steffl“ - hat eine Höhe von 137 Metern. Über eine Treppe kommt man bis in rund 70 Meter Höhe. Von dort hat man einen phantastischen Blick auf das Zentrum von Wien. Domführungen (ganzjährig, Dauer: ca. 30 Minuten): Montag bis Samstag 10.30 Uhr und 15.00 Uhr, Sonn- und Feiertage 15.00 Uhr.",
            "passageId": "de-s53",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "I. Texterfassung"
        },
        {
            "n": 3,
            "text": "Wie nennen die Wiener den südlichen Turm?",
            "image": null,
            "options": [
                "Steffl",
                "Wien",
                "Turm",
                "Dom"
            ],
            "answer": 0,
            "why": "Text 1: Informationsbroschüre Stephansdom, Lektion 7, Lehrbuch S. 53 (etwa 70 Wörter, OCR gelesen). „die Wiener nennen ihn Steffl“.",
            "passage": "Der Stephansdom ist eine bekannte Sehenswürdigkeit in Wien. Der südliche Turm - die Wiener nennen ihn „Steffl“ - hat eine Höhe von 137 Metern. Über eine Treppe kommt man bis in rund 70 Meter Höhe. Von dort hat man einen phantastischen Blick auf das Zentrum von Wien. Domführungen (ganzjährig, Dauer: ca. 30 Minuten): Montag bis Samstag 10.30 Uhr und 15.00 Uhr, Sonn- und Feiertage 15.00 Uhr.",
            "passageId": "de-s53",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "I. Texterfassung"
        },
        {
            "n": 4,
            "text": "Wie lange dauert eine Domführung?",
            "image": null,
            "options": [
                "10 Minuten",
                "15 Minuten",
                "30 Minuten",
                "137 Minuten"
            ],
            "answer": 2,
            "why": "Text 1: Informationsbroschüre Stephansdom, Lektion 7, Lehrbuch S. 53 (etwa 70 Wörter, OCR gelesen). „Dauer: ca. 30 Minuten“.",
            "passage": "Der Stephansdom ist eine bekannte Sehenswürdigkeit in Wien. Der südliche Turm - die Wiener nennen ihn „Steffl“ - hat eine Höhe von 137 Metern. Über eine Treppe kommt man bis in rund 70 Meter Höhe. Von dort hat man einen phantastischen Blick auf das Zentrum von Wien. Domführungen (ganzjährig, Dauer: ca. 30 Minuten): Montag bis Samstag 10.30 Uhr und 15.00 Uhr, Sonn- und Feiertage 15.00 Uhr.",
            "passageId": "de-s53",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "I. Texterfassung"
        },
        {
            "n": 5,
            "text": "Wann ist Anton zur Arbeit gefahren?",
            "image": null,
            "options": [],
            "answer": null,
            "why": "Text 2: Antons Tagesbericht im Perfekt, Lektion 6, Lehrbuch S. 33 (OCR gelesen). „um sieben Uhr“.",
            "passage": "Ich bin gestern um sieben Uhr zur Arbeit gefahren - wie jeden Morgen. Dann habe ich wieder gearbeitet. Corinna ist gekommen und wir haben zusammen Mittag gegessen. Am Mittag bin ich schnell nach Hause gefahren. Und am Abend bin ich zum Karatekurs gegangen.",
            "passageId": "de-s33",
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Um sieben Uhr.",
            "marks": 2,
            "section": "I. Texterfassung"
        },
        {
            "n": 6,
            "text": "Was hat er nach der Arbeit gemacht?",
            "image": null,
            "options": [],
            "answer": null,
            "why": "Text 2: Antons Tagesbericht im Perfekt, Lektion 6, Lehrbuch S. 33 (OCR gelesen). „Corinna ist gekommen und wir haben zusammen Mittag gegessen“.",
            "passage": "Ich bin gestern um sieben Uhr zur Arbeit gefahren - wie jeden Morgen. Dann habe ich wieder gearbeitet. Corinna ist gekommen und wir haben zusammen Mittag gegessen. Am Mittag bin ich schnell nach Hause gefahren. Und am Abend bin ich zum Karatekurs gegangen.",
            "passageId": "de-s33",
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Corinna ist gekommen, und sie haben zusammen Mittag gegessen.",
            "marks": 2,
            "section": "I. Texterfassung"
        },
        {
            "n": 7,
            "text": "Wohin ist er am Mittag gefahren?",
            "image": null,
            "options": [],
            "answer": null,
            "why": "Text 2: Antons Tagesbericht im Perfekt, Lektion 6, Lehrbuch S. 33 (OCR gelesen). „Am Mittag bin ich schnell nach Hause gefahren“.",
            "passage": "Ich bin gestern um sieben Uhr zur Arbeit gefahren - wie jeden Morgen. Dann habe ich wieder gearbeitet. Corinna ist gekommen und wir haben zusammen Mittag gegessen. Am Mittag bin ich schnell nach Hause gefahren. Und am Abend bin ich zum Karatekurs gegangen.",
            "passageId": "de-s33",
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Er ist schnell nach Hause gefahren.",
            "marks": 2,
            "section": "I. Texterfassung"
        },
        {
            "n": 8,
            "text": "Was hat Anton am Abend gemacht?",
            "image": null,
            "options": [],
            "answer": null,
            "why": "Text 2: Antons Tagesbericht im Perfekt, Lektion 6, Lehrbuch S. 33 (OCR gelesen). „am Abend bin ich zum Karatekurs gegangen“.",
            "passage": "Ich bin gestern um sieben Uhr zur Arbeit gefahren - wie jeden Morgen. Dann habe ich wieder gearbeitet. Corinna ist gekommen und wir haben zusammen Mittag gegessen. Am Mittag bin ich schnell nach Hause gefahren. Und am Abend bin ich zum Karatekurs gegangen.",
            "passageId": "de-s33",
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Er ist zum Karatekurs gegangen.",
            "marks": 2,
            "section": "I. Texterfassung"
        },
        {
            "n": 9,
            "text": "Wie spät ist es? – ______",
            "image": null,
            "options": [
                "Bis morgen.",
                "Es ist fünf Uhr.",
                "Ich heiße Timo.",
                "Danke schön."
            ],
            "answer": 1,
            "why": "Alltagssituation 'nach der Uhrzeit fragen', Lektion 5, Lehrbuch S. 10.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 10,
            "text": "Wann stehst du auf? – ______",
            "image": null,
            "options": [
                "In der Wohnung.",
                "Mit dem Bus.",
                "Sehr gut.",
                "Um halb acht."
            ],
            "answer": 3,
            "why": "Alltagssituation 'Tagesablauf', Lektion 5, Lehrbuch S. 12.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 11,
            "text": "Darf ich Sie etwas fragen? – ______",
            "image": null,
            "options": [
                "Ja, bitte.",
                "Nein, danke.",
                "Ich heiße Leo.",
                "Auf Wiedersehen."
            ],
            "answer": 0,
            "why": "Alltagssituation 'um Erlaubnis bitten', Lektion 7, Lehrbuch S. 52.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 12,
            "text": "Zeigen Sie bitte den Pass. – ______",
            "image": null,
            "options": [
                "Ich komme aus Wien.",
                "Guten Appetit.",
                "Hier bitte.",
                "Es ist kalt."
            ],
            "answer": 2,
            "why": "Alltagssituation 'Anweisungen', Lektion 7, Lehrbuch S. 51.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 13,
            "text": "Was hat Anton gestern gemacht? – ______",
            "image": null,
            "options": [
                "Er will zum Karatekurs gehen.",
                "Er ist zum Karatekurs gegangen.",
                "Er geht morgen zum Karatekurs.",
                "Er geht jeden Tag zum Karatekurs."
            ],
            "answer": 1,
            "why": "Perfekt, Lektion 6, Lehrbuch S. 33.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 14,
            "text": "Ich ______ gestern um sieben Uhr zur Arbeit gefahren.",
            "image": null,
            "options": [
                "habe",
                "ist",
                "hat",
                "bin"
            ],
            "answer": 3,
            "why": "Perfekt mit sein (Bewegungsverb), Lehrbuch S. 33.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 15,
            "text": "Corinna ______ gekommen.",
            "image": null,
            "options": [
                "ist",
                "hat",
                "bin",
                "sind"
            ],
            "answer": 0,
            "why": "Perfekt mit sein, Lehrbuch S. 33.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 16,
            "text": "Wir ______ zusammen Mittag gegessen.",
            "image": null,
            "options": [
                "hat",
                "seid",
                "haben",
                "sind"
            ],
            "answer": 2,
            "why": "Perfekt mit haben, Lehrbuch S. 33.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 17,
            "text": "Ich ______ heute nicht kommen. (können)",
            "image": null,
            "options": [
                "könnt",
                "kann",
                "kannst",
                "können"
            ],
            "answer": 1,
            "why": "Modalverb können, Lektion 6, Lehrbuch S. 30.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 18,
            "text": "Du ______ in die Allianz Arena gehen. (müssen)",
            "image": null,
            "options": [
                "muss",
                "müssen",
                "müsst",
                "musst"
            ],
            "answer": 3,
            "why": "Modalverb müssen, Lektion 7, Lehrbuch S. 50.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 19,
            "text": "______ Sie bitte zur Touristeninformation. (gehen)",
            "image": null,
            "options": [
                "Gehen",
                "Gehst",
                "Geht",
                "Ging"
            ],
            "answer": 0,
            "why": "Imperativ, Lektion 7, Lehrbuch S. 51.",
            "passage": null,
            "passageId": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 20,
            "text": "Antworte auf die E-Mail von Lisa in zwei ganzen Sätzen. Sie fragt: Wann kommst du am Samstag? Und was bringst du mit?",
            "image": null,
            "options": [],
            "answer": null,
            "why": "Schriftlicher Ausdruck IV A (3 Punkte): eine kurze E-Mail, zwei W-Fragen, Antwort in zwei ganzen Sätzen.",
            "passage": null,
            "passageId": null,
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Ich komme am Samstag um fünf Uhr. Ich bringe einen Kuchen mit.",
            "marks": 3,
            "section": "IV. Schriftlicher Ausdruck"
        },
        {
            "n": 21,
            "text": "Schreib 25-30 Wörter über deinen Tag. Benutze diese zwei Inhaltspunkte: „um ... aufstehen“ und „am Abend ...“.",
            "image": null,
            "options": [],
            "answer": null,
            "why": "Schriftlicher Ausdruck IV B (4 Punkte): 25-30 Wörter mit zwei Inhaltspunkten; Wortschatz und Perfekt aus Lektion 5 und 6, Lehrbuch S. 10-13 und S. 33.",
            "passage": null,
            "passageId": null,
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Ich stehe um halb sieben auf. Ich frühstücke und gehe zur Schule. Am Abend mache ich meine Hausaufgaben und sehe dann mit meiner Familie fern.",
            "marks": 4,
            "section": "IV. Schriftlicher Ausdruck"
        }
    ]
};
