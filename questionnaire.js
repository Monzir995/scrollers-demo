/* Scrollers questionnaire flow (onboarding).
   Runs full-screen before the 5 main tabs (Dashboard / Analytics / Apps / Plan / Profile).
   While active, body.flow-open hides the bottom tabbar.
   Finishing (or clicking "Start the app" on the summary) reveals the tabs and opens Dashboard.

   Source: 03 - Questionnaire & Survey/Questionnaire.docx + Questionnaire.drawio.png
   The 3 matrix questions embedded as images in Questionnaire.docx were verified against
   word/media/image1.png and image2.png:
   - Q14/15: phone-interference statements, 6-point agree scale (SD -> SA)
   - Q15/16: WHO-5 wellbeing items, 0-5 scale (standard wording)
   - Q16/17: phone impact on sleep / focus and productivity / mood, 5-point scale
   Answers are stored under the English option strings (used for branching + persona).
   Display text is translated with qt() / ql() when the app language is Arabic.

   Branching on Q2 (matches Questionnaire.drawio.png):
   - Study        -> study branch (4 questions) -> shared tail
   - Work         -> work branch (4 questions)  -> shared tail
   - Work & Study -> combined branch (5 questions) -> shared tail
   - Other        -> skips work/study branches -> shared tail directly
*/

const QFLOW_OPTS = {
  age: ["0-17", "18-24", "25-34", "35-49", "50+"],
  act: ["Work", "Study", "Work & Study", "Other"],

  // Study branch
  studyMain: ["School (secondary)", "Engineering / sciences / IT", "Medicine / health", "Business / law / social sciences", "Humanities / arts", "Other"],
  studyDeliv: ["In person", "Online", "Mixed"],
  studyInterrupt: ["Never", "Rarely", "Sometimes", "Often", "Constantly"],
  studyApps: [
    "Learning platform (Moodle, Blackboard, Classroom)",
    "Lecture videos / YouTube",
    "Group chats",
    "Notes, docs, reading",
    "AI Tools",
    "None on my phone",
    "Other",
  ],

  // Work branch
  workKind: ["Office / desk based", "Remote / hybrid", "On my feet / field work", "Shift-based (healthcare, retail, hospitality)", "Self-employed / freelance", "Other"],
  workHours: ["Less than 4", "4-6", "6-8", "8-10", "More than 10"],
  workPhoneNeed: ["Not at all", "Sometimes (calls, a few messages)", "It is a core work tool", "I am on call / must be reachable"],
  workDay: ["Early (about 7am to 3pm)", "Standard (about 9am to 5pm)", "Late (starts after 11am)", "Long days (10+ hours)", "It varies"],

  // Work & Study combined branch
  phoneHours: ["Less than 2", "2-4", "4-6", "6-8", "More than 8"],
  distract: ["Never", "Rarely", "Sometimes", "Often", "Constantly"],
  appsUse: [
    "Learning platform (Moodle, Blackboard, Classroom)",
    "Lecture videos / YouTube",
    "Work or study chat (Teams, Slack, WhatsApp groups)",
    "Notes, docs, reading",
    "Email",
    "Job-specific apps",
    "Calls",
    "AI Tools",
    "Other",
  ],

  // Shared: Behavior & Sleep
  soundsLikeYou: [
    "I stay on my phone late at night",
    "I pick up my phone without thinking",
    "I lose time scrolling social media or short videos",
    "I watch long videos or series for hours",
    "I play mobile games longer than planned",
    "Work messages take over my personal time",
    "I reach for my phone when stressed, bored or lonely",
    "None of these really",
  ],
  bedtime: ["Before 10 pm", "10 pm - 12 am", "12 - 2 am", "After 2 am"],
  sleepHours: ["Less than 5", "5-6", "6-7", "7-8", "8-9", "More than 9"],
  preSleep: [
    "Nothing - my phone is away",
    "Social media",
    "Short videos / streaming",
    "Messaging",
    "News",
    "Games",
    "Reading / learning",
    "Relaxing audio or alarm only",
  ],

  // Shared: Usage
  topCats: [
    "Social media",
    "Short videos",
    "Messaging",
    "Games",
    "Video / streaming",
    "Study / learning",
    "Work / productivity",
    "News",
    "Shopping",
    "Browsing / search",
    "Reading / books",
    "Health / fitness",
  ],
  reasons: [
    "Necessary for study or work",
    "Staying in touch",
    "Relaxing / entertainment",
    "Killing time / boredom",
    "Avoiding stress or difficult feelings",
    "Habit - I do it without thinking",
    "Fear of missing out",
    "Learning new things",
    "Keeping up with news",
  ],

  // Shared: Phone impact
  feelAfter: ["Good / relaxed", "Neutral", "Worse than before", "Guilty about the lost time"],

  agreeScale: [
    { v: 1, short: "SD", shortAr: "1", label: "Strongly disagree", labelAr: "لا أوافق إطلاقًا" },
    { v: 2, short: "D", shortAr: "2", label: "Disagree", labelAr: "لا أوافق" },
    { v: 3, short: "SD-", shortAr: "3", label: "Slightly disagree", labelAr: "لا أوافق قليلًا" },
    { v: 4, short: "SA-", shortAr: "4", label: "Slightly agree", labelAr: "أوافق قليلًا" },
    { v: 5, short: "A", shortAr: "5", label: "Agree", labelAr: "أوافق" },
    { v: 6, short: "SA", shortAr: "6", label: "Strongly agree", labelAr: "أوافق تمامًا" },
  ],

  interferenceItems: [
    "Because of my phone, I miss planned study or work.",
    "I find it hard to concentrate on tasks because of my phone.",
    "I feel restless or impatient when I do not have my phone.",
    "I use my phone longer than I intended.",
    "People around me say I use my phone too much.",
  ],

  who5Scale: [
    { v: 0, short: "0", shortAr: "0", label: "At no time", labelAr: "أبدًا" },
    { v: 1, short: "1", shortAr: "1", label: "Some of the time", labelAr: "بعض الوقت" },
    { v: 2, short: "2", shortAr: "2", label: "Less than half of the time", labelAr: "أقل من نصف الوقت" },
    { v: 3, short: "3", shortAr: "3", label: "More than half of the time", labelAr: "أكثر من نصف الوقت" },
    { v: 4, short: "4", shortAr: "4", label: "Most of the time", labelAr: "معظم الوقت" },
    { v: 5, short: "5", shortAr: "5", label: "All of the time", labelAr: "طوال الوقت" },
  ],
  who5Items: [
    "Felt cheerful and in good spirits?",
    "Felt calm and relaxed?",
    "Felt active and energetic?",
    "Woken up feeling fresh and rested?",
    "Had a daily life filled with things that interest you?",
  ],

  impactScale: [
    { v: 1, short: "−−", shortAr: "−−", label: "Very negatively", labelAr: "سلبي جدًا" },
    { v: 2, short: "−", shortAr: "−", label: "Slightly negatively", labelAr: "سلبي قليلًا" },
    { v: 3, short: "0", shortAr: "0", label: "No effect", labelAr: "بدون تأثير" },
    { v: 4, short: "+", shortAr: "+", label: "Slightly positively", labelAr: "إيجابي قليلًا" },
    { v: 5, short: "++", shortAr: "++", label: "Very positively", labelAr: "إيجابي جدًا" },
  ],
  impactItems: [
    "My sleep",
    "My focus and productivity",
    "My mood",
  ],

  // Shared: Goals
  habitsChange: [
    "Scrolling late at night",
    "Checking my phone first thing in the morning",
    "Too much social media",
    "Watching short videos for too long",
    "Checking without any purpose",
    "Using my phone while studying or working",
    "Using my phone during meals or family time",
    "Answering notifications instantly",
    "Gaming for too long",
    "Switching between many apps",
    "Doom-scrolling news",
    "I am happy with my habits",
  ],
  improve: [
    "Sleep",
    "Focus",
    "Productivity",
    "Mood / stress",
    "Time with family and friends",
    "Physical activity",
    "Learning new skills",
    "Overall balance",
  ],
  ambition: [
    "Very gentle (about 5-10% change)",
    "Moderate (about 15-20%)",
    "Challenging (25% or more)",
  ],
};

