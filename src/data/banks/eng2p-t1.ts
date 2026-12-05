import type { Bank } from '../types';

export const bank: Bank = {
    id: "eng2p-t1",
    stage: "المرحلة الإعدادية",
    grade: "الصف الثاني الإعدادي",
    subject: "اللغة الإنجليزية",
    term: "الترم الأول",
    unit: "Unit 1: Gen Alpha",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الإنجليزية (الصف الثاني الإعدادي) — الترم الأول. الصفحات: PDF ١٤–٢٧ (الوحدة الأولى: Gen Alpha)، الكتاب صور بلا طبقة نص فقرأت الصفحات بالتعرف الضوئي. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: درس الاستماع (Listening: Gen Alpha's Digital Life) مالهوش نص مطبوع في الكتاب لأن التسجيل على رمز QR، فمافيش أسئلة عليه | ص١٧ تدريب الاستماع مبني على تسجيل صوتي على رمز QR غير مطبوع في الكتاب، فاعتمدت على أهداف الدرس المطبوعة وعلى عبارات الصح والخطأ والفراغات الموجودة في الصفحة | أسئلة التحدث وكتابة المدونة مفتوحة ولا إجابة واحدة عليها، فوضعت أسئلة اختيار من متعدد في القواعد والمفردات المرتبطة بها فقط | لم أضع أسئلة على سنوات ميلاد الجيلين لأن الأرقام اللاتينية ممنوعة في الملف | ص٢٧ صفحة تقييم ذاتي وتكرار للأهداف، لا تحتوي محتوى جديدًا",
    questions: [
        {
            id: "eng2p-101",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: Meet Gen Alpha",
            topic: "digital natives",
            level: "سهل",
            text: "According to the text, why are Gen Alpha called digital natives?",
            options: [
                "Because they were born before the internet",
                "Because they only watch television",
                "Because they never use social media",
                "Because they learn to use technology before they can read"
            ],
            answer: 3,
            explain: "النص بيقول إنهم بيتعلموا يستخدموا التكنولوجيا قبل ما يعرفوا يقرأوا، وعشان كده سموهم digital natives."
        },
        {
            id: "eng2p-102",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: Meet Gen Alpha",
            topic: "social media use",
            level: "سهل",
            text: "Why do many Gen Alpha children use social media, according to the text?",
            options: [
                "To stop using technology",
                "To sell their old toys online",
                "To learn about the world and to connect with others",
                "To avoid talking to their families"
            ],
            answer: 2,
            explain: "الفقرة بتقول إنهم بيستخدموا السوشيال ميديا عشان يتعلموا عن العالم ويتواصلوا مع غيرهم."
        },
        {
            id: "eng2p-103",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: Meet Gen Alpha",
            topic: "emojis and memes",
            level: "متوسط",
            text: "Why do Gen Alpha sometimes send emojis instead of words?",
            options: [
                "Because emojis are the only thing on the internet",
                "Because they like showing emotions in a creative, fun way",
                "Because their teachers ask them to",
                "Because they cannot write words"
            ],
            answer: 1,
            explain: "الكتاب بيقول إنهم بيحبوا يعبروا عن مشاعرهم بطريقة مبتكرة ومسلية، فبيستخدموا الإيموجي."
        },
        {
            id: "eng2p-104",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: Meet Gen Alpha",
            topic: "parents and screen time",
            level: "متوسط",
            text: "What are many parents doing right now, according to the text?",
            options: [
                "Limiting screen time and encouraging useful digital skills",
                "Buying more tablets for their children",
                "Stopping their children from using technology completely",
                "Ignoring what their children do online"
            ],
            answer: 0,
            explain: "النص بيقول إن الأهل بيحاولوا يقللوا وقت الشاشة وفي نفس الوقت يشجعوا المهارات الرقمية المفيدة."
        },
        {
            id: "eng2p-105",
            unit: "Unit 1: Gen Alpha",
            lesson: "Language in Use: Present Continuous",
            topic: "present continuous form",
            level: "سهل",
            text: "Look! The birds ___ in the sky.",
            options: [
                "flew",
                "fly",
                "is flying",
                "are flying"
            ],
            answer: 3,
            explain: "المضارع المستمر بيتكون من am أو is أو are مع الفعل مضاف له ing، ومع birds بنستخدم are flying."
        },
        {
            id: "eng2p-106",
            unit: "Unit 1: Gen Alpha",
            lesson: "Language in Use: Present Continuous",
            topic: "present continuous uses",
            level: "متوسط",
            text: "We use the present continuous to talk about ___.",
            options: [
                "things that will never happen",
                "habits that never change",
                "actions happening right now, temporary actions and future arrangements",
                "actions that finished in the past"
            ],
            answer: 2,
            explain: "المضارع المستمر بنستخدمه للحاجات اللي بتحصل دلوقتي، والحاجات المؤقتة، والترتيبات المستقبلية."
        },
        {
            id: "eng2p-107",
            unit: "Unit 1: Gen Alpha",
            lesson: "Language in Use: Present Continuous",
            topic: "present continuous: temporary action",
            level: "متوسط",
            text: "Nader ___ to help his classmates today.",
            options: [
                "volunteer",
                "is volunteering",
                "are volunteering",
                "volunteers"
            ],
            answer: 1,
            explain: "كلمة today بتدل على حاجة مؤقتة، فنستخدم المضارع المستمر is volunteering."
        },
        {
            id: "eng2p-108",
            unit: "Unit 1: Gen Alpha",
            lesson: "Language in Use: Present Continuous",
            topic: "correcting mistakes",
            level: "متوسط",
            text: "Which sentence is correct?",
            options: [
                "Listen! The children are singing in their room.",
                "Listen! The children are sing in their room.",
                "Listen! The children singing in their room.",
                "Listen! The children is singing in their room."
            ],
            answer: 0,
            explain: "بعد are لازم الفعل ياخد ing، والفاعل children جمع فنستخدم are singing."
        },
        {
            id: "eng2p-109",
            unit: "Unit 1: Gen Alpha",
            lesson: "Language in Use: Present Continuous",
            topic: "future arrangement",
            level: "صعب",
            text: "Which sentence expresses a future arrangement?",
            options: [
                "The ship is sail on Monday next week.",
                "The ship sails every Monday.",
                "The ship sailed last Monday.",
                "The ship is sailing on Monday next week."
            ],
            answer: 3,
            explain: "المضارع المستمر مع تعبير زمني مستقبلي بيعبر عن ترتيب مؤكد، زي is sailing on Monday."
        },
        {
            id: "eng2p-110",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: The Digital Bridge",
            topic: "main idea",
            level: "متوسط",
            text: "What is the passage about Gen Z and Gen Alpha mostly about?",
            options: [
                "Travelling to different countries",
                "How to build a bridge over a river",
                "Digital trends that connect the two generations",
                "Why older people hate technology"
            ],
            answer: 2,
            explain: "الفقرة كلها بتتكلم عن الترندات الرقمية اللي بتقرب بين جيل Z وجيل ألفا."
        },
        {
            id: "eng2p-111",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: The Digital Bridge",
            topic: "shared activities",
            level: "سهل",
            text: "What do Gen Z and Gen Alpha both enjoy?",
            options: [
                "Reading newspapers",
                "Using digital devices and apps",
                "Riding bikes all day",
                "Playing only board games"
            ],
            answer: 1,
            explain: "النص بيقول إن الجيلين بيستخدموا الموبايلات والتابلت والكمبيوتر كل يوم."
        },
        {
            id: "eng2p-112",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: The Digital Bridge",
            topic: "shared values",
            level: "متوسط",
            text: "What do these two generations care about?",
            options: [
                "The environment and fairness",
                "Pets and animals only",
                "Nothing at all",
                "Only video games"
            ],
            answer: 0,
            explain: "الفقرة ذكرت إنهم بيهتموا بالبيئة واللطف والعدل بين الناس."
        },
        {
            id: "eng2p-113",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: The Digital Bridge",
            topic: "vocabulary: in common",
            level: "متوسط",
            text: "In the text, the phrase in common means ___.",
            options: [
                "being completely different",
                "living in distant places",
                "living in the same house",
                "having similar ideas or interests"
            ],
            answer: 3,
            explain: "in common معناها إن عندهم حاجات متشابهة أو اهتمامات مشتركة."
        },
        {
            id: "eng2p-114",
            unit: "Unit 1: Gen Alpha",
            lesson: "Reading: The Digital Bridge",
            topic: "vocabulary: far apart",
            level: "سهل",
            text: "The phrase far apart means ___.",
            options: [
                "joining two things together",
                "having the same ideas",
                "being in distant places",
                "being very close to each other"
            ],
            answer: 2,
            explain: "far apart معناها إنهم بعيد عن بعض في المكان."
        },
        {
            id: "eng2p-115",
            unit: "Unit 1: Gen Alpha",
            lesson: "Story Time: The Little Inventor",
            topic: "story: characters",
            level: "سهل",
            text: "Why did the other children call Amal strange?",
            options: [
                "Because she was lazy at school",
                "Because she loved building things and her room was full of old toys and machines",
                "Because she copied other children's work",
                "Because she never talked to anyone"
            ],
            answer: 1,
            explain: "الأطفال حسوها غريبة لأنها كانت بتحب تعمل حاجات وأوضتها مليانة ألعاب قديمة وأسلاك وماكينات صغيرة."
        },
        {
            id: "eng2p-116",
            unit: "Unit 1: Gen Alpha",
            lesson: "Story Time: The Little Inventor",
            topic: "story: parents' advice",
            level: "متوسط",
            text: "What did Amal's parents always tell her?",
            options: [
                "Your identity is what makes you special, so never be afraid to express who you are",
                "You should hide your ideas from everyone",
                "You should stop building things",
                "You must be exactly like the other children"
            ],
            answer: 0,
            explain: "أهلها كانوا بيقولوا لها إن هويتها هي اللي بتميزها، ومتخافيش تعبري عن نفسك."
        },
        {
            id: "eng2p-117",
            unit: "Unit 1: Gen Alpha",
            lesson: "Story Time: The Little Inventor",
            topic: "story: the project",
            level: "سهل",
            text: "What did Amal decide to build for the Creative Fair?",
            options: [
                "A big kite",
                "A paper boat",
                "A wooden car",
                "A talking robot"
            ],
            answer: 3,
            explain: "أمل قررت تعمل روبوت بيتكلم تعرضه في المعرض الإبداعي."
        },
        {
            id: "eng2p-118",
            unit: "Unit 1: Gen Alpha",
            lesson: "Story Time: The Little Inventor",
            topic: "story: online safety",
            level: "متوسط",
            text: "How did Amal use the internet safely while looking for ideas?",
            options: [
                "She shared her address with her friends online",
                "She downloaded everything she found",
                "She asked for permission before downloading anything and never shared her personal information",
                "She gave her password to a stranger"
            ],
            answer: 2,
            explain: "القصة بتقول إنها استأذنت قبل ما تنزل أي حاجة، ومشاركتش معلوماتها الشخصية."
        },
        {
            id: "eng2p-119",
            unit: "Unit 1: Gen Alpha",
            lesson: "Story Time: The Little Inventor",
            topic: "vocabulary: encouraged",
            level: "متوسط",
            text: "In the story, the word encouraged means ___.",
            options: [
                "punished someone",
                "gave someone support and confidence",
                "laughed at someone",
                "warned someone about danger"
            ],
            answer: 1,
            explain: "encouraged معناها شجعت، يعني أدت حد دعم وثقة عشان يكمل."
        },
        {
            id: "eng2p-120",
            unit: "Unit 1: Gen Alpha",
            lesson: "Let's Talk: Finding Balance",
            topic: "dialogue: details",
            level: "سهل",
            text: "What does Saja use her smartphone for?",
            options: [
                "Doing her homework, researching, chatting and watching short videos",
                "Taking photos of her teachers",
                "Only playing games all day",
                "Shopping online all night"
            ],
            answer: 0,
            explain: "سجى قالت إنها بتستخدم الموبايل في الواجب والبحث والشات ومشاهدة فيديوهات قصيرة."
        },
        {
            id: "eng2p-121",
            unit: "Unit 1: Gen Alpha",
            lesson: "Let's Talk: Finding Balance",
            topic: "dialogue: balance",
            level: "متوسط",
            text: "What does Saja do to balance her screen time?",
            options: [
                "She uses her phone while she is eating",
                "She keeps her phone next to her bed all night",
                "She never uses her phone at all",
                "She puts her phone away during meals and limits screen time before bed"
            ],
            answer: 3,
            explain: "سجى بتبعد الموبايل وقت الأكل وبتقلل وقت الشاشة قبل النوم عشان توازن حياتها."
        },
        {
            id: "eng2p-122",
            unit: "Unit 1: Gen Alpha",
            lesson: "Let's Talk: Finding Balance",
            topic: "dialogue: advice",
            level: "متوسط",
            text: "What is Saja's advice to other students?",
            options: [
                "Screen time is never a problem",
                "You should stop using the internet completely",
                "It is okay to enjoy your screen, but do not let it control you",
                "You should use your phone all day"
            ],
            answer: 2,
            explain: "نصيحتها كانت إنه عادي تستمتع بالشاشة بس متسيبهاش تتحكم فيك."
        },
        {
            id: "eng2p-123",
            unit: "Unit 1: Gen Alpha",
            lesson: "Role-Play and Target Vocabulary",
            topic: "polite disagreement",
            level: "سهل",
            text: "Which phrase shows polite disagreement?",
            options: [
                "You are completely wrong.",
                "That's true, but in my opinion...",
                "I do not want to talk to you.",
                "That is a silly idea."
            ],
            answer: 1,
            explain: "عبارة That's true, but in my opinion بتوافق جزء بعدين تعرض رأي مختلف بأدب."
        },
        {
            id: "eng2p-124",
            unit: "Unit 1: Gen Alpha",
            lesson: "Role-Play and Target Vocabulary",
            topic: "vocabulary: digital habits",
            level: "متوسط",
            text: "The expression digital habits means ___.",
            options: [
                "the things you usually do online",
                "the friends you meet in person",
                "the number of phones in your house",
                "the games you play at school"
            ],
            answer: 0,
            explain: "digital habits هي العادات اللي بنعملها على الإنترنت بشكل متكرر."
        },
        {
            id: "eng2p-125",
            unit: "Unit 1: Gen Alpha",
            lesson: "Role-Play and Target Vocabulary",
            topic: "vocabulary: trends",
            level: "متوسط",
            text: "The word trends in the unit means ___.",
            options: [
                "old stories that nobody reads",
                "school lessons about history",
                "private messages between two friends",
                "popular new ideas or styles that spread quickly"
            ],
            answer: 3,
            explain: "trends هي الأفكار أو الموضة الجديدة اللي بتنتشر بسرعة بين الناس."
        },
        {
            id: "eng2p-126",
            unit: "Unit 1: Gen Alpha",
            lesson: "Writing: Expressing Identity Online",
            topic: "writing: tense",
            level: "متوسط",
            text: "In a blog about A Day in the Life of a Gen Alpha Teen, which tense should you use most?",
            options: [
                "The future perfect for plans",
                "The present perfect for experiences",
                "The present continuous for actions happening now and arranged future",
                "The past simple for finished actions"
            ],
            answer: 2,
            explain: "المطلوب في الكتابة وصف يوم، فبنستخدم المضارع المستمر للحاجات اللي بتحصل دلوقتي والمرتبة للمستقبل."
        },
        {
            id: "eng2p-127",
            unit: "Unit 1: Gen Alpha",
            lesson: "Writing: Expressing Identity Online",
            topic: "writing: target vocabulary",
            level: "سهل",
            text: "Which group of words belongs to the target vocabulary of the unit?",
            options: [
                "train, airport, ticket, luggage",
                "trends, emojis, screen time, balance",
                "kitchen, spoon, oven, plate",
                "doctor, nurse, hospital, medicine"
            ],
            answer: 1,
            explain: "مفردات الوحدة كلها عن الحياة الرقمية زي trends وemojis وscreen time وbalance."
        }
    ]
};
