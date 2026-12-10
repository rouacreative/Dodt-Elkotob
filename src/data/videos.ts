// فيديوهات الدروس: فيديو الدرس على درايف، بيتعرض embed جوه صفحة الدرس قبل الأسئلة.
// الملف نفسه لازم يكون متشارك «أي شخص لديه الرابط — مشاهد»، وإلا درايف بيرفض العرض.
export type LessonVideo = {
    // البنك اللي الدرس بتاعه
    bankId: string;
    // مفتاح الدرس زي ما هو في البنك (unit||lesson)
    lessonKey: string;
    // معرّف الملف على درايف
    driveId: string;
    // عنوان بيتعرض فوق الفيديو (اختياري — لو مش موجود بنستخدم اسم الدرس)
    title?: string;
};

// المصدر: فولدر درايف «إنجليزي ٣ إعدادي — ترم أول» (١HrrJFVOozi09t1fFpPEodnQ7xbkEqV-U).
export const LESSON_VIDEOS: LessonVideo[] = [
    { bankId: 'eng3p-t1', lessonKey: "Unit 6: Why Do We Like Stories?||Lesson 3: Elements of a Story - The Clever Fox", driveId: '1ex3S3gZ_sy_oHzEiVyUvEReXXMNtSGnu', title: "٦-٣ Elements of a Story" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 6: Why Do We Like Stories?||Lesson 1: The Power of Stories", driveId: '13aVkglxxfk4uBtfp8PGSiKdOq35qsNPU', title: "٦-١ The Power of Stories" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 6: Try, Learn, and Improve - Writing a Review", driveId: '1N2YEt64yb3YwdRHj7lKA_XxzOZO5AqUI', title: "٥-٦ Try, Learn, and Improve" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 5: Let's Talk - Learning About Design Thinking", driveId: '1eE8deISMuQn8jF33nu-SFumkWXxbjd0u', title: "٥-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Story Time: The School Garden Project - Chapter Five", driveId: '1UzHHxtsis8g0gVjH4B_OU8hTfWpfGztk', title: "٥-٤ The School Garden Project" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 3: See through Their Eyes", driveId: '1YtH0f2SD6BJ4ZxWJoFWxUuSWD3cyc3PB', title: "٥-٣ See Through Their Eyes" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 1: Think Like a Designer", driveId: '1DcQU5rqrlQSbWzKsems8rdzmBHrreFKD', title: "٥-١ Think Like a Designer" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 6: Small Change - Writing a Blog Post", driveId: '10cIbiF0dIlS0O5FS9xREZpQi8bXSJfzz', title: "٤-٦ Small Change" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 5: Let's Talk - Talking About Screen Time", driveId: '19aNmdTeKpIJepYiLZZYfWMcxhV_TRMRx', title: "٤-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Story Time: The School Garden Project - Chapter Four", driveId: '1XN6lLXNPqtIGkTIk1Rh2TtZPQjSpdjyZ', title: "٤-٤ Chapter Four" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 3: Balancing Screen Time", driveId: '12WcjDeBmY78oB45Ec0PZo2ctvEGmM5LE', title: "٤-٣ Balancing Screen Time" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 1: Screen Time", driveId: '1tlRFp6wdRgentKa1AWw5XXG6jSaeKLrW', title: "٤-١ Screen Time" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 6: Smart Robots - Writing an Email", driveId: '1uGi69wXvY6_XYnl2raf0u56v-I5_cRRB', title: "٣-٦ Smart Robots" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 5: Let's Talk - Talking About AI", driveId: '1xu2lHRZLjzvYxOgRI7FIP0obVxSQ25ID', title: "٣-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Story Time: The School Garden Project - Chapter Three", driveId: '15cs5oXWSP1m4TlfuOP4XiVUoQXDVUGLa', title: "٣-٤ Chapter Three" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 3: A Robot Teacher", driveId: '1Dkc4TZ4z6SrxzS1fjve9bemLWzu1RUok', title: "٣-٣ A Robot Teacher" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 1: Artificial Intelligence", driveId: '1m0OLq1X-GvgB9bMh897R4MNXRkG3NeSf', title: "٣-١ Artificial Intelligence" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Writing: Staying Close", driveId: '1U0pdKkcv9Aei02dOTGtO5PKB4LlwlEUg', title: "٢-٦ Staying Close" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Speaking: Let's Talk - Proper Communication Skills", driveId: '1G3uKOI8RXRg9BKzUpdJTERHHs5iPhljc', title: "٢-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Story Time: The School Garden Project - Chapter Two", driveId: '1vDsIeDXjNAcbZ9kStTOYl0IiANtfzJfi', title: "٢-٤ Chapter Two" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Lesson 2: The Silent Dinner", driveId: '1WKggRSiPUQn5S0wgmhBXqlWKHcs6lviS', title: "٢-٣ The Silent Dinner" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Lesson 1: Stay Connected", driveId: '1GhJhTpHfcH0VmrGcF3l7T0EYJ_aA54uE', title: "٢-١ Stay Connected" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Writing: This Is Me - Descriptive Paragraph", driveId: '1ObsM5tyqUUQCxLBmESgJhifJeVpMh3aM', title: "١-٦ This Is Me" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Lesson 3: The Mirror Moment", driveId: '1Yp7XusEsQF5qUPAb0eo0guuVjQZ99iZI', title: "١-٣ The Mirror Moment" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Lesson 1: Beyond My Looks", driveId: '1tfP8qegllTtKtOGBrPStjr0gfZK33wRg', title: "١-١ Beyond My Looks" },
];

export const videoFor = (bankId: string, lessonKey: string | null | undefined): LessonVideo | undefined => {
    if (!lessonKey) return undefined;
    return LESSON_VIDEOS.filter((row) => row.bankId === bankId && row.lessonKey === lessonKey)[0];
};

// رابط العرض المدمج: مش تحميل، وبيشتغل جوه iframe على أي مقاس.
export const drivePreviewUrl = (driveId: string): string => `https://drive.google.com/file/d/${driveId}/preview`;
