// بيانات تجريبية للكورسات والمدرسين — مؤقتة، بتتشال لما المحتوى الحقيقي يدخل.
// مفيش أي تعديل على src/data: الكورس بيشاور على بنك موجود بالاسم، والدرس بيفتح
// صفحة المادة الحقيقية. أي حد يقرا الملف ده يعرف إنه demo.

export type DemoLesson = { title: string; minutes: number };
export type DemoUnit = { title: string; lessons: DemoLesson[] };

export type DemoCourse = {
    slug: string;
    title: string;
    teacherId: string;
    // المرحلة والصف والمادة بالاسم زي ما هي في المنهج، والربط بالـid وقت العرض.
    stageName: string;
    gradeName: string;
    subjectName: string;
    yearId: string;
    cover: string;
    description: string;
    // null = مجاني
    price: number | null;
    oldPrice?: number;
    units: DemoUnit[];
};

export type DemoTeacher = {
    id: string;
    name: string;
    photo: string;
    subject: string;
    stage: string;
    bio: string;
};

export const DEMO_TEACHERS: DemoTeacher[] = [
    {
        id: 'mahmoud',
        name: 'أ. محمود عبد الرحمن',
        photo: '/demo/teachers/mahmoud.svg',
        subject: 'اللغة العربية',
        stage: 'الثانوية العامة',
        bio: 'مدرّس لغة عربية للثانوية العامة من ٢٠١٤. بيبني الشرح على النصوص والقراءة، وبيقفل الدرس بأسئلة على نمط الامتحان.',
    },
    {
        id: 'sara',
        name: 'د. سارة الشريف',
        photo: '/demo/teachers/sara.svg',
        subject: 'الأحياء والكيمياء',
        stage: 'الثانوية العامة',
        bio: 'دكتورة في علوم الحياة، بتشرح الأحياء والكيمياء بالرسم والتجربة، وكل وحدة بتقفل بمراجعة قصيرة.',
    },
    {
        id: 'noha',
        name: 'أ. نهى سمير',
        photo: '/demo/teachers/noha.svg',
        subject: 'اللغة الإنجليزية',
        stage: 'الإعدادية',
        bio: 'مدرّسة إنجليزي للمرحلة الإعدادية، شغلها على القواعد والقطع، مع تدريب على أسئلة الاختيار من متعدد.',
    },
    {
        id: 'heba',
        name: 'أ. هبة منصور',
        photo: '/demo/teachers/heba.svg',
        subject: 'الرياضيات',
        stage: 'الابتدائية',
        bio: 'مدرّسة رياضيات للمرحلة الابتدائية، بتأسس الحساب والمسائل الكلامية خطوة بخطوة مع ولي الأمر.',
    },
];

