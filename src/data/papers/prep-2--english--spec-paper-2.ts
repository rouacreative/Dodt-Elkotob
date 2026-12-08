import type { ModelPaper } from '../types';

export const paper: ModelPaper = {
    "id": "prep-2--english--spec-paper-2",
    "title": "اللغة الإنجليزية (لغة أولى) - الصف الثاني الإعدادي - الفصل الدراسي الأول - ورقة ٢ على مواصفات الوزارة",
    "subject": "اللغة الإنجليزية",
    "year": "prep-2",
    "sourceUrl": "https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/paper_test_specs/General_education/General_education/English_prep_all.pdf",
    "minutes": 120,
    "kind": "ours",
    "skipped": "story (question 5, 3 marks): no set story available in the library",
    "sections": [
        {
            "title": "A. Listening",
            "marks": 3
        },
        {
            "title": "B. Reading",
            "marks": 13
        },
        {
            "title": "C. Writing",
            "marks": 11
        }
    ],
    "teacherScript": "Last year, Nadia got a new mobile. She wanted to join a social media app, so she read about safety with her mother. She learned that a strong code keeps an account safe, and that every photo she shares leaves a mark. Nadia decided to share only with her family and close friends. Now she helps her younger brother do the same.",
    "note": "Model paper 2, not issued by the ministry. The Second Year Preparatory table prints: 30 marks, two hours. A. Listening 3: a listening text of 60-70 words with three open-ended questions (1 mark each). B. Reading 16: four multiple-choice vocabulary questions (4); an unseen text of 60-70 words with four deletions and a box of five words (4); an unseen text of 90-110 words with two multiple-choice questions at half a mark (1) and four open-ended questions at one mark (4); and the story questions (3). C. Writing 11: four rewriting items with the word in brackets (4); a dialogue of three exchanges with three deletions (3); a text of not less than 100 words (4). 3+16+11 = 30 in the table. THIS PAPER CARRIES 27, exactly like paper 1: the story section (question 5, 3 marks) is missing because no set story for this grade is available in the library, and the paper cannot invent one. Everything else is complete: 3 + 4 + 4 + 5 + 4 + 3 + 4 = 27, checked section by section; item count 25. SOURCES: the vocabulary and structure items come from the Term 1 student book for the second preparatory year (units 1-3: Gen Alpha, My Digital Footprint, Facing Challenges) and cite the unit and the skill, because the copy in the library is a scan with no reliable printed page numbers in the extracted text. Paper 1 tested generation, digital native, trend, emoji, screen time, privacy and the present continuous and the passive; this paper tests meme, public/private, the prefix im- and the digital footprint, with the present continuous, the passive, « so » and the prefix in the rewriting items, so the two papers do not repeat the same items. LISTENING: the table asks for a listening text of 60-70 words; the script (62 words) sits in the paper-level teacherScript field, which is not shown to the student, and a five-word-window check confirmed that no part of it appears in any student-visible field. TEXTS: the two reading texts (67 and 104 words) and the dialogue are unseen texts written for this paper, as the table requires; no book page is claimed for them. All model answers are mine.",
    "questions": [
        {
            "n": 1,
            "text": "What did Nadia get last year?",
            "options": [],
            "answer": null,
            "why": "Listening text written for this paper (Unit 2 «My Digital Footprint»).",
            "scored": false,
            "type": "open",
            "modelAnswer": "She got a new mobile.",
            "marks": 1,
            "section": "A. Listening"
        },
        {
            "n": 2,
            "text": "Who read about safety with Nadia?",
            "options": [],
            "answer": null,
            "why": "Listening text written for this paper (Unit 2 «My Digital Footprint»).",
            "scored": false,
            "type": "open",
            "modelAnswer": "Her mother did.",
            "marks": 1,
            "section": "A. Listening"
        },
        {
            "n": 3,
            "text": "What does Nadia do now to help her younger brother?",
            "options": [],
            "answer": null,
            "why": "Listening text written for this paper (Unit 2 «My Digital Footprint»).",
            "scored": false,
            "type": "open",
            "modelAnswer": "She helps him share only with his family and close friends.",
            "marks": 1,
            "section": "A. Listening"
        },
        {
            "n": 4,
            "text": "A ______ is a picture or a short video that many people share online.",
            "options": [
                "meme",
                "password",
                "trend",
                "footprint"
            ],
            "answer": 0,
            "why": "Unit 1-2 vocabulary (meme, trend, password, digital footprint), Term 1 student book.",
            "scored": true,
            "type": "mcq",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 5,
            "text": "The opposite of « public » is ______.",
            "options": [
                "popular",
                "private",
                "possible",
                "polite"
            ],
            "answer": 1,
            "why": "Unit 2 vocabulary: prefixes and opposites (public / private).",
            "scored": true,
            "type": "mcq",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 6,
            "text": "The word « impossible » begins with the prefix ______.",
            "options": [
                "un-",
                "im-",
                "dis-",
                "re-"
            ],
            "answer": 1,
            "why": "Unit 2: prefixes, Term 1 student book.",
            "scored": true,
            "type": "mcq",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 7,
            "text": "Your ______ is the mark or the information you leave online.",
            "options": [
                "password",
                "screen time",
                "digital footprint",
                "emoji"
            ],
            "answer": 2,
            "why": "Unit 2 vocabulary: digital footprint.",
            "scored": true,
            "type": "mcq",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 8,
            "text": "Complete gap (1) with the correct word from the box. Box: password • post • private • on • public",
            "options": [],
            "answer": null,
            "why": "Unseen text of 60-70 words written for this paper; Unit 2 vocabulary (privacy, password, digital footprint).",
            "passage": "Last month, my class talked about online safety. Our teacher explained that we should not share personal information with anyone, especially not our address or the name of our school. I changed my (1) …………………… and I never use the same one for two apps. Now I always think before I (2) …………………… a photo, and I keep my account (3) …………………… . My parents are happy because I am more careful (4) …………………… the internet.",
            "scored": false,
            "type": "open",
            "modelAnswer": "password",
            "passageId": "enp2-p2-t1",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 9,
            "text": "Complete gap (2) with the correct word from the box. Box: password • post • private • on • public",
            "options": [],
            "answer": null,
            "why": "Unseen text of 60-70 words written for this paper; Unit 2 vocabulary (privacy, password, digital footprint).",
            "passage": "Last month, my class talked about online safety. Our teacher explained that we should not share personal information with anyone, especially not our address or the name of our school. I changed my (1) …………………… and I never use the same one for two apps. Now I always think before I (2) …………………… a photo, and I keep my account (3) …………………… . My parents are happy because I am more careful (4) …………………… the internet.",
            "scored": false,
            "type": "open",
            "modelAnswer": "post",
            "passageId": "enp2-p2-t1",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 10,
            "text": "Complete gap (3) with the correct word from the box. Box: password • post • private • on • public",
            "options": [],
            "answer": null,
            "why": "Unseen text of 60-70 words written for this paper; Unit 2 vocabulary (privacy, password, digital footprint).",
            "passage": "Last month, my class talked about online safety. Our teacher explained that we should not share personal information with anyone, especially not our address or the name of our school. I changed my (1) …………………… and I never use the same one for two apps. Now I always think before I (2) …………………… a photo, and I keep my account (3) …………………… . My parents are happy because I am more careful (4) …………………… the internet.",
            "scored": false,
            "type": "open",
            "modelAnswer": "private",
            "passageId": "enp2-p2-t1",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 11,
            "text": "Complete gap (4) with the correct word from the box. Box: password • post • private • on • public",
            "options": [],
            "answer": null,
            "why": "Unseen text of 60-70 words written for this paper; Unit 2 vocabulary (privacy, password, digital footprint).",
            "passage": "Last month, my class talked about online safety. Our teacher explained that we should not share personal information with anyone, especially not our address or the name of our school. I changed my (1) …………………… and I never use the same one for two apps. Now I always think before I (2) …………………… a photo, and I keep my account (3) …………………… . My parents are happy because I am more careful (4) …………………… the internet.",
            "scored": false,
            "type": "open",
            "modelAnswer": "on",
            "passageId": "enp2-p2-t1",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 12,
            "text": "How long did Karim use his phone every day according to his diary?",
            "options": [
                "Two hours",
                "Four hours",
                "Six hours",
                "Eight hours"
            ],
            "answer": 2,
            "why": "Unseen text of 90-110 words written for this paper; extracting specific information.",
            "passage": "Two years ago, Karim spent four hours a day playing games on his phone. He was tired in class and he could not finish his homework. One day, his teacher asked the class to keep a diary of their screen time for a week. Karim was surprised: he used his phone for six hours every day. He decided to make a plan. He turned off notifications, he put his phone away while he studied, and he played football with his friends twice a week. After a month, he felt better and his marks improved. Now he says that balance is the most important thing.",
            "scored": true,
            "type": "mcq",
            "passageId": "enp2-p2-t2",
            "marks": 0.5,
            "section": "B. Reading"
        },
        {
            "n": 13,
            "text": "The word « improved » in the text means ______.",
            "options": [
                "got worse",
                "got better",
                "stayed the same",
                "stopped"
            ],
            "answer": 1,
            "why": "Unseen text of 90-110 words written for this paper; guessing meaning from context.",
            "passage": "Two years ago, Karim spent four hours a day playing games on his phone. He was tired in class and he could not finish his homework. One day, his teacher asked the class to keep a diary of their screen time for a week. Karim was surprised: he used his phone for six hours every day. He decided to make a plan. He turned off notifications, he put his phone away while he studied, and he played football with his friends twice a week. After a month, he felt better and his marks improved. Now he says that balance is the most important thing.",
            "scored": true,
            "type": "mcq",
            "passageId": "enp2-p2-t2",
            "marks": 0.5,
            "section": "B. Reading"
        },
        {
            "n": 14,
            "text": "What did Karim's teacher ask the class to do?",
            "options": [],
            "answer": null,
            "why": "Unseen text written for this paper; extracting specific information.",
            "passage": "Two years ago, Karim spent four hours a day playing games on his phone. He was tired in class and he could not finish his homework. One day, his teacher asked the class to keep a diary of their screen time for a week. Karim was surprised: he used his phone for six hours every day. He decided to make a plan. He turned off notifications, he put his phone away while he studied, and he played football with his friends twice a week. After a month, he felt better and his marks improved. Now he says that balance is the most important thing.",
            "scored": false,
            "type": "open",
            "modelAnswer": "The teacher asked the class to keep a diary of their screen time for a week.",
            "passageId": "enp2-p2-t2",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 15,
            "text": "What did Karim do to change his habits?",
            "options": [],
            "answer": null,
            "why": "Unseen text written for this paper; extracting specific information.",
            "passage": "Two years ago, Karim spent four hours a day playing games on his phone. He was tired in class and he could not finish his homework. One day, his teacher asked the class to keep a diary of their screen time for a week. Karim was surprised: he used his phone for six hours every day. He decided to make a plan. He turned off notifications, he put his phone away while he studied, and he played football with his friends twice a week. After a month, he felt better and his marks improved. Now he says that balance is the most important thing.",
            "scored": false,
            "type": "open",
            "modelAnswer": "He turned off notifications, put his phone away while he studied, and played football with his friends twice a week.",
            "passageId": "enp2-p2-t2",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 16,
            "text": "What can we infer about Karim's marks after one month?",
            "options": [],
            "answer": null,
            "why": "Unseen text written for this paper; inference.",
            "passage": "Two years ago, Karim spent four hours a day playing games on his phone. He was tired in class and he could not finish his homework. One day, his teacher asked the class to keep a diary of their screen time for a week. Karim was surprised: he used his phone for six hours every day. He decided to make a plan. He turned off notifications, he put his phone away while he studied, and he played football with his friends twice a week. After a month, he felt better and his marks improved. Now he says that balance is the most important thing.",
            "scored": false,
            "type": "open",
            "modelAnswer": "They got better (improved), because the text says his marks improved after a month.",
            "passageId": "enp2-p2-t2",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 17,
            "text": "Do you think balance is important? Give a reason.",
            "options": [],
            "answer": null,
            "why": "Unseen text written for this paper; opinion with a reason.",
            "passage": "Two years ago, Karim spent four hours a day playing games on his phone. He was tired in class and he could not finish his homework. One day, his teacher asked the class to keep a diary of their screen time for a week. Karim was surprised: he used his phone for six hours every day. He decided to make a plan. He turned off notifications, he put his phone away while he studied, and he played football with his friends twice a week. After a month, he felt better and his marks improved. Now he says that balance is the most important thing.",
            "scored": false,
            "type": "open",
            "modelAnswer": "Free answer. Example: Yes, balance is important, because too much screen time makes you tired and you cannot finish your homework.",
            "passageId": "enp2-p2-t2",
            "marks": 1,
            "section": "B. Reading"
        },
        {
            "n": 18,
            "text": "Rewrite the sentence in the present continuous to give the same meaning: Sara writes an email.",
            "options": [],
            "answer": null,
            "why": "Present continuous, Term 1 student book (Unit 1-2).",
            "scored": false,
            "type": "open",
            "modelAnswer": "Sara is writing an email.",
            "marks": 1,
            "section": "C. Writing"
        },
        {
            "n": 19,
            "text": "Rewrite the sentence in the present simple passive: People use phones every day.",
            "options": [],
            "answer": null,
            "why": "Present simple passive, Term 1 student book (Unit 2).",
            "scored": false,
            "type": "open",
            "modelAnswer": "Phones are used every day.",
            "marks": 1,
            "section": "C. Writing"
        },
        {
            "n": 20,
            "text": "Join the two sentences using « so »: Karim was tired. He went to bed early.",
            "options": [],
            "answer": null,
            "why": "Linking words, Term 1 student book.",
            "scored": false,
            "type": "open",
            "modelAnswer": "Karim was tired, so he went to bed early.",
            "marks": 1,
            "section": "C. Writing"
        },
        {
            "n": 21,
            "text": "Rewrite the sentence with the opposite meaning, using a prefix: It is possible to finish this game today.",
            "options": [],
            "answer": null,
            "why": "Prefixes, Term 1 student book (Unit 2).",
            "scored": false,
            "type": "open",
            "modelAnswer": "It is impossible to finish this game today.",
            "marks": 1,
            "section": "C. Writing"
        },
        {
            "n": 22,
            "text": "Complete exchange (1) in the dialogue with the suitable response.",
            "options": [],
            "answer": null,
            "why": "Dialogue written for this paper (everyday life, Unit 1-2 vocabulary).",
            "passage": "Mona: Hi, Omar! What are you doing?\nOmar: (1) …………………………………………………\nMona: (2) ………………………………………………… ?\nOmar: About two hours.\nMona: (3) ………………………………………………… ?\nOmar: Yes, I always do my homework first.",
            "scored": false,
            "type": "open",
            "modelAnswer": "I am playing a new game.",
            "passageId": "enp2-p2-dlg",
            "marks": 1,
            "section": "C. Writing"
        },
        {
            "n": 23,
            "text": "Complete exchange (2) in the dialogue with the suitable question.",
            "options": [],
            "answer": null,
            "why": "Dialogue written for this paper (everyday life, Unit 1-2 vocabulary).",
            "passage": "Mona: Hi, Omar! What are you doing?\nOmar: (1) …………………………………………………\nMona: (2) ………………………………………………… ?\nOmar: About two hours.\nMona: (3) ………………………………………………… ?\nOmar: Yes, I always do my homework first.",
            "scored": false,
            "type": "open",
            "modelAnswer": "How long do you play every day?",
            "passageId": "enp2-p2-dlg",
            "marks": 1,
            "section": "C. Writing"
        },
        {
            "n": 24,
            "text": "Complete exchange (3) in the dialogue with the suitable question.",
            "options": [],
            "answer": null,
            "why": "Dialogue written for this paper (everyday life, Unit 1-2 vocabulary).",
            "passage": "Mona: Hi, Omar! What are you doing?\nOmar: (1) …………………………………………………\nMona: (2) ………………………………………………… ?\nOmar: About two hours.\nMona: (3) ………………………………………………… ?\nOmar: Yes, I always do my homework first.",
            "scored": false,
            "type": "open",
            "modelAnswer": "Do you finish your homework first?",
            "passageId": "enp2-p2-dlg",
            "marks": 1,
            "section": "C. Writing"
        },
        {
            "n": 25,
            "text": "Write a text of not less than ONE HUNDRED (100) words about «The good and bad sides of screen time».",
            "options": [],
            "answer": null,
            "why": "Writing task of the table (not less than 100 words) on a topic from Unit 1-2 of the Term 1 student book.",
            "scored": false,
            "type": "open",
            "modelAnswer": "Free writing. Model: Screen time is the time we spend looking at phones, tablets and computers. On the good side, screens help me study. I can watch a lesson again, look for a word in a dictionary, or read about a country for my homework. I also talk to my cousins who live in another city. On the bad side, screens can take all my free time. Last year I played games for four hours every day, so I was tired in class and I could not finish my homework. Too much screen time also hurts my eyes. I think the answer is balance. Now I use my phone for one hour after school, I turn off notifications while I study, and I play football with my friends twice a week. I feel better and my marks are better too.",
            "marks": 4,
            "section": "C. Writing"
        }
    ]
};
