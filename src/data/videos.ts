// فيديوهات الدروس: فيديو الدرس بيتعرض في أول صفحة الدرس قبل الأسئلة.
// المشغّل الأساسي هو درايف (iframe preview) جوه حاوية بنسبة الفيديو.
// src فاضل لو حبينا نستضيف عندنا بعدين — لو موجود بيتقدّم على درايف.
export type LessonVideo = {
    bankId: string;
    lessonKey: string;
    // رابط فيديو مستضاف عندنا — اختياري، لو موجود بيتقدّم على درايف
    src?: string;
    // معرّف درايف: المشغّل الأساسي دلوقتي (iframe preview)
    driveId?: string;
    // الفيديو رأسي (9:16) — كل فيديوهات المنصة الحالية 1080×1920
    portrait?: boolean;
    // صورة الغلاف (اختياري) عشان الموبايل ميفضلش يحمّل الفيديو كله
    poster?: string;
    title?: string;
};

// الربط: رقم الوحدة ورقم الدرس في اسم الفيديو ← نفس الترتيب في البنك.
// فروق الأسماء بين الفيديو واسم الدرس في البنك مسجّلة في docs/video-lesson-map.md.
export const LESSON_VIDEOS: LessonVideo[] = [
    { bankId: 'eng3p-t1', lessonKey: "Unit 6: Why Do We Like Stories?||Lesson 3: Elements of a Story - The Clever Fox", driveId: '1ex3S3gZ_sy_oHzEiVyUvEReXXMNtSGnu', portrait: true, title: "٦-٣ Elements of a Story" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 6: Why Do We Like Stories?||Language: Reported Speech", driveId: '1PkJ-tnlwNFkecfHjpFZlIXBOyhLhr4Sj', portrait: true, title: "٦-٢ The Story That Helped Me" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 6: Why Do We Like Stories?||Lesson 1: The Power of Stories", driveId: '13aVkglxxfk4uBtfp8PGSiKdOq35qsNPU', portrait: true, title: "٦-١ The Power of Stories" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 6: Try, Learn, and Improve - Writing a Review", driveId: '1N2YEt64yb3YwdRHj7lKA_XxzOZO5AqUI', portrait: true, title: "٥-٦ Try, Learn, and Improve" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 5: Let's Talk - Learning About Design Thinking", driveId: '1eE8deISMuQn8jF33nu-SFumkWXxbjd0u', portrait: true, title: "٥-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Story Time: The School Garden Project - Chapter Five", driveId: '1UzHHxtsis8g0gVjH4B_OU8hTfWpfGztk', portrait: true, title: "٥-٤ The School Garden Project" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 3: See through Their Eyes", driveId: '1YtH0f2SD6BJ4ZxWJoFWxUuSWD3cyc3PB', portrait: true, title: "٥-٣ See Through Their Eyes" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Language: Sequence Adverbs and Imperatives", driveId: '1xMd8y7LuwQTjWjIFxO3JhHsLBq30fsh9', portrait: true, title: "٥-٢ Dream It, Build It" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 5: Design Thinking||Lesson 1: Think Like a Designer", driveId: '1DcQU5rqrlQSbWzKsems8rdzmBHrreFKD', portrait: true, title: "٥-١ Think Like a Designer" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 6: Small Change - Writing a Blog Post", driveId: '10cIbiF0dIlS0O5FS9xREZpQi8bXSJfzz', portrait: true, title: "٤-٦ Small Change" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 5: Let's Talk - Talking About Screen Time", driveId: '19aNmdTeKpIJepYiLZZYfWMcxhV_TRMRx', portrait: true, title: "٤-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Story Time: The School Garden Project - Chapter Four", driveId: '1XN6lLXNPqtIGkTIk1Rh2TtZPQjSpdjyZ', portrait: true, title: "٤-٤ Chapter Four" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 3: Balancing Screen Time", driveId: '12WcjDeBmY78oB45Ec0PZo2ctvEGmM5LE', portrait: true, title: "٤-٣ Balancing Screen Time" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Language: Modal Verbs and Connectors", driveId: '1qTOq7Ag-Jvc2f1q1Ev96PsJ9o6KNk_Wy', portrait: true, title: "٤-٢ Egypt's Smart Future" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 4: Screen Time||Lesson 1: Screen Time", driveId: '1tlRFp6wdRgentKa1AWw5XXG6jSaeKLrW', portrait: true, title: "٤-١ Screen Time" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 6: Smart Robots - Writing an Email", driveId: '1uGi69wXvY6_XYnl2raf0u56v-I5_cRRB', portrait: true, title: "٣-٦ Smart Robots" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 5: Let's Talk - Talking About AI", driveId: '1xu2lHRZLjzvYxOgRI7FIP0obVxSQ25ID', portrait: true, title: "٣-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Story Time: The School Garden Project - Chapter Three", driveId: '15cs5oXWSP1m4TlfuOP4XiVUoQXDVUGLa', portrait: true, title: "٣-٤ Chapter Three" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 3: A Robot Teacher", driveId: '1Dkc4TZ4z6SrxzS1fjve9bemLWzu1RUok', portrait: true, title: "٣-٣ A Robot Teacher" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Language: Future Simple Passive", driveId: '1gCCYS2cHgiwhHLCxPGSafOPtILX77jiW', portrait: true, title: "٣-٢ AI Technology" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 3: Artificial Intelligence||Lesson 1: Artificial Intelligence", driveId: '1m0OLq1X-GvgB9bMh897R4MNXRkG3NeSf', portrait: true, title: "٣-١ Artificial Intelligence" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Writing: Staying Close", driveId: '1U0pdKkcv9Aei02dOTGtO5PKB4LlwlEUg', portrait: true, title: "٢-٦ Staying Close" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Speaking: Let's Talk - Proper Communication Skills", driveId: '1G3uKOI8RXRg9BKzUpdJTERHHs5iPhljc', portrait: true, title: "٢-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Story Time: The School Garden Project - Chapter Two", driveId: '1vDsIeDXjNAcbZ9kStTOYl0IiANtfzJfi', portrait: true, title: "٢-٤ Chapter Two" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Lesson 2: The Silent Dinner", driveId: '1WKggRSiPUQn5S0wgmhBXqlWKHcs6lviS', portrait: true, title: "٢-٣ The Silent Dinner" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Language: Third Conditional", driveId: '1dBrcZcQgMyPD9POMRGFNCwm7L-fzxoue', portrait: true, title: "٢-٢ Challenges and Solutions" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 2: Communication with Family and Friends||Lesson 1: Stay Connected", driveId: '1GhJhTpHfcH0VmrGcF3l7T0EYJ_aA54uE', portrait: true, title: "٢-١ Stay Connected" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Writing: This Is Me - Descriptive Paragraph", driveId: '1-nqDPCuihfD35RqycdJuYBnucF0apkac', portrait: true, title: "١-٥ Let's Talk" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Story Time: The School Garden Project - Chapter One", driveId: '1v1cqJd4z4mfS5dv2IK0_i2moiIc6hEy0', portrait: true, title: "١-٤ Story Time" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Lesson 3: The Mirror Moment", driveId: '1Yp7XusEsQF5qUPAb0eo0guuVjQZ99iZI', portrait: true, title: "١-٣ The Mirror Moment" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Language: Present Perfect", driveId: '1lXr0sZj5rI49nznD4pT_frgOkIc03OmF', portrait: true, title: "١-٢ Self-Discovery" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Lesson 1: Beyond My Looks", driveId: '1tfP8qegllTtKtOGBrPStjr0gfZK33wRg', portrait: true, title: "١-١ Beyond My Looks" },
    { bankId: 'eng3p-t1', lessonKey: "Unit 1: Personal Identity||Writing: This Is Me - Descriptive Paragraph", driveId: '1ObsM5tyqUUQCxLBmESgJhifJeVpMh3aM', portrait: true, title: "١-٦ This Is Me" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الرابعة: الإحصاء||٤-١ مقاييس التشتت", driveId: '1hay6A5QzmOvwPYdjHVircwZ3exVzveF8', portrait: true, title: "٤-١ مقاييس التشتت" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثالثة: الهندسة||٣-٧ معادلة الخط المستقيم", driveId: '1T8ZB6qzqUMDyo6EK_yZjo2xT8yhBS1FR', portrait: true, title: "٣-٧ معادلة الخط المستقيم" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثالثة: الهندسة||٣-٦ العلاقة بين ميلي المستقيمين المتوازيين والمتعامدين", driveId: '12JEha6Pe0SejW0sGTX5mI0e2qobRVWDU', portrait: true, title: "٣-٦ العلاقة بين ميلي المستقيمين المتوازيين والمتعامدين" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثالثة: الهندسة||٣-٥ النسب المثلثية لبعض الزوايا الخاصة", driveId: '1U9Bj5BmrsvPpb-s-LkZ40goL33eod5zS', portrait: true, title: "٣-٥ النسب المثلثية لبعض الزوايا الخاصة" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثالثة: الهندسة||٣-٤ النسب المثلثية للزاوية الحادة", driveId: '1ViWl7QhSAZr9dctPhZxZzMpB3A61PMWC', portrait: true, title: "٣-٤ النسب المثلثية للزاوية الحادة" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثالثة: الهندسة||٣-٣ التمدد", driveId: '1KX9lQkwPyipyym6sKvpkpYyJpSZcED4n', portrait: true, title: "٣-٣ التمدد" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثالثة: الهندسة||٣-٢ تشابه المثلثات", driveId: '1Dci_KoLANQnSdOnFxjUNbxcI3J-s3mkT', portrait: true, title: "٣-٢ تشابه المثلثات" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثالثة: الهندسة||٣-١ تشابه المضلعات", driveId: '1mvMWOuZyKuVAtEiuQjHi82jKBr2f0egZ', portrait: true, title: "٣-١ تشابه المضلعات" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثانية: الجبر||٢-٥ العمليات على الكسور الجبرية النسبية", driveId: '1Gjbm_jINkX4q7t1umi8-I0t2a0VRMYy3', portrait: true, title: "الرياضيات - ٣ إعدادي - الوحدة ٢ - الدرس ٥ - العمليات على الكسور الجبرية النسبية" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثانية: الجبر||٢-٤ المجال المشترك وتساوي دوال الكسور الجبرية النسبية", driveId: '1oRS-tkZXUiCGbgbg2021YzUNnpRZZKI9', portrait: true, title: "الرياضيات - ٣ إعدادي - الوحدة ٢ - الدرس ٤ - المجال المشترك وتساوي الدوال" },
    { bankId: 'math3p-t1', lessonKey: "الوحدة الثانية: الجبر||٢-٣ دوال الكسور الجبرية النسبية", driveId: '1Ho4uKkOXxrxMtP04apyB-QTwTP41TgW8', portrait: true, title: "الرياضيات - ٣ إعدادي - الوحدة ٢ - الدرس ٣ - دوال الكسور الجبرية النسبية" },
];

export const videoFor = (bankId: string, lessonKey: string | null | undefined): LessonVideo | undefined => {
    if (!lessonKey) return undefined;
    return LESSON_VIDEOS.filter((row) => row.bankId === bankId && row.lessonKey === lessonKey)[0];
};

// رابط العرض المدمج: مش تحميل، وبيشتغل جوه iframe على أي مقاس.
export const drivePreviewUrl = (driveId: string): string => `https://drive.google.com/file/d/${driveId}/preview`;

// رابط المشاهدة العادي (احتياطي لو المتصفح رفض التضمين).
export const driveViewUrl = (driveId: string): string => `https://drive.google.com/file/d/${driveId}/view`;

// رابط الملف المباشر من درايف: بيدعم Range (206) وcontent-type video/mp4،
// فبيشتغل في <video> عادي ونقدر نتحكم فيه (±١٠ ثانية، شريط تقدم).
export const driveStreamUrl = (driveId: string): string =>
    `https://drive.usercontent.google.com/download?id=${driveId}&export=download`;

// صورة مصغّرة للكارت (بتشتغل للملفات المتشاركة anyone-with-link).
export const driveThumbUrl = (driveId: string, width = 720): string =>
    `https://drive.google.com/thumbnail?id=${driveId}&sz=w${width}`;