/* ── Arabic display text (keys are the English option strings) ── */
const Q_AR = {
  // Q2 activity
  "Work": "عمل",
  "Study": "دراسة",
  "Work & Study": "عمل ودراسة",
  "Other": "أخرى",

  // Study branch
  "School (secondary)": "مدرسة (ثانوي)",
  "Engineering / sciences / IT": "هندسة / علوم / تقنية معلومات",
  "Medicine / health": "طب / صحة",
  "Business / law / social sciences": "إدارة أعمال / قانون / علوم اجتماعية",
  "Humanities / arts": "إنسانيات / فنون",
  "In person": "حضوري",
  "Online": "عن بُعد",
  "Mixed": "مختلط",
  "Never": "أبدًا",
  "Rarely": "نادرًا",
  "Sometimes": "أحيانًا",
  "Often": "غالبًا",
  "Constantly": "باستمرار",
  "Learning platform (Moodle, Blackboard, Classroom)": "منصة تعلّم (Moodle أو Blackboard أو Classroom)",
  "Lecture videos / YouTube": "فيديوهات محاضرات / YouTube",
  "Group chats": "مجموعات دردشة",
  "Notes, docs, reading": "ملاحظات وملفات وقراءة",
  "AI Tools": "أدوات الذكاء الاصطناعي",
  "None on my phone": "ولا واحدة على هاتفي",

  // Work branch
  "Office / desk based": "مكتبي / عمل من مكتب",
  "Remote / hybrid": "عن بُعد / هجين",
  "On my feet / field work": "عمل ميداني / بحركة مستمرة",
  "Shift-based (healthcare, retail, hospitality)": "بنظام ورديات (صحة، تجزئة، ضيافة)",
  "Self-employed / freelance": "عمل حر / مستقل",
  "Less than 4": "أقل من 4 ساعات",
  "4-6": "4–6 ساعات",
  "6-8": "6–8 ساعات",
  "8-10": "8–10 ساعات",
  "More than 10": "أكثر من 10 ساعات",
  "Not at all": "لا أحتاجه",
  "Sometimes (calls, a few messages)": "أحيانًا (مكالمات ورسائل قليلة)",
  "It is a core work tool": "أداة أساسية في العمل",
  "I am on call / must be reachable": "على الجاهزية دائمًا / لازم أكون متاحًا",
  "Early (about 7am to 3pm)": "مبكر (حوالي 7 صباحًا حتى 3 عصرًا)",
  "Standard (about 9am to 5pm)": "معتاد (حوالي 9 صباحًا حتى 5 مساءً)",
  "Late (starts after 11am)": "متأخر (يبدأ بعد 11 صباحًا)",
  "Long days (10+ hours)": "أيام طويلة (10 ساعات أو أكثر)",
  "It varies": "يتغيّر من يوم لآخر",

  // Work & Study branch
  "Less than 2": "أقل من ساعتين",
  "2-4": "2–4 ساعات",
  "More than 8": "أكثر من 8 ساعات",
  "Work or study chat (Teams, Slack, WhatsApp groups)": "دردشة عمل أو دراسة (Teams، Slack، مجموعات واتساب)",
  "Email": "البريد الإلكتروني",
  "Job-specific apps": "تطبيقات خاصة بالعمل",
  "Calls": "المكالمات",

  // Behavior
  "I stay on my phone late at night": "أفضل على هاتفي لوقت متأخر من الليل",
  "I pick up my phone without thinking": "أمسك هاتفي بدون ما أفكر",
  "I lose time scrolling social media or short videos": "أضيّع وقتي في التقليب على التواصل الاجتماعي أو الفيديوهات القصيرة",
  "I watch long videos or series for hours": "أشاهد فيديوهات طويلة أو مسلسلات لساعات",
  "I play mobile games longer than planned": "ألعب ألعاب الجوال أكثر من المخطط",
  "Work messages take over my personal time": "رسائل العمل تأخذ من وقتي الشخصي",
  "I reach for my phone when stressed, bored or lonely": "أمسك هاتفي لما أكون متوتر أو ملول أو وحيد",
  "None of these really": "ولا واحد من هذه ينطبق عليّ",

  // Sleep
  "Before 10 pm": "قبل 10 مساءً",
  "10 pm - 12 am": "من 10 مساءً إلى 12 منتصف الليل",
  "12 - 2 am": "من منتصف الليل إلى 2 صباحًا",
  "After 2 am": "بعد 2 صباحًا",
  "Less than 5": "أقل من 5 ساعات",
  "5-6": "5–6 ساعات",
  "6-7": "6–7 ساعات",
  "7-8": "7–8 ساعات",
  "8-9": "8–9 ساعات",
  "More than 9": "أكثر من 9 ساعات",
  "Nothing - my phone is away": "لا شيء — هاتفي بعيد عني",
  "Social media": "التواصل الاجتماعي",
  "Short videos / streaming": "فيديوهات قصيرة / بث",
  "Messaging": "المراسلة",
  "News": "الأخبار",
  "Games": "الألعاب",
  "Reading / learning": "القراءة / التعلّم",
  "Relaxing audio or alarm only": "صوت للاسترخاء أو المنبّه فقط",

  // Usage
  "Short videos": "الفيديوهات القصيرة",
  "Video / streaming": "الفيديو / البث",
  "Study / learning": "الدراسة / التعلّم",
  "Work / productivity": "العمل / الإنتاجية",
  "Shopping": "التسوق",
  "Browsing / search": "التصفح / البحث",
  "Reading / books": "القراءة / الكتب",
  "Health / fitness": "الصحة / اللياقة",
  "Necessary for study or work": "ضروري للدراسة أو العمل",
  "Staying in touch": "البقاء على تواصل مع الناس",
  "Relaxing / entertainment": "الاسترخاء / الترفيه",
  "Killing time / boredom": "قتل الوقت / الملل",
  "Avoiding stress or difficult feelings": "الهروب من التوتر أو المشاعر الصعبة",
  "Habit - I do it without thinking": "عادة — أسويها بدون تفكير",
  "Fear of missing out": "الخوف من تفويت شيء",
  "Learning new things": "تعلّم أشياء جديدة",
  "Keeping up with news": "متابعة الأخبار",

  // Phone impact
  "Good / relaxed": "كويس / مرتاح",
  "Neutral": "عادي",
  "Worse than before": "أسوأ من قبل",
  "Guilty about the lost time": "حاسس بالذنب على الوقت الضايع",
  "Because of my phone, I miss planned study or work.": "بسبب هاتفي، أفوّت دراستي أو شغلي المخطط له.",
  "I find it hard to concentrate on tasks because of my phone.": "صعب عليّ أركّز في مهامي بسبب هاتفي.",
  "I feel restless or impatient when I do not have my phone.": "أحس بعدم ارتياح أو نفاد صبر لما يكون هاتفي مو معاي.",
  "I use my phone longer than I intended.": "أستخدم هاتفي لوقت أطول مما نويت.",
  "People around me say I use my phone too much.": "من حولي يقولون إني أكثرت من استخدام الهاتف.",
  "Felt cheerful and in good spirits?": "شعرت بالبهجة وحسن المزاج؟",
  "Felt calm and relaxed?": "شعرت بالهدوء والاسترخاء؟",
  "Felt active and energetic?": "شعرت بالنشاط والحيوية؟",
  "Woken up feeling fresh and rested?": "استيقظت وأنا أشعر بالانتعاش والراحة؟",
  "Had a daily life filled with things that interest you?": "كانت حياتي اليومية مليئة بالأشياء التي تهمني؟",
  "My sleep": "نومي",
  "My focus and productivity": "تركيزي وإنتاجيتي",
  "My mood": "مزاجي",

  // Goals
  "Scrolling late at night": "التقليب على الهاتف في وقت متأخر من الليل",
  "Checking my phone first thing in the morning": "التفقد الفوري للهاتف أول ما أصحى",
  "Too much social media": "كثرة التواصل الاجتماعي",
  "Watching short videos for too long": "مشاهدة الفيديوهات القصيرة لوقت طويل",
  "Checking without any purpose": "فتح الهاتف بدون سبب",
  "Using my phone while studying or working": "استخدام الهاتف وقت الدراسة أو العمل",
  "Using my phone during meals or family time": "استخدام الهاتف وقت الأكل أو مع العائلة",
  "Answering notifications instantly": "الرد على الإشعارات فورًا",
  "Gaming for too long": "اللعب لوقت طويل",
  "Switching between many apps": "التنقل بين تطبيقات كثيرة",
  "Doom-scrolling news": "التقليب المستمر على الأخبار",
  "I am happy with my habits": "عاداتي عاجبتني",
  "Sleep": "النوم",
  "Focus": "التركيز",
  "Productivity": "الإنتاجية",
  "Mood / stress": "المزاج / التوتر",
  "Time with family and friends": "الوقت مع العائلة والأصحاب",
  "Physical activity": "النشاط البدني",
  "Learning new skills": "تعلّم مهارات جديدة",
  "Overall balance": "التوازن العام",
  "Very gentle (about 5-10% change)": "خفيفة جدًا (تغيير 5–10% تقريبًا)",
  "Moderate (about 15-20%)": "متوسطة (15–20% تقريبًا)",
  "Challenging (25% or more)": "طموحة (25% أو أكثر)",

  // Sections + step titles
  "Welcome": "ترحيب",
  "About you": "عنك",
  "Behavior": "السلوك",
  "Usage": "الاستخدام",
  "Impact": "التأثير",
  "Wellbeing": "الرفاهية",
  "Goals": "الأهداف",
  // step hints
  "Choose all that apply": "اختر كل ما ينطبق",
  "Choose up to 5": "اختر حتى 5",
  "Choose up to 3": "اختر حتى 3",
  "Self-awareness only — not a clinical screening.": "للتوعية الذاتية فقط — وليس فحصًا إكلينيكيًا.",
  "WHO-5 wellbeing items (0 = at no time, 5 = all of the time).": "أسئلة WHO-5 للرفاهية النفسية (0 = أبدًا، 5 = طوال الوقت).",
  "Pick one rating per row.": "اختر تقييمًا واحدًا لكل صف.",
  "What is your age group?": "كم عمرك؟",
  "Which best describes what you do most days?": "أي وصف ينطبق عليك أكثر في أيامك العادية؟",
  "What are you mainly studying?": "ما مجال دراستك الأساسي؟",
  "How are most of your classes delivered?": "كيف تُقدَّم معظم محاضراتك؟",
  "Does your phone interrupt your studying?": "هل يقطع هاتفك عليك الدراسة؟",
  "Which apps do you genuinely need for your studies?": "أي تطبيقات تحتاجها فعلًا لدراستك؟",
  "What kind of work do you do?": "ما نوع عملك؟",
  "On a typical day, how many hours do you work?": "كم ساعة تعمل في اليوم العادي؟",
  "How much do you need your phone for work?": "إلى أي مدى تحتاج هاتفك في العمل؟",
  "Roughly when does your work day start and end?": "متى يبدأ يوم عملك وينتهي تقريبًا؟",
  "On a typical day, how many hours do you think you spend on your phone?": "كم ساعة تقدّر أنك تقضي على هاتفك في اليوم العادي؟",
  "How often does your phone distract you from your work or study?": "كم مرة يشتّتك هاتفك عن عملك أو دراستك؟",
  "Which apps do you genuinely use for work or study?": "أي تطبيقات تستخدمها فعلًا للعمل أو الدراسة؟",
  "Which of these sound like you?": "أيّ من هذه يشبهك؟",
  "When do you usually go to bed?": "متى تنام عادةً؟",
  "How many hours do you actually sleep per night?": "كم ساعة تنام فعلًا في الليلة؟",
  "What do you usually do on your phone in the 30 minutes before sleep?": "ماذا تفعل عادةً على هاتفك في آخر 30 دقيقة قبل النوم؟",
  "Which app categories take most of your time?": "أي فئات تطبيقات تأخذ معظم وقتك؟",
  "What are your main reasons for using your phone?": "ما أهم أسباب استخدامك للهاتف؟",
  "How do you usually feel after a long scrolling session?": "كيف تشعر عادةً بعد جلسة تقليب طويلة؟",
  "How much do you agree? Think about the last month. There are no right or wrong answers.": "إلى أي مدى توافق على العبارات التالية؟ فكّر في الشهر الماضي. لا توجد إجابات صحيحة أو خاطئة.",
  "Over the last two weeks, how often have you…": "خلال الأسبوعين الماضيين، كم مرة…",
  "How does your phone currently affect the following?": "كيف يؤثر هاتفك حاليًا على كل مما يلي؟",
  "Which habits would you like to change?": "أي عادات تود تغييرها؟",
  "What would you like to improve?": "ماذا تود أن تحسّن؟",
  "How ambitious should your first weekly goal be?": "ما مستوى هدفك الأسبوعي الأول؟",
};

