import type { Bank } from '../types';

export const bank: Bank = {
    id: "en3-t1",
    stage: "المرحلة الابتدائية",
    grade: "الصف الثالث الابتدائي",
    subject: "اللغة الإنجليزية",
    term: "الترم الأول",
    unit: "Unit 1: Let's Learn Together! + Unit 2: My Family and I + Unit 3: New Adventures + Unit 4: Let's Tell Stories! + Unit 6: Dare to Dream + Unit 5: Together Is Better",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الإنجليزية (الصف الثالث الابتدائي) — الترم الأول. الصفحات: ٥–١١٧ (PDF 5–117: الوحدات ١ و٢ و٣ و٤ و٦) + ٨٢–٩٨ (PDF 82–98: الوحدة الخامسة). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: الوحدة الخامسة: صفحة فاصل الوحدة تصميم بلا طبقة نص واضحة، فتعذر قراءة عنوانها كما هو مطبوع؛ أُجّل بنكها لحين التحقق من العنوان بدل تخمينه. | ص١١٦: أسئلة درجات المشاعر (تعب/خجل/خوف) لها أكثر من إجابة محتملة حسب السياق، فاستُبعدت. | ص٤: جدول Scope and Sequence غير مقروء في نسخة PDF، فاعتمدت عناوين الوحدات من صفحات الفواصل بالصورة. | ص٨٦: أسئلة قصة المهام المنزلية (ماذا يرتبان أولًا؟) خياراتها في الكتاب بلا مفتاح إجابة واضح في نسخة PDF، فاستُبعدت. | ص٨٤: تمرين ترقيم الجمل يعتمد على الصور فقط، فاستُبعد.",
    questions: [
        {
            id: "en3-101",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Greetings",
            level: "سهل",
            text: "Which greeting do you use when you meet someone in the morning?",
            options: [
                "Good morning!",
                "Good night!",
                "See you later!",
                "Goodbye!"
            ],
            answer: 0,
            explain: "الكتاب يعرض عبارات التحية، و«Good morning!» هي التحية الصحيحة في الصباح. أما «Good night!» فتُقال عند النوم."
        },
        {
            id: "en3-102",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Dialogs",
            level: "سهل",
            text: "Complete the answer: \"How are you?\" - \"I am fine, ____.\"",
            options: [
                "thank you",
                "my name is Lina",
                "see you later",
                "goodbye"
            ],
            answer: 0,
            explain: "الرد الموجود في الكتاب هو «I am fine, thank you». فالشكر يأتي بعد «I am fine»."
        },
        {
            id: "en3-103",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Classroom language",
            level: "سهل",
            text: "Which one is a classroom phrase?",
            options: [
                "Raise your hand.",
                "How old are you?",
                "My name is Sara.",
                "Nice to meet you."
            ],
            answer: 0,
            explain: "«Raise your hand» من عبارات الفصل التي يعرضها الدرس. أما الباقي فمن عبارات التعريف بالنفس والتحية."
        },
        {
            id: "en3-104",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Classroom language",
            level: "متوسط",
            text: "If you want to answer the teacher, you should ____.",
            options: [
                "raise your hand",
                "shout loudly",
                "leave the class",
                "close your book"
            ],
            answer: 0,
            explain: "الكتاب يذكر «Raise your hand» عند الرغبة في الإجابة. والصراخ ممنوع كما في عبارة «Don't shout»."
        },
        {
            id: "en3-105",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Phonics: the digraph wh",
            topic: "Phonics",
            level: "متوسط",
            text: "Which word has the same sound as the digraph \"wh\"?",
            options: [
                "white",
                "house",
                "tree",
                "book"
            ],
            answer: 0,
            explain: "حرفا wh في «white» يُنطقان صوتًا واحدًا /w/ كما في what وwhale. أما house فتبدأ بحرف h وحده."
        },
        {
            id: "en3-106",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Describing people",
            level: "متوسط",
            text: "\"She is helpful\" means she ____.",
            options: [
                "helps people when they need help",
                "laughs at other people",
                "does not like to talk",
                "is very tall"
            ],
            answer: 0,
            explain: "الوصف في الكتاب: «She is helpful when someone needs help». فمساعدة الآخرين هي معنى helpful."
        },
        {
            id: "en3-107",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Describing people",
            level: "سهل",
            text: "My friend always says \"please\" and \"thank you\". He is ____.",
            options: [
                "polite",
                "shy",
                "funny",
                "tall"
            ],
            answer: 0,
            explain: "كلمات الأدب مثل please وthank you تدل على الشخص المهذب polite. أما shy فهو الخجول."
        },
        {
            id: "en3-108",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Family members",
            level: "سهل",
            text: "Who is your mother's mother?",
            options: [
                "grandmother",
                "aunt",
                "sister",
                "cousin"
            ],
            answer: 0,
            explain: "أم الأم هي الجدة grandmother. والعمة أو الخالة هي aunt."
        },
        {
            id: "en3-109",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Family members",
            level: "سهل",
            text: "Your father's brother is your ____.",
            options: [
                "uncle",
                "cousin",
                "grandfather",
                "brother"
            ],
            answer: 0,
            explain: "أخو الأب هو العم uncle. وابن العم أو الخال هو cousin."
        },
        {
            id: "en3-110",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Celebrations",
            level: "متوسط",
            text: "Which celebration is for mothers?",
            options: [
                "Mother's Day",
                "Sham El-Nessim",
                "Eid Al-Fitr",
                "Sixth of October"
            ],
            answer: 0,
            explain: "عيد الأم Mother's Day هو المناسبة التي نكرم فيها الأمهات. وباقي الاختيارات مناسبات أخرى وردت في الدرس."
        },
        {
            id: "en3-111",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading comprehension",
            level: "سهل",
            text: "Where did Youssef go first?",
            options: [
                "the library",
                "the park",
                "the museum",
                "the supermarket"
            ],
            answer: 0,
            explain: "النص يبدأ بقوله إن يوسف ذهب أولًا إلى المكتبة ليقرأ كتابًا. ثم ذهب بعد ذلك إلى السوبر ماركت."
        },
        {
            id: "en3-112",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading comprehension",
            level: "سهل",
            text: "Who did Youssef go to the supermarket with?",
            options: [
                "his mom",
                "his teacher",
                "his friend",
                "his sister"
            ],
            answer: 0,
            explain: "النص يقول إنه ذهب هو وأمه للتسوق في السوبر ماركت. فرفيقة الرحلة هي أمه."
        },
        {
            id: "en3-113",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading comprehension",
            level: "متوسط",
            text: "Where did Youssef go after lunch?",
            options: [
                "the museum",
                "the park",
                "the supermarket",
                "the library"
            ],
            answer: 0,
            explain: "بعد الغداء زار المتحف، ثم لعب في الحديقة بعد الظهر. فترتيب الأحداث مهم هنا."
        },
        {
            id: "en3-114",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Places",
            level: "سهل",
            text: "Where do you buy food?",
            options: [
                "the supermarket",
                "the library",
                "the museum",
                "the park"
            ],
            answer: 0,
            explain: "نشتري الطعام من السوبر ماركت supermarket. والمكتبة للقراءة والحديقة للعب."
        },
        {
            id: "en3-115",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Landmarks",
            level: "سهل",
            text: "Which of these is a famous landmark in Alexandria?",
            options: [
                "the Alexandria Library",
                "the Cairo Tower",
                "the Pyramids of Giza",
                "the Nile"
            ],
            answer: 0,
            explain: "مكتبة الإسكندرية من معالم الإسكندرية كما في الدرس. أما برج القاهرة والأهرامات فمعالم في القاهرة والجيزة."
        },
        {
            id: "en3-116",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading comprehension",
            level: "متوسط",
            text: "Where did Laila go first?",
            options: [
                "the Cairo Tower",
                "the Pyramids",
                "the Alexandria Library",
                "the zoo"
            ],
            answer: 0,
            explain: "بدأت ليلى رحلتها بزيارة برج القاهرة مع أسرتها. ثم ذهبت إلى الأهرامات وبعدها الإسكندرية."
        },
        {
            id: "en3-117",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading comprehension",
            level: "سهل",
            text: "What did Laila see at the Pyramids?",
            options: [
                "camels",
                "horses",
                "cars",
                "boats"
            ],
            answer: 0,
            explain: "النص يقول إنها أحبت الجمال camels عند الأهرامات. وهي الحيوانات التي ذكرها النص صراحة."
        },
        {
            id: "en3-118",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Prepositions of place",
            level: "متوسط",
            text: "The toy car rolled ____ the couch, so Samy could not see it.",
            options: [
                "under",
                "on",
                "next to",
                "in front of"
            ],
            answer: 0,
            explain: "النص يقول إن السيارة تدحرجت تحت الكنبة under the couch. ولذلك لم يرها سامي في البداية."
        },
        {
            id: "en3-119",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "Phonics",
            level: "متوسط",
            text: "Which word ends with a double consonant?",
            options: [
                "buzz",
                "cat",
                "book",
                "tree"
            ],
            answer: 0,
            explain: "كلمة buzz تنتهي بحرفين مضعفين zz. والكلمات الأخرى تنتهي بحرف واحد."
        },
        {
            id: "en3-120",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading comprehension",
            level: "سهل",
            text: "How did the Grade Three students go to the zoo?",
            options: [
                "by bus",
                "by car",
                "by train",
                "by boat"
            ],
            answer: 0,
            explain: "النص يذكر أن تلاميذ الصف الثالث ذهبوا إلى حديقة الحيوان بالأتوبيس by bus."
        },
        {
            id: "en3-121",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading comprehension",
            level: "سهل",
            text: "What did the students eat for lunch at the zoo?",
            options: [
                "sandwiches and chips",
                "rice and fish",
                "cake and juice",
                "bread and eggs"
            ],
            answer: 0,
            explain: "النص يذكر أنهم أكلوا السندوتشات والبطاطس sandwiches and chips في الغداء."
        },
        {
            id: "en3-122",
            unit: "Unit 4: Let's Tell Stories!",
            lesson: "How We Feel",
            topic: "Feelings",
            level: "سهل",
            text: "Which word describes how you feel when you are afraid?",
            options: [
                "scared",
                "happy",
                "proud",
                "excited"
            ],
            answer: 0,
            explain: "كلمة scared تعني الخائف. أما happy وproud فتدلان على السعادة والفخر."
        },
        {
            id: "en3-123",
            unit: "Unit 4: Let's Tell Stories!",
            lesson: "Past Simple",
            topic: "Past simple",
            level: "سهل",
            text: "Which one is a past tense verb?",
            options: [
                "played",
                "play",
                "playing",
                "plays"
            ],
            answer: 0,
            explain: "الفعل الماضي المنتظم ينتهي بـ ed، مثل played. أما play وplays فمضارع، وplaying اسم فعل."
        },
        {
            id: "en3-124",
            unit: "Unit 4: Let's Tell Stories!",
            lesson: "Past Simple",
            topic: "Past simple",
            level: "متوسط",
            text: "Yesterday, Salma ____ with her doll.",
            options: [
                "played",
                "plays",
                "playing",
                "is playing"
            ],
            answer: 0,
            explain: "كلمة Yesterday تدل على الماضي، فيأتي الفعل في صيغة الماضي played. أما plays وis playing فمضارع."
        },
        {
            id: "en3-125",
            unit: "Unit 6: Dare to Dream",
            lesson: "Goal, My Dream",
            topic: "Goals",
            level: "سهل",
            text: "What is Samer training for?",
            options: [
                "football",
                "swimming",
                "running",
                "basketball"
            ],
            answer: 0,
            explain: "النص يقول إن سامر يتدرب كل يوم ليصبح أفضل في كرة القدم football. فهو يحلم بإحراز هدف."
        },
        {
            id: "en3-126",
            unit: "Unit 6: Dare to Dream",
            lesson: "Present Continuous",
            topic: "Present continuous",
            level: "متوسط",
            text: "Choose the correct sentence in the present continuous.",
            options: [
                "Samer is scoring a goal.",
                "Samer scores a goal.",
                "Samer scored a goal.",
                "Samer score a goal."
            ],
            answer: 0,
            explain: "المضارع المستمر يُكوَّن من am/is/are مع الفعل وing، مثل «Samer is scoring a goal». وهو ما يعرضه الدرس."
        },
        {
            id: "en3-127",
            unit: "Unit 6: Dare to Dream",
            lesson: "Tamer's Exam",
            topic: "Reading comprehension",
            level: "سهل",
            text: "Tamer studied hard for his ____.",
            options: [
                "math exam",
                "English exam",
                "science exam",
                "football match"
            ],
            answer: 0,
            explain: "النص يقول إن تامر ذاكر كل يوم لامتحان الرياضيات math exam. ثم حصل على الدرجة النهائية."
        },
        {
            id: "en3-128",
            unit: "Unit 6: Dare to Dream",
            lesson: "Tamer's Exam",
            topic: "Reading comprehension",
            level: "سهل",
            text: "Who did Tamer celebrate with?",
            options: [
                "his family",
                "his teacher",
                "his friends",
                "his team"
            ],
            answer: 0,
            explain: "النص يذكر أنه احتفل مع أسرته في المنزل. فالأهل هم من شاركوه الفرحة."
        },
        {
            id: "en3-129",
            unit: "Unit 6: Dare to Dream",
            lesson: "Yara the Runner",
            topic: "Reading comprehension",
            level: "متوسط",
            text: "What did Yara teach her friend?",
            options: [
                "how to run and practice",
                "how to swim",
                "how to read",
                "how to draw"
            ],
            answer: 0,
            explain: "النص يقول إن يارا علمت صديقتها كيف تجري وتتدرب. ثم جريا معًا كل يوم حتى يوم السباق."
        },
        {
            id: "en3-201",
            unit: "Unit 5: Together Is Better",
            lesson: "Teamwork in Sports",
            topic: "Reading comprehension",
            level: "سهل",
            text: "In the story \"We win together!\", what did the coach tell the boys?",
            options: [
                "Work as a team!",
                "Run faster!",
                "Play alone!",
                "Stop the game!"
            ],
            answer: 0,
            explain: "المدرب نصحهم بالعمل كفريق «Work as a team». وبعدها بدأوا يتبادلون الكرة ويساعدون بعضهم."
        },
        {
            id: "en3-202",
            unit: "Unit 5: Together Is Better",
            lesson: "Teamwork in Sports",
            topic: "Reading comprehension",
            level: "سهل",
            text: "Who scored the goal in the story?",
            options: [
                "Karim",
                "Omar",
                "the coach",
                "Salma"
            ],
            answer: 0,
            explain: "النص يقول إن عمر مرر الكرة إلى كريم وكريم هو من أحرز الهدف. فالفوز كان نتيجة التعاون."
        },
        {
            id: "en3-203",
            unit: "Unit 5: Together Is Better",
            lesson: "Teamwork in Sports",
            topic: "Vocabulary",
            level: "متوسط",
            text: "Which word means \"to shout happily to support your team\"?",
            options: [
                "cheer",
                "donate",
                "tidy up",
                "plant"
            ],
            answer: 0,
            explain: "كلمة cheer تعني الهتاف تشجيعًا للفريق. وقد وردت في الدرس مع صور الفوز والهتاف."
        },
        {
            id: "en3-204",
            unit: "Unit 5: Together Is Better",
            lesson: "I Help My Community!",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which word means \"to give things to people who need them\"?",
            options: [
                "donate",
                "win",
                "cheer",
                "share"
            ],
            answer: 0,
            explain: "donate تعني التبرع بما تحتاجه. وقد وردت في الدرس: «Ahmed donates clothes»."
        },
        {
            id: "en3-205",
            unit: "Unit 5: Together Is Better",
            lesson: "I Help My Community!",
            topic: "Reading comprehension",
            level: "سهل",
            text: "What do Hady and Salma clean first?",
            options: [
                "the street",
                "the school",
                "the park",
                "the library"
            ],
            answer: 0,
            explain: "النص يذكر أنهما بدآ بتنظيف الشارع «First, they clean the street». ثم جاء بعد ذلك زرع الأشجار."
        },
        {
            id: "en3-206",
            unit: "Unit 5: Together Is Better",
            lesson: "I Help My Community!",
            topic: "Reading comprehension",
            level: "سهل",
            text: "What do Hady and Salma plant near the school?",
            options: [
                "trees",
                "flowers",
                "grass",
                "vegetables"
            ],
            answer: 0,
            explain: "النص يقول إنهما زرعا أشجارًا بالقرب من المدرسة «they plant trees near the school»."
        },
        {
            id: "en3-207",
            unit: "Unit 5: Together Is Better",
            lesson: "I Help My Community!",
            topic: "Reading comprehension",
            level: "سهل",
            text: "What do Hady and Salma donate to children?",
            options: [
                "clothes and toys",
                "books and pens",
                "food and water",
                "balls and bikes"
            ],
            answer: 0,
            explain: "النص يذكر أنهما تبرعا بالملابس والألعاب للأطفال «they donate clothes and toys to children»."
        },
        {
            id: "en3-208",
            unit: "Unit 5: Together Is Better",
            lesson: "Phonics: soft g",
            topic: "Phonics",
            level: "متوسط",
            text: "Which word has the soft \"g\" sound?",
            options: [
                "giraffe",
                "game",
                "goat",
                "garden"
            ],
            answer: 0,
            explain: "حرف g يُنطق ناعمًا /dʒ/ إذا جاء بعده e أو i أو y، كما في giraffe. أما game وgoat وgarden ففيها g قوية."
        },
        {
            id: "en3-301",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "قواعد الفصل",
            level: "سهل",
            text: "What should you do when the teacher talks?",
            options: [
                "Listen carefully",
                "Shout loudly",
                "Run in class",
                "Close your book"
            ],
            answer: 0,
            explain: "من قواعد الفصل المطبوعة ص١٠: Listen carefully، يعني استمع بتركيز لما المدرس يتكلم."
        },
        {
            id: "en3-302",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "قواعد الفصل",
            level: "سهل",
            text: "If you want to answer the teacher, you should ...",
            options: [
                "raise your hand",
                "stand on the chair",
                "close your book",
                "leave the class"
            ],
            answer: 0,
            explain: "ص١٠: Raise your hand — ارفع إيدك لو عايز تجاوب."
        },
        {
            id: "en3-303",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "قواعد الفصل",
            level: "سهل",
            text: "Which of these is one of the classroom rules in the lesson?",
            options: [
                "Don't shout",
                "Open the window",
                "Eat in class",
                "Play football"
            ],
            answer: 0,
            explain: "من القواعد المطبوعة ص١٠: Don't shout — ماتصرخش في الفصل."
        },
        {
            id: "en3-304",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "قواعد الفصل",
            level: "متوسط",
            text: "If you need to use the bathroom during the lesson, what do you say?",
            options: [
                "May I go to the bathroom?",
                "I am going home.",
                "Open your book.",
                "Be quiet."
            ],
            answer: 0,
            explain: "العبارة المطبوعة ص١٠ هي May I go to the bathroom?"
        },
        {
            id: "en3-305",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "الروتين اليومي",
            level: "سهل",
            text: "Which of these is a daily routine from the lesson?",
            options: [
                "wake up",
                "fly a kite",
                "drive a bus",
                "bake a cake"
            ],
            answer: 0,
            explain: "ص١٩ فيها أفعال الروتين اليومي: wake up, brush my teeth, get dressed, make my bed."
        },
        {
            id: "en3-306",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "الروتين اليومي",
            level: "سهل",
            text: "What do you do first in the morning, according to the lesson?",
            options: [
                "I wake up",
                "I do my homework",
                "I go to school",
                "I have dinner"
            ],
            answer: 0,
            explain: "ترتيب ص١٩–٢٠ يبدأ بـ wake up ثم brush my teeth ثم get dressed ثم make my bed."
        },
        {
            id: "en3-307",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "الروتين اليومي",
            level: "سهل",
            text: "Complete: \"I ...... at 7 a.m.\"",
            options: [
                "wake up",
                "go to bed",
                "brush my hair",
                "have breakfast"
            ],
            answer: 0,
            explain: "الجملة المطبوعة ص٢٠: I wake up at 7 a.m."
        },
        {
            id: "en3-308",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Letter \"x\" = /gz/ — ص٣٥",
            topic: "الصوتيات: صوت x",
            level: "متوسط",
            text: "In which word does the letter \"x\" make the /gz/ sound?",
            options: [
                "exam",
                "box",
                "six",
                "next"
            ],
            answer: 0,
            explain: "ص٣٥: exam وexit وexample وexamine وexist فيهم x بصوت /gz/."
        },
        {
            id: "en3-309",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Letter \"x\" = /gz/ — ص٣٥",
            topic: "الصوتيات: صوت x",
            level: "سهل",
            text: "Which word from the lesson has the /gz/ sound?",
            options: [
                "exit",
                "cat",
                "dog",
                "pen"
            ],
            answer: 0,
            explain: "من كلمات الدرس ص٣٥: exam, exit, example, examine, exist — كلها بصوت /gz/."
        },
        {
            id: "en3-310",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "الصوتيات: ph",
            level: "سهل",
            text: "Which word has the digraph \"ph\" that makes the /f/ sound?",
            options: [
                "elephant",
                "cat",
                "dog",
                "ball"
            ],
            answer: 0,
            explain: "ص٣٨: phone, photo, elephant, graph, alphabet — كلها فيها ph بصوت /f/."
        },
        {
            id: "en3-311",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "الصوتيات: ph",
            level: "سهل",
            text: "Which letters complete the word \"ele__ant\"?",
            options: [
                "ph",
                "ck",
                "ss",
                "wh"
            ],
            answer: 0,
            explain: "ص٣٨: elephant بتتكتب بـ ph."
        },
        {
            id: "en3-312",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "الصوتيات: الحرف المضاعف",
            level: "متوسط",
            text: "If a short word has a short vowel sound and ends with f, l, s, or z, what do we often do?",
            options: [
                "We write two of those letters",
                "We add an e at the end",
                "We change the vowel",
                "We add ph"
            ],
            answer: 0,
            explain: "القاعدة المطبوعة ص٤٩: بنكتب الحرف مرتين (double consonants) زي off وbell وgrass."
        },
        {
            id: "en3-313",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "الصوتيات: الحرف المضاعف",
            level: "سهل",
            text: "Which word has a double consonant at the end?",
            options: [
                "grass",
                "cat",
                "dog",
                "pen"
            ],
            answer: 0,
            explain: "ص٤٩: grass فيها ss، ومعاها buzz وwell وless."
        },
        {
            id: "en3-314",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: Digraph \"ck\" — ص٥٣",
            topic: "الصوتيات: ck",
            level: "سهل",
            text: "What sound do the letters \"ck\" make together?",
            options: [
                "/k/",
                "/f/",
                "/gz/",
                "/s/"
            ],
            answer: 0,
            explain: "ص٥٣: ck بتطلع صوت /k/ واحد زي duck وsock."
        },
        {
            id: "en3-315",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: Digraph \"ck\" — ص٥٣",
            topic: "الصوتيات: ck",
            level: "سهل",
            text: "Which word has the \"ck\" sound?",
            options: [
                "duck",
                "rain",
                "dog",
                "man"
            ],
            answer: 0,
            explain: "ص٥٣: duck وsock وback وneck فيهم ck."
        },
        {
            id: "en3-316",
            unit: "Unit 4: Let's Tell Stories!",
            lesson: "Linking Words — ص٧٠",
            topic: "أدوات الربط",
            level: "متوسط",
            text: "In the story \"Adam and Omar in the Garden\", which word is a linking word?",
            options: [
                "Finally",
                "cat",
                "garden",
                "fence"
            ],
            answer: 0,
            explain: "ص٧٠: أدوات الربط في القصة هي First, Then, After that, Finally."
        },
        {
            id: "en3-317",
            unit: "Unit 4: Let's Tell Stories!",
            lesson: "Linking Words — ص٧٠",
            topic: "أدوات الربط",
            level: "متوسط",
            text: "What do linking words do in a story?",
            options: [
                "They make the story clear and easy to follow",
                "They make the story shorter",
                "They tell us who wrote the story",
                "They change the ending"
            ],
            answer: 0,
            explain: "الجملة المطبوعة ص٧٠ إن أدوات الربط بتخلي القصة واضحة وسهلة المتابعة."
        },
        {
            id: "en3-318",
            unit: "Unit 5: Together Is Better",
            lesson: "Teamwork at School — ص٨٧",
            topic: "قراءة: قصة",
            level: "سهل",
            text: "What did Omar find in the park?",
            options: [
                "A piece of wood",
                "A big ball",
                "A small cat",
                "A red bike"
            ],
            answer: 0,
            explain: "ص٨٧: عمر لقى قطعة خشب، ويوسف وزياد ساعدوه يعملوا منها كوبري."
        },
        {
            id: "en3-319",
            unit: "Unit 5: Together Is Better",
            lesson: "Phonics: Hard \"g\" — ص٨٧",
            topic: "الصوتيات: g القوية",
            level: "متوسط",
            text: "Which word has the hard /g/ sound?",
            options: [
                "game",
                "giraffe",
                "page",
                "cage"
            ],
            answer: 0,
            explain: "ص٨٧: g بتطلع صوت قوي لما تيجي قبل a أو o أو u أو في آخر الكلمة زي game وdog."
        },
        {
            id: "en3-320",
            unit: "Unit 5: Together Is Better",
            lesson: "We Share, We Care — ص٨٨",
            topic: "قراءة: قصة",
            level: "متوسط",
            text: "What was the problem in the story \"We Share, We Care\"?",
            options: [
                "Salma and Youssef could not agree on what to do",
                "They lost their project",
                "The teacher was angry",
                "They forgot their books"
            ],
            answer: 0,
            explain: "ص٨٨: في الأول مااتفقوش يعملوا إيه، وبعدين شاركوا الأفكار وقسموا الشغل."
        },
        {
            id: "en3-321",
            unit: "Unit 6: Dare to Dream",
            lesson: "Punctuation and Capital Letters — ص١٠٥",
            topic: "الكتابة: الترقيم",
            level: "متوسط",
            text: "Which sentence is written with correct capital letters and punctuation?",
            options: [
                "She is spraying water everywhere.",
                "she is spraying water everywhere",
                "She is spraying water everywhere",
                "she is spraying water everywhere."
            ],
            answer: 0,
            explain: "ص١٠٥: لازم حرف كبير في أول الجملة ونقطة في آخرها."
        },
        {
            id: "en3-322",
            unit: "Unit 6: Dare to Dream",
            lesson: "Mona's Red Bike — ص١٠٦",
            topic: "قراءة: قصة",
            level: "سهل",
            text: "What is Mona learning to do?",
            options: [
                "Ride her red bike",
                "Draw a garden",
                "Play football",
                "Write a story"
            ],
            answer: 0,
            explain: "ص١٠٦: منى بتتعلم تركب عجلتها الحمرا وبتتمرن كل يوم بعد المدرسة."
        },
        {
            id: "en3-323",
            unit: "Unit 6: Dare to Dream",
            lesson: "Mona's Red Bike — ص١٠٦",
            topic: "قراءة: قصة",
            level: "سهل",
            text: "According to the text, what does practice bring?",
            options: [
                "Success",
                "Money",
                "A bike",
                "A garden"
            ],
            answer: 0,
            explain: "آخر جملة في ص١٠٦: practice brings success."
        },
        {
            id: "en3-324",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Dialogue",
            level: "سهل",
            text: "A friend says to Sami: \"Hello, Sami. How are you?\" What is Sami's reply?",
            options: [
                "See you later!",
                "I'm fine, thank you.",
                "How are you?",
                "Good night!",
            ],
            answer: 1,
            explain: "من ص٩: الرد المناسب على «How are you?» هو «I'm fine, thank you»."
        },
        {
            id: "en3-325",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Dialogue",
            level: "سهل",
            text: "Rana hears: \"Good morning, Rana!\" What does she answer?",
            options: [
                "Good morning!",
                "Good night!",
                "How do you do?",
                "See you later!",
            ],
            answer: 0,
            explain: "من ص٩: تحية الصباح يُرد عليها بالعبارة نفسها «Good morning!»."
        },
        {
            id: "en3-326",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Dialogue",
            level: "سهل",
            text: "Nada hears: \"Nice to meet you, Nada!\" What does she answer?",
            options: [
                "Good night!",
                "I'm fine, thank you.",
                "Good morning!",
                "Nice to meet you, too.",
            ],
            answer: 3,
            explain: "من ص٩: الرد على «Nice to meet you» هو «Nice to meet you, too»."
        },
        {
            id: "en3-327",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Dialogue",
            level: "سهل",
            text: "A friend says: \"See you later!\" Which reply fits?",
            options: [
                "Good morning!",
                "I'm fine, thank you.",
                "Goodbye!",
                "Nice to meet you, too.",
            ],
            answer: 2,
            explain: "من ص٩: عبارة «See you later!» تُقابلها «Goodbye!» عند الوداع."
        },
        {
            id: "en3-328",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Vocabulary",
            level: "سهل",
            text: "Complete: \"How old are you?\" - \"I am 8 ____ old.\"",
            options: [
                "names",
                "years",
                "hellos",
                "meetings",
            ],
            answer: 1,
            explain: "من ص٨: نسأل عن العمر بـ«How old are you?» ونجيب «I am eight years old»."
        },
        {
            id: "en3-329",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Vocabulary",
            level: "متوسط",
            text: "Which word means meeting someone for the first time?",
            options: [
                "meet",
                "shout",
                "clean",
                "wake",
            ],
            answer: 0,
            explain: "من ص٨: الفعل meet يعني أن تتعرف على شخص لأول مرة."
        },
        {
            id: "en3-330",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Dialogue",
            level: "سهل",
            text: "Complete the introduction: \"____, my name is Mariam.\"",
            options: [
                "Goodbye",
                "Later",
                "Years",
                "Hello",
            ],
            answer: 3,
            explain: "من ص٨: نبدأ التعريف بالنفس بعبارة «Hello, my name is …»."
        },
        {
            id: "en3-331",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Greetings and Introducing Yourself",
            topic: "Language in Use",
            level: "متوسط",
            text: "What do you say to a friend who you will see again soon?",
            options: [
                "Good night!",
                "Nice to meet you!",
                "See you later!",
                "I am 8 years old.",
            ],
            answer: 2,
            explain: "من ص٩: نقول «See you later!» لصديق سوف نراه قريبًا."
        },
        {
            id: "en3-332",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which classroom phrase tells you to keep the room tidy?",
            options: [
                "Don't shout.",
                "Keep your classroom clean.",
                "Raise your hand.",
                "Sit down.",
            ],
            answer: 1,
            explain: "من ص١٠: عبارة «Keep your classroom clean» تعني حافظ على نظافة فصلك."
        },
        {
            id: "en3-333",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which phrase means \"take your seat\"?",
            options: [
                "Sit down.",
                "Stand up.",
                "Listen carefully.",
                "Be kind.",
            ],
            answer: 0,
            explain: "من ص١٠: «Sit down» تعني اجلس في مكانك."
        },
        {
            id: "en3-334",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Vocabulary",
            level: "سهل",
            text: "Complete the classroom phrase: \"____ your hand before you speak.\"",
            options: [
                "Close",
                "Clean",
                "Shout",
                "Raise",
            ],
            answer: 3,
            explain: "من ص١٠: نقول «Raise your hand» قبل أن نتحدث في الفصل."
        },
        {
            id: "en3-335",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which phrase asks the students to listen with attention?",
            options: [
                "Sit down.",
                "Don't shout.",
                "Listen carefully.",
                "May I go to the bathroom?",
            ],
            answer: 2,
            explain: "من ص١٠: «Listen carefully» تعني أنصت باهتمام."
        },
        {
            id: "en3-336",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does the phrase \"Be kind\" ask you to do?",
            options: [
                "To run in the classroom",
                "To treat your classmates nicely",
                "To clean the board",
                "To open your book",
            ],
            answer: 1,
            explain: "من ص١٠: «Be kind» تعني أن تكون لطيفًا مع زملائك."
        },
        {
            id: "en3-337",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Phrases",
            topic: "Language in Use",
            level: "متوسط",
            text: "When do you use the phrase \"May I go to the bathroom?\"",
            options: [
                "When you need permission to leave the room",
                "When you want to answer a question",
                "When you meet a new friend",
                "When you say goodbye to the teacher",
            ],
            answer: 0,
            explain: "من ص١٠: «May I go to the bathroom?» نستخدمها لطلب الإذن بالخروج."
        },
        {
            id: "en3-338",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "Grammar",
            level: "سهل",
            text: "Complete: \"The teacher says, ____ on page 5.\"",
            options: [
                "stand up",
                "eat",
                "shout",
                "open your book",
            ],
            answer: 3,
            explain: "من ص١١: تقول المعلمة «Open your book on page five» لفتح الكتاب."
        },
        {
            id: "en3-339",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "Grammar",
            level: "سهل",
            text: "Complete: \"When class starts, we ____.\"",
            options: [
                "shout",
                "leave",
                "sit down",
                "eat",
            ],
            answer: 2,
            explain: "من ص١١: عند بداية الحصة نجلس في أماكننا «We sit down»."
        },
        {
            id: "en3-340",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "Vocabulary",
            level: "متوسط",
            text: "Which of these is NOT a classroom rule in the lesson?",
            options: [
                "Listen carefully.",
                "Shout in class.",
                "Raise your hand.",
                "Be kind.",
            ],
            answer: 1,
            explain: "من ص١١: الصياح في الفصل ليس من قواعد الفصل."
        },
        {
            id: "en3-341",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "Reading",
            level: "متوسط",
            text: "Which action shows that you follow the rule \"Be kind\"?",
            options: [
                "You help your classmate.",
                "You run in the classroom.",
                "You close your book.",
                "You shout at your friend.",
            ],
            answer: 0,
            explain: "من ص١١: من قواعد «Be kind» مساعدة الزميل."
        },
        {
            id: "en3-342",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Classroom Rules — ص١٠",
            topic: "Vocabulary",
            level: "متوسط",
            text: "In the self-check table, which word means that you follow the rule all the time?",
            options: [
                "Not yet",
                "Sometimes",
                "Never",
                "Always",
            ],
            answer: 3,
            explain: "من ص١١: في جدول التقييم الذاتي تعني كلمة Always أنك تتبع القاعدة دائمًا."
        },
        {
            id: "en3-343",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Phonics: the digraph wh",
            topic: "Phonics",
            level: "سهل",
            text: "Complete the question: \"____ do you live?\"",
            options: [
                "What",
                "White",
                "Where",
                "Wheel",
            ],
            answer: 2,
            explain: "من ص١٢: نسأل عن المكان بـ«Where do you live?»."
        },
        {
            id: "en3-344",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Phonics: the digraph wh",
            topic: "Phonics",
            level: "سهل",
            text: "Which \"wh\" word means a very large sea animal?",
            options: [
                "wheel",
                "whale",
                "white",
                "when",
            ],
            answer: 1,
            explain: "من ص١٢: كلمة whale تعني الحوت، وهو حيوان بحري كبير."
        },
        {
            id: "en3-345",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Phonics: the digraph wh",
            topic: "Phonics",
            level: "سهل",
            text: "Complete: \"My shirt is ____.\"",
            options: [
                "white",
                "whale",
                "wheel",
                "where",
            ],
            answer: 0,
            explain: "من ص١٢: نقول «My shirt is white» أي قميصي أبيض."
        },
        {
            id: "en3-346",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Phonics: the digraph wh",
            topic: "Phonics",
            level: "متوسط",
            text: "Which \"wh\" word do you use to ask about a thing?",
            options: [
                "Where",
                "When",
                "Why",
                "What",
            ],
            answer: 3,
            explain: "من ص١٢: نسأل عن الأشياء بـ«What is your name?»."
        },
        {
            id: "en3-347",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Phonics: the digraph wh",
            topic: "Phonics",
            level: "متوسط",
            text: "Complete: \"The teacher asked, ____ are you late?\"",
            options: [
                "When",
                "Where",
                "Why",
                "What",
            ],
            answer: 2,
            explain: "من ص١٢: نسأل عن السبب بـ«Why are you late?»."
        },
        {
            id: "en3-348",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Phonics: the digraph wh",
            topic: "Phonics",
            level: "متوسط",
            text: "Reorder the letters \"e l h w e\" to make a word from the lesson.",
            options: [
                "whale",
                "wheel",
                "white",
                "where",
            ],
            answer: 1,
            explain: "من ص١٢: ترتيب الحروف e l h w e يعطي كلمة wheel أي عجلة."
        },
        {
            id: "en3-349",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which word describes a person who says hello to everyone?",
            options: [
                "friendly",
                "shy",
                "angry",
                "short",
            ],
            answer: 0,
            explain: "من ص١٣: الوصفي friendly يعني ودودًا يسلّم على الجميع."
        },
        {
            id: "en3-350",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which word describes a person who helps others when they need it?",
            options: [
                "shy",
                "funny",
                "tall",
                "helpful",
            ],
            answer: 3,
            explain: "من ص١٣: helpful تعني شخصًا يساعد غيره عند الحاجة."
        },
        {
            id: "en3-351",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Vocabulary",
            level: "سهل",
            text: "The clown makes us laugh. Which word describes him?",
            options: [
                "shy",
                "polite",
                "funny",
                "tall",
            ],
            answer: 2,
            explain: "من ص١٤: المهرج يضحكنا فهو funny."
        },
        {
            id: "en3-352",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Vocabulary",
            level: "سهل",
            text: "He does not like to talk much. Which word describes him?",
            options: [
                "friendly",
                "shy",
                "helpful",
                "funny",
            ],
            answer: 1,
            explain: "من ص١٤: من لا يحب الكلام الكثير shy أي خجول."
        },
        {
            id: "en3-353",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Vocabulary",
            level: "سهل",
            text: "Complete: \"My sister shares her toys. She is very ____.\"",
            options: [
                "kind",
                "shy",
                "tall",
                "curly",
            ],
            answer: 0,
            explain: "من ص١٤: الأخت التي تشارك ألعابها kind أي طيبة."
        },
        {
            id: "en3-354",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Reading",
            level: "متوسط",
            text: "In the text, Laila has big brown eyes and ____.",
            options: [
                "short hair",
                "straight hair",
                "black hair",
                "curly hair",
            ],
            answer: 3,
            explain: "من ص١٥: ليلى لديها شعر مجعد curly hair وعينان بنيتان."
        },
        {
            id: "en3-355",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Reading",
            level: "سهل",
            text: "In the text about Mona, what colour is her hair?",
            options: [
                "red",
                "white",
                "black",
                "yellow",
            ],
            answer: 2,
            explain: "من ص١٧: في النص مكتوب «Mona has long black hair» أي شعر أسود طويل."
        },
        {
            id: "en3-356",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Reading",
            level: "متوسط",
            text: "Why does everyone like to play with Mona?",
            options: [
                "Because she is tall and shy",
                "Because she is friendly, kind and funny",
                "Because she has short hair",
                "Because she is quiet",
            ],
            answer: 1,
            explain: "من ص١٧: يحب الجميع اللعب مع منى لأنها ودودة وطيبة ومضحكة."
        },
        {
            id: "en3-357",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Reading",
            level: "متوسط",
            text: "Complete: \"It is good to ____ your friends when they need help.\"",
            options: [
                "help",
                "tell jokes to",
                "shout at",
                "play with",
            ],
            answer: 0,
            explain: "من ص١٨: من الخير أن تساعد أصدقاءك عند الحاجة help."
        },
        {
            id: "en3-358",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Grammar",
            level: "سهل",
            text: "Complete with the verb \"to be\": \"He ____ my brother.\"",
            options: [
                "am",
                "are",
                "be",
                "is",
            ],
            answer: 3,
            explain: "من ص١٦: مع الضمير He نستخدم is من فعل الكينونة."
        },
        {
            id: "en3-359",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Grammar",
            level: "سهل",
            text: "Complete with the verb \"to be\": \"I ____ eight years old.\"",
            options: [
                "is",
                "are",
                "am",
                "be",
            ],
            answer: 2,
            explain: "من ص١٦: مع الضمير I نستخدم am."
        },
        {
            id: "en3-360",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Describing People",
            topic: "Grammar",
            level: "صعب",
            text: "Reorder the words to make a correct sentence: \"Egyptian - I - am\"",
            options: [
                "Egyptian I am.",
                "I am Egyptian.",
                "Am I Egyptian.",
                "I Egyptian am.",
            ],
            answer: 1,
            explain: "من ص١٨: الترتيب الصحيح هو «I am Egyptian» أي أنا مصري."
        },
        {
            id: "en3-361",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Reading",
            level: "سهل",
            text: "In the text about Amir, what time does he wake up?",
            options: [
                "6 a.m.",
                "7 a.m.",
                "8 a.m.",
                "6:30 a.m.",
            ],
            answer: 0,
            explain: "من ص٢٢: يقول أمير «I wake up at six a.m.» أي يستيقظ في السادسة صباحًا."
        },
        {
            id: "en3-362",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Reading",
            level: "سهل",
            text: "What does Amir do right after breakfast?",
            options: [
                "He does his homework.",
                "He makes his bed.",
                "He watches TV.",
                "He goes to school.",
            ],
            answer: 3,
            explain: "من ص٢٢: بعد الإفطار يذهب أمير إلى المدرسة."
        },
        {
            id: "en3-363",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Reading",
            level: "سهل",
            text: "Where does Amir go after school?",
            options: [
                "the park",
                "the club",
                "home",
                "the zoo",
            ],
            answer: 2,
            explain: "من ص٢٢: بعد المدرسة يعود أمير إلى البيت."
        },
        {
            id: "en3-364",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Reading",
            level: "متوسط",
            text: "Which routine does Amir do after school?",
            options: [
                "He has breakfast.",
                "He does his homework.",
                "He gets dressed.",
                "He brushes his hair.",
            ],
            answer: 1,
            explain: "من ص٢٢: بعد المدرسة يؤدي أمير واجبه المنزلي."
        },
        {
            id: "en3-365",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "سهل",
            text: "Complete: \"I ____ my teeth every morning.\"",
            options: [
                "brush",
                "brushes",
                "brushing",
                "brushed",
            ],
            answer: 0,
            explain: "من ص٢٠: نقول «I brush my teeth» أي أنظف أسناني."
        },
        {
            id: "en3-366",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "سهل",
            text: "Complete: \"I make my ____ to keep it tidy.\"",
            options: [
                "breakfast",
                "homework",
                "hair",
                "bed",
            ],
            answer: 3,
            explain: "من ص٢٤: نقول «I make my bed» أي أرتب سريري."
        },
        {
            id: "en3-367",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "متوسط",
            text: "Complete: \"He ____ football.\"",
            options: [
                "play",
                "playes",
                "plays",
                "playing",
            ],
            answer: 2,
            explain: "من ص٢٣: مع He نضيف s للفعل فيصبح plays."
        },
        {
            id: "en3-368",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "متوسط",
            text: "Complete: \"They ____ to school every day.\"",
            options: [
                "goes",
                "go",
                "going",
                "went",
            ],
            answer: 1,
            explain: "من ص٢٣: مع They يبقى الفعل go بدون إضافة."
        },
        {
            id: "en3-369",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "متوسط",
            text: "Complete: \"She ____ up at 7 a.m.\"",
            options: [
                "wakes",
                "wake",
                "waking",
                "waked",
            ],
            answer: 0,
            explain: "من ص٢٣: مع She نضيف s للفعل wake فيصبح wakes."
        },
        {
            id: "en3-370",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "صعب",
            text: "Complete: \"Mariam ____ her teeth every morning.\"",
            options: [
                "brush",
                "brushs",
                "brushing",
                "brushes",
            ],
            answer: 3,
            explain: "من ص٢٥: مع مريم نضيف es بعد sh فيصبح brushes."
        },
        {
            id: "en3-371",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "صعب",
            text: "Complete: \"We ____ hard at school.\"",
            options: [
                "studies",
                "studys",
                "study",
                "studying",
            ],
            answer: 2,
            explain: "من ص٢٤: مع We يبقى الفعل study كما هو."
        },
        {
            id: "en3-372",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Reading",
            level: "متوسط",
            text: "In the reading text, Sara says she has ____ hair.",
            options: [
                "short black",
                "long brown",
                "curly red",
                "straight white",
            ],
            answer: 1,
            explain: "من ص٢٥: تقول سارة «I have long brown hair» أي شعر بني طويل."
        },
        {
            id: "en3-373",
            unit: "Unit 1: Let's Learn Together!",
            lesson: "Daily Routines — ص١٩",
            topic: "Grammar",
            level: "متوسط",
            text: "In the present simple, what do we add to the verb with he, she or it?",
            options: [
                "We add -s to the verb",
                "We add -ed to the verb",
                "We add -ing to the verb",
                "We do not change the verb",
            ],
            answer: 0,
            explain: "من ص٢٣: نضيف s إلى الفعل مع he وshe وit في المضارع البسيط."
        },
        {
            id: "en3-374",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Vocabulary",
            level: "سهل",
            text: "Your father's father is your ____.",
            options: [
                "uncle",
                "grandfather",
                "brother",
                "cousin",
            ],
            answer: 1,
            explain: "من ص٢٨: أفراد الأسرة في الدرس هم father و mother و brother و sister و grandfather و grandmother و uncle و aunt و cousin، وأب الأب هو الجد grandfather."
        },
        {
            id: "en3-375",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Vocabulary",
            level: "سهل",
            text: "Your mother's sister is your ____.",
            options: [
                "aunt",
                "uncle",
                "sister",
                "grandmother",
            ],
            answer: 0,
            explain: "من ص٢٨: أخت الأم هي الخالة aunt، وهي من أفراد الأسرة التي عرضها الدرس."
        },
        {
            id: "en3-376",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Vocabulary",
            level: "متوسط",
            text: "The son of your uncle is your ____.",
            options: [
                "brother",
                "grandfather",
                "father",
                "cousin",
            ],
            answer: 3,
            explain: "من ص٢٨: ابن العم أو ابن الخال هو cousin، وهو من أفراد الأسرة في الدرس."
        },
        {
            id: "en3-377",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Vocabulary",
            level: "سهل",
            text: "The daughter of your parents is your ____.",
            options: [
                "aunt",
                "cousin",
                "sister",
                "mother",
            ],
            answer: 2,
            explain: "من ص٢٨: بنت الأب والأم هي الأخت sister."
        },
        {
            id: "en3-378",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Grammar",
            level: "سهل",
            text: "Amira has a kite. ____ kite is flying high.",
            options: [
                "His",
                "Her",
                "My",
                "Their",
            ],
            answer: 1,
            explain: "من ص٣٠: نستخدم Her مع البنت، فنقول Her kite عن طائرة أميرة."
        },
        {
            id: "en3-379",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Grammar",
            level: "سهل",
            text: "I have a balloon. ____ balloon is yellow.",
            options: [
                "My",
                "Her",
                "His",
                "Your",
            ],
            answer: 0,
            explain: "من ص٣٠: المتكلم يستخدم My، فنقول My balloon عن بالوني."
        },
        {
            id: "en3-380",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Grammar",
            level: "سهل",
            text: "Nader has a new bag. ____ bag is blue.",
            options: [
                "Her",
                "My",
                "Their",
                "His",
            ],
            answer: 3,
            explain: "من ص٣٠: نستخدم His مع الولد، فنقول His bag عن حقيبة نادر."
        },
        {
            id: "en3-381",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Grammar",
            level: "متوسط",
            text: "Sara loves drawing. ____ pictures are nice.",
            options: [
                "His",
                "My",
                "Her",
                "Their",
            ],
            answer: 2,
            explain: "من ص٣٠: Sara بنت، لذلك نستخدم Her مع الصور التي ترسمها."
        },
        {
            id: "en3-382",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Writing",
            level: "متوسط",
            text: "Which sentence is written correctly?",
            options: [
                "His name Ahmed is.",
                "His name is Ahmed.",
                "Name his is Ahmed.",
                "Ahmed his name is.",
            ],
            answer: 1,
            explain: "من ص٣١: ترتيب الجملة صحيح هكذا His name is Ahmed، وأي ترتيب آخر خطأ."
        },
        {
            id: "en3-383",
            unit: "Unit 2: My Family and I",
            lesson: "Meet My Family",
            topic: "Grammar",
            level: "سهل",
            text: "Choose the correct sentence about a mother who teaches.",
            options: [
                "My mother is a teacher.",
                "My mother are a teacher.",
                "My mother is teacher.",
                "My mother am a teacher.",
            ],
            answer: 0,
            explain: "من ص٣٠: مع mother نستخدم is، ولا بد من a قبل الوظيفة، فالجملة الصحيحة My mother is a teacher."
        },
        {
            id: "en3-384",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Reading",
            level: "سهل",
            text: "Which celebration reminds us how brave the Egyptian soldiers are?",
            options: [
                "Mother's Day",
                "Sham El-Nessim",
                "Eid Al-Fitr",
                "6th of October",
            ],
            answer: 3,
            explain: "من ص٣٣: صاحب النص يقول إن احتفاله المفضل هو ٦ أكتوبر لأنه يذكّرنا بشجاعة الجنود المصريين."
        },
        {
            id: "en3-385",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Vocabulary",
            level: "سهل",
            text: "What do families eat on Sham El-Nessim, according to the lesson?",
            options: [
                "Bread and cheese",
                "Rice and meat",
                "Salted fish",
                "Cake and sweets",
            ],
            answer: 2,
            explain: "من ص٣٣: في شم النسيم تذهب الأسرة إلى الحديقة وتأكل السمك المملح salted fish."
        },
        {
            id: "en3-386",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Reading",
            level: "متوسط",
            text: "What do families do on Sham El-Nessim?",
            options: [
                "They visit the school and give gifts.",
                "They go to the garden all day, play, and eat salted fish.",
                "They stay at home and study.",
                "They buy new clothes for the new year.",
            ],
            answer: 1,
            explain: "من ص٣٣: النص يقول إن الأسرة تذهب إلى الحديقة طوال اليوم وتلعب وتأكل السمك المملح."
        },
        {
            id: "en3-387",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Vocabulary",
            level: "سهل",
            text: "On which celebration do children give cards and gifts to their mothers?",
            options: [
                "Mother's Day",
                "Eid Al-Fitr",
                "Sham El-Nessim",
                "6th of October",
            ],
            answer: 0,
            explain: "من ص٣٢: عيد الأم Mother's Day هو يوم تقديم البطاقات والهدايا للأمهات."
        },
        {
            id: "en3-388",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Vocabulary",
            level: "متوسط",
            text: "Which celebration is shown in the lesson with a crescent moon and a mosque?",
            options: [
                "Mother's Day",
                "Sham El-Nessim",
                "6th of October",
                "Eid Al-Fitr",
            ],
            answer: 3,
            explain: "من ص٣٢: صورة عيد الفطر في الدرس تُظهر الأسرة تنظر إلى الهلال أمام المسجد."
        },
        {
            id: "en3-389",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Vocabulary",
            level: "سهل",
            text: "How many celebrations are presented in this lesson?",
            options: [
                "Two",
                "Three",
                "Four",
                "Five",
            ],
            answer: 2,
            explain: "من ص٣٢: الدرس يعرض أربعة احتفالات: عيد الفطر وشم النسيم وعيد الأم وعيد ٦ أكتوبر."
        },
        {
            id: "en3-390",
            unit: "Unit 2: My Family and I",
            lesson: "Family Traditions and Celebrations",
            topic: "Reading",
            level: "متوسط",
            text: "A pupil says his favorite celebration is 6th of October. Why?",
            options: [
                "Because he eats salted fish in the garden.",
                "Because it reminds us how brave the Egyptian soldiers are.",
                "Because he gets cards and gifts.",
                "Because school closes for a long time.",
            ],
            answer: 1,
            explain: "من ص٣٣: السبب المذكور في النص هو أن ٦ أكتوبر يذكّرنا بشجاعة الجنود المصريين."
        },
        {
            id: "en3-391",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Letter \"x\" = /gz/ — ص٣٥",
            topic: "Spelling",
            level: "سهل",
            text: "Which letter completes the word e_am, a test you have at school?",
            options: [
                "x",
                "ks",
                "z",
                "c",
            ],
            answer: 0,
            explain: "من ص٣٥: كلمة exam تُكتب بحرف x الذي يُنطق /gz/."
        },
        {
            id: "en3-392",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Letter \"x\" = /gz/ — ص٣٥",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which word completes the sentence: I see the e_it sign, we leave from there.",
            options: [
                "exam",
                "exist",
                "example",
                "exit",
            ],
            answer: 3,
            explain: "من ص٣٥: كلمة exit تعني باب الخروج، وهي من كلمات الدرس."
        },
        {
            id: "en3-393",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Letter \"x\" = /gz/ — ص٣٥",
            topic: "Phonics",
            level: "متوسط",
            text: "I start with E and have an X. I am the way out of a room. What am I?",
            options: [
                "exam",
                "example",
                "exit",
                "exist",
            ],
            answer: 2,
            explain: "من ص٣٥: حل الفزورة هو exit، أي مخرج الغرفة، ويبدأ بحرف E وفيه حرف X."
        },
        {
            id: "en3-394",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Letter \"x\" = /gz/ — ص٣٥",
            topic: "Spelling",
            level: "متوسط",
            text: "Reorder the letters to make a word from the lesson: x e a m",
            options: [
                "exit",
                "exam",
                "exist",
                "example",
            ],
            answer: 1,
            explain: "من ص٣٥: إعادة ترتيب الحروف x e a m تعطي كلمة exam."
        },
        {
            id: "en3-395",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Letter \"x\" = /gz/ — ص٣٥",
            topic: "Phonics",
            level: "متوسط",
            text: "Which sound does the letter x make in the words exam, exit and example?",
            options: [
                "/gz/",
                "/ks/",
                "/s/",
                "/z/",
            ],
            answer: 0,
            explain: "من ص٣٥: عنوان الدرس Phonics Focus Letter x = /gz/، فحرف x في هذه الكلمات يُنطق /gz/."
        },
        {
            id: "en3-396",
            unit: "Unit 2: My Family and I",
            lesson: "My Family Helps Me Grow — ص٣٦",
            topic: "Reading",
            level: "سهل",
            text: "In Nour's text, who takes her to school?",
            options: [
                "Her brother",
                "Her grandmother",
                "Her uncle",
                "Her father and mother",
            ],
            answer: 3,
            explain: "من ص٣٧: نور تقول إن أباها وأمها يأخذانها إلى المدرسة."
        },
        {
            id: "en3-397",
            unit: "Unit 2: My Family and I",
            lesson: "My Family Helps Me Grow — ص٣٦",
            topic: "Reading",
            level: "سهل",
            text: "Who plays with Nour?",
            options: [
                "Her sister",
                "Her cousin",
                "Her brother",
                "Her teacher",
            ],
            answer: 2,
            explain: "من ص٣٧: نور تقول My brother plays with me، أي أن أخاها يلعب معها."
        },
        {
            id: "en3-398",
            unit: "Unit 2: My Family and I",
            lesson: "My Family Helps Me Grow — ص٣٦",
            topic: "Vocabulary",
            level: "سهل",
            text: "In the lesson, who helps you do your homework?",
            options: [
                "My mother",
                "My brother",
                "My father",
                "My grandmother",
            ],
            answer: 1,
            explain: "من ص٣٦: العبارة في الدرس هي My brother helps me do my homework."
        },
        {
            id: "en3-399",
            unit: "Unit 2: My Family and I",
            lesson: "My Family Helps Me Grow — ص٣٦",
            topic: "Vocabulary",
            level: "سهل",
            text: "In the lesson, who reads you a story?",
            options: [
                "My grandmother",
                "My mother",
                "My sister",
                "My aunt",
            ],
            answer: 0,
            explain: "من ص٣٦: العبارة في الدرس هي My grandmother reads me a story."
        },
        {
            id: "en3-400",
            unit: "Unit 2: My Family and I",
            lesson: "My Family Helps Me Grow — ص٣٦",
            topic: "Reading",
            level: "متوسط",
            text: "What else do Nour's father and mother do for her?",
            options: [
                "They read her a story.",
                "They do her homework.",
                "They play football with her.",
                "They cook her lunch.",
            ],
            answer: 3,
            explain: "من ص٣٧: نور تقول إن أباها وأمها يأخذانها إلى المدرسة ويطبخان لها الغداء."
        },
        {
            id: "en3-401",
            unit: "Unit 2: My Family and I",
            lesson: "My Family Helps Me Grow — ص٣٦",
            topic: "Vocabulary",
            level: "سهل",
            text: "In the lesson, who cooks food for the family every day?",
            options: [
                "My father",
                "My brother",
                "My mother",
                "My grandmother",
            ],
            answer: 2,
            explain: "من ص٣٦: العبارة في الدرس هي My mother cooks us food every day."
        },
        {
            id: "en3-402",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Vocabulary",
            level: "سهل",
            text: "Who helps patients?",
            options: [
                "A baker",
                "A doctor",
                "A farmer",
                "A pilot",
            ],
            answer: 1,
            explain: "من ص٤٠: الدرس يقول عن الخالة My aunt works as a doctor. She helps patients."
        },
        {
            id: "en3-403",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Vocabulary",
            level: "سهل",
            text: "Where does a teacher work?",
            options: [
                "At a school",
                "At a hospital",
                "On a farm",
                "At an airport",
            ],
            answer: 0,
            explain: "من ص٤٠: الأب في الدرس مدرّس، والنص يقول He works at a school."
        },
        {
            id: "en3-404",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Vocabulary",
            level: "سهل",
            text: "What does a baker do?",
            options: [
                "He flies planes.",
                "He helps patients.",
                "He teaches children.",
                "He bakes delicious bread.",
            ],
            answer: 3,
            explain: "من ص٤٠: العم في الدرس خبّاز، والنص يقول He bakes delicious bread."
        },
        {
            id: "en3-405",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Reading",
            level: "متوسط",
            text: "In the lesson, what does the mother do?",
            options: [
                "She is a doctor and helps patients.",
                "She is a baker and bakes bread.",
                "She is a pilot and travels around the world.",
                "She is a teacher at a school.",
            ],
            answer: 2,
            explain: "من ص٤٠: النص يقول عن الأم My mother is a pilot. She travels around the world."
        },
        {
            id: "en3-406",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Reading",
            level: "سهل",
            text: "In the lesson, what is the job of the uncle?",
            options: [
                "A doctor",
                "A baker",
                "A pilot",
                "A farmer",
            ],
            answer: 1,
            explain: "من ص٤٠: العم في الدرس خبّاز، لأن النص يقول He is a baker."
        },
        {
            id: "en3-407",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which job works on a farm and grows plants?",
            options: [
                "A farmer",
                "A baker",
                "A pilot",
                "A doctor",
            ],
            answer: 0,
            explain: "من ص٣٩: كلمات الوظائف في الدرس هي farmer و doctor و teacher و baker و pilot، ومن يعمل في المزرعة هو farmer."
        },
        {
            id: "en3-408",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Vocabulary",
            level: "سهل",
            text: "Complete the sentence: My aunt works as a ____. She helps patients.",
            options: [
                "teacher",
                "baker",
                "pilot",
                "doctor",
            ],
            answer: 3,
            explain: "من ص٤٠: من تساعد المرضى هي الطبيبة doctor."
        },
        {
            id: "en3-409",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Vocabulary",
            level: "سهل",
            text: "Complete the sentence: He is a ____. He works at a school.",
            options: [
                "doctor",
                "farmer",
                "teacher",
                "pilot",
            ],
            answer: 2,
            explain: "من ص٤٠: من يعمل في المدرسة هو المدرّس teacher."
        },
        {
            id: "en3-410",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Writing",
            level: "متوسط",
            text: "Reorder the words to form a sentence: cousin - My - a - doctor - is",
            options: [
                "My doctor is a cousin.",
                "My cousin is a doctor.",
                "A cousin my is doctor.",
                "Doctor is my a cousin.",
            ],
            answer: 1,
            explain: "من ص٤٢: الترتيب الصحيح يبدأ بالمبتدأ My cousin ثم is ثم a doctor."
        },
        {
            id: "en3-411",
            unit: "Unit 2: My Family and I",
            lesson: "Jobs in My Family — ص٣٩",
            topic: "Writing",
            level: "متوسط",
            text: "Reorder the words to form a sentence: grandfather - His - farmer - is - a",
            options: [
                "His grandfather is a farmer.",
                "His farmer is a grandfather.",
                "A grandfather his is farmer.",
                "Farmer is his a grandfather.",
            ],
            answer: 0,
            explain: "من ص٤٢: الترتيب الصحيح هو His grandfather is a farmer."
        },
        {
            id: "en3-412",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "Spelling",
            level: "سهل",
            text: "Which letters complete the word __one?",
            options: [
                "f",
                "p",
                "v",
                "ph",
            ],
            answer: 3,
            explain: "من ص٣٨: كلمة phone تُكتب بالحرفين ph اللذين يُنطقان /f/."
        },
        {
            id: "en3-413",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "Phonics",
            level: "متوسط",
            text: "You press a button, I make a sound. A memory saved, forever found. What am I?",
            options: [
                "A phone",
                "A graph",
                "A photo",
                "An elephant",
            ],
            answer: 2,
            explain: "من ص٣٨: حل الفزورة هو photo، أي الصورة التي تُحفظ كذكرى."
        },
        {
            id: "en3-414",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "Phonics",
            level: "متوسط",
            text: "I help you call your friend today, even if they are far away. What am I?",
            options: [
                "A photo",
                "A phone",
                "A graph",
                "An alphabet",
            ],
            answer: 1,
            explain: "من ص٣٨: حل الفزورة هو phone، أي الهاتف الذي يساعدك على الاتصال بصديقك."
        },
        {
            id: "en3-415",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "Spelling",
            level: "متوسط",
            text: "Reorder the letters to make a word from the lesson: h g a p r",
            options: [
                "graph",
                "phone",
                "photo",
                "alphabet",
            ],
            answer: 0,
            explain: "من ص٣٨: إعادة ترتيب الحروف h g a p r تعطي كلمة graph."
        },
        {
            id: "en3-416",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which word from the lesson means all the letters from A to Z?",
            options: [
                "graph",
                "photo",
                "phone",
                "alphabet",
            ],
            answer: 3,
            explain: "من ص٣٨: كلمة alphabet تعني حروف الهجاء كلها من A إلى Z."
        },
        {
            id: "en3-417",
            unit: "Unit 2: My Family and I",
            lesson: "Phonics: Digraph \"ph\" = /f/ — ص٣٨",
            topic: "Phonics",
            level: "سهل",
            text: "The digraph ph makes the same sound as which letter?",
            options: [
                "p",
                "v",
                "f",
                "b",
            ],
            answer: 2,
            explain: "من ص٣٨: عنوان الدرس Phonics Focus Digraph ph = /f/، أي أن ph يُنطق مثل حرف f."
        },
        {
            id: "en3-418",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Vocabulary",
            level: "سهل",
            text: "Where do you go to buy food?",
            options: [
                "At the library",
                "At the supermarket",
                "At the park",
                "At the museum",
            ],
            answer: 1,
            explain: "من ص٤٦: نص السؤال «Where do you buy food?» وإجابته supermarket، أي السوبر ماركت."
        },
        {
            id: "en3-419",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Vocabulary",
            level: "سهل",
            text: "Where do you read books?",
            options: [
                "At the library",
                "At the supermarket",
                "At the park",
                "At the house",
            ],
            answer: 0,
            explain: "من ص٤٦: المكتبة library هي المكان الذي تقرأ فيه الكتب."
        },
        {
            id: "en3-420",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Vocabulary",
            level: "سهل",
            text: "Where do you play with friends?",
            options: [
                "At the library",
                "At the museum",
                "At the train station",
                "At the park",
            ],
            answer: 3,
            explain: "من ص٤٦: الحديقة park هي المكان الذي تلعب فيه مع أصدقائك."
        },
        {
            id: "en3-421",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Vocabulary",
            level: "سهل",
            text: "Where do you live?",
            options: [
                "In a museum",
                "In a library",
                "In a house",
                "In a train station",
            ],
            answer: 2,
            explain: "من ص٤٦: تسأل «Where do you live?» وتكون الإجابة house، أي المنزل الذي تسكن فيه."
        },
        {
            id: "en3-422",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Vocabulary",
            level: "متوسط",
            text: "Which place do you go to when you want to travel by train?",
            options: [
                "The library",
                "The train station",
                "The park",
                "The supermarket",
            ],
            answer: 1,
            explain: "من ص٤٥: الدرس يضيف train station، وهو المكان الذي تستقل منه القطار."
        },
        {
            id: "en3-423",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Vocabulary",
            level: "متوسط",
            text: "Which place can you visit to see old and special things?",
            options: [
                "The museum",
                "The park",
                "The supermarket",
                "The house",
            ],
            answer: 0,
            explain: "من ص٤٥: المتحف museum هو المكان الذي تشاهد فيه الأشياء القديمة والخاصة."
        },
        {
            id: "en3-424",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading",
            level: "متوسط",
            text: "In «Youssef's Busy Day», where did Youssef go first?",
            options: [
                "To the museum",
                "To the park",
                "To the supermarket",
                "To the library",
            ],
            answer: 3,
            explain: "من ص٤٧: بدأ يوسف يومه بالمكتبة library، ثم ذهب بعدها إلى السوبر ماركت."
        },
        {
            id: "en3-425",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading",
            level: "متوسط",
            text: "Who went to the supermarket with Youssef?",
            options: [
                "His dad",
                "His sister",
                "His mom",
                "His teacher",
            ],
            answer: 2,
            explain: "من ص٤٧: ذهب يوسف إلى السوبر ماركت مع والدته mom."
        },
        {
            id: "en3-426",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading",
            level: "متوسط",
            text: "What did Youssef see on his way?",
            options: [
                "A big museum",
                "A big train",
                "A big park",
                "A big library",
            ],
            answer: 1,
            explain: "من ص٤٧: مرّ يوسف بمحطة القطار ورأى قطارًا كبيرًا a big train."
        },
        {
            id: "en3-427",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading",
            level: "متوسط",
            text: "After lunch, where did Youssef go in «Youssef's Busy Day»?",
            options: [
                "To the museum",
                "To the library",
                "To the supermarket",
                "To the park",
            ],
            answer: 0,
            explain: "من ص٤٧: بعد الغداء ذهب يوسف إلى المتحف museum."
        },
        {
            id: "en3-428",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading",
            level: "سهل",
            text: "Where did Youssef go in the afternoon?",
            options: [
                "To the library",
                "To the museum",
                "To the train station",
                "To the park",
            ],
            answer: 3,
            explain: "من ص٤٧: في فترة بعد الظهر ذهب يوسف إلى الحديقة park."
        },
        {
            id: "en3-429",
            unit: "Unit 3: New Adventures",
            lesson: "Youssef's Busy Day",
            topic: "Reading",
            level: "سهل",
            text: "How was Youssef's day?",
            options: [
                "Boring",
                "Sad",
                "Busy",
                "Short",
            ],
            answer: 2,
            explain: "من ص٤٨: أسئلة الفهم في نهاية الدرس تقول إن يوم يوسف كان يومًا مزدحمًا busy."
        },
        {
            id: "en3-430",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Vocabulary",
            level: "سهل",
            text: "Which landmark is a very tall tower in Cairo?",
            options: [
                "The Alexandria Library",
                "The Cairo Tower",
                "The Pyramids of Giza",
                "The museum",
            ],
            answer: 1,
            explain: "من ص٥٠: عرّف الدرس المعالم الثلاثة، ومنها برج القاهرة Cairo Tower وهو برج طويل جدًا في القاهرة."
        },
        {
            id: "en3-431",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Vocabulary",
            level: "سهل",
            text: "You can read and borrow many books at ____.",
            options: [
                "the Alexandria Library",
                "the Cairo Tower",
                "the Pyramids of Giza",
                "the park",
            ],
            answer: 0,
            explain: "من ص٥٠: مكتبة الإسكندرية Alexandria Library هي المكان الذي تقرأ فيه الكتب."
        },
        {
            id: "en3-432",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Vocabulary",
            level: "سهل",
            text: "The ____ of Giza are very old and famous.",
            options: [
                "Towers",
                "Libraries",
                "Museums",
                "Pyramids",
            ],
            answer: 3,
            explain: "من ص٥٠: أهرامات الجيزة The Pyramids of Giza معلم قديم وشهير في مصر."
        },
        {
            id: "en3-433",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Grammar",
            level: "متوسط",
            text: "We visited the Pyramids of Giza ____.",
            options: [
                "tomorrow",
                "next week",
                "yesterday",
                "every day",
            ],
            answer: 2,
            explain: "من ص٥٠: تمرين ترتيب الجملة «We visited the Pyramids of Giza.» يستخدم الماضي مع yesterday."
        },
        {
            id: "en3-434",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Grammar",
            level: "متوسط",
            text: "Which sentence about the Alexandria Library is correct?",
            options: [
                "I books read at the Alexandria Library.",
                "I read books at the Alexandria Library.",
                "Read I books at the Alexandria Library.",
                "I at read books the Alexandria Library.",
            ],
            answer: 1,
            explain: "من ص٥٠: تمرين إعادة ترتيب الكلمات يعطي الجملة الصحيحة I read books at the Alexandria Library."
        },
        {
            id: "en3-435",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Grammar",
            level: "متوسط",
            text: "Which sentence about the Cairo Tower is correct?",
            options: [
                "They visited the Cairo Tower yesterday.",
                "They yesterday visited tower the Cairo.",
                "Visited they the Cairo Tower yesterday.",
                "They the Cairo Tower visited yesterday the.",
            ],
            answer: 0,
            explain: "من ص٥٠: الجملة الصحيحة في تمرين الترتيب هي They visited the Cairo Tower yesterday."
        },
        {
            id: "en3-436",
            unit: "Unit 3: New Adventures",
            lesson: "Egypt's Landmarks",
            topic: "Reading",
            level: "متوسط",
            text: "Which three landmarks does the lesson present?",
            options: [
                "The Eiffel Tower, the museum and the park",
                "The zoo, the library and the supermarket",
                "The train station, the museum and the park",
                "The Cairo Tower, the Alexandria Library and the Pyramids of Giza",
            ],
            answer: 3,
            explain: "من ص٥٠: عنوان الدرس Egypt's Landmarks ويعرض ثلاثة معالم هي برج القاهرة ومكتبة الإسكندرية وأهرامات الجيزة."
        },
        {
            id: "en3-437",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading",
            level: "سهل",
            text: "Who did Laila travel with?",
            options: [
                "Her teacher",
                "Her friend only",
                "Her family",
                "Her cousin only",
            ],
            answer: 2,
            explain: "من ص٥١: سافرت ليلى مع عائلتها family في رحلة العطلة."
        },
        {
            id: "en3-438",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading",
            level: "متوسط",
            text: "What did Laila do at the Cairo Tower?",
            options: [
                "She read books",
                "She took pictures",
                "She rode a camel",
                "She bought food",
            ],
            answer: 1,
            explain: "من ص٥١: في برج القاهرة أخذت ليلى صورًا took pictures."
        },
        {
            id: "en3-439",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading",
            level: "متوسط",
            text: "What did Laila see from the Cairo Tower?",
            options: [
                "The whole city",
                "The whole sea",
                "The whole school",
                "The whole zoo",
            ],
            answer: 0,
            explain: "من ص٥١: من برج القاهرة رأت ليلى المدينة كلها the whole city."
        },
        {
            id: "en3-440",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading",
            level: "متوسط",
            text: "What did Laila love at the Pyramids of Giza?",
            options: [
                "The books",
                "The towers",
                "The gardens",
                "The camels",
            ],
            answer: 3,
            explain: "من ص٥١: عند أهرامات الجيزة أحبت ليلى الجمال camels."
        },
        {
            id: "en3-441",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading",
            level: "متوسط",
            text: "Where did Laila read fun books?",
            options: [
                "At the Cairo Tower",
                "At the Pyramids of Giza",
                "At the Alexandria Library",
                "At her school",
            ],
            answer: 2,
            explain: "من ص٥١: في الإسكندرية قرأت ليلى كتبًا ممتعة في مكتبة الإسكندرية."
        },
        {
            id: "en3-442",
            unit: "Unit 3: New Adventures",
            lesson: "Laila's Holiday Adventure",
            topic: "Reading",
            level: "سهل",
            text: "How did Laila describe her holiday?",
            options: [
                "A boring holiday",
                "The best holiday ever",
                "A very short holiday",
                "A sad holiday",
            ],
            answer: 1,
            explain: "من ص٥١: قالت ليلى إنها كانت أفضل عطلة على الإطلاق the best holiday ever."
        },
        {
            id: "en3-443",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "Phonics",
            level: "متوسط",
            text: "Which of these words ends with a double consonant?",
            options: [
                "grass",
                "park",
                "book",
                "desk",
            ],
            answer: 0,
            explain: "من ص٤٩: قاعدة الدرس أن الكلمة القصيرة التي تنتهي بحرف f أو l أو s أو z تُضاعف، ومن أمثلة ss كلمة grass."
        },
        {
            id: "en3-444",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "Phonics",
            level: "متوسط",
            text: "Complete the word: be__",
            options: [
                "belll",
                "bel",
                "beel",
                "bell",
            ],
            answer: 3,
            explain: "من ص٤٩: تمرين الحروف الناقصة يعطي bell بمضاعفة حرف l."
        },
        {
            id: "en3-445",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "Phonics",
            level: "متوسط",
            text: "Complete the word: bu__",
            options: [
                "buz",
                "buzze",
                "buzz",
                "buzs",
            ],
            answer: 2,
            explain: "من ص٤٩: تمرين الحروف الناقصة يعطي buzz بمضاعفة حرف z."
        },
        {
            id: "en3-446",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "Phonics",
            level: "متوسط",
            text: "Complete the word: mi__",
            options: [
                "mis",
                "miss",
                "misse",
                "mizz",
            ],
            answer: 1,
            explain: "من ص٤٩: تمرين الحروف الناقصة يعطي miss بمضاعفة حرف s."
        },
        {
            id: "en3-447",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "Phonics",
            level: "متوسط",
            text: "Which word belongs with the zz group?",
            options: [
                "fuzz",
                "tell",
                "class",
                "cuff",
            ],
            answer: 0,
            explain: "من ص٤٩: تمرين التصنيف يضع buzz و fuzz في مجموعة zz."
        },
        {
            id: "en3-448",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: double consonant endings",
            topic: "Phonics",
            level: "متوسط",
            text: "Which word belongs with the ll group?",
            options: [
                "buzz",
                "less",
                "staff",
                "tell",
            ],
            answer: 3,
            explain: "من ص٤٩: تمرين التصنيف يضع tell و well في مجموعة ll."
        },
        {
            id: "en3-449",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: Digraph \"ck\" — ص٥٣",
            topic: "Phonics",
            level: "سهل",
            text: "Which two letters make the /k/ sound at the end of duck?",
            options: [
                "cc",
                "k",
                "ck",
                "c",
            ],
            answer: 2,
            explain: "من ص٥٣: عنوان الدرس Digraph ck = /k/ Sound، فالحرفان ck يُنطقان /k/ في نهاية الكلمة."
        },
        {
            id: "en3-450",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: Digraph \"ck\" — ص٥٣",
            topic: "Spelling",
            level: "متوسط",
            text: "Reorder the letters to make a word from the lesson: u c k d",
            options: [
                "sock",
                "duck",
                "back",
                "neck",
            ],
            answer: 1,
            explain: "من ص٥٣: إعادة ترتيب الحروف u c k d تعطي كلمة duck."
        },
        {
            id: "en3-451",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: Digraph \"ck\" — ص٥٣",
            topic: "Spelling",
            level: "متوسط",
            text: "Reorder the letters to make a word from the lesson: k o s c",
            options: [
                "sock",
                "duck",
                "truck",
                "back",
            ],
            answer: 0,
            explain: "من ص٥٣: إعادة ترتيب الحروف k o s c تعطي كلمة sock."
        },
        {
            id: "en3-452",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: Digraph \"ck\" — ص٥٣",
            topic: "Spelling",
            level: "متوسط",
            text: "Reorder the letters to make a word from the lesson: t k c u r",
            options: [
                "neck",
                "duck",
                "sock",
                "truck",
            ],
            answer: 3,
            explain: "من ص٥٣: إعادة ترتيب الحروف t k c u r تعطي كلمة truck."
        },
        {
            id: "en3-453",
            unit: "Unit 3: New Adventures",
            lesson: "Phonics: Digraph \"ck\" — ص٥٣",
            topic: "Phonics",
            level: "متوسط",
            text: "Which word does NOT have the digraph ck?",
            options: [
                "duck",
                "neck",
                "cat",
                "back",
            ],
            answer: 2,
            explain: "من ص٥٣: كلمات الدرس هي duck و sock و back و neck و truck، وكلمة cat تنتهي بحرف t وليس ck."
        },
        {
            id: "en3-454",
            unit: "Unit 3: New Adventures",
            lesson: "Punctuation Tips — ص٥٤",
            topic: "Punctuation",
            level: "سهل",
            text: "Every sentence begins with a ____ letter.",
            options: [
                "small",
                "capital",
                "silent",
                "double",
            ],
            answer: 1,
            explain: "من ص٥٤: قاعدة الدرس أن الجملة تبدأ دائمًا بحرف كبير capital letter."
        },
        {
            id: "en3-455",
            unit: "Unit 3: New Adventures",
            lesson: "Punctuation Tips — ص٥٤",
            topic: "Punctuation",
            level: "سهل",
            text: "What do we put at the end of a question?",
            options: [
                "A question mark",
                "A period",
                "A comma",
                "A capital letter",
            ],
            answer: 0,
            explain: "من ص٥٤: علامة الاستفهام question mark تُوضع في نهاية السؤال."
        },
        {
            id: "en3-456",
            unit: "Unit 3: New Adventures",
            lesson: "Punctuation Tips — ص٥٤",
            topic: "Punctuation",
            level: "سهل",
            text: "Which sentence is a question?",
            options: [
                "We went to the supermarket yesterday.",
                "I saw the Pyramids with my family.",
                "Cairo Tower is very tall.",
                "Do you like going to the amusement park?",
            ],
            answer: 3,
            explain: "من ص٥٤: تمرين إضافة علامة الترقيم يبين أن «Do you like going to the amusement park?» سؤال ينتهي بعلامة استفهام."
        },
        {
            id: "en3-457",
            unit: "Unit 3: New Adventures",
            lesson: "Punctuation Tips — ص٥٤",
            topic: "Punctuation",
            level: "متوسط",
            text: "Which sentence about the Pyramids is punctuated correctly?",
            options: [
                "I saw the Pyramids with my family?",
                "i saw the Pyramids with my family.",
                "I saw the Pyramids with my family.",
                "I saw the Pyramids with my family,",
            ],
            answer: 2,
            explain: "من ص٥٤: الجملة الخبرية تبدأ بحرف كبير وتنتهي بنقطة، كما في «I saw the Pyramids with my family.»"
        },
        {
            id: "en3-458",
            unit: "Unit 3: New Adventures",
            lesson: "Punctuation Tips — ص٥٤",
            topic: "Punctuation",
            level: "متوسط",
            text: "Which sentence about the shopping mall is punctuated correctly?",
            options: [
                "Is the shopping mall open today.",
                "Is the shopping mall open today?",
                "is the shopping mall open today?",
                "Is the shopping mall open today,",
            ],
            answer: 1,
            explain: "من ص٥٤: تمرين إعادة كتابة الجمل يبين أن السؤال يبدأ بحرف كبير وينتهي بعلامة استفهام."
        },
        {
            id: "en3-459",
            unit: "Unit 3: New Adventures",
            lesson: "Punctuation Tips — ص٥٤",
            topic: "Punctuation",
            level: "متوسط",
            text: "Which sentence needs a question mark at the end?",
            options: [
                "Where is the nearest hospital",
                "We went to the supermarket yesterday",
                "My house is next to the hospital",
                "Cairo Tower is very tall",
            ],
            answer: 0,
            explain: "من ص٥٤: جملة «Where is the nearest hospital» سؤال، لذلك تنتهي بعلامة استفهام."
        },
        {
            id: "en3-460",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Grammar",
            level: "سهل",
            text: "Which words tell you where something is found?",
            options: [
                "Punctuation marks",
                "Capital letters",
                "Past tense verbs",
                "Prepositions of place",
            ],
            answer: 3,
            explain: "من ص٥٥: درس Map It Out يعرّف حروف الجر Prepositions of Place بأنها كلمات تخبرك أين يوجد الشيء."
        },
        {
            id: "en3-461",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Grammar",
            level: "متوسط",
            text: "The toy car rolled ____ the couch.",
            options: [
                "on",
                "behind",
                "under",
                "between",
            ],
            answer: 2,
            explain: "من ص٥٦: نص القصة يقول إن السيارة تدحرجت تحت الأريكة rolled under the couch."
        },
        {
            id: "en3-462",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Grammar",
            level: "متوسط",
            text: "Samy looked ____ the curtain.",
            options: [
                "under",
                "behind",
                "in",
                "on",
            ],
            answer: 1,
            explain: "من ص٥٦: بحث سامي عن السيارة خلف الستارة behind the curtain."
        },
        {
            id: "en3-463",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Grammar",
            level: "متوسط",
            text: "He looked ____ the TV.",
            options: [
                "in front of",
                "between",
                "under",
                "in",
            ],
            answer: 0,
            explain: "من ص٥٦: بحث سامي أمام التلفاز in front of the TV."
        },
        {
            id: "en3-464",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Grammar",
            level: "متوسط",
            text: "Then he checked ____ the two chairs.",
            options: [
                "on",
                "under",
                "in front of",
                "between",
            ],
            answer: 3,
            explain: "من ص٥٦: بحث سامي بين الكرسيين between the two chairs."
        },
        {
            id: "en3-465",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Reading",
            level: "سهل",
            text: "Why couldn't Samy get the toy car out?",
            options: [
                "Because it was broken",
                "Because it was lost",
                "Because it was stuck",
                "Because it was new",
            ],
            answer: 2,
            explain: "من ص٥٦: وجد سامي السيارة لكنها كانت عالقة stuck، ولهذا لم يستطع إخراجها."
        },
        {
            id: "en3-466",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Reading",
            level: "سهل",
            text: "Who helped Samy?",
            options: [
                "His brother",
                "His sister",
                "His mother",
                "His friend",
            ],
            answer: 1,
            explain: "من ص٥٦: أخت سامي his sister جاءت لمساعدته."
        },
        {
            id: "en3-467",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Reading",
            level: "متوسط",
            text: "What did his sister use to pull the car out?",
            options: [
                "A stick",
                "A spoon",
                "A book",
                "A chair",
            ],
            answer: 0,
            explain: "من ص٥٦: استخدمت أخته عصا stick لتخرج السيارة من تحت الأريكة."
        },
        {
            id: "en3-468",
            unit: "Unit 3: New Adventures",
            lesson: "Samy and the Toy Car",
            topic: "Reading",
            level: "سهل",
            text: "Where did Samy put the toy car at the end?",
            options: [
                "Under the couch",
                "Between the chairs",
                "Behind the curtain",
                "On the table",
            ],
            answer: 3,
            explain: "من ص٥٦: في نهاية القصة وضع سامي السيارة على الطاولة on the table."
        },
        {
            id: "en3-469",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading",
            level: "سهل",
            text: "Where did the class go?",
            options: [
                "To the park",
                "To the museum",
                "To the zoo",
                "To the library",
            ],
            answer: 2,
            explain: "من ص٥٨: ذهب تلاميذ الصف الثالث في رحلة إلى حديقة الحيوان the zoo."
        },
        {
            id: "en3-470",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading",
            level: "سهل",
            text: "How did they go to the zoo?",
            options: [
                "By car",
                "By bus",
                "By train",
                "By plane",
            ],
            answer: 1,
            explain: "من ص٥٨: نص الرحلة يقول إنهم ذهبوا بالحافلة by bus."
        },
        {
            id: "en3-471",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading",
            level: "سهل",
            text: "What animals did they see?",
            options: [
                "Lions, monkeys and elephants",
                "Cats and dogs",
                "Fish and birds",
                "Camels and horses",
            ],
            answer: 0,
            explain: "من ص٥٨: رأوا في حديقة الحيوان lions و monkeys و elephants."
        },
        {
            id: "en3-472",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading",
            level: "متوسط",
            text: "How much was the ticket?",
            options: [
                "10 pounds",
                "50 pounds",
                "12 pounds",
                "20 pounds",
            ],
            answer: 3,
            explain: "من ص٥٨: كان سعر التذكرة ٢٠ pounds كما ورد في النص."
        },
        {
            id: "en3-473",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading",
            level: "سهل",
            text: "What did they eat for lunch?",
            options: [
                "Rice and fish",
                "Bread and eggs",
                "Sandwiches and chips",
                "Salad and fruit",
            ],
            answer: 2,
            explain: "من ص٥٨: في الغداء أكلوا السندوتشات والبطاطس sandwiches and chips."
        },
        {
            id: "en3-474",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading",
            level: "سهل",
            text: "What did they drink?",
            options: [
                "Milk and tea",
                "Juice and water",
                "Coffee and juice",
                "Water only",
            ],
            answer: 1,
            explain: "من ص٥٨: شربوا العصير والماء juice and water."
        },
        {
            id: "en3-475",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Reading",
            level: "متوسط",
            text: "When did the class go on the trip?",
            options: [
                "Last Monday",
                "Last Friday",
                "Last Sunday",
                "Yesterday",
            ],
            answer: 0,
            explain: "من ص٥٨: بدأت القصة بـ Last Monday، أي يوم الاثنين الماضي."
        },
        {
            id: "en3-476",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Grammar",
            level: "سهل",
            text: "We use the past simple to talk about something that ____.",
            options: [
                "will happen",
                "is happening now",
                "happens every day",
                "happened",
            ],
            answer: 3,
            explain: "من ص٦٠: قاعدة الدرس تقول إننا نستخدم الماضي البسيط للحديث عن شيء حدث happened."
        },
        {
            id: "en3-477",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Grammar",
            level: "سهل",
            text: "For most verbs, we add ____ to make the past simple.",
            options: [
                "-ing",
                "-s",
                "-ed",
                "-es",
            ],
            answer: 2,
            explain: "من ص٦٠: القاعدة أن معظم الأفعال نضيف لها ed لنكوّن الماضي البسيط."
        },
        {
            id: "en3-478",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Grammar",
            level: "متوسط",
            text: "The past simple of live is ____.",
            options: [
                "liveed",
                "lived",
                "livd",
                "lives",
            ],
            answer: 1,
            explain: "من ص٦٠: الفعل الذي ينتهي بحرف e نضيف له d فقط، فتصبح live هي lived."
        },
        {
            id: "en3-479",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Grammar",
            level: "متوسط",
            text: "We ____ our hands before eating.",
            options: [
                "cleaned",
                "clean",
                "cleaning",
                "cleans",
            ],
            answer: 0,
            explain: "من ص٦١: تمرين اختيار الفعل الصحيح يعطي cleaned في الماضي البسيط."
        },
        {
            id: "en3-480",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Grammar",
            level: "متوسط",
            text: "I ____ to school yesterday.",
            options: [
                "walk",
                "walking",
                "walks",
                "walked",
            ],
            answer: 3,
            explain: "من ص٦١: مع yesterday نستخدم الماضي البسيط، فالجملة الصحيحة هي I walked to school yesterday."
        },
        {
            id: "en3-481",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Grammar",
            level: "متوسط",
            text: "My grandma ____ a cake.",
            options: [
                "bakes",
                "bake",
                "baked",
                "baking",
            ],
            answer: 2,
            explain: "من ص٦١: تمرين الدرس يختار baked، لأن الفعل bake ينتهي بحرف e فنضيف d."
        },
        {
            id: "en3-482",
            unit: "Unit 3: New Adventures",
            lesson: "A Trip to the Zoo",
            topic: "Grammar",
            level: "متوسط",
            text: "My cousin ____ in Aswan two years ago.",
            options: [
                "lives",
                "lived",
                "living",
                "live",
            ],
            answer: 1,
            explain: "من ص٦١: عبارة two years ago تدل على الماضي، فالصواب lived."
        }
    ]
};
