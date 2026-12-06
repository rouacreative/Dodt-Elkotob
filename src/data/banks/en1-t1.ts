import type { Bank } from '../types';

export const bank: Bank = {
    id: "en1-t1",
    stage: "المرحلة الابتدائية",
    grade: "الصف الأول الابتدائي",
    subject: "اللغة الإنجليزية",
    term: "الترم الأول",
    unit: "Unit 1: Welcome to My School + Unit 2: The Garden of Colors and Shapes + Unit 3: I Love My Family + Unit 6: Animals Around Me",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الإنجليزية (الصف الأول الابتدائي) — الترم الأول. الصفحات: ص٨–ص٦٣ و ص٨٥ و ص٩٤ و ص١٠٤–١١٤ (حسب أرقام صفحات الكتاب؛ نص الكتاب مقروء جزئياً وتحققت من الأجزاء المذكورة فقط. الإزاحة صفر: رقم صفحة الملف = الصفحة المطبوعة، اتأكدت من التذييل بصور الصفحات (ملف ٩ بيطبع ٩، و١٥←١٥، و٣٢←٣٢، و١١٥←١١٥)، وكل أرقام الصفحات المذكورة هنا هي أرقام الملف نفسه. كلمات دروس الصوتيات اتأكدت من الكتاب: Tt (tomato، tiger، table، tree) ص١٥، Ii (in، ill، insect، ink) ص٢١، Ss (sun، star، snake، spoon، spider) ص٣١–٣٣، Aa (ant، axe، arrow، apple) ص٣٨، Nn (nurse، nail، nose، neck، net) ص٤٧، Pp (panda، pencil، parrot، pizza، potato) ص٤٩، Hh (hair، hat، hands، horse، house) ص٥٦، Dd (door، doll، dog، duck، drum) ص٥٨. الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: الوحدة الرابعة (جسمي وحواسي): صفحاتها صور بلا نص مقروء. | دروس الوحدتين الخامسة والسادسة غير المذكورة: صور بلا نص مقروء. | أسئلة التطابق وتتبع الحروف: تعتمد على الصور فلم تدخل.",
    questions: [
        {
            id: "en1-901",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 1: Greetings",
            topic: "Dialog",
            level: "سهل",
            text: "Maya says \"Hello!\" to Hana. What does Hana ask next?",
            options: [
                "How old are you?",
                "Where is the bag?",
                "Do you like apples?",
                "What's your name?"
            ],
            answer: 3,
            explain: "في الحوار تسأل هنا مايا: What's your name؟ فتجيب مايا: My name is Maya."
        },
        {
            id: "en1-902",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 1: Greetings",
            topic: "Dialog",
            level: "سهل",
            text: "Hana says \"I'm Hana! Nice to meet you, Maya!\" What does Maya answer?",
            options: [
                "This is my book.",
                "Goodbye, Hana!",
                "I can see a tree.",
                "Nice to meet you, too, Hana!"
            ],
            answer: 3,
            explain: "ترد مايا في الحوار بعبارة Nice to meet you, too, Hana! أي: وأنا سعيدة بلقائك أيضاً."
        },
        {
            id: "en1-903",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 1: Greetings",
            topic: "Greetings",
            level: "سهل",
            text: "Which word do we say when we leave a friend?",
            options: [
                "Hello",
                "Goodbye",
                "Chair",
                "Pencil"
            ],
            answer: 1,
            explain: "كلمة Goodbye نقولها عند الوداع، وفي الحوار تقولها مايا لهنا في النهاية."
        },
        {
            id: "en1-904",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 1: Greetings",
            topic: "Dialog",
            level: "سهل",
            text: "In the dialog, Hana says she wants to do something with Maya. What do they do?",
            options: [
                "They draw a tree",
                "They shake hands",
                "They sit down",
                "They stand up"
            ],
            answer: 1,
            explain: "في الحوار توافق هنا ويقومان بـ shake hands أي يتصافحان."
        },
        {
            id: "en1-905",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 2: Phonics",
            topic: "Phonics Tt",
            level: "سهل",
            text: "Which letter does the word \"tiger\" begin with?",
            options: [
                "Ss",
                "Tt",
                "Ii",
                "Mm"
            ],
            answer: 1,
            explain: "كلمة tiger تبدأ بحرف t، وهي من كلمات الكتاب مع tomato وtable وtree."
        },
        {
            id: "en1-906",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 2: Phonics",
            topic: "Phonics Tt",
            level: "سهل",
            text: "Which word begins with the letter Tt?",
            options: [
                "table",
                "sun",
                "apple",
                "ink"
            ],
            answer: 0,
            explain: "كلمة table تبدأ بحرف t كما في تدريب تتبع الحرف الأول في الكتاب."
        },
        {
            id: "en1-907",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 3: Around My Classroom",
            topic: "Classroom words",
            level: "سهل",
            text: "Which classroom word names a person?",
            options: [
                "desk",
                "book",
                "chair",
                "teacher"
            ],
            answer: 3,
            explain: "كلمة teacher معناها معلم، أما book وdesk وchair فهي أشياء داخل الفصل."
        },
        {
            id: "en1-908",
            unit: "Unit 1: Welcome to My School",
            lesson: "Lesson 4: Phonics",
            topic: "Phonics Ii",
            level: "سهل",
            text: "Which word begins with the letter Ii?",
            options: [
                "sun",
                "insect",
                "apple",
                "tiger"
            ],
            answer: 1,
            explain: "كلمة insect تبدأ بحرف i كما في الكتاب مع ink وin وill."
        },
        {
            id: "en1-909",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 1: In the Garden",
            topic: "Dialog",
            level: "سهل",
            text: "In the garden dialog, what color is the grass?",
            options: [
                "blue",
                "yellow",
                "green",
                "red"
            ],
            answer: 2,
            explain: "تقول مايا في الحوار: The grass is green. أي العشب أخضر."
        },
        {
            id: "en1-910",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 1: In the Garden",
            topic: "Dialog",
            level: "سهل",
            text: "In the dialog, what color is the flower?",
            options: [
                "red",
                "green",
                "yellow",
                "blue"
            ],
            answer: 0,
            explain: "في الحوار: Yes, the flower is red. أي الزهرة حمراء."
        },
        {
            id: "en1-911",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 1: In the Garden",
            topic: "Dialog",
            level: "سهل",
            text: "Where is the little bird in the dialog?",
            options: [
                "on the grass",
                "in the cage",
                "under the chair",
                "in the tree"
            ],
            answer: 3,
            explain: "تقول هنا: And I see a little bird in the tree! أي العصفور الصغير على الشجرة."
        },
        {
            id: "en1-912",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 1: In the Garden",
            topic: "Dialog",
            level: "سهل",
            text: "Where is the butterfly flying?",
            options: [
                "near the tree",
                "near the desk",
                "under the bag",
                "in the cage"
            ],
            answer: 0,
            explain: "تقول مايا: The butterfly is flying near the tree! أي الفراشة تطير قرب الشجرة."
        },
        {
            id: "en1-913",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 2: Phonics",
            topic: "Phonics Ss",
            level: "سهل",
            text: "Which word begins with the letter Ss?",
            options: [
                "sun",
                "tiger",
                "apple",
                "ink"
            ],
            answer: 0,
            explain: "كلمة sun تبدأ بحرف s وهي من كلمات درس Ss في الكتاب مع snake وspoon وspider."
        },
        {
            id: "en1-914",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 3: Shapes and Colors",
            topic: "Colors",
            level: "سهل",
            text: "Complete the sentence: The sun is ___.",
            options: [
                "yellow",
                "red",
                "green",
                "blue"
            ],
            answer: 0,
            explain: "الكتاب يقول: The sun is yellow. أي الشمس صفراء."
        },
        {
            id: "en1-915",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 3: Shapes and Colors",
            topic: "Colors",
            level: "سهل",
            text: "Complete the sentence: The sky is ___.",
            options: [
                "green",
                "yellow",
                "red",
                "blue"
            ],
            answer: 3,
            explain: "الكتاب يقول: The sky is blue. أي السماء زرقاء."
        },
        {
            id: "en1-916",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 3: Shapes and Colors",
            topic: "Shapes",
            level: "سهل",
            text: "How many sides does a triangle have?",
            options: [
                "3",
                "2",
                "4",
                "5"
            ],
            answer: 0,
            explain: "الكتاب يقول: The triangle has ٣ sides. أي للمثلث ثلاثة أضلاع."
        },
        {
            id: "en1-917",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 3: Shapes and Colors",
            topic: "Shapes",
            level: "سهل",
            text: "How many sides does a rectangle have?",
            options: [
                "2",
                "4",
                "3",
                "5"
            ],
            answer: 1,
            explain: "الكتاب يقول: The rectangle has ٤ sides. أي للمستطيل أربعة أضلاع."
        },
        {
            id: "en1-918",
            unit: "Unit 2: The Garden of Colors and Shapes",
            lesson: "Lesson 4: Phonics",
            topic: "Phonics Aa",
            level: "سهل",
            text: "Which word begins with the letter Aa?",
            options: [
                "nose",
                "arrow",
                "sun",
                "table"
            ],
            answer: 1,
            explain: "كلمة arrow تبدأ بحرف a، وهي من كلمات الكتاب مع ant وaxe وapple."
        },
        {
            id: "en1-919",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 1: Who's in My Family?",
            topic: "Family",
            level: "سهل",
            text: "Father and mother together are called ___.",
            options: [
                "parents",
                "brothers",
                "sisters",
                "grandfather"
            ],
            answer: 0,
            explain: "في الحوار تقول سارة: They are my parents. أي الأب والأم هما الوالدان."
        },
        {
            id: "en1-920",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 1: Who's in My Family?",
            topic: "Dialog",
            level: "سهل",
            text: "Sara says: \"I have ___ brother.\" How many brothers does Sara have?",
            options: [
                "3",
                "1",
                "4",
                "2"
            ],
            answer: 1,
            explain: "تقول سارة: I have ١ brother. أي لها أخ واحد."
        },
        {
            id: "en1-921",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 1: Who's in My Family?",
            topic: "Dialog",
            level: "سهل",
            text: "How many sisters does Maya have in the dialog?",
            options: [
                "2",
                "4",
                "1",
                "3"
            ],
            answer: 0,
            explain: "تقول مايا: I have ٢ sisters. أي لها أختان."
        },
        {
            id: "en1-922",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 2: Phonics",
            topic: "Phonics Nn Pp",
            level: "سهل",
            text: "Which word begins with the letter Nn?",
            options: [
                "pizza",
                "door",
                "hat",
                "nose"
            ],
            answer: 3,
            explain: "كلمة nose تبدأ بحرف n وهي من كلمات الكتاب مع nurse وnail وneck وnet."
        },
        {
            id: "en1-923",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 2: Phonics",
            topic: "Phonics Nn Pp",
            level: "سهل",
            text: "Which word begins with the letter Pp?",
            options: [
                "hat",
                "duck",
                "nose",
                "pizza"
            ],
            answer: 3,
            explain: "كلمة pizza تبدأ بحرف p وهي من كلمات الكتاب مع panda وpencil وparrot وpotato."
        },
        {
            id: "en1-924",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 3: Numbers From 1 to 5",
            topic: "Numbers",
            level: "سهل",
            text: "Aly counts: \"1, 2, 3. There are 3 books.\" How many books are there?",
            options: [
                "3",
                "4",
                "5",
                "1"
            ],
            answer: 0,
            explain: "قال علي في الحوار: There are ٣ books. أي ثلاثة كتب."
        },
        {
            id: "en1-925",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 3: Numbers From 1 to 5",
            topic: "Numbers",
            level: "سهل",
            text: "Aly counts the flowers: 1, 2, 3, 4. How many flowers are there?",
            options: [
                "4",
                "3",
                "5",
                "2"
            ],
            answer: 0,
            explain: "قال علي: There are ٤ flowers! أي أربع زهرات."
        },
        {
            id: "en1-926",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 3: Numbers From 1 to 5",
            topic: "Numbers",
            level: "سهل",
            text: "Omar says: \"I have 5 apples.\" How many apples does Omar have?",
            options: [
                "4",
                "1",
                "3",
                "5"
            ],
            answer: 3,
            explain: "قال عمر: I have ٥ apples. أي خمس تفاحات."
        },
        {
            id: "en1-927",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 4: Phonics",
            topic: "Phonics Hh Dd",
            level: "سهل",
            text: "Which word begins with the letter Hh?",
            options: [
                "horse",
                "dog",
                "pizza",
                "nose"
            ],
            answer: 0,
            explain: "كلمة horse تبدأ بحرف h وهي من كلمات الكتاب مع hair وhat وhands وhouse."
        },
        {
            id: "en1-928",
            unit: "Unit 3: I Love My Family",
            lesson: "Lesson 4: Phonics",
            topic: "Phonics Hh Dd",
            level: "سهل",
            text: "Which word begins with the letter Dd?",
            options: [
                "tiger",
                "apple",
                "duck",
                "horse"
            ],
            answer: 2,
            explain: "كلمة duck تبدأ بحرف d وهي من كلمات الكتاب مع door وdoll وdog وdrum."
        },
        {
            id: "en1-929",
            unit: "Unit 6: Animals Around Me",
            lesson: "Lesson 3: My Pets",
            topic: "Pets",
            level: "سهل",
            text: "Where is the cat? Choose the correct sentence.",
            options: [
                "The cat is in the cage.",
                "The cat is on the tree.",
                "The cat is on the couch.",
                "The cat is under the chair."
            ],
            answer: 3,
            explain: "الكتاب يقول: The cat is under the chair. أما الكلب فعلى الأريكة والعصفور في القفص."
        },
        {
            id: "en1-930",
            unit: "Unit 6: Animals Around Me",
            lesson: "Lesson 1: Welcome to the Jungle",
            topic: "Dialog",
            level: "سهل",
            text: "How many legs does a tiger have, as the dialog says?",
            options: [
                "3",
                "2",
                "6",
                "4"
            ],
            answer: 3,
            explain: "تقول ليلى: A tiger has ٤ legs. أي للنمر أربع أرجل."
        }
    ]
};