/* ── small UI-chrome dictionary ───────────────────────── */
const Q_L = {
  en: {
    onboarding: "Onboarding",
    introSub: "A quick onboarding questionnaire to understand your day, habits, sleep, and goals before opening the app. Takes about 2 minutes.",
    card1t: "About your day",
    card1s: "Study, work, or both — questions adapt to you.",
    card2t: "Habits & sleep",
    card2s: "When and why you reach for your phone.",
    card3t: "Your first plan",
    card3s: "Sets an initial profile before 7 days of phone data.",
    consent: "Self-awareness tool, not a medical diagnosis. In this demo, answers stay in your browser session only.",
    start: "Start questionnaire",
    skip: "Skip to dashboard preview",
    back: "Back",
    next: "Next",
    review: "Review answers",
    chooseOne: "Choose one",
    chooseUpTo: (n) => `Choose up to ${n}`,
    chooseAll: "Choose all that apply",
    selOfMax: (n, m) => `${n} of ${m} selected`,
    sel: (n) => `${n} selected`,
    ansOf: (n, m) => `${n} of ${m} answered`,
    reqErr: "Pick an option so we can show the right questions.",
    maxErr: (n) => `You can pick up to ${n} options.`,
    summary: "Summary",
    answered: (a, b) => `${a} / ${b} answered`,
    profileReady: "Your initial profile is ready",
    draftPersona: "Draft persona (from questionnaire)",
    personaNote: "Refined automatically after 7 days of on-device usage data. The app tabs now show the mock demo dataset.",
    skipped: "skipped",
    startApp: "Start the app",
  },
  ar: {
    onboarding: "البداية",
    introSub: "استبيان قصير نسألك فيه عن يومك وعاداتك ونومك وأهدافك قبل أن تبدأ استخدام التطبيق. لا يستغرق أكثر من دقيقتين.",
    card1t: "عن يومك",
    card1s: "دراسة، عمل، أو الاثنين — الأسئلة تتغيّر حسب إجابتك.",
    card2t: "عاداتك ونومك",
    card2s: "متى تمسك هاتفك ولماذا.",
    card3t: "خطتك الأولى",
    card3s: "نحدد لك ملفًا مبدئيًا قبل ما نجمع بيانات هاتفك لمدة 7 أيام.",
    consent: "أداة للتوعية الذاتية، وليست تشخيصًا طبيًا. في هذا العرض التجريبي، إجاباتك تبقى في جلسة المتصفح فقط.",
    start: "ابدأ الاستبيان",
    skip: "تخطَّ إلى معاينة لوحة التحكم",
    back: "رجوع",
    next: "التالي",
    review: "مراجعة الإجابات",
    chooseOne: "اختر إجابة واحدة",
    chooseUpTo: (n) => `اختر حتى ${n}`,
    chooseAll: "اختر كل ما ينطبق",
    selOfMax: (n, m) => `اخترت ${n} من ${m}`,
    sel: (n) => `اخترت ${n}`,
    ansOf: (n, m) => `أجبت على ${n} من ${m}`,
    reqErr: "اختر خيارًا عشان نعرض لك الأسئلة المناسبة.",
    maxErr: (n) => `أقصى عدد للاختيارات ${n}.`,
    summary: "الملخص",
    answered: (a, b) => `أجبت على ${a} من ${b}`,
    profileReady: "ملفك المبدئي جاهز",
    draftPersona: "النمط المبدئي (من الاستبيان)",
    personaNote: "يتحسّن تلقائيًا بعد 7 أيام من بيانات الاستخدام على جهازك. تبويبات التطبيق الآن تعرض بيانات تجريبية.",
    skipped: "لم تُجب",
    startApp: "ابدأ التطبيق",
  },
};

