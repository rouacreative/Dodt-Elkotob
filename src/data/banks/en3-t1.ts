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
        }
    ]
};
