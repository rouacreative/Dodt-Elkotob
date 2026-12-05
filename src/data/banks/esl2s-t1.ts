import type { Bank } from '../types';

export const bank: Bank = {
    id: "esl2s-t1",
    stage: "المرحلة الثانوية",
    grade: "الصف الثاني الثانوي",
    subject: "اللغة الإنجليزية (لغة ثانية)",
    term: "الترم الأول",
    unit: "Unit 1: People & Friends + Unit 2: Places & Directions in My Town",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الإنجليزية (لغة ثانية) (الصف الثاني الثانوي) — الترم الأول. الصفحات: PDF ٧–١٩ (Unit 1: People & Friends) + PDF ٢٠–٣٢ (Unit 2: Places & Directions in My Town). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: The listening tasks in Lesson 2 have no printed script for students, so no questions were built on the listening text itself; the grammar and vocabulary parts of the lesson are covered instead | Pronunciation tasks (word stress and vowel sounds) depend on hearing the words and are not suitable for written multiple-choice items | Free writing tasks (paragraphs about your friend or about people around me) have no single correct answer, so the writing tips are tested instead | The listening tasks in Lesson 2 have no printed script for students, so no questions were built on the listening text itself; the direction vocabulary and the comparative and superlative grammar of that lesson are covered instead | Pronunciation tasks on consonant clusters depend on hearing the words, so only the definition and one word-spotting item were used | Free writing tasks (a paragraph about my home and an email telling a friend the way to my house) have no single correct answer, so the grammar behind them is tested instead",
    questions: [
        {
            id: "eng2nd2s-1",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "reading",
            level: "سهل",
            text: "Who is Ali?",
            options: [
                "The writer's neighbor",
                "The writer's brother",
                "The writer's teacher",
                "The writer's best friend"
            ],
            answer: 3,
            explain: "النص بيقول إن علي أفضل صديق للكاتب (my best friend)."
        },
        {
            id: "eng2nd2s-2",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "reading",
            level: "سهل",
            text: "How is Ali described in the text?",
            options: [
                "Lazy and slow",
                "Angry and tired",
                "Kind, funny and polite",
                "Rude and quiet"
            ],
            answer: 2,
            explain: "النص بيوصف علي بأنه kind, funny, and polite، عكس rude and quiet."
        },
        {
            id: "eng2nd2s-3",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "reading",
            level: "متوسط",
            text: "What is Ali doing in the classroom?",
            options: [
                "Writing on the board",
                "Talking and sending a message on his phone",
                "Sleeping at his desk",
                "Playing football"
            ],
            answer: 1,
            explain: "النص بيقول إنه بيتكلم وبيبعت رسالة على تليفونه وهو قاعد في الفصل."
        },
        {
            id: "eng2nd2s-4",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "reading",
            level: "متوسط",
            text: "How is Ali feeling?",
            options: [
                "Happy and excited",
                "Afraid and worried",
                "Sad and bored",
                "Angry and tired"
            ],
            answer: 0,
            explain: "النص بيقول إن علي happy and excited، يعني مبسوط ومتحمس."
        },
        {
            id: "eng2nd2s-5",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "reading",
            level: "متوسط",
            text: "Who is Ali helping?",
            options: [
                "His teacher with the lesson",
                "His classmate with sport",
                "His brother at home",
                "A neighbor with homework"
            ],
            answer: 3,
            explain: "النص بيقول إنه بيساعد جار (a neighbor) في الواجب."
        },
        {
            id: "eng2nd2s-6",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "present continuous",
            level: "سهل",
            text: "Complete: Today, he ……… in the classroom with his classmate.",
            options: [
                "sitting",
                "sits",
                "is sitting",
                "sit"
            ],
            answer: 2,
            explain: "الجملة في المضارع المستمر، فبنستخدم is + الفعل + ing، يعني is sitting."
        },
        {
            id: "eng2nd2s-7",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "vocabulary",
            level: "سهل",
            text: "Which word means a person in your class?",
            options: [
                "neighbor",
                "classmate",
                "cousin",
                "teacher"
            ],
            answer: 1,
            explain: "الـ classmate هو زميلك في الفصل، أما الـ neighbor فهو الجار."
        },
        {
            id: "eng2nd2s-8",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 1: My Friend",
            topic: "vocabulary",
            level: "متوسط",
            text: "What does the word kind mean?",
            options: [
                "Nice and helpful to others",
                "Feeling very happy and full of energy",
                "Making you laugh",
                "Using good manners"
            ],
            answer: 0,
            explain: "كلمة kind معناها طيب ومساعد للناس، أما polite فمعناها مؤدب."
        },
        {
            id: "eng2nd2s-9",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "present continuous",
            level: "سهل",
            text: "Which sentence is in the present continuous?",
            options: [
                "They will work together as a team.",
                "They work together as a team.",
                "They worked together as a team.",
                "They are working together as a team."
            ],
            answer: 3,
            explain: "المضارع المستمر بيتكوّن من am / is / are + الفعل + ing، زي are working."
        },
        {
            id: "eng2nd2s-10",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "present continuous",
            level: "سهل",
            text: "Complete: Salma ……… to her friends now.",
            options: [
                "talked",
                "talk",
                "is talking",
                "talks"
            ],
            answer: 2,
            explain: "كلمة now بتدل على المضارع المستمر، فبنقول is talking."
        },
        {
            id: "eng2nd2s-11",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "present continuous",
            level: "متوسط",
            text: "What is the correct negative form of: She is talking?",
            options: [
                "She isn't talk.",
                "She is not talking.",
                "She not is talking.",
                "She doesn't talking."
            ],
            answer: 1,
            explain: "النفي في المضارع المستمر بنحط not بعد is / are / am: She is not talking."
        },
        {
            id: "eng2nd2s-12",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "present continuous",
            level: "متوسط",
            text: "What is the correct question form of: She is talking?",
            options: [
                "Is she talking?",
                "Is she talk?",
                "She is talking?",
                "Does she talking?"
            ],
            answer: 0,
            explain: "السؤال في المضارع المستمر بنبدأ بـ is / are / am وبعدها الفاعل وبعدها الفعل + ing."
        },
        {
            id: "eng2nd2s-13",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "present continuous",
            level: "متوسط",
            text: "Complete: They are studying English ………",
            options: [
                "every day",
                "last year",
                "usually",
                "at the moment"
            ],
            answer: 3,
            explain: "المضارع المستمر بيتناسب مع at the moment و now، أما every day و usually فللمضارع البسيط."
        },
        {
            id: "eng2nd2s-14",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "present continuous",
            level: "متوسط",
            text: "Choose the correct order: is / She / talking / now",
            options: [
                "She talking is now.",
                "She is talk now.",
                "She is talking now.",
                "Now she talking is."
            ],
            answer: 2,
            explain: "الترتيب الصح: الفاعل + is + الفعل + ing + now."
        },
        {
            id: "eng2nd2s-15",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "grammar form",
            level: "سهل",
            text: "How do we form the present continuous?",
            options: [
                "have / has + verb",
                "am / is / are + verb + ing",
                "am / is / are + verb",
                "do / does + verb"
            ],
            answer: 1,
            explain: "القاعدة في الكتاب: am / is / are + verb + ing، زي I am studying."
        },
        {
            id: "eng2nd2s-16",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 2: Friends in Action (Present Continuous)",
            topic: "present continuous",
            level: "متوسط",
            text: "Complete: Hana ……… (talk) to her friends now.",
            options: [
                "is talking",
                "are talking",
                "talks",
                "is talk"
            ],
            answer: 0,
            explain: "الفاعل Hana مفرد، فبنستخدم is + talking."
        },
        {
            id: "eng2nd2s-17",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 3: People and Friendship",
            topic: "reading",
            level: "سهل",
            text: "Where is Huda now?",
            options: [
                "Inside her house",
                "In a car",
                "At school",
                "Outside her house"
            ],
            answer: 3,
            explain: "النص بيقول إن هدى بره بيتها (outside her house) مع جيرانها."
        },
        {
            id: "eng2nd2s-18",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 3: People and Friendship",
            topic: "reading",
            level: "متوسط",
            text: "What is Huda doing?",
            options: [
                "She is cooking dinner",
                "She is watching television",
                "She is asking her neighbor about her day",
                "She is studying for a test"
            ],
            answer: 2,
            explain: "النص بيقول إنها بتسأل جارتها عن يومها، وده من أسئلة الفهم في الدرس."
        },
        {
            id: "eng2nd2s-19",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 3: People and Friendship",
            topic: "reading",
            level: "متوسط",
            text: "What is one neighbor doing?",
            options: [
                "Reading",
                "Laughing",
                "Sleeping",
                "Running"
            ],
            answer: 1,
            explain: "النص بيقول إن جار بيضحك (laughing) وجار تاني بيشرب شاي."
        },
        {
            id: "eng2nd2s-20",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 3: People and Friendship",
            topic: "reading",
            level: "سهل",
            text: "How are the people feeling?",
            options: [
                "Happy",
                "Tired",
                "Sad",
                "Angry"
            ],
            answer: 0,
            explain: "النص بيقول إن الكل بيبتسم وحاسس بالسعادة (happy)."
        },
        {
            id: "eng2nd2s-21",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 3: People and Friendship",
            topic: "vocabulary",
            level: "سهل",
            text: "What does friendly mean?",
            options: [
                "Helping other people",
                "Give something or ideas to others",
                "Speaking to someone",
                "Kind and nice to people"
            ],
            answer: 3,
            explain: "friendly معناها ودود وطيب مع الناس، أما helpful فمعناها بيساعد الآخرين."
        },
        {
            id: "eng2nd2s-22",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 3: People and Friendship",
            topic: "vocabulary",
            level: "متوسط",
            text: "What does the verb share mean?",
            options: [
                "Speak to someone",
                "Live near someone",
                "Give something or ideas to others",
                "Show that you are happy"
            ],
            answer: 2,
            explain: "share معناها يشارك، يعني يعطي حاجة أو أفكار للآخرين."
        },
        {
            id: "eng2nd2s-23",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 3: People and Friendship",
            topic: "vocabulary",
            level: "سهل",
            text: "What does smiling show?",
            options: [
                "Helping with homework",
                "Showing you are happy",
                "Being angry with people",
                "Living near someone"
            ],
            answer: 1,
            explain: "smiling بتبين إنك مبسوط، وده تعريفها في تمرين المفردات."
        },
        {
            id: "eng2nd2s-24",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 4: Friendship and Good Behavior",
            topic: "reading",
            level: "متوسط",
            text: "Why is being a good friend important?",
            options: [
                "Because it helps people feel happy, safe and comfortable in their community",
                "Because it makes people work harder",
                "Because it helps you get more money",
                "Because it keeps people busy"
            ],
            answer: 0,
            explain: "النص بيقول إن الصداقة الحسنة بتخلي الناس حاسة بالسعادة والأمان والراحة في مجتمعهم."
        },
        {
            id: "eng2nd2s-25",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 4: Friendship and Good Behavior",
            topic: "reading",
            level: "متوسط",
            text: "What do good friends do when they have problems?",
            options: [
                "They ask other people to solve them",
                "They blame each other",
                "They stop talking to each other",
                "They support each other and solve problems together"
            ],
            answer: 3,
            explain: "النص بيقول إن الأصدقاء الحقيقيين بيدعموا بعض ويحلوا المشاكل مع بعض."
        },
        {
            id: "eng2nd2s-26",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 4: Friendship and Good Behavior",
            topic: "reading",
            level: "سهل",
            text: "What do good friends NOT do?",
            options: [
                "Share ideas",
                "Respect others",
                "Hurt others or say bad words",
                "Listen carefully"
            ],
            answer: 2,
            explain: "النص بيقول إن الأصدقاء الحقيقيين ما بيجرحوش حد وما بيقولوش كلام وحش."
        },
        {
            id: "eng2nd2s-27",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 4: Friendship and Good Behavior",
            topic: "writing",
            level: "متوسط",
            text: "According to the writing tip, what should a paragraph start with?",
            options: [
                "A list of words",
                "A topic sentence",
                "A question",
                "A closing sentence"
            ],
            answer: 1,
            explain: "نصيحة الكتابة في الدرس بتقول ابدأ بجملة موضوع (topic sentence) بتوضح عن مين بتكتب."
        },
        {
            id: "eng2nd2s-28",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 4: Friendship and Good Behavior",
            topic: "writing",
            level: "متوسط",
            text: "How many sentences should your paragraph about your friend have?",
            options: [
                "Five to seven sentences",
                "Twenty sentences",
                "Ten to twelve sentences",
                "One or two sentences"
            ],
            answer: 0,
            explain: "المطلوب في التدريب فقرة من خمس لسبع جمل عن صديقك."
        },
        {
            id: "eng2nd2s-29",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 4: Friendship and Good Behavior",
            topic: "writing",
            level: "متوسط",
            text: "Which grammar should you use in the paragraph about your friend?",
            options: [
                "Future with will",
                "Past simple only",
                "No verbs",
                "Present continuous (is / are + verb + ing)"
            ],
            answer: 3,
            explain: "النصيحة بتقول استخدم المضارع المستمر زي He is helping me."
        },
        {
            id: "eng2nd2s-30",
            unit: "Unit 1: People & Friends",
            lesson: "Lesson 4: Friendship and Good Behavior",
            topic: "vocabulary",
            level: "سهل",
            text: "Complete: We should ……… others and be polite.",
            options: [
                "forget",
                "ignore",
                "respect",
                "hurt"
            ],
            answer: 2,
            explain: "respect معناها يحترم، والنص بيقول لازم نحترم الآخرين ونكون مؤدبين."
        },
        {
            id: "eng2nd2s-31",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "reading",
            level: "سهل",
            text: "What is near Adam's house?",
            options: [
                "A hospital",
                "A cinema",
                "A library",
                "A bank"
            ],
            answer: 3,
            explain: "النص بيقول إن فيه بنك قريب من بيت آدم (There is a bank near my house)."
        },
        {
            id: "eng2nd2s-32",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "reading",
            level: "سهل",
            text: "Where does Adam's mother buy food?",
            options: [
                "From the park",
                "From the library",
                "From the supermarket",
                "From the bank"
            ],
            answer: 2,
            explain: "أم آدم بتشتري الأكل من السوبر ماركت (the supermarket) كل أسبوع."
        },
        {
            id: "eng2nd2s-33",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "reading",
            level: "متوسط",
            text: "Where is the hospital?",
            options: [
                "Next to the bank",
                "Next to the school",
                "Opposite the cinema",
                "Behind the park"
            ],
            answer: 1,
            explain: "النص بيقول إن المستشفى جنب المدرسة (next to the school)."
        },
        {
            id: "eng2nd2s-34",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "reading",
            level: "سهل",
            text: "Where does Adam wait for the bus every morning?",
            options: [
                "At the bus stop",
                "At the supermarket",
                "At the library",
                "At the cinema"
            ],
            answer: 0,
            explain: "النص بيقول إنهم بيستنوا الأتوبيس في موقف الأتوبيس (the bus stop) كل صباح."
        },
        {
            id: "eng2nd2s-35",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "reading",
            level: "متوسط",
            text: "What does Adam do in the park on Friday?",
            options: [
                "He buys food",
                "He watches films",
                "He reads books",
                "He plays football with his friends"
            ],
            answer: 3,
            explain: "النص بيقول إنه بيلعب كورة في الجنينة (the park) مع أصحابه يوم الجمعة."
        },
        {
            id: "eng2nd2s-36",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "vocabulary",
            level: "سهل",
            text: "Where do you borrow books from?",
            options: [
                "The bank",
                "The cinema",
                "The library",
                "The bus stop"
            ],
            answer: 2,
            explain: "المكتبة (the library) هي المكان اللي بنستعير منه كتب."
        },
        {
            id: "eng2nd2s-37",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "vocabulary",
            level: "سهل",
            text: "Where do you watch films with your family?",
            options: [
                "At the park",
                "At the cinema",
                "At the library",
                "At the hospital"
            ],
            answer: 1,
            explain: "السينما (the cinema) هي مكان مشاهدة الأفلام."
        },
        {
            id: "eng2nd2s-38",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 1: Places In My Town",
            topic: "vocabulary",
            level: "متوسط",
            text: "Which place is for doctors to help sick people?",
            options: [
                "The hospital",
                "The park",
                "The school",
                "The bank"
            ],
            answer: 0,
            explain: "المستشفى (the hospital) هو المكان اللي الدكاترة بيساعدوا فيه المرضى."
        },
        {
            id: "eng2nd2s-39",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "comparative and superlative",
            level: "سهل",
            text: "What is the correct comparative form of the adjective big?",
            options: [
                "big than",
                "the biggest",
                "more big",
                "bigger than"
            ],
            answer: 3,
            explain: "الصفة القصيرة بنضيف لها er وبعدها than، فبنقول bigger than."
        },
        {
            id: "eng2nd2s-40",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "comparative and superlative",
            level: "سهل",
            text: "What is the correct superlative form of the adjective long?",
            options: [
                "the longer",
                "more long",
                "the longest",
                "longer"
            ],
            answer: 2,
            explain: "التفضيل على ثلاثة أو أكثر بنحط the + الصفة + est، فبنقول the longest."
        },
        {
            id: "eng2nd2s-41",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "comparative and superlative",
            level: "متوسط",
            text: "Complete: My house is ……… than your house.",
            options: [
                "near",
                "nearer",
                "nearest",
                "the nearest"
            ],
            answer: 1,
            explain: "لما نقارن بين اتنين بنستخدم صيغة المقارنة nearer + than."
        },
        {
            id: "eng2nd2s-42",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "comparative and superlative",
            level: "متوسط",
            text: "Complete: The park is ……… place in my town.",
            options: [
                "the biggest",
                "more big",
                "bigger",
                "big"
            ],
            answer: 0,
            explain: "بنقارن بين أكثر من مكان فبنستخدم التفضيل the biggest."
        },
        {
            id: "eng2nd2s-43",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "directions",
            level: "سهل",
            text: "What does go straight mean?",
            options: [
                "Move to the left side",
                "Move to the right side",
                "Pass by something",
                "Move forward without turning"
            ],
            answer: 3,
            explain: "go straight معناها امشي على طول من غير ما تلف."
        },
        {
            id: "eng2nd2s-44",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "directions",
            level: "متوسط",
            text: "What does walk past mean?",
            options: [
                "Turn left at something",
                "Stop in front of something",
                "Pass by something while walking",
                "Enter a building"
            ],
            answer: 2,
            explain: "walk past معناها تعدي على المكان وانت ماشي من غيره."
        },
        {
            id: "eng2nd2s-45",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "comparative and superlative",
            level: "متوسط",
            text: "Find the mistake: This street is long than that street.",
            options: [
                "is should be are",
                "long should be longer",
                "street should be streets",
                "than should be that"
            ],
            answer: 1,
            explain: "المقارنة بين شارعين بتحتاج صيغة المقارنة، فالصح longer than."
        },
        {
            id: "eng2nd2s-46",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "comparative and superlative",
            level: "متوسط",
            text: "Find the mistake: Ali is tallest boy in the class.",
            options: [
                "tallest should be the tallest",
                "boy should be boys",
                "in should be at",
                "is should be are"
            ],
            answer: 0,
            explain: "التفضيل لازم يسبقه the، فالصح Ali is the tallest boy in the class."
        },
        {
            id: "eng2nd2s-47",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 2: Directions Around Town (comparative and superlative)",
            topic: "comparative and superlative",
            level: "صعب",
            text: "Find the mistake: He is the taller in the group.",
            options: [
                "in should be of",
                "He should be Him",
                "is should be are",
                "the taller should be the tallest"
            ],
            answer: 3,
            explain: "لما بنقارن بين مجموعة بنستخدم التفضيل the tallest، مش المقارنة the taller."
        },
        {
            id: "eng2nd2s-48",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 3: People In My Town",
            topic: "reading",
            level: "سهل",
            text: "Where does a shop assistant work?",
            options: [
                "In a clinic",
                "In a street",
                "In a store",
                "In a library"
            ],
            answer: 2,
            explain: "النص بيقول إن البائع (a shop assistant) بيشتغل في محل (a store) وبيساعد الناس يشتروا."
        },
        {
            id: "eng2nd2s-49",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 3: People In My Town",
            topic: "reading",
            level: "سهل",
            text: "Who gives books to students?",
            options: [
                "A traffic officer",
                "A librarian",
                "A volunteer",
                "A dentist"
            ],
            answer: 1,
            explain: "أمين المكتبة (a librarian) هو اللي بيدي الكتب للطلاب."
        },
        {
            id: "eng2nd2s-50",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 3: People In My Town",
            topic: "reading",
            level: "متوسط",
            text: "What does a dentist help people take care of?",
            options: [
                "Their teeth",
                "Their cars",
                "Their books",
                "Their money"
            ],
            answer: 0,
            explain: "دكتور الأسنان (a dentist) بيساعد الناس يعتنوا بأسنانهم."
        },
        {
            id: "eng2nd2s-51",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 3: People In My Town",
            topic: "reading",
            level: "متوسط",
            text: "What does a traffic officer do?",
            options: [
                "He gives books to students",
                "He teaches students in a school",
                "He sells food in a store",
                "He controls the cars and keeps people safe in the street"
            ],
            answer: 3,
            explain: "ضابط المرور (a traffic officer) بينظم العربيات ويحافظ على أمان الناس في الشارع."
        },
        {
            id: "eng2nd2s-52",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 3: People In My Town",
            topic: "vocabulary",
            level: "متوسط",
            text: "What is a volunteer?",
            options: [
                "A person who sells cars",
                "A person who studies teeth",
                "A person who helps others for free",
                "A person who works for money"
            ],
            answer: 2,
            explain: "المتطوع (a volunteer) هو اللي بيساعد الناس من غير مقابل، يعني for free."
        },
        {
            id: "eng2nd2s-53",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 3: People In My Town",
            topic: "pronunciation",
            level: "متوسط",
            text: "What is a consonant cluster?",
            options: [
                "Two vowels coming together",
                "Two consonants coming together",
                "A long word",
                "A word with a silent letter"
            ],
            answer: 1,
            explain: "الـ consonant cluster هو اجتماع حرفين ساكنين مع بعض زي bl في blue و tr في train."
        },
        {
            id: "eng2nd2s-54",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 3: People In My Town",
            topic: "pronunciation",
            level: "سهل",
            text: "Which word has the consonant cluster tr?",
            options: [
                "train",
                "dress",
                "blue",
                "drink"
            ],
            answer: 0,
            explain: "كلمة train بتبدأ بـ tr، أما blue ففيها bl، وdrink و dress فيهم dr."
        },
        {
            id: "eng2nd2s-55",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 4: My Town and Technology",
            topic: "reading",
            level: "سهل",
            text: "Where is the computer center?",
            options: [
                "Next to the bank",
                "Inside the hospital",
                "In the park",
                "Near the school"
            ],
            answer: 3,
            explain: "النص بيقول إن فيه مركز كمبيوتر جنب المدرسة (near the school)."
        },
        {
            id: "eng2nd2s-56",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 4: My Town and Technology",
            topic: "reading",
            level: "سهل",
            text: "What do students use at the computer center?",
            options: [
                "Books and pens only",
                "Televisions and radios",
                "Computers and tablets",
                "Cars and buses"
            ],
            answer: 2,
            explain: "الطلاب بيستخدموا أجهزة زي الكمبيوتر والتابلت (computers and tablets)."
        },
        {
            id: "eng2nd2s-57",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 4: My Town and Technology",
            topic: "reading",
            level: "متوسط",
            text: "What do people use their phones for?",
            options: [
                "To drive cars",
                "To send messages and talk to friends",
                "To build houses",
                "To cook food"
            ],
            answer: 1,
            explain: "الناس بتستخدم التليفونات لبعث الرسائل والكلام مع الأصحاب."
        },
        {
            id: "eng2nd2s-58",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 4: My Town and Technology",
            topic: "reading",
            level: "متوسط",
            text: "What does the text say about using technology?",
            options: [
                "It is important to use it in a safe way",
                "It is dangerous in every case",
                "It is not useful at all",
                "It should be used only at school"
            ],
            answer: 0,
            explain: "النص بيأكد إن مهم نستخدم التكنولوجيا بطريقة آمنة."
        },
        {
            id: "eng2nd2s-59",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 4: My Town and Technology",
            topic: "reading",
            level: "متوسط",
            text: "What does the internet help people do?",
            options: [
                "Learn without any device",
                "Grow food in farms",
                "Travel without cars",
                "Find information quickly"
            ],
            answer: 3,
            explain: "النص بيقول إن الإنترنت بيساعد الناس يلاقوا المعلومات بسرعة."
        },
        {
            id: "eng2nd2s-60",
            unit: "Unit 2: Places & Directions in My Town",
            lesson: "Lesson 4: My Town and Technology",
            topic: "vocabulary",
            level: "سهل",
            text: "Complete: In my town, there is a learning ……… where students go after school.",
            options: [
                "park",
                "cinema",
                "center",
                "bank"
            ],
            answer: 2,
            explain: "الكلمة المناسبة هي center، يعني مركز تعليمي بيروحه الطلاب بعد المدرسة."
        }
    ]
};