const QFLOW_STEPS = [
  { id: "intro", kind: "intro", section: "Welcome" },

  // About you
  { id: "q1", ref: "Q1", section: "About you", kind: "single", title: "What is your age group?", options: QFLOW_OPTS.age },
  { id: "q2", ref: "Q2", section: "About you", kind: "single", required: true, title: "Which best describes what you do most days?", options: QFLOW_OPTS.act },

  // Branch: Study
  { id: "s3", ref: "S1", section: "Study", kind: "single", title: "What are you mainly studying?", options: QFLOW_OPTS.studyMain, when: (a) => a.q2 === "Study" },
  { id: "s4", ref: "S2", section: "Study", kind: "single", title: "How are most of your classes delivered?", options: QFLOW_OPTS.studyDeliv, when: (a) => a.q2 === "Study" },
  { id: "s5", ref: "S3", section: "Study", kind: "single", title: "Does your phone interrupt your studying?", options: QFLOW_OPTS.studyInterrupt, when: (a) => a.q2 === "Study" },
  { id: "s6", ref: "S4", section: "Study", kind: "multi", title: "Which apps do you genuinely need for your studies?", hint: "Choose all that apply", options: QFLOW_OPTS.studyApps, exclusive: ["None on my phone"], when: (a) => a.q2 === "Study" },

  // Branch: Work
  { id: "w3", ref: "W1", section: "Work", kind: "single", title: "What kind of work do you do?", options: QFLOW_OPTS.workKind, when: (a) => a.q2 === "Work" },
  { id: "w4", ref: "W2", section: "Work", kind: "single", title: "On a typical day, how many hours do you work?", options: QFLOW_OPTS.workHours, when: (a) => a.q2 === "Work" },
  { id: "w5", ref: "W3", section: "Work", kind: "single", title: "How much do you need your phone for work?", options: QFLOW_OPTS.workPhoneNeed, when: (a) => a.q2 === "Work" },
  { id: "w6", ref: "W4", section: "Work", kind: "single", title: "Roughly when does your work day start and end?", options: QFLOW_OPTS.workDay, when: (a) => a.q2 === "Work" },

  // Branch: Work & Study
  { id: "b3", ref: "WS1", section: "Work & Study", kind: "single", title: "On a typical day, how many hours do you think you spend on your phone?", options: QFLOW_OPTS.phoneHours, when: (a) => a.q2 === "Work & Study" },
  { id: "s3b", ref: "WS2", section: "Work & Study", kind: "single", title: "What are you mainly studying?", options: QFLOW_OPTS.studyMain, when: (a) => a.q2 === "Work & Study" },
  { id: "w3b", ref: "WS3", section: "Work & Study", kind: "single", title: "What kind of work do you do?", options: QFLOW_OPTS.workKind, when: (a) => a.q2 === "Work & Study" },
  { id: "d6", ref: "WS4", section: "Work & Study", kind: "single", title: "How often does your phone distract you from your work or study?", options: QFLOW_OPTS.distract, when: (a) => a.q2 === "Work & Study" },
  { id: "s6b", ref: "WS5", section: "Work & Study", kind: "multi", title: "Which apps do you genuinely use for work or study?", hint: "Choose all that apply", options: QFLOW_OPTS.appsUse, when: (a) => a.q2 === "Work & Study" },

  // Shared tail: Behavior
  { id: "b67", ref: "Q6/7", section: "Behavior", kind: "multi", title: "Which of these sound like you?", hint: "Choose all that apply", options: QFLOW_OPTS.soundsLikeYou, exclusive: ["None of these really"] },

  // Shared tail: Sleep
  { id: "d78", ref: "Q7/8", section: "Sleep", kind: "single", title: "When do you usually go to bed?", options: QFLOW_OPTS.bedtime },
  { id: "d89", ref: "Q8/9", section: "Sleep", kind: "single", title: "How many hours do you actually sleep per night?", options: QFLOW_OPTS.sleepHours },
  { id: "d910", ref: "Q9/10", section: "Sleep", kind: "multi", title: "What do you usually do on your phone in the 30 minutes before sleep?", hint: "Choose all that apply", options: QFLOW_OPTS.preSleep, exclusive: ["Nothing - my phone is away"] },

  // Shared tail: Usage
  { id: "e1011", ref: "Q10/11", section: "Usage", kind: "multi", title: "Which app categories take most of your time?", hint: "Choose up to 5", options: QFLOW_OPTS.topCats, max: 5 },
  { id: "e1213", ref: "Q12/13", section: "Usage", kind: "multi", title: "What are your main reasons for using your phone?", hint: "Choose up to 3", options: QFLOW_OPTS.reasons, max: 3 },

  // Shared tail: Phone impact (the 3 matrix questions from Questionnaire.docx images)
  { id: "e1314", ref: "Q13/14", section: "Impact", kind: "single", title: "How do you usually feel after a long scrolling session?", options: QFLOW_OPTS.feelAfter },
  {
    id: "m1415", ref: "Q14/15", section: "Impact", kind: "matrix",
    title: "How much do you agree? Think about the last month. There are no right or wrong answers.",
    hint: "Self-awareness only — not a clinical screening.",
    items: QFLOW_OPTS.interferenceItems,
    scale: QFLOW_OPTS.agreeScale,
    legend: "1 Strongly disagree · 2 Disagree · 3 Slightly disagree · 4 Slightly agree · 5 Agree · 6 Strongly agree",
    legendAr: "1 لا أوافق إطلاقًا · 2 لا أوافق · 3 لا أوافق قليلًا · 4 أوافق قليلًا · 5 أوافق · 6 أوافق تمامًا",
  },
  {
    id: "m1516", ref: "Q15/16", section: "Wellbeing", kind: "matrix",
    title: "Over the last two weeks, how often have you…",
    hint: "WHO-5 wellbeing items (0 = at no time, 5 = all of the time).",
    items: QFLOW_OPTS.who5Items,
    scale: QFLOW_OPTS.who5Scale,
    legend: "0 At no time · 1 Some of the time · 2 Less than half · 3 More than half · 4 Most of the time · 5 All of the time",
    legendAr: "0 أبدًا · 1 بعض الوقت · 2 أقل من النصف · 3 أكثر من النصف · 4 معظم الوقت · 5 طوال الوقت",
  },
  {
    id: "m1617", ref: "Q16/17", section: "Impact", kind: "matrix",
    title: "How does your phone currently affect the following?",
    hint: "Pick one rating per row.",
    items: QFLOW_OPTS.impactItems,
    scale: QFLOW_OPTS.impactScale,
    legend: "−− Very negative · − Slightly negative · 0 No effect · + Slightly positive · ++ Very positive",
    legendAr: "−− سلبي جدًا · − سلبي قليلًا · 0 بدون تأثير · + إيجابي قليلًا · ++ إيجابي جدًا",
  },

  // Shared tail: Goals
  { id: "f1718", ref: "Q17/18", section: "Goals", kind: "multi", title: "Which habits would you like to change?", hint: "Choose up to 3", options: QFLOW_OPTS.habitsChange, max: 3, exclusive: ["I am happy with my habits"] },
  { id: "f1819", ref: "Q18/19", section: "Goals", kind: "multi", title: "What would you like to improve?", hint: "Choose up to 3", options: QFLOW_OPTS.improve, max: 3 },
  { id: "f2021", ref: "Q20/21", section: "Goals", kind: "single", title: "How ambitious should your first weekly goal be?", options: QFLOW_OPTS.ambition },
];

