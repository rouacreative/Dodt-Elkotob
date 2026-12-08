import type { ModelPaper } from '../types';

export const paper: ModelPaper = {
    "id": "sec-2--german-2--spec-paper-1",
    "title": "Deutsch (zweite Fremdsprache) - 2. Klasse Sekundarstufe - 1. Semester - Modellprüfung nach der ministeriellen Spezifikation",
    "subject": "اللغة الألمانية-لغة أجنبية ثانية",
    "year": "sec-2",
    "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/Germany_2_sec_1_2.pdf",
    "minutes": 90,
    "kind": "ours",
    "skipped": null,
    "note": "Modellprüfung, nicht vom Ministerium herausgegeben. Die Tabelle druckt: 30 Punkte, 1,5 Stunden (90 Minuten), Stoff: Lektionen 5-7 aus Schritte international A1/2. Punkte wie gedruckt: I. Texterfassung 12 (Text 1: 4 MCQ x1 = 4; Text 2: 4 offene Fragen x2 = 8), II. Alltagssituationen 5 (5x1), III. Grammatik 6 (6x1), IV. Schriftlicher Ausdruck 7 (E-Mail 3 + Aufsatz 4). 12+5+6+7 = 30, pro Abschnitt geprüft. Fragenzahl: 4+4+5+6+2 = 21. Die Tabelle schreibt bei II „Wähle die zwei richtigen Antworten aus!“, beschreibt aber 5 MCQs mit je einer richtigen Antwort; ich habe eine richtige Antwort pro Frage genommen und weise hier auf den Widerspruch hin. KORRIGIERTE FASSUNG: In der ersten Fassung stützten sich Text 1 (S. 53, Stephansdom) und drei Aufgaben (S. 51-52) auf Seiten, deren Fußzeile im Lehrbuch LEKTION 9 sagt; sie lagen damit außerhalb des gedruckten Stoffes L5-L7. Diese Fassung bleibt ganz innerhalb von L5 (S. 9-15), L6 (S. 19-27) und L7 (S. 29-37): Text 1 ist der Dialog auf S. 13 (L5), Text 2 der Tagesbericht im Perfekt auf S. 33 (L7), die Situationen kommen aus S. 10, 12, 13 und 20, die Grammatik aus S. 12, 13, 20, 21, 30 und 33. QUELLE OCR: das Lehrbuch ist ein Scan ohne Textebene; gelesen wurden die Seiten 10-13, 20-21, 29-33 mit 200-300 dpi (deutsches OCR-Modell). Beide Texte sind Lehrbuchtexte, nicht erfunden, damit jede Antwort eine Seite hat. Die Modellantworten der offenen Aufgaben sind von mir.",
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
    "questions": [
        {
            "n": 1,
            "text": "Wann arbeitet Robert?",
            "image": null,
            "options": [
                "Von Montag bis Freitag.",
                "Nur am Samstag.",
                "Am Samstag und am Sonntag.",
                "Jeden Tag."
            ],
            "answer": 0,
            "why": "Text 1: Dialog 'Roberts Samstag', Lektion 5, Lehrbuch S. 13 (OCR gelesen). „ich arbeite von Montag bis Freitag“.",
            "passage": "– Robert, was machst du am Samstag?\n– Ach, Mama, ich arbeite von Montag bis Freitag. Am Samstag bleibe ich mal länger im Bett und höre Musik.",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": "de-s13",
            "marks": 1,
            "section": "I. Texterfassung"
        },
        {
            "n": 2,
            "text": "Was macht Robert am Samstag?",
            "image": null,
            "options": [
                "Er arbeitet.",
                "Er bleibt länger im Bett und hört Musik.",
                "Er geht in die Schule.",
                "Er fährt in den Urlaub."
            ],
            "answer": 1,
            "why": "Text 1: Dialog 'Roberts Samstag', Lektion 5, Lehrbuch S. 13 (OCR gelesen). „Am Samstag bleibe ich mal länger im Bett und höre Musik“.",
            "passage": "– Robert, was machst du am Samstag?\n– Ach, Mama, ich arbeite von Montag bis Freitag. Am Samstag bleibe ich mal länger im Bett und höre Musik.",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": "de-s13",
            "marks": 1,
            "section": "I. Texterfassung"
        },
        {
            "n": 3,
            "text": "Wer spricht mit Robert?",
            "image": null,
            "options": [
                "Seine Mutter.",
                "Sein Lehrer.",
                "Sein Chef.",
                "Sein Bruder."
            ],
            "answer": 0,
            "why": "Text 1: Dialog 'Roberts Samstag', Lektion 5, Lehrbuch S. 13 (OCR gelesen). die Anrede „Mama“ zeigt, dass seine Mutter mit ihm spricht.",
            "passage": "– Robert, was machst du am Samstag?\n– Ach, Mama, ich arbeite von Montag bis Freitag. Am Samstag bleibe ich mal länger im Bett und höre Musik.",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": "de-s13",
            "marks": 1,
            "section": "I. Texterfassung"
        },
        {
            "n": 4,
            "text": "Warum bleibt Robert am Samstag länger im Bett?",
            "image": null,
            "options": [
                "Weil er krank ist.",
                "Weil er am Samstag nicht arbeitet.",
                "Weil er am Samstag zur Schule geht.",
                "Weil er keine Wohnung hat."
            ],
            "answer": 1,
            "why": "Text 1: Dialog 'Roberts Samstag', Lektion 5, Lehrbuch S. 13 (OCR gelesen). er sagt: „ich arbeite von Montag bis Freitag“, also arbeitet er am Samstag nicht.",
            "passage": "– Robert, was machst du am Samstag?\n– Ach, Mama, ich arbeite von Montag bis Freitag. Am Samstag bleibe ich mal länger im Bett und höre Musik.",
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": "de-s13",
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
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Um sieben Uhr.",
            "passageId": "de-s33",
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
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Corinna ist gekommen, und sie haben zusammen Mittag gegessen.",
            "passageId": "de-s33",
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
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Er ist schnell nach Hause gefahren.",
            "passageId": "de-s33",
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
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Er ist zum Karatekurs gegangen.",
            "passageId": "de-s33",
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
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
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
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 11,
            "text": "Können Sie Fußball spielen? – ______",
            "image": null,
            "options": [
                "Ja, sehr gut.",
                "Es ist kalt.",
                "Um halb acht.",
                "Ich komme aus Wien."
            ],
            "answer": 0,
            "why": "Alltagssituation 'über Fähigkeiten sprechen', Lektion 7, Lehrbuch S. 30 ('Können Sie / Kannst du Fußball spielen? – Ja, (sehr) gut').",
            "passage": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 12,
            "text": "Was machst du am Samstag? – ______",
            "image": null,
            "options": [
                "Ich bleibe länger im Bett und höre Musik.",
                "Es sind 25 Grad.",
                "Hier bitte.",
                "Ich heiße Leo."
            ],
            "answer": 0,
            "why": "Alltagssituation 'über Pläne sprechen', Lektion 5, Lehrbuch S. 13.",
            "passage": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
            "marks": 1,
            "section": "II. Alltagssituationen"
        },
        {
            "n": 13,
            "text": "Wie ist das Wetter in Italien? – ______",
            "image": null,
            "options": [
                "Gut. Die Sonne scheint.",
                "Um halb acht.",
                "Ja, gerne.",
                "Auf Wiedersehen."
            ],
            "answer": 0,
            "why": "Alltagssituation 'über das Wetter sprechen', Lektion 6, Lehrbuch S. 20 ('Gut. Die Sonne scheint').",
            "passage": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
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
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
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
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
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
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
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
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 18,
            "text": "Am Samstag ______ ich länger im Bett und höre Musik.",
            "image": null,
            "options": [
                "bleibe",
                "bleibst",
                "bleibt",
                "bleiben"
            ],
            "answer": 0,
            "why": "Verb bleiben, 1. Person Singular, Lektion 5, Lehrbuch S. 13 ('Am Samstag bleibe ich mal länger im Bett und höre Musik').",
            "passage": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
            "marks": 1,
            "section": "III. Grammatik"
        },
        {
            "n": 19,
            "text": "Haben Sie ______ Anzug?",
            "image": null,
            "options": [
                "ein",
                "einen",
                "einem",
                "eines"
            ],
            "answer": 1,
            "why": "Akkusativ (unbestimmter Artikel), Lektion 6, Lehrbuch S. 21 ('Haben Sie (k)einen Anzug?').",
            "passage": null,
            "scored": true,
            "type": "mcq",
            "level": null,
            "modelAnswer": null,
            "passageId": null,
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
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Ich komme am Samstag um fünf Uhr. Ich bringe einen Kuchen mit.",
            "passageId": null,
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
            "scored": false,
            "type": "essay",
            "level": null,
            "modelAnswer": "Ich stehe um halb sieben auf. Ich frühstücke und gehe zur Schule. Am Abend mache ich meine Hausaufgaben und sehe dann mit meiner Familie fern.",
            "passageId": null,
            "marks": 4,
            "section": "IV. Schriftlicher Ausdruck"
        }
    ]
};
