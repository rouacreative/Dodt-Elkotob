import type { Bank } from '../types';

export const bank: Bank = {
    id: "eng3s-t1",
    stage: "المرحلة الثانوية",
    grade: "الصف الثالث الثانوي",
    subject: "اللغة الإنجليزية",
    term: "الترم الأول",
    unit: "Unit 1: Inside the World of Care",
    note: "أسئلة من إعداد دودة الكتب على كتاب اللغة الإنجليزية (الصف الثالث الثانوي) — الترم الأول. الصفحات: PDF 12-23 (Unit 1: Inside the World of Care). الإجابات والشروح من إعداد دودة الكتب وليست منشورة من الوزارة. أسئلة/دروس متخطّاة: Lesson 2 (Emergency Call) is a listening lesson with no printed script a student can read, so no questions were written on it | The writing and role-play tasks that ask for a free paragraph or an internet search have no single answer",
    questions: [
        {
            id: "eng3s-1",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Reading: A Day in the Life of a Hospital Nurse",
            level: "سهل",
            text: "What does Nurse Sarah do before her twelve-hour shift begins?",
            options: [
                "She checks the patients' charts",
                "She reviews the night shift updates",
                "She administers medication",
                "She has a strong cup of coffee and prepares herself mentally"
            ],
            answer: 3,
            explain: "النص يقول إنها تبدأ يومها بفنجان قهوة قوي قبل بدء الوردية، وتجهز نفسها ذهنيًا للتحديات."
        },
        {
            id: "eng3s-2",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Reading: A Day in the Life of a Hospital Nurse",
            level: "سهل",
            text: "What is Sarah's first task when she arrives at the hospital?",
            options: [
                "Checking patients' charts",
                "Documenting patients' progress",
                "Administering medication to her patients",
                "Assisting the doctors in an accident case"
            ],
            answer: 2,
            explain: "النص يذكر أن مهمتها الأولى هي إعطاء الدواء لمرضاها، وبعضهم ينتظر بقلق وبعضهم يستريح."
        },
        {
            id: "eng3s-3",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Reading: A Day in the Life of a Hospital Nurse",
            level: "متوسط",
            text: "What does the idiom \"spring into action\" mean in the text?",
            options: [
                "To ask for help from others",
                "To suddenly begin working or responding quickly",
                "To leave the place at once",
                "To move slowly and carefully"
            ],
            answer: 1,
            explain: "الكتاب يشرح هذا التعبير بأنه البدء في العمل أو الاستجابة بسرعة، ومثاله أن الفريق sprang into action عند وصول المصاب."
        },
        {
            id: "eng3s-4",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does the word \"shift\" mean as it is used in the text?",
            options: [
                "A set period of time that a person works",
                "A kind of medicine",
                "A sudden change of mood",
                "A sound made by machines"
            ],
            answer: 0,
            explain: "كلمة shift في النص تعني فترة عمل محددة، وخاصة في المستشفيات والمصانع."
        },
        {
            id: "eng3s-5",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does \"chaos\" mean in the text?",
            options: [
                "A short period of rest",
                "A regular beating of the heart",
                "A feeling of deep sadness",
                "A state of complete confusion and disorder"
            ],
            answer: 3,
            explain: "كلمة chaos تعني حالة من الارتباك والفوضى التامة، كما في وصف قسم الطوارئ المزدحم."
        },
        {
            id: "eng3s-6",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does \"rewarding\" mean in the text?",
            options: [
                "Very dangerous",
                "Very sad and upsetting",
                "Giving a feeling of satisfaction because you helped someone or achieved something good",
                "Extremely tiring"
            ],
            answer: 2,
            explain: "rewarding تعني أن العمل يمنح إحساسًا بالرضا لأنه أسهم في مساعدة الآخرين أو إنجاز شيء جيد."
        },
        {
            id: "eng3s-7",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does \"heartbreaking\" mean in the text?",
            options: [
                "Very easy",
                "Very sad or upsetting",
                "Very surprising",
                "Very exciting"
            ],
            answer: 1,
            explain: "heartbreaking تعني الشيء المحزن جدًا أو المؤلم نفسيًا."
        },
        {
            id: "eng3s-8",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does \"administer\" mean in the text?",
            options: [
                "To give medicine or treatment to someone",
                "To write down information",
                "To check a machine",
                "To clean a room"
            ],
            answer: 0,
            explain: "administer تعني إعطاء الدواء أو العلاج للمريض."
        },
        {
            id: "eng3s-9",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does \"buzz\" mean in the text?",
            options: [
                "A short break",
                "A single loud scream",
                "A kind of medicine",
                "The sound of many people talking or machines working"
            ],
            answer: 3,
            explain: "buzz تعني صوت كثير من الناس أو الآلات معًا، وهو ما يصف جو المستشفى المزدحم."
        },
        {
            id: "eng3s-10",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Reading: A Day in the Life of a Hospital Nurse",
            level: "صعب",
            text: "Why does Sarah call nursing a \"never-ending rollercoaster\"?",
            options: [
                "Because it needs no teamwork",
                "Because it is a very short job",
                "Because it is a situation or experience with many ups and downs and strong emotions",
                "Because it is always calm"
            ],
            answer: 2,
            explain: "rollercoaster في النص تعني موقفًا أو تجربة فيها صعود وهبوط وانفعالات كثيرة، بين لحظات محزنة وأخرى مجزية."
        },
        {
            id: "eng3s-11",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Reading: A Day in the Life of a Hospital Nurse",
            level: "سهل",
            text: "Which saying does Sarah often repeat when she depends on her colleagues?",
            options: [
                "\"Go the extra mile\"",
                "\"Teamwork makes the dream work\"",
                "\"No pain, no gain\"",
                "\"It rained cats and dogs\""
            ],
            answer: 1,
            explain: "النص يذكر أنها تقول دائمًا: Teamwork makes the dream work، اعتمادًا على دعم زملائها."
        },
        {
            id: "eng3s-12",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 1: My Day in the Hospital",
            topic: "Vocabulary",
            level: "متوسط",
            text: "What does \"kick off\" mean in the sentence \"Nurse Sarah kicks off her day with a strong cup of coffee\"?",
            options: [
                "To begin",
                "To postpone",
                "To refuse",
                "To end"
            ],
            answer: 0,
            explain: "kick off تعني يبدأ، ولذلك قيل إنها تبدأ يومها بفنجان قهوة."
        },
        {
            id: "eng3s-13",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Reading: Beyond the White Coat",
            level: "متوسط",
            text: "Why was the construction worker described as \"pale as a ghost\"?",
            options: [
                "Because he was feeling sleepy",
                "Because he had a broken arm",
                "Because he was afraid of the dark",
                "Because he had lost a lot of blood"
            ],
            answer: 3,
            explain: "الوصف pale as a ghost يعني شاحبًا جدًا، وفي النص كان ذلك بسبب نزيف يده الذي كان يحاول كتمه."
        },
        {
            id: "eng3s-14",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Reading: Beyond the White Coat",
            level: "متوسط",
            text: "What did the medical team do when the toddler who had swallowed a coin arrived?",
            options: [
                "They sent him to another hospital",
                "They gave him CPR",
                "They removed the coin using a flexible scope",
                "They gave him medicine and sent him home"
            ],
            answer: 2,
            explain: "النص يذكر أن الفريق تحرك بسرعة وأخرج العملة باستخدام منظار مرن، ثم فتح الطفل عينيه."
        },
        {
            id: "eng3s-15",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Reading: Beyond the White Coat",
            level: "متوسط",
            text: "How was Nurse Noura's behaviour during the emergencies?",
            options: [
                "Confused and panicked",
                "Calm and confident",
                "Sad and emotional",
                "Silent and withdrawn"
            ],
            answer: 1,
            explain: "النص يصف الممرضة نورا بأنها هادئة تحت الضغط وتعطي تعليمات واضحة وواثقة."
        },
        {
            id: "eng3s-16",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Reading: Beyond the White Coat",
            level: "سهل",
            text: "How did Dr. Basem feel at the end of the night?",
            options: [
                "Exhausted",
                "Indifferent to the staff",
                "Angry at the team",
                "Full of energy"
            ],
            answer: 0,
            explain: "النص يذكر أنه في نهاية الليل جلس الدكتور باسم مرهقًا بعد ليلة مليئة بالخوف والاستعجال والعمل الجماعي المنقذ للحياة."
        },
        {
            id: "eng3s-17",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Idioms",
            level: "سهل",
            text: "What does \"It rained cats and dogs\" mean?",
            options: [
                "It stopped raining",
                "It rained a little",
                "It snowed heavily",
                "It rained very heavily"
            ],
            answer: 3,
            explain: "الكتاب يشرح التعبير بأنه يعني مطرًا غزيرًا جدًا."
        },
        {
            id: "eng3s-18",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Idioms",
            level: "سهل",
            text: "What does \"soaked to the skin\" mean?",
            options: [
                "Slightly cold",
                "Very tired",
                "Completely wet from head to toe",
                "Badly injured"
            ],
            answer: 2,
            explain: "الكتاب يشرح التعبير بأنه ابتلال تام من الرأس إلى القدم."
        },
        {
            id: "eng3s-19",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Idioms",
            level: "متوسط",
            text: "What does \"jump into action\" mean?",
            options: [
                "To leave the place angrily",
                "To start doing something quickly and with energy",
                "To wait for instructions",
                "To jump over something"
            ],
            answer: 1,
            explain: "الكتاب يشرح التعبير بأنه البدء في العمل بسرعة ونشاط، كما فعل الفريق مع الطفل."
        },
        {
            id: "eng3s-20",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 4: Beyond the White Coat",
            topic: "Reading: Beyond the White Coat",
            level: "متوسط",
            text: "What does the story of the night in the emergency room show about teamwork?",
            options: [
                "That clear instructions and quick cooperation can save a patient's life",
                "That emergencies are impossible to handle",
                "That doctors can work alone without nurses",
                "That families should not come to hospital"
            ],
            answer: 0,
            explain: "القصة كلها تدور حول تعاون الفريق وتعليمات الممرضة الواضحة التي أنقذت الطفل، وهو ما يبرز أهمية العمل الجماعي في الطوارئ."
        },
        {
            id: "eng3s-21",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 3: Tired Hands, Caring Hearts (Present Perfect)",
            topic: "Grammar: Present Perfect",
            level: "سهل",
            text: "What is the active form of the Present Perfect Simple?",
            options: [
                "Have/Has + present participle",
                "Will + base form",
                "Was/Were + past participle",
                "Have/Has + past participle"
            ],
            answer: 3,
            explain: "الكتاب يذكر أن الصيغة المبنية للمعلوم من المضارع التام البسيط هي have/has مع التصريف الثالث للفعل."
        },
        {
            id: "eng3s-22",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 3: Tired Hands, Caring Hearts (Present Perfect)",
            topic: "Grammar: Present Perfect",
            level: "متوسط",
            text: "Which sentence is correct?",
            options: [
                "I'm really tired because I am studying all night",
                "I'm really tired because I have studied all night",
                "I'm really tired because I have been studying all night",
                "I'm really tired because I studied all night"
            ],
            answer: 2,
            explain: "الكتاب يصحح الجملة باستخدام المضارع التام المستمر، لأنه يريد التأكيد على استمرار الفعل وأثره الظاهر في الحاضر وهو التعب."
        },
        {
            id: "eng3s-23",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 3: Tired Hands, Caring Hearts (Present Perfect)",
            topic: "Grammar: Present Perfect",
            level: "متوسط",
            text: "Choose the correct passive form of \"Someone has stolen my bicycle\".",
            options: [
                "My bicycle was stolen",
                "My bicycle has been stolen",
                "My bicycle has stolen",
                "My bicycle is being stolen"
            ],
            answer: 1,
            explain: "المبني للمجهول من المضارع التام يكون: المفعول + have/has + been + التصريف الثالث، فتصبح الجملة My bicycle has been stolen."
        },
        {
            id: "eng3s-24",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 3: Tired Hands, Caring Hearts (Present Perfect)",
            topic: "Grammar: Present Perfect",
            level: "متوسط",
            text: "Choose the correct answer: \"How long ...... (you / learn) English?\"",
            options: [
                "have you been learning",
                "did you learn",
                "have you learned",
                "are you learning"
            ],
            answer: 0,
            explain: "السؤال عن مدة مستمرة حتى الآن يستخدم المضارع التام المستمر: have you been learning."
        },
        {
            id: "eng3s-25",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 3: Tired Hands, Caring Hearts (Present Perfect)",
            topic: "Grammar: Present Perfect",
            level: "صعب",
            text: "Choose the correct answer: \"Some nurses ...... the same patients for weeks.\"",
            options: [
                "support",
                "supported",
                "will support",
                "have been supporting"
            ],
            answer: 3,
            explain: "الزمن هنا مضارع تام مستمر للدلالة على فعل بدأ في الماضي ويستمر، مع ذكر المدة for weeks."
        },
        {
            id: "eng3s-26",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 5: My Blog Post",
            topic: "Writing: Blog Post",
            level: "سهل",
            text: "Which of these is NOT one of the main parts of a good blog post?",
            options: [
                "An introduction",
                "A conclusion",
                "A list of references at the end",
                "A catchy title"
            ],
            answer: 2,
            explain: "الكتاب يذكر أن أجزاء التدوينة الجيدة: عنوان جاذب، ومقدمة، وجسم رئيسي، وخاتمة، وليس قائمة مراجع."
        },
        {
            id: "eng3s-27",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 5: My Blog Post",
            topic: "Writing: Blog Post",
            level: "متوسط",
            text: "What is the purpose of the catchy title of a blog post?",
            options: [
                "To give the writer's full name",
                "To make people want to click and read",
                "To summarize all the details",
                "To list the main grammar rules"
            ],
            answer: 1,
            explain: "الكتاب يذكر أن العنوان الجاذب هدفه أن يجعل الناس يرغبون في الضغط على التدوينة وقراءتها."
        },
        {
            id: "eng3s-28",
            unit: "Unit 1: Inside the World of Care",
            lesson: "Lesson 5: My Blog Post",
            topic: "Writing: Blog Post",
            level: "متوسط",
            text: "In the blog post \"My Unwelcome Visitor\", what was the writer's illness?",
            options: [
                "A severe viral cold",
                "A throat injury",
                "A broken leg",
                "A stomach infection"
            ],
            answer: 0,
            explain: "التدوينة تحكي عن نزلة برد فيروسية شديدة، وصفها الكاتب بأنها الزائر غير المرغوب فيه."
        }
    ]
};