const ANSWERS = {};
let Q_INDEX = 0;
let Q_WIRED = false;

/* Restore saved answers from a previous visit (local device only) */
try {
  const savedAns = JSON.parse(localStorage.getItem("scrollers-q-answers") || "null");
  if (savedAns && typeof savedAns === "object") Object.assign(ANSWERS, savedAns);
} catch (e) {}

function qPersistAnswers() {
  try { localStorage.setItem("scrollers-q-answers", JSON.stringify(ANSWERS)); } catch (e) {}
}

function qLang() {
  return typeof CURRENT_LANG !== "undefined" && CURRENT_LANG === "ar" ? "ar" : "en";
}

function qt(s) {
  if (typeof s !== "string") return s;
  if (qLang() === "ar" && Q_AR[s] !== undefined) return Q_AR[s];
  return s;
}

function ql(key) {
  const L = Q_L[qLang()] || Q_L.en;
  return L[key] !== undefined ? L[key] : Q_L.en[key];
}

function qToast(msg) {
  if (typeof toast === "function") toast(msg);
}

function escHtml(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

function qSteps() {
  return QFLOW_STEPS.filter(function (s) {
    return !s.when || s.when(ANSWERS);
  });
}

function qValue(id) {
  const v = ANSWERS[id];
  if (v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

function qStepById(id) {
  return QFLOW_STEPS.find(function (s) { return s.id === id; });
}

function qPick(id, opt) {
  const step = qStepById(id);
  if (!step) return { changed: false };

  if (step.kind === "single") {
    ANSWERS[id] = opt;
    return { changed: true };
  }

  if (!Array.isArray(ANSWERS[id])) ANSWERS[id] = [];
  const cur = ANSWERS[id];
  const excl = step.exclusive || [];
  const isExcl = excl.indexOf(opt) >= 0;
  const i = cur.indexOf(opt);

  if (i >= 0) {
    cur.splice(i, 1);
    return { changed: true };
  }

  if (isExcl) {
    ANSWERS[id] = [opt];
    return { changed: true };
  }

  // Picking a normal option clears any exclusive option
  ANSWERS[id] = cur.filter(function (x) { return excl.indexOf(x) < 0; });
  const nextArr = ANSWERS[id];
  const max = step.max || step.options.length;
  if (nextArr.length >= max) {
    return { changed: false, maxHit: max };
  }
  nextArr.push(opt);
  return { changed: true };
}

function qPickMatrix(id, rowIdx, val) {
  if (!ANSWERS[id] || typeof ANSWERS[id] !== "object" || Array.isArray(ANSWERS[id])) {
    ANSWERS[id] = {};
  }
  ANSWERS[id][rowIdx] = Number(val);
}

function qComputePersona() {
  const pts = {
    "Night-Time Browser": 0,
    "Frequent Checker": 0,
    "Social Scroller": 0,
    "Binge Streamer": 0,
    "Mobile Gamer": 0,
    "Work-Tethered": 0,
    "Escape User": 0,
    "Balanced User": 0,
  };
  const traits = qValue("b67");
  if (traits.indexOf("I stay on my phone late at night") >= 0) pts["Night-Time Browser"] += 3;
  if (traits.indexOf("I pick up my phone without thinking") >= 0) pts["Frequent Checker"] += 3;
  if (traits.indexOf("I lose time scrolling social media or short videos") >= 0) pts["Social Scroller"] += 3;
  if (traits.indexOf("I watch long videos or series for hours") >= 0) pts["Binge Streamer"] += 3;
  if (traits.indexOf("I play mobile games longer than planned") >= 0) pts["Mobile Gamer"] += 3;
  if (traits.indexOf("Work messages take over my personal time") >= 0) pts["Work-Tethered"] += 3;
  if (traits.indexOf("I reach for my phone when stressed, bored or lonely") >= 0) pts["Escape User"] += 3;
  if (traits.indexOf("None of these really") >= 0) pts["Balanced User"] += 3;

  if (ANSWERS.d78 === "12 - 2 am" || ANSWERS.d78 === "After 2 am") pts["Night-Time Browser"] += 1;
  const pre = qValue("d910");
  if (pre.indexOf("Social media") >= 0 || pre.indexOf("Short videos / streaming") >= 0) pts["Night-Time Browser"] += 1;
  if (pre.indexOf("Nothing - my phone is away") >= 0) pts["Balanced User"] += 2;
  if (ANSWERS.s5 === "Often" || ANSWERS.s5 === "Constantly" || ANSWERS.d6 === "Often" || ANSWERS.d6 === "Constantly") pts["Frequent Checker"] += 1;
  const cats = qValue("e1011");
  if (cats.indexOf("Social media") >= 0 || cats.indexOf("Short videos") >= 0) pts["Social Scroller"] += 1;
  if (cats.indexOf("Video / streaming") >= 0) pts["Binge Streamer"] += 1;
  if (cats.indexOf("Games") >= 0) pts["Mobile Gamer"] += 1;
  if (ANSWERS.w5 === "I am on call / must be reachable") pts["Work-Tethered"] += 1;
  if (qValue("e1213").indexOf("Avoiding stress or difficult feelings") >= 0) pts["Escape User"] += 1;

  let best = "Balanced User";
  let bestScore = -1;
  Object.keys(pts).forEach(function (k) {
    if (pts[k] > bestScore) { bestScore = pts[k]; best = k; }
  });
  return { name: best, score: bestScore };
}

function qPersonaLabel(name) {
  if (qLang() === "ar" && typeof PERSONA_AR !== "undefined" && PERSONA_AR[name]) return PERSONA_AR[name];
  return name;
}

function qAdvance() {
  const steps = qSteps();
  const step = steps[Q_INDEX];
  if (step && step.required && !ANSWERS[step.id]) {
    qToast(ql("reqErr"));
    return;
  }
  Q_INDEX++;
  qRender(Q_INDEX);
}

function qBack() {
  if (Q_INDEX > 0) Q_INDEX--;
  qRender(Q_INDEX);
}

function qScrollTop() {
  const sc = document.querySelector("#scroll");
  if (sc) sc.scrollTop = 0;
}

function qUpdateHint(step) {
  const el = document.querySelector("#q-count");
  if (!el) return;
  if (step.kind === "multi") {
    const n = qValue(step.id).length;
    el.textContent = step.max ? ql("selOfMax")(n, step.max) : ql("sel")(n);
  } else if (step.kind === "matrix") {
    const obj = ANSWERS[step.id] && typeof ANSWERS[step.id] === "object" ? ANSWERS[step.id] : {};
    el.textContent = ql("ansOf")(Object.keys(obj).length, step.items.length);
  }
}

function qRender(idx) {
  const root = document.querySelector("#q-root");
  if (!root) return;
  const steps = qSteps();
  if (idx >= steps.length) {
    qRenderSummary();
    qScrollTop();
    return;
  }
  const step = steps[idx];
  let html = "";

  if (step.kind === "intro") {
    html =
      '<div class="q-step q-intro">' +
        '<div class="q-intro-badge">' + escHtml(ql("onboarding")) + '</div>' +
        '<h1 class="q-intro-title">Scrollers</h1>' +
        '<p class="q-sub">' + escHtml(ql("introSub")) + '</p>' +
        '<div class="q-intro-cards">' +
          '<div class="q-intro-card"><div class="q-ic"><i data-lucide="clipboard-list"></i></div><div><strong>' + escHtml(ql("card1t")) + '</strong><span>' + escHtml(ql("card1s")) + '</span></div></div>' +
          '<div class="q-intro-card"><div class="q-ic"><i data-lucide="moon-star"></i></div><div><strong>' + escHtml(ql("card2t")) + '</strong><span>' + escHtml(ql("card2s")) + '</span></div></div>' +
          '<div class="q-intro-card"><div class="q-ic"><i data-lucide="list-checks"></i></div><div><strong>' + escHtml(ql("card3t")) + '</strong><span>' + escHtml(ql("card3s")) + '</span></div></div>' +
        '</div>' +
        '<p class="q-consent">' + escHtml(ql("consent")) + '</p>' +
        '<div class="q-intro-actions">' +
          '<button class="btn primary q-btn-lg" data-qnext>' + escHtml(ql("start")) + '</button>' +
          '<button class="btn ghost q-btn-skip" data-qfinish>' + escHtml(ql("skip")) + '</button>' +
        '</div>' +
      '</div>';
  } else {
    const qTotal = steps.length - 1; // exclude intro
    const qNum = idx; // since intro is index 0
    const pct = Math.round((qNum / qTotal) * 100);
    const nextLabel = idx === steps.length - 1 ? ql("review") : ql("next");
    const backBtn = idx > 0
      ? '<button class="btn" data-qback>' + escHtml(ql("back")) + '</button>'
      : '<button class="btn" disabled>' + escHtml(ql("back")) + '</button>';

    let bodyHtml = "";
    let hintText = step.hint ? qt(step.hint) : "";
    let countText = "";

    if (step.kind === "single") {
      const sel = qValue(step.id);
      if (!hintText) hintText = ql("chooseOne");
      bodyHtml = '<div class="q-opts is-single">' + step.options.map(function (o) {
        const on = sel.indexOf(o) >= 0;
        return '<button type="button" class="q-opt' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" data-q="' + escHtml(step.id) + '" data-o="' + escHtml(o) + '">' +
          '<span class="q-mark"></span><span class="q-opt-label">' + escHtml(qt(o)) + '</span></button>';
      }).join("") + '</div>';
    } else if (step.kind === "multi") {
      const sel = qValue(step.id);
      if (!hintText) hintText = step.max ? ql("chooseUpTo")(step.max) : ql("chooseAll");
      countText = step.max ? ql("selOfMax")(sel.length, step.max) : ql("sel")(sel.length);
      bodyHtml = '<div class="q-opts is-multi">' + step.options.map(function (o) {
        const on = sel.indexOf(o) >= 0;
        return '<button type="button" class="q-opt' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" data-q="' + escHtml(step.id) + '" data-o="' + escHtml(o) + '">' +
          '<span class="q-mark"></span><span class="q-opt-label">' + escHtml(qt(o)) + '</span></button>';
      }).join("") + '</div>';
    } else if (step.kind === "matrix") {
      const obj = ANSWERS[step.id] && typeof ANSWERS[step.id] === "object" ? ANSWERS[step.id] : {};
      countText = ql("ansOf")(Object.keys(obj).length, step.items.length);
      const legendText = qLang() === "ar" && step.legendAr ? step.legendAr : step.legend;
      const legendHtml = legendText ? '<p class="q-legend">' + escHtml(legendText) + '</p>' : "";
      const isAr = qLang() === "ar";
      bodyHtml = legendHtml + '<div class="q-matrix">' + step.items.map(function (item, rIdx) {
        const picked = obj[rIdx];
        const btns = step.scale.map(function (sc) {
          const on = picked === sc.v;
          const lbl = isAr ? (sc.labelAr || sc.label) : sc.label;
          const vis = isAr ? (sc.shortAr || sc.short) : sc.short;
          return '<button type="button" class="q-scale-btn' + (on ? " is-on" : "") + '" title="' + escHtml(lbl) + '" aria-label="' + escHtml(lbl) + '" aria-pressed="' + on + '" data-mq="' + escHtml(step.id) + '" data-mr="' + rIdx + '" data-mv="' + sc.v + '">' + escHtml(vis) + '</button>';
        }).join("");
        return '<div class="q-m-row"><p class="q-m-text">' + escHtml(qt(item)) + '</p><div class="q-scale-row">' + btns + '</div></div>';
      }).join("") + '</div>';
    }

    html =
      '<div class="q-step">' +
        '<div class="q-top">' +
          '<span class="q-sec">' + escHtml(qt(step.section || "")) + '</span>' +
          '<div class="q-top-side">' +
            '<span class="q-prog-txt" dir="ltr">' + qNum + ' / ' + qTotal + '</span>' +
            '<button type="button" class="q-close" data-qexit aria-label="' + escHtml(ql("skip")) + '"><i data-lucide="x"></i></button>' +
          '</div>' +
        '</div>' +
        '<div class="q-bar"><span style="width:' + pct + '%"></span></div>' +
        '<h2 class="q-title">' + escHtml(qt(step.title)) + '</h2>' +
        '<div class="q-hint-row"><span>' + escHtml(hintText) + '</span><span id="q-count">' + escHtml(countText) + '</span></div>' +
        bodyHtml +
        '<div class="q-nav">' + backBtn + '<button type="button" class="btn primary" data-qnext>' + escHtml(nextLabel) + '</button></div>' +
      '</div>';
  }

  root.innerHTML = html;
  if (window.lucide) lucide.createIcons();
  qScrollTop();
}

function qFormatAnswer(step) {
  if (step.kind === "matrix") {
    const obj = ANSWERS[step.id];
    if (!obj || typeof obj !== "object") return "";
    const vals = step.items.map(function (_, i) {
      return obj[i] !== undefined ? String(obj[i]) : "—";
    });
    const any = vals.some(function (v) { return v !== "—"; });
    return any ? vals.join(" · ") : "";
  }
  const sel = qValue(step.id);
  return sel.length ? sel.map(qt).join(" • ") : "";
}

function qRenderSummary() {
  const steps = qSteps().filter(function (s) { return s.kind !== "intro"; });
  const persona = qComputePersona();
  const answered = steps.filter(function (s) { return qFormatAnswer(s) !== ""; }).length;
  const rows = steps.map(function (s) {
    const txt = qFormatAnswer(s);
    return '<div class="q-sum-row">' +
      '<div class="q-sum-head"><span class="q-sum-sec">' + escHtml(qt(s.section || "")) + '</span><span class="q-sum-title">' + escHtml(qt(s.title)) + '</span></div>' +
      '<span class="q-sum-ans">' + (txt ? escHtml(txt) : '<em>' + escHtml(ql("skipped")) + '</em>') + '</span>' +
    '</div>';
  }).join("");

  const root = document.querySelector("#q-root");
  if (!root) return;
  root.innerHTML =
    '<div class="q-step q-summary">' +
      '<div class="q-top"><span class="q-sec">' + escHtml(ql("summary")) + '</span><div class="q-top-side"><span class="q-prog-txt">' + escHtml(ql("answered")(answered, steps.length)) + '</span><button type="button" class="q-close" data-qexit aria-label="' + escHtml(ql("skip")) + '"><i data-lucide="x"></i></button></div></div>' +
      '<div class="q-bar"><span style="width:100%"></span></div>' +
      '<h2 class="q-title">' + escHtml(ql("profileReady")) + '</h2>' +
      '<div class="q-persona">' +
        '<span class="eyebrow">' + escHtml(ql("draftPersona")) + '</span>' +
        '<p class="q-persona-name">' + escHtml(qPersonaLabel(persona.name)) + '</p>' +
        '<p class="q-persona-note">' + escHtml(ql("personaNote")) + '</p>' +
      '</div>' +
      '<div class="q-sum">' + rows + '</div>' +
      '<div class="q-nav">' +
        '<button type="button" class="btn" data-qback>' + escHtml(ql("back")) + '</button>' +
        '<button type="button" class="btn primary" data-qfinish>' + escHtml(ql("startApp")) + '</button>' +
      '</div>' +
    '</div>';
  if (window.lucide) lucide.createIcons();
}

function qWire() {
  if (Q_WIRED) return;
  Q_WIRED = true;
  const root = document.querySelector("#q-root");
  if (!root) return;

  root.addEventListener("click", function (e) {
    const opt = e.target.closest("[data-q]");
    if (opt) {
      const id = opt.getAttribute("data-q");
      const val = opt.getAttribute("data-o");
      const res = qPick(id, val);
      if (res && res.maxHit) {
        qToast(ql("maxErr")(res.maxHit));
        return;
      }
      const step = qStepById(id);
      if (!step) return;
      const sel = qValue(id);
      root.querySelectorAll('[data-q="' + id + '"]').forEach(function (b) {
        const on = sel.indexOf(b.getAttribute("data-o")) >= 0;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      qUpdateHint(step);
      return;
    }

    const mq = e.target.closest("[data-mq]");
    if (mq) {
      const id = mq.getAttribute("data-mq");
      const rIdx = Number(mq.getAttribute("data-mr"));
      const mv = Number(mq.getAttribute("data-mv"));
      qPickMatrix(id, rIdx, mv);
      root.querySelectorAll('[data-mq="' + id + '"][data-mr="' + rIdx + '"]').forEach(function (b) {
        const on = Number(b.getAttribute("data-mv")) === mv;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      const step = qStepById(id);
      if (step) qUpdateHint(step);
      return;
    }

    if (e.target.closest("[data-qexit]")) { qExit(true); return; }
    if (e.target.closest("[data-qnext]")) { qAdvance(); return; }
    if (e.target.closest("[data-qback]")) { qBack(); return; }
    if (e.target.closest("[data-qfinish]")) { qExit(); return; }
  });
}

function qExit(silent) {
  document.body.classList.remove("flow-open");
  try { localStorage.setItem("scrollers-onboarded", "1"); } catch (e) {}
  qPersistAnswers();
  if (typeof qPublish === "function") qPublish();
  if (Object.keys(ANSWERS).length && typeof applyPersonalization === "function") applyPersonalization();
  if (typeof goScreen === "function") goScreen("dashboard");
  if (!silent) qToast(typeof t === "function" ? t("qComplete") : "Questionnaire complete. Showing demo dashboard.");
}

/* re-render the current step after a language switch */
function qRerender() {
  if (!document.body.classList.contains("flow-open")) return;
  const root = document.querySelector("#q-root");
  if (!root) return;
  const sc = document.querySelector("#scroll");
  const top = sc ? sc.scrollTop : 0;
  const steps = qSteps();
  if (Q_INDEX >= steps.length) qRenderSummary();
  else qRender(Q_INDEX);
  if (sc) sc.scrollTop = top;
}
window.qRerender = qRerender;

/* ── expose state to the main app ─────────────────────── */
function qSnapshot() {
  return {
    answers: JSON.parse(JSON.stringify(ANSWERS)),
    persona: qComputePersona(),
  };
}

function qPublish() {
  try {
    window.__scrollers = qSnapshot();
    qPersistAnswers();
  } catch (e) {}
}

/* republish whenever an answer or matrix pick changes */
const _origPick = qPick;
qPick = function (id, opt) {
  const res = _origPick(id, opt);
  qPublish();
  return res;
};
const _origPickMatrix = qPickMatrix;
qPickMatrix = function (id, rowIdx, val) {
  _origPickMatrix(id, rowIdx, val);
  qPublish();
};

function qStart() {
  Q_INDEX = 0;
  document.body.classList.add("flow-open");
  if (typeof goScreen === "function") goScreen("questionnaire");
  qRender(0);
  qWire();
}

window.qStart = qStart;
window.qExit = qExit;

document.addEventListener("DOMContentLoaded", function () {
  try { if (Object.keys(ANSWERS).length) qPublish(); } catch (e) {}
  let alreadyOnboarded = false;
  try { alreadyOnboarded = localStorage.getItem("scrollers-onboarded") === "1"; } catch (e) {}
  if (alreadyOnboarded) {
    document.body.classList.remove("flow-open");
    if (typeof applyPersonalization === "function") applyPersonalization();
    if (typeof goScreen === "function") goScreen("dashboard");
    return;
  }
  if (document.querySelector("#q-root")) qStart();
});
