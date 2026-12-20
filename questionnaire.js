/* Scrollers questionnaire flow (onboarding).
   Runs full-screen before the 5 main tabs (Dashboard / Analytics / Apps / Plan / Profile).
   While active, body.flow-open hides the bottom tabbar.
   Finishing (or clicking "Start the app" on the summary) reveals the tabs and opens Dashboard.

   Source: 03 - Questionnaire & Survey/Questionnaire.docx + Questionnaire.drawio.png
   Includes the 3 matrix questions embedded as images in Questionnaire.docx:
   - Q14/15 (image1): phone-interference statements (1–6 agree scale) -- DRAFT items, verify against the docx image
   - Q15/16 (image1): WHO-5 well-being items (0–5 agreement) -- standard WHO-5 wording
   - Q16/17 (image2): Phone impact on sleep / focus / mood (1–5 scale) -- DRAFT items, verify against the docx image.
   Note: the docx embeds these as images; they could not be visually verified in this session.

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
    { v: 1, short: "SD", label: "Strongly disagree" },
    { v: 2, short: "D", label: "Disagree" },
    { v: 3, short: "SD-", label: "Slightly disagree" },
    { v: 4, short: "SA-", label: "Slightly agree" },
    { v: 5, short: "A", label: "Agree" },
    { v: 6, short: "SA", label: "Strongly agree" },
  ],
  interferenceItems: [
    "Because of my phone, I miss planned study or work.",
    "I find it hard to concentrate on tasks because of my phone.",
    "I feel restless or impatient when I do not have my phone.",
    "I use my phone longer than I intended.",
    "People around me say I use my phone too much.",
  ],

  who5Scale: [
    { v: 0, short: "0", label: "At no time" },
    { v: 1, short: "1", label: "Some of the time" },
    { v: 2, short: "2", label: "Less than half" },
    { v: 3, short: "3", label: "More than half" },
    { v: 4, short: "4", label: "Most of the time" },
    { v: 5, short: "5", label: "All of the time" },
  ],
  who5Items: [
    "Felt cheerful and in good spirits?",
    "Felt calm and relaxed?",
    "Felt active and rested?",
    "Woken up feeling fresh and rested?",
    "Had a daily life filled with things that interest you?",
  ],

  impactScale: [
    { v: 1, short: "−−", label: "Very negatively" },
    { v: 2, short: "−", label: "Slightly negatively" },
    { v: 3, short: "0", label: "No effect" },
    { v: 4, short: "+", label: "Slightly positively" },
    { v: 5, short: "++", label: "Very positively" },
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
  { id: "e1011", ref: "Q10/11", section: "Usage", kind: "multi", title: "Which app categories take most of your time?", options: QFLOW_OPTS.topCats, max: 5 },
  { id: "e1213", ref: "Q12/13", section: "Usage", kind: "multi", title: "What are your main reasons for using your phone?", options: QFLOW_OPTS.reasons, max: 3 },

  // Shared tail: Phone impact (includes the 3 matrix questions from Questionnaire.docx images)
  { id: "e1314", ref: "Q13/14", section: "Impact", kind: "single", title: "How do you usually feel after a long scrolling session?", options: QFLOW_OPTS.feelAfter },
  {
    id: "m1415", ref: "Q14/15", section: "Impact", kind: "matrix",
    title: "How much do you agree? Think about the last month.",
    hint: "Self-awareness only — not a clinical screening. Items are draft; verify wording against Questionnaire.docx.",
    items: QFLOW_OPTS.interferenceItems,
    scale: QFLOW_OPTS.agreeScale,
    legend: "1 SD · 2 D · 3 Slightly D · 4 Slightly A · 5 A · 6 SA",
  },
  {
    id: "m1516", ref: "Q15/16", section: "Wellbeing", kind: "matrix",
    title: "Over the last two weeks, how often have you…",
    hint: "WHO-5 wellbeing items (0 = at no time, 5 = all of the time). Standard WHO-5 wording; verify against Questionnaire.docx.",
    items: QFLOW_OPTS.who5Items,
    scale: QFLOW_OPTS.who5Scale,
    legend: "0 Never · 1 Some · 2 <Half · 3 >Half · 4 Most · 5 All",
  },
  {
    id: "m1617", ref: "Q16/17", section: "Impact", kind: "matrix",
    title: "How does your phone currently affect the following?",
    hint: "Tap one rating per row. Draft items — verify wording against Questionnaire.docx.",
    items: QFLOW_OPTS.impactItems,
    scale: QFLOW_OPTS.impactScale,
    legend: "−− Very neg · − Slight neg · 0 None · + Slight pos · ++ Very pos",
  },

  // Shared tail: Goals
  { id: "f1718", ref: "Q17/18", section: "Goals", kind: "multi", title: "Which habits would you like to change?", options: QFLOW_OPTS.habitsChange, max: 3, exclusive: ["I am happy with my habits"] },
  { id: "f1819", ref: "Q18/19", section: "Goals", kind: "multi", title: "What would you like to improve?", options: QFLOW_OPTS.improve, max: 3 },
  { id: "f2021", ref: "Q20/21", section: "Goals", kind: "single", title: "How ambitious should your first weekly goal be?", options: QFLOW_OPTS.ambition },
];

const ANSWERS = {};
let Q_INDEX = 0;
let Q_WIRED = false;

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

function qAdvance() {
  const steps = qSteps();
  const step = steps[Q_INDEX];
  if (step && step.required && !ANSWERS[step.id]) {
    qToast("Pick an option so we can show the right questions.");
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
    el.textContent = step.max ? n + " of " + step.max + " selected" : n + " selected";
  } else if (step.kind === "matrix") {
    const obj = ANSWERS[step.id] && typeof ANSWERS[step.id] === "object" ? ANSWERS[step.id] : {};
    el.textContent = Object.keys(obj).length + " of " + step.items.length + " answered";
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
        '<div class="q-intro-badge">Onboarding</div>' +
        '<h1 class="q-intro-title">Scrollers</h1>' +
        '<p class="q-sub">A quick onboarding questionnaire to understand your day, habits, sleep, and goals before opening the app. Takes about 2 minutes.</p>' +
        '<div class="q-intro-cards">' +
          '<div class="q-intro-card"><span class="q-ic-num">1</span><div><strong>About your day</strong><span>Study, work, or both — questions adapt to you.</span></div></div>' +
          '<div class="q-intro-card"><span class="q-ic-num">2</span><div><strong>Habits &amp; sleep</strong><span>When and why you reach for your phone.</span></div></div>' +
          '<div class="q-intro-card"><span class="q-ic-num">3</span><div><strong>Your first plan</strong><span>Sets an initial profile before 7 days of phone data.</span></div></div>' +
        '</div>' +
        '<p class="q-consent">Self-awareness tool, not a medical diagnosis. In this demo, answers stay in your browser session only.</p>' +
        '<div class="q-intro-actions">' +
          '<button class="btn primary q-btn-lg" data-qnext>Start questionnaire</button>' +
          '<button class="btn ghost q-btn-skip" data-qfinish>Skip to dashboard preview</button>' +
        '</div>' +
      '</div>';
  } else {
    const qTotal = steps.length - 1; // exclude intro
    const qNum = idx; // since intro is index 0
    const pct = Math.round((qNum / qTotal) * 100);
    const nextLabel = idx === steps.length - 1 ? "Review answers" : "Next";
    const backBtn = idx > 0 ? '<button class="btn" data-qback>Back</button>' : '<button class="btn" disabled>Back</button>';

    let bodyHtml = "";
    let hintText = step.hint || "";
    let countText = "";

    if (step.kind === "single") {
      const sel = qValue(step.id);
      if (!hintText) hintText = "Choose one";
      bodyHtml = '<div class="q-opts is-single">' + step.options.map(function (o) {
        const on = sel.indexOf(o) >= 0;
        return '<button type="button" class="q-opt' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" data-q="' + escHtml(step.id) + '" data-o="' + escHtml(o) + '">' +
          '<span class="q-mark"></span><span class="q-opt-label">' + escHtml(o) + '</span></button>';
      }).join("") + '</div>';
    } else if (step.kind === "multi") {
      const sel = qValue(step.id);
      if (!hintText) hintText = step.max ? "Choose up to " + step.max : "Choose all that apply";
      countText = step.max ? sel.length + " of " + step.max + " selected" : sel.length + " selected";
      bodyHtml = '<div class="q-opts is-multi">' + step.options.map(function (o) {
        const on = sel.indexOf(o) >= 0;
        return '<button type="button" class="q-opt' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" data-q="' + escHtml(step.id) + '" data-o="' + escHtml(o) + '">' +
          '<span class="q-mark"></span><span class="q-opt-label">' + escHtml(o) + '</span></button>';
      }).join("") + '</div>';
    } else if (step.kind === "matrix") {
      const obj = ANSWERS[step.id] && typeof ANSWERS[step.id] === "object" ? ANSWERS[step.id] : {};
      countText = Object.keys(obj).length + " of " + step.items.length + " answered";
      const legendHtml = step.legend ? '<p class="q-legend">' + escHtml(step.legend) + '</p>' : "";
      bodyHtml = legendHtml + '<div class="q-matrix">' + step.items.map(function (item, rIdx) {
        const picked = obj[rIdx];
        const btns = step.scale.map(function (sc) {
          const on = picked === sc.v;
          return '<button type="button" class="q-scale-btn' + (on ? " is-on" : "") + '" title="' + escHtml(sc.label) + '" aria-label="' + escHtml(sc.label) + '" aria-pressed="' + on + '" data-mq="' + escHtml(step.id) + '" data-mr="' + rIdx + '" data-mv="' + sc.v + '">' + escHtml(sc.short) + '</button>';
        }).join("");
        return '<div class="q-m-row"><p class="q-m-text">' + escHtml(item) + '</p><div class="q-scale-row">' + btns + '</div></div>';
      }).join("") + '</div>';
    }

    html =
      '<div class="q-step">' +
        '<div class="q-top">' +
          '<span class="q-sec">' + escHtml(step.section || "") + '</span>' +
          '<span class="q-prog-txt">' + qNum + ' / ' + qTotal + '</span>' +
        '</div>' +
        '<div class="q-bar"><span style="width:' + pct + '%"></span></div>' +
        '<h2 class="q-title">' + escHtml(step.title) + '</h2>' +
        '<div class="q-hint-row"><span>' + escHtml(hintText) + '</span><span id="q-count">' + escHtml(countText) + '</span></div>' +
        bodyHtml +
        '<div class="q-nav">' + backBtn + '<button type="button" class="btn primary" data-qnext>' + nextLabel + '</button></div>' +
      '</div>';
  }

  root.innerHTML = html;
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
  return sel.length ? sel.join(" • ") : "";
}

function qRenderSummary() {
  const steps = qSteps().filter(function (s) { return s.kind !== "intro"; });
  const persona = qComputePersona();
  const answered = steps.filter(function (s) { return qFormatAnswer(s) !== ""; }).length;
  const rows = steps.map(function (s) {
    const txt = qFormatAnswer(s);
    return '<div class="q-sum-row">' +
      '<div class="q-sum-head"><span class="q-sum-sec">' + escHtml(s.section || "") + '</span><span class="q-sum-title">' + escHtml(s.title) + '</span></div>' +
      '<span class="q-sum-ans">' + (txt ? escHtml(txt) : '<em>skipped</em>') + '</span>' +
    '</div>';
  }).join("");

  const root = document.querySelector("#q-root");
  if (!root) return;
  root.innerHTML =
    '<div class="q-step q-summary">' +
      '<div class="q-top"><span class="q-sec">Summary</span><span class="q-prog-txt">' + answered + ' / ' + steps.length + ' answered</span></div>' +
      '<div class="q-bar"><span style="width:100%"></span></div>' +
      '<h2 class="q-title">Your initial profile is ready</h2>' +
      '<div class="q-persona">' +
        '<span class="eyebrow">Draft persona (from questionnaire)</span>' +
        '<p class="q-persona-name">' + escHtml(persona.name) + '</p>' +
        '<p class="q-persona-note">Refined automatically after 7 days of on-device usage data. The app tabs now show the mock demo dataset.</p>' +
      '</div>' +
      '<div class="q-sum">' + rows + '</div>' +
      '<div class="q-nav">' +
        '<button type="button" class="btn" data-qback>Back</button>' +
        '<button type="button" class="btn primary" data-qfinish>Start the app</button>' +
      '</div>' +
    '</div>';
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
        qToast("You can pick up to " + res.maxHit + " options.");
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

    if (e.target.closest("[data-qnext]")) { qAdvance(); return; }
    if (e.target.closest("[data-qback]")) { qBack(); return; }
    if (e.target.closest("[data-qfinish]")) { qExit(); return; }
  });
}

function qExit() {
  document.body.classList.remove("flow-open");
  if (Object.keys(ANSWERS).length && typeof applyPersonalization === "function") applyPersonalization();
  if (typeof goScreen === "function") goScreen("dashboard");
  qToast(typeof t === "function" ? t("qComplete") : "Questionnaire complete. Showing demo dashboard.");
}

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

document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector("#q-root")) qStart();
});