export const DEMO_COURSES: DemoCourse[] = [
    {
        slug: 'arabic-sec3',
        title: 'اللغة العربية — الثانوية العامة',
        teacherId: 'mahmoud',
        stageName: 'المرحلة الثانوية',
        gradeName: 'الصف الثالث الثانوي',
        subjectName: 'اللغة العربية',
        yearId: 'sec-3',
        cover: '/demo/covers/arabic-sec3.svg',
        description: 'كورس كامل على منهج اللغة العربية للثانوية العامة: نصوص وقراءة ونحو وتعبير، وكل درس بيقفل بأسئلة على نمط الامتحان مع التصحيح والشرح.',
        price: 350,
        oldPrice: 500,
        units: [
            { title: 'الوحدة الأولى — النصوص', lessons: [
                { title: 'مقدمة في تحليل النص الأدبي', minutes: 22 },
                { title: 'نصوص العصر الجاهلي', minutes: 34 },
                { title: 'نصوص العصر الإسلامي', minutes: 31 },
            ] },
            { title: 'الوحدة الثانية — القراءة', lessons: [
                { title: 'القراءة المتحررة', minutes: 28 },
                { title: 'أسئلة الفهم والاستنتاج', minutes: 26 },
            ] },
            { title: 'الوحدة الثالثة — النحو', lessons: [
                { title: 'الممنوع من الصرف', minutes: 24 },
                { title: 'الأساليب النحوية', minutes: 30 },
                { title: 'تدريب شامل على النحو', minutes: 38 },
            ] },
        ],
    },
    {
        slug: 'biology-sec3',
        title: 'الأحياء — الثانوية العامة',
        teacherId: 'sara',
        stageName: 'المرحلة الثانوية',
        gradeName: 'الصف الثالث الثانوي',
        subjectName: 'الأحياء',
        yearId: 'sec-3',
        cover: '/demo/covers/biology-sec3.svg',
        description: 'الأحياء بالرسم والتجربة: الخلية والوراثة والتنوع، مع مراجعة قصيرة بعد كل وحدة وأسئلة على نمط الوزارة.',
        price: 300,
        units: [
            { title: 'الوحدة الأولى — الخلية', lessons: [
                { title: 'تركيب الخلية', minutes: 26 },
                { title: 'الانقسام الخلوي', minutes: 29 },
            ] },
            { title: 'الوحدة الثانية — الوراثة', lessons: [
                { title: 'قوانين مندل', minutes: 33 },
                { title: 'الوراثة الجزيئية', minutes: 35 },
                { title: 'تدريب على مسائل الوراثة', minutes: 40 },
            ] },
        ],
    },
    {
        slug: 'chemistry-sec3',
        title: 'الكيمياء — الثانوية العامة',
        teacherId: 'sara',
        stageName: 'المرحلة الثانوية',
        gradeName: 'الصف الثالث الثانوي',
        subjectName: 'الكيمياء',
        yearId: 'sec-3',
        cover: '/demo/covers/chemistry-sec3.svg',
        description: 'الكيمياء من المعادلة للتطبيق: الاتزان والكيمياء العضوية، وحل مسائل بالخطوات مع تصحيح فوري.',
        price: 300,
        units: [
            { title: 'الوحدة الأولى — الاتزان', lessons: [
                { title: 'الاتزان الكيميائي', minutes: 27 },
                { title: 'قاعدة لوشاتيليه', minutes: 25 },
            ] },
            { title: 'الوحدة الثانية — العضوية', lessons: [
                { title: 'الهيدروكربونات', minutes: 32 },
                { title: 'الكحولات والأحماض', minutes: 30 },
            ] },
        ],
    },
    {
        slug: 'english-prep3',
        title: 'English — الثالث الإعدادي',
        teacherId: 'noha',
        stageName: 'المرحلة الإعدادية',
        gradeName: 'الصف الثالث الإعدادي',
        subjectName: 'اللغة الإنجليزية',
        yearId: 'prep-3',
        cover: '/demo/covers/english-prep3.svg',
        description: 'قواعد وقطع وكتابة للثالث الإعدادي، مع تدريب على أسئلة الاختيار من متعدد في كل درس.',
        price: null,
        units: [
            { title: 'Unit 1 — Grammar', lessons: [
                { title: 'Present perfect', minutes: 18 },
                { title: 'Reported speech', minutes: 21 },
            ] },
            { title: 'Unit 2 — Reading', lessons: [
                { title: 'Comprehension passages', minutes: 24 },
                { title: 'Vocabulary in context', minutes: 19 },
            ] },
        ],
    },
    {
        slug: 'math-primary2',
        title: 'الرياضيات — الثاني الابتدائي',
        teacherId: 'heba',
        stageName: 'المرحلة الابتدائية',
        gradeName: 'الصف الثاني الابتدائي',
        subjectName: 'الرياضيات',
        yearId: 'primary-2',
        cover: '/demo/covers/math-primary2.svg',
        description: 'تأسيس الرياضيات للثاني الابتدائي: الجمع والطرح والقياس، بتمارين قصيرة كل درس.',
        price: null,
        units: [
            { title: 'الوحدة الأولى — الأعداد', lessons: [
                { title: 'العدّ حتى ١٠٠٠', minutes: 15 },
                { title: 'الجمع بدون حمل', minutes: 16 },
            ] },
            { title: 'الوحدة الثانية — القياس', lessons: [
                { title: 'الطول والوزن', minutes: 14 },
                { title: 'الوقت والساعة', minutes: 17 },
            ] },
        ],
    },
];

export const teacherById = (id: string) => DEMO_TEACHERS.filter((teacher) => teacher.id === id)[0];
export const courseBySlug = (slug: string) => DEMO_COURSES.filter((course) => course.slug === slug)[0];
export const coursesOfTeacher = (id: string) => DEMO_COURSES.filter((course) => course.teacherId === id);
export const lessonCount = (course: DemoCourse) => course.units.reduce((sum, unit) => sum + unit.lessons.length, 0);
export const minutesOf = (course: DemoCourse) =>
    course.units.reduce((sum, unit) => sum + unit.lessons.reduce((n, lesson) => n + lesson.minutes, 0), 0);
