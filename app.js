/* ══════════════════════════════════════════════════════════
   Scrollers — prototype logic
   Mock data, consistent across screens:
   5h 42m · 118 unlocks · 38% night · score 62 · G3
   ══════════════════════════════════════════════════════════ */

const NS = "http://www.w3.org/2000/svg";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

const fmt = (min) => {
  const h = Math.floor(min / 60), m = Math.round(min % 60);
  if (!h) return `${m}m`;
  return m ? `${h}h ${m}m` : `${h}h`;
};

/* ── data ─────────────────────────────────────────────── */
const DIMS = [
  { name: "Timing", key: "dimTiming", value: 81, cls: "is-warm" },
  { name: "Frequency", key: "dimFrequency", value: 66, cls: "is-warm" },
  { name: "Interference", key: "dimInterference", value: 58, cls: "" },
  { name: "Intensity", key: "dimIntensity", value: 49, cls: "" },
  { name: "Content", key: "dimContent", value: 44, cls: "" },
];

const TREND = [
  { w: "W42", v: 39 }, { w: "W43", v: 44 }, { w: "W44", v: 48 }, { w: "W45", v: 52 },
  { w: "W46", v: 58 }, { w: "W47", v: 55 }, { w: "W48", v: 56 }, { w: "W49", v: 62 },
];
const FORECAST = [{ w: "W50", v: 66 }, { w: "W51", v: 69 }];

const HOURLY = [25, 12, 1, 0, 0, 0, 2, 6, 8, 8, 12, 15, 18, 17, 17, 22, 24, 20, 16, 12, 8, 6, 45, 48];

const WEEK_CATS = [
  { name: "Social", pct: 46, color: "var(--cat-1)" },
  { name: "Video", pct: 27, color: "var(--cat-2)" },
  { name: "Study", pct: 15, color: "var(--cat-3)" },
  { name: "Other", pct: 12, color: "var(--cat-4)" },
];

const DAY_SPLIT = [
  { name: "Night", pct: 38, warm: true },
  { name: "Afternoon", pct: 35 },
  { name: "Morning", pct: 15 },
  { name: "Evening", pct: 12 },
];

const LOGOS = {
  instagram: "assets/instagram.svg",
  tiktok: "assets/tiktok.svg",
  youtube: "assets/youtube.svg",
  whatsapp: "assets/whatsapp.svg",
  notion: "assets/notion.svg",
  chrome: "assets/chrome-color.svg",
};

const APPS = {
  today: {
    label: "today",
    total: 342, unlocks: 118, night: 38,
    rows: [
      { name: "Instagram", key: "instagram", cls: "ig", min: 108, cat: "Social", unlocks: 26, night: 44 },
      { name: "TikTok", key: "tiktok", cls: "tt", min: 82, cat: "Video", unlocks: 18, night: 61 },
      { name: "YouTube", key: "youtube", cls: "yy", min: 58, cat: "Video", unlocks: 12, night: 33 },
      { name: "WhatsApp", key: "whatsapp", cls: "wa", min: 41, cat: "Social", unlocks: 34, night: 12 },
      { name: "Notion", key: "notion", cls: "nt", min: 22, cat: "Study", unlocks: 6, night: 0 },
      { name: "Chrome", key: "chrome", cls: "ch", min: 19, cat: "Other", unlocks: 11, night: 18 },
      { name: "Other apps", icon: "shapes", cls: "other", min: 12, cat: "Other", unlocks: 11, night: 26 },
    ],
  },
  week: {
    label: "this week",
    total: 2370, unlocks: 806, night: 38,
    rows: [
      { name: "Instagram", key: "instagram", cls: "ig", min: 720, cat: "Social", unlocks: 172, night: 41 },
      { name: "TikTok", key: "tiktok", cls: "tt", min: 430, cat: "Video", unlocks: 126, night: 52 },
      { name: "WhatsApp", key: "whatsapp", cls: "wa", min: 370, cat: "Social", unlocks: 238, night: 11 },
      { name: "Notion", key: "notion", cls: "nt", min: 356, cat: "Study", unlocks: 42, night: 0 },
      { name: "YouTube", key: "youtube", cls: "yy", min: 210, cat: "Video", unlocks: 84, night: 30 },
      { name: "Chrome", key: "chrome", cls: "ch", min: 200, cat: "Other", unlocks: 77, night: 16 },
      { name: "Other apps", icon: "shapes", cls: "other", min: 84, cat: "Other", unlocks: 67, night: 24 },
    ],
  },
  month: {
    label: "this month",
    total: 10135, unlocks: 3440, night: 37,
    rows: [
      { name: "Instagram", key: "instagram", cls: "ig", min: 3080, cat: "Social", unlocks: 742, night: 40 },
      { name: "TikTok", key: "tiktok", cls: "tt", min: 1840, cat: "Video", unlocks: 540, night: 50 },
      { name: "WhatsApp", key: "whatsapp", cls: "wa", min: 1580, cat: "Social", unlocks: 1020, night: 11 },
      { name: "Notion", key: "notion", cls: "nt", min: 1520, cat: "Study", unlocks: 180, night: 0 },
      { name: "YouTube", key: "youtube", cls: "yy", min: 900, cat: "Video", unlocks: 360, night: 29 },
      { name: "Chrome", key: "chrome", cls: "ch", min: 855, cat: "Other", unlocks: 330, night: 15 },
      { name: "Other apps", icon: "shapes", cls: "other", min: 360, cat: "Other", unlocks: 268, night: 23 },
    ],
  },
};

const GOALS = [
  { id: "g1", key: "g1", title: "Phone out of bed by 23:30", meta: "5 of 7 nights", done: true },
  { id: "g2", key: "g2", title: "Night usage under 30%", meta: "38% → 30%", done: true },
  { id: "g3", key: "g3", title: "Under 100 unlocks per day", meta: "Today: 118", done: false },
];

const RECS = [
  {
    id: "r1", icon: "unplug", titleKey: "rec1Title", whyKey: "rec1Why",
    title: "Charger away from the bed",
    why: "Environmental restructuring — removes the cue instead of relying on willpower.",
  },
  {
    id: "r2", icon: "bell-off", titleKey: "rec2Title", whyKey: "rec2Why",
    title: "Silence notifications after 22:00",
    why: "Prompts and cues — fewer pings means fewer pickups, no self-control needed.",
  },
];

const ACHIEVEMENTS = [
  { key: "ach1", name: "4-day streak", icon: "flame", tone: "warm" },
  { key: "ach2", name: "Early Bird", icon: "sunrise", tone: "green" },
  { key: "ach3", name: "Score −10", icon: "trending-down", tone: "green" },
  { key: "ach4", name: "Calm Week", icon: "leaf", tone: "green" },
];

/* ── svg helpers ──────────────────────────────────────── */
function el(name, attrs = {}, parent) {
  const node = document.createElementNS(NS, name);
  for (const [k, v] of Object.entries(attrs)) {
    /* var(--token) is a valid CSS value but NOT a valid SVG
       presentation attribute — route those through style so
       the charts follow the active theme with no re-render */
    if (typeof v === "string" && v.startsWith("var(")) node.style.setProperty(k, v);
    else node.setAttribute(k, v);
  }
  if (parent) parent.appendChild(node);
  return node;
}

/* ── hero sparkline ───────────────────────────────────── */
function renderSpark() {
  const host = $("#spark");
  if (!host) return;
  host.innerHTML = "";
  const w = 320, h = 54, pad = 4;
  const vals = TREND.map((d) => d.v);
  const min = 30, max = 70;
  const x = (i) => pad + (i * (w - pad * 2)) / (vals.length - 1);
  const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: "none" }, host);

  const grad = el("linearGradient", { id: "sparkFill", x1: 0, y1: 0, x2: 0, y2: 1 }, el("defs", {}, svg));
  el("stop", { offset: "0%", "stop-color": "var(--amber)", "stop-opacity": "0.3" }, grad);
  el("stop", { offset: "100%", "stop-color": "var(--amber)", "stop-opacity": "0" }, grad);

  const pts = vals.map((v, i) => [x(i), y(v)]);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  el("path", { d: `${d} L${w - pad},${h} L${pad},${h} Z`, fill: "url(#sparkFill)" }, svg);
  el("path", {
    d, fill: "none", stroke: "var(--amber)", "stroke-width": 1.7,
    "stroke-linecap": "round", "stroke-linejoin": "round",
  }, svg);
  el("circle", { cx: pts.at(-1)[0], cy: pts.at(-1)[1], r: 5.5, fill: "var(--amber)", "fill-opacity": "0.18" }, svg);
  el("circle", { cx: pts.at(-1)[0], cy: pts.at(-1)[1], r: 2.6, fill: "var(--hero-ink)" }, svg);
}

/* ── dimension bars ───────────────────────────────────── */
const DIM_AR = { Timing: "التوقيت", Frequency: "التكرار", Interference: "التداخل", Intensity: "الكثافة", Content: "المحتوى" };

function renderDims() {
  const ar = CURRENT_LANG === "ar";
  $("#dims").innerHTML = DIMS.map(
    (d) => `<div class="dim">
      <div class="dim-top"><span class="dim-name">${ar ? (DIM_AR[d.name] || d.name) : d.name}</span><span class="dim-val">${d.value}</span></div>
      <div class="dim-track"><span class="dim-fill ${d.cls}" style="width:${d.value}%"></span></div>
    </div>`
  ).join("");
}

/* ── trend chart ──────────────────────────────────────── */
function renderTrend() {
  const host = $("#trend-chart");
  if (!host) return;
  host.innerHTML = "";

  const w = 320, h = 152, left = 20, right = 18, top = 12, bottom = 22;
  const min = 30, max = 80;
  const all = TREND.concat(FORECAST);
  const x = (i) => left + (i * (w - left - right)) / (all.length - 1);
  const y = (v) => top + (1 - (v - min) / (max - min)) * (h - top - bottom);

  const svg = el("svg", {
    viewBox: `0 0 ${w} ${h}`, role: "img",
    "aria-label": t("trendAria"),
  }, host);

  const fx = x(TREND.length - 1);
  el("rect", { x: fx, y: top, width: w - right - fx, height: h - top - bottom, fill: "var(--forecast-bg)" }, svg);

  [40, 60, 80].forEach((v) => {
    el("line", { x1: left, x2: w - right, y1: y(v), y2: y(v), stroke: "var(--grid)", "stroke-width": 1 }, svg);
    const t = el("text", {
      x: left - 5, y: y(v) + 3, "text-anchor": "end", "font-size": "7.5",
      fill: "var(--ink-5)", "font-family": "Geist, sans-serif",
    }, svg);
    t.textContent = v;
  });

  const series = TREND.map((d, i) => [x(i), y(d.v)]);
  const d = series.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

  const grad = el("linearGradient", { id: "areaFill", x1: 0, y1: 0, x2: 0, y2: 1 }, el("defs", {}, svg));
  el("stop", { offset: "0%", "stop-color": "var(--amber)", "stop-opacity": "0.22" }, grad);
  el("stop", { offset: "100%", "stop-color": "var(--amber)", "stop-opacity": "0" }, grad);
  el("path", { d: `${d} L${series.at(-1)[0]},${h - bottom} L${series[0][0]},${h - bottom} Z`, fill: "url(#areaFill)" }, svg);

  el("path", {
    d, fill: "none", stroke: "var(--amber)", "stroke-width": 2,
    "stroke-linecap": "round", "stroke-linejoin": "round",
  }, svg);

  const fpts = [[x(TREND.length - 1), y(TREND.at(-1).v)]]
    .concat(FORECAST.map((p, i) => [x(TREND.length + i), y(p.v)]));
  el("path", {
    d: fpts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "),
    fill: "none", stroke: "var(--forecast)", "stroke-width": 1.8,
    "stroke-dasharray": "4 4", "stroke-linecap": "round",
  }, svg);
  fpts.slice(1).forEach((p, i) => {
    el("circle", { cx: p[0], cy: p[1], r: 2.4, fill: "var(--surf)", stroke: "var(--forecast)", "stroke-width": 1.5 }, svg);
    const t = el("text", {
      x: p[0], y: h - 6, "text-anchor": "middle", "font-size": "7.5",
      fill: "var(--ink-5)", "font-family": "Geist, sans-serif",
    }, svg);
    t.textContent = FORECAST[i].w;
  });

  series.forEach((p, i) => {
    const last = i === series.length - 1;
    el("circle", {
      cx: p[0], cy: p[1], r: last ? 3.2 : 2,
      fill: last ? "var(--ink)" : "var(--surf)",
      stroke: last ? "var(--ink)" : "var(--amber)", "stroke-width": last ? 0 : 1.4,
    }, svg);
    if (i % 2 === 0 || last) {
      const t = el("text", {
        x: p[0], y: h - 6, "text-anchor": "middle", "font-size": "7.5",
        fill: "var(--ink-5)", "font-family": "Geist, sans-serif",
      }, svg);
      t.textContent = TREND[i].w;
    }
  });

  const fl = el("text", {
    x: fx + 4, y: top + 9, "text-anchor": "start", "font-size": "7",
    fill: "var(--ink-6)", "font-family": "Geist, sans-serif", "letter-spacing": "0.1em",
  }, svg);
  fl.textContent = t("forecastLabel");

  /* scrub */
  const points = TREND.map((p, i) => ({ x: x(i), y: y(p.v), label: p.w, v: p.v, f: false }))
    .concat(FORECAST.map((p, i) => ({ x: x(TREND.length + i), y: y(p.v), label: p.w, v: p.v, f: true })));

  const scrubLine = el("line", {
    x1: 0, x2: 0, y1: top, y2: h - bottom,
    stroke: "var(--ink)", "stroke-width": 1, "stroke-dasharray": "3 3", opacity: 0,
  }, svg);
  const scrubDot = el("circle", { r: 4, fill: "var(--ink)", opacity: 0 }, svg);

  const tip = document.createElement("div");
  tip.className = "chart-tip";
  host.appendChild(tip);

  host.onpointermove = (ev) => {
    const rect = svg.getBoundingClientRect();
    const px = ((ev.clientX - rect.left) / rect.width) * w;
    let best = points[0];
    for (const p of points) if (Math.abs(p.x - px) < Math.abs(best.x - px)) best = p;
    scrubLine.setAttribute("x1", best.x);
    scrubLine.setAttribute("x2", best.x);
    scrubLine.setAttribute("opacity", "1");
    scrubDot.setAttribute("cx", best.x);
    scrubDot.setAttribute("cy", best.y);
    scrubDot.setAttribute("opacity", "1");
    const k = rect.width / w;
    tip.style.left = `${best.x * k}px`;
    tip.style.top = `${best.y * k}px`;
    tip.innerHTML = `${best.label} · ${best.v}${best.f ? ` <em>${t("forecastLower")}</em>` : ""}`;
    tip.classList.add("is-on");
  };
  host.onpointerleave = () => {
    tip.classList.remove("is-on");
    scrubLine.setAttribute("opacity", "0");
    scrubDot.setAttribute("opacity", "0");
  };
}

/* ── week rows ────────────────────────────────────────── */
function renderWeeklist() {
  $("#weeklist").innerHTML = TREND.slice(-5).map(
    (d) => `<div class="wk">
      <span>${d.w}</span>
      <span class="wk-track"><span class="${d.v >= 55 ? "is-risk" : ""}" style="width:${d.v}%"></span></span>
      <span class="wk-val">${d.v}</span>
    </div>`
  ).join("");
}

/* ── hourly ───────────────────────────────────────────── */
function renderHourly() {
  const host = $("#hourly");
  if (!host) return;
  const max = Math.max(...HOURLY);
  host.innerHTML = HOURLY.map((v, i) => {
    const night = i >= 22 || i <= 1;
    const peak = v === max;
    return `<span class="hour${night ? " is-night" : ""}${peak ? " is-peak" : ""}"
      style="height:${Math.max(4, (v / max) * 88)}px" title="${String(i).padStart(2, "0")}:00 · ${v}m"></span>`;
  }).join("");
}

function renderDaySplit() {
  $("#day-split").innerHTML = DAY_SPLIT.map(
    (d) => `<div class="split-row">
      <span class="nm">${t("split" + d.name)}</span>
      <span class="tr"><span class="${d.warm ? "warm" : ""}" style="width:${d.pct}%"></span></span>
      <span class="pc">${d.pct}%</span>
    </div>`
  ).join("");
}

/* ── weekly categories ────────────────────────────────── */
const CAT_KEYS = { Social: "catSocial", Video: "catVideo", Study: "catStudy", Other: "catOther" };
const catLabel = (c) => (CAT_KEYS[c] ? t(CAT_KEYS[c]) : c);
const rowName = (r) => (r.name === "Other apps" ? t("otherApps") : r.name);

function renderWeekCats() {
  $("#week-stack").innerHTML = WEEK_CATS.map(
    (c) => `<span style="width:${c.pct}%;background:${c.color}"></span>`
  ).join("");
  $("#week-cats").innerHTML = WEEK_CATS.map(
    (c) => `<div class="cat">
      <span class="dt" style="background:${c.color}"></span>
      <span class="nm">${catLabel(c.name)}</span>
      <span class="vl">${c.pct}%</span>
    </div>`
  ).join("");

  const week = APPS.week;
  const top = [...week.rows].sort((a, b) => b.min - a.min).slice(0, 5);
  $("#week-apps").innerHTML = top.map((r) => `
    <div class="wa">
      <span class="tile-sm">${r.key ? `<img src="${LOGOS[r.key]}" alt="">` : `<i data-lucide="shapes"></i>`}</span>
      <div>
        <div class="nm">${rowName(r)} · ${fmt(r.min)}</div>
        <div class="tr"><span style="width:${(r.min / top[0].min) * 100}%"></span></div>
      </div>
      <span class="vl">${catLabel(r.cat)}</span>
    </div>`).join("");
}

/* ── apps list ────────────────────────────────────────── */
function renderApps(period) {
  const data = APPS[period];
  const rows = [...data.rows].sort((a, b) => b.min - a.min);
  const max = rows[0].min;
  const ar = CURRENT_LANG === "ar";
  const catName = catLabel;
  const unlocksLbl = t("unlocksLower");

  $("#apps-total").textContent = fmt(data.total);
  $("#apps-unlocks").textContent = data.unlocks;
  $("#apps-night").textContent = `${data.night}%`;

  $("#applist").innerHTML = rows.map((r) => `
    <div class="approw">
      <span class="tile ${r.cls}">${r.key ? `<img src="${LOGOS[r.key]}" alt="${rowName(r)} logo">` : `<i data-lucide="${r.icon}"></i>`}</span>
      <div class="app-main">
        <div class="app-line"><span class="app-name">${rowName(r)}</span><span class="app-dur">${fmt(r.min)}</span></div>
        <div class="app-sub"><span>${catName(r.cat)}</span><span class="sep"></span><span>${ar ? `فُتح ${r.unlocks} مرة` : `${r.unlocks} ${unlocksLbl}`}</span></div>
        <div class="app-bar"><span style="width:${(r.min / max) * 100}%"></span></div>
      </div>
      <span class="night-pill${r.night >= 30 ? " hot" : ""}">${r.night}%</span>
    </div>`).join("");

  const top2 = Math.floor(((rows[0].min + rows[1].min) / data.total) * 100);
  const periodAr = { today: "اليوم", week: "هذا الأسبوع", month: "هذا الشهر" };
  $("#insight-title").textContent = ar
    ? `تطبيقتان تحملان ${top2}% من ${periodAr[period] || ""}`
    : `Two apps carry ${top2}% of ${data.label}`;
  $("#insight-text").textContent = ar
    ? (period === "today"
      ? "إنستغرام وتيك توك يرفعان بُعد التوقيت لديك أكثر من غيرهما، ومعظم هذا الوقت بعد الساعة 22:00."
      : "إنستغرام وتيك توك في الصدارة مجددًا، ومعظم وقتهما بعد الساعة 22:00. الجلسات القصيرة تتراكم.")
    : (period === "today"
      ? "Instagram and TikTok lift your Timing dimension the most, and most of that time lands after 22:00."
      : "Instagram and TikTok lead again, with most of their time after 22:00. Short sessions still add up.");

  lucide.createIcons();
}

/* ── questionnaire → app bridge ───────────────────────── */
let ACTIVE_GOALS = GOALS;

const PERSONA_AR = {
  "Night-Time Browser": "متصفّح الليل",
  "Frequent Checker": "كثير فحص الهاتف",
  "Social Scroller": "متقليب التواصل الاجتماعي",
  "Binge Streamer": "المتفرّج المتواصل",
  "Mobile Gamer": "لاعب الجوّال",
  "Work-Tethered": "مشدود للعمل",
  "Escape User": "الباحث عن الهروب",
  "Balanced User": "مستخدم متوازن",
};

function getQState() {
  try {
    return window.__scrollers || null;
  } catch (e) {
    return null;
  }
}

function qFirst(keys, st) {
  st = st || getQState();
  if (!st || !st.answers) return null;
  for (const k of keys) {
    const v = st.answers[k];
    if (v === undefined) continue;
    return Array.isArray(v) ? v[0] : v;
  }
  return null;
}

function qMulti(keys, st) {
  st = st || getQState();
  if (!st || !st.answers) return [];
  for (const k of keys) {
    const v = st.answers[k];
    if (v === undefined) continue;
    return Array.isArray(v) ? v : [v];
  }
  return [];
}

/* Build personalised goals from the "habits to change" answers,
   falling back to the demo defaults when the questionnaire was skipped. */
function buildGoalsFromAnswers(st) {
  const habits = qMulti(["f1718"], st);
  if (!habits.length) return GOALS;

  const labelMap = {
    "Scrolling late at night": "Phone out of bed by 23:30",
    "Checking my phone first thing in the morning": "No phone for the first 30 min",
    "Too much social media": "Social media under 30 min/day",
    "Watching short videos for too long": "Short videos under 20 min/day",
    "Checking without any purpose": "Pick up with intent only",
    "Using my phone while studying or working": "Phone away during focus time",
    "Using my phone during meals or family time": "Phone-free meals",
    "Answering notifications instantly": "Batch notifications",
    "Gaming for too long": "Gaming under 1 hour/day",
    "Switching between many apps": "One app at a time",
    "Doom-scrolling news": "News once per day",
  };
  const labelMapAr = {
    "Scrolling late at night": "الهاتف بعيد عن السرير قبل 11:30",
    "Checking my phone first thing in the morning": "بدون هاتف أول 30 دقيقة صباحًا",
    "Too much social media": "التواصل الاجتماعي أقل من 30 دقيقة يوميًا",
    "Watching short videos for too long": "الفيديوهات القصيرة أقل من 20 دقيقة يوميًا",
    "Checking without any purpose": "فتح الهاتف بهدف واضح فقط",
    "Using my phone while studying or working": "الهاتف بعيد وقت التركيز",
    "Using my phone during meals or family time": "وجبات ووقت عائلي بدون هاتف",
    "Answering notifications instantly": "الرد على الإشعارات دفعة واحدة",
    "Gaming for too long": "الألعاب أقل من ساعة يوميًا",
    "Switching between many apps": "تطبيق واحد في كل مرة",
    "Doom-scrolling news": "الأخبار مرة واحدة يوميًا",
  };
  const map = CURRENT_LANG === "ar" ? labelMapAr : labelMap;
  const meta = CURRENT_LANG === "ar" ? "من إجاباتك · الأسبوع 1" : "From your questionnaire · week 1";

  return habits.slice(0, 3).map((h, i) => ({
    id: "q" + i,
    title: map[h] || h,
    meta,
    done: false,
  }));
}

/* Personalise the risk hero note from sleep / night-use answers. */
function heroNoteFromAnswers(st) {
  const bedtime = qFirst(["d78"], st);
  const preSleep = qMulti(["d910"], st);
  const cats = qMulti(["e1011"], st);
  const nightFlag =
    bedtime === "12 - 2 am" || bedtime === "After 2 am"
      || preSleep.indexOf("Social media") >= 0
      || preSleep.indexOf("Short videos / streaming") >= 0;

  if (CURRENT_LANG === "ar") {
    if (nightFlag) return "الاستخدام الليلي هو السبب الأكبر: السهر والتقليب قبل النوم يرفعان بُعد التوقيت.";
    if (cats.indexOf("Social media") >= 0 || cats.indexOf("Short videos") >= 0) {
      return "جلسات التواصل والفيديو القصير ترفع درجتك. جرّب توقف الشاشة عند الساعة 22:00.";
    }
    return "درجتك مستقرة. حافظ على إيقاعك الحالي وراجعها يوم الأحد.";
  }

  if (nightFlag) {
    return "Night use drives it: late bedtime and pre-sleep scrolling keep your Timing dimension high.";
  }
  if (cats.indexOf("Social media") >= 0 || cats.indexOf("Short videos") >= 0) {
    return "Social and short video sessions are lifting your score. Try a 22:00 screens-off window.";
  }
  return "Your score is steady. Keep the current rhythm and revisit at Sunday's check-in.";
}

/* Read the latest questionnaire snapshot and update the dashboard + plan + profile. */
function applyPersonalization() {
  const st = getQState();
  const pTitle = document.querySelector("#screen-dashboard .panel-title");
  const pSub = document.querySelector("#screen-dashboard .panel-sub");
  const note = document.querySelector("#screen-dashboard .hero-note");
  const planEyebrow = document.querySelector("#screen-plan .head .eyebrow");

  if (!st || !st.persona) {
    if (pTitle) pTitle.textContent = t("profilePanelTitle");
    if (pSub) pSub.textContent = t("profileMatch");
    if (note) note.textContent = t("heroNote");
    if (planEyebrow) planEyebrow.textContent = t("adaptedTo");
    ACTIVE_GOALS = ACTIVE_GOALS || GOALS;
    renderGoals(ACTIVE_GOALS);
    renderPersonas();
    return;
  }

  const persona = st.persona;
  const pName = CURRENT_LANG === "ar" ? (PERSONA_AR[persona.name] || persona.name) : persona.name;
  if (pTitle) pTitle.textContent = pName;
  if (pSub) {
    const matchPct = Math.min(50 + persona.score * 9, 97);
    pSub.textContent = CURRENT_LANG === "ar" ? `تطابق ${matchPct}%` : `${matchPct}% match`;
  }
  if (note) note.textContent = heroNoteFromAnswers(st);
  if (planEyebrow) {
    planEyebrow.textContent = CURRENT_LANG === "ar"
      ? `مُعدّة لـ${pName} · G3`
      : `Adapted to ${pName} · G3`;
  }

  ACTIVE_GOALS = buildGoalsFromAnswers(st);
  renderGoals(ACTIVE_GOALS);
  renderPersonas();
  lucide.createIcons();
}

/* ── plan ─────────────────────────────────────────────── */
function renderGoals(goalsOverride) {
  const goals = goalsOverride || ACTIVE_GOALS || GOALS;
  $("#goals").innerHTML = goals.map(
    (g) => `<button class="goal${g.done ? " is-done" : ""}" data-goal="${g.id}" aria-pressed="${g.done}">
      <span class="goal-box"><i data-lucide="check"></i></span>
      <span class="goal-copy">
        <span class="goal-title">${g.key ? t(g.key + "Title") : g.title}</span>
        <span class="goal-meta">${g.key ? t(g.key + "Meta") : g.meta}</span>
      </span>
    </button>`
  ).join("");
  syncPlan();
}

function syncPlan() {
  const goals = ACTIVE_GOALS || GOALS;
  const done = goals.filter((g) => g.done).length;
  const total = goals.length;
  const c = 2 * Math.PI * 50;

  $("#plan-done").textContent = done;
  const ringOf = $("#ring-of");
  if (ringOf) ringOf.textContent = CURRENT_LANG === "ar" ? `من ${total}` : `of ${total}`;
  $("#goal-count").textContent = CURRENT_LANG === "ar" ? `${done} من ${total}` : `${done} of ${total}`;
  $("#xp-count").innerHTML = CURRENT_LANG === "ar"
    ? `<bdi dir="ltr">+${done * 30}</bdi> نقطة خبرة`
    : `+${done * 30} XP`;
  $("#ring-fg").style.strokeDasharray = `${c}`;
  $("#ring-fg").style.strokeDashoffset = `${c * (1 - done / total)}`;

  $(".prog-title").textContent = done === total ? t("weekComplete") : done === 0 ? t("freshStart") : t("almostThere");
  $(".prog-sub").textContent = done === total
    ? t("weekCompleteSub")
    : t("progSub");
}

function renderRecs() {
  $("#recs").innerHTML = RECS.map(
    (r) => `<article class="rec" data-rec="${r.id}">
      <div class="rec-head">
        <span class="rec-icon"><i data-lucide="${r.icon}"></i></span>
        <div>
          <p class="rec-title">${t(r.titleKey)}</p>
          <p class="rec-why">${t(r.whyKey)}</p>
        </div>
      </div>
      <div class="rec-actions">
        <button class="btn primary" data-act="accept">${t("accept")}</button>
        <button class="btn" data-act="snooze">${t("snooze")}</button>
        <button class="btn ghost" data-act="dismiss">${t("dismiss")}</button>
      </div>
    </article>`
  ).join("");
  lucide.createIcons();
}

function renderAchievements() {
  const ACH_AR = { "4-day streak": "سلسلة 4 أيام", "Early Bird": "الطائر المبكر", "Score −10": "الدرجة −10", "Calm Week": "أسبوع هادئ" };
  $("#achievements").innerHTML = ACHIEVEMENTS.map(
    (a) => `<div class="ach">
      <span class="ach-ico ${a.tone === "green" ? "green" : ""}"><i data-lucide="${a.icon}"></i></span>
      <span class="ach-name">${CURRENT_LANG === "ar" ? (ACH_AR[a.name] || a.name) : a.name}</span>
    </div>`
  ).join("");
}

function renderPersonas() {
  const st = getQState();
  const top = st && st.persona ? st.persona.name : "Night-Time Browser";
  const rows = [
    { name: top, pct: 78, cls: "" },
    { name: "Frequent Checker", pct: 17, cls: "dim" },
    { name: "Balanced User", pct: 5, cls: "faint" },
  ];
  const pName = (n) => (CURRENT_LANG === "ar" ? (PERSONA_AR[n] || n) : n);
  $("#personas").innerHTML = rows.map(
    (r) => `<div class="persona-row">
      <div class="persona-top"><span>${pName(r.name)}</span><span>${r.pct}%</span></div>
      <div class="persona-track ${r.cls}"><span style="width:${r.pct}%"></span></div>
    </div>`
  ).join("") + `<p class="persona-note">${CURRENT_LANG === "ar"
    ? "عضوية ناعمة. الشخص يمكنه أن يحمل سمات عدة ملفات."
    : "Soft membership. One person can carry traits of several profiles."}</p>`;
}

function renderToggles() {
  const ar = CURRENT_LANG === "ar";
  const rows = [
    { label: "Usage collection", arLabel: "جمع الاستخدام", icon: "smartphone", on: true },
    { label: "Mood check-in", arLabel: "تسجيل المزاج", icon: "smile", on: true },
    { label: "Predictive alerts", arLabel: "تنبيهات توقعية", icon: "bell-ring", on: false },
    { label: "Anonymous research sharing", arLabel: "مشاركة بحثية مجهولة", icon: "share-2", on: false },
  ];
  $("#toggles").innerHTML = rows.map(
    (r) => {
      const lbl = ar ? r.arLabel : r.label;
      return `<div class="row">
      <span class="row-main"><i data-lucide="${r.icon}"></i><span>${lbl}</span></span>
      <button class="switch" role="switch" aria-checked="${r.on}" aria-label="${lbl}"></button>
    </div>`;
    }
  ).join("");
}

/* ── toast ────────────────────────────────────────────── */
let toastTimer;
function toast(msg) {
  const box = $("#toast");
  box.textContent = msg;
  box.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-on"), 2600);
}

/* ── navigation ───────────────────────────────────────── */
function goScreen(name) {
  $$(".screen").forEach((s) => s.classList.toggle("is-active", s.id === `screen-${name}`));
  $$(".tab").forEach((t) => {
    const on = t.dataset.screen === name;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
  });
  $("#scroll").scrollTop = 0;
  requestAnimationFrame(animateBars);
}

function animateBars() {
  $$(".dim-fill").forEach((f) => {
    f.style.animation = "none";
    void f.offsetWidth;
    f.style.animation = "";
  });
}

/* ── theme switch ─────────────────────────────────────── */
function initTheme() {
  const btn = $("#theme-toggle");
  if (!btn) return;
  const sync = () => {
    const light = document.documentElement.dataset.theme === "light";
    btn.setAttribute("aria-pressed", String(light));
    btn.setAttribute("aria-label", t("themeAria"));
  };
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    sync();
    try { localStorage.setItem("scrollers-theme", next); } catch (e) {}
  });
  sync();
}

/* ── language (EN / AR) ───────────────────────────────── */
const LANG = {
  en: {
    // chrome
    themeLight: "Light",
    themeDark: "Dark",
    langEn: "EN",
    langAr: "AR",
    // bottom tab bar (kept short so labels never clip)
    tabDashboard: "Dashboard",
    tabAnalytics: "Analytics",
    tabApps: "Apps",
    tabPlan: "Plan",
    tabProfile: "Profile",
    // dashboard
    dashboard: "Dashboard",
    analytics: "Analytics",
    apps: "Apps",
    plan: "Plan",
    profile: "Profile",
    goodEvening: "Good evening, Morse",
    riskHero: "Digital wellbeing risk",
    scoreTag: "G3 · Elevated",
    delta: "6 this week",
    heroNote: "Night use drives it: 38% of your time lands after 22:00, and late unlocks rose 18%.",
    whyScore: "Why this score",
    gotoAnalytics: "Analytics",
    profilePanel: "Night-Time Browser",
    profilePanelTitle: "Night-Time Browser",
    profileMatch: "78% match",
    nextWeek: "Next week",
    trendWorsen: "Likely to worsen",
    trendChance: "68% chance",
    screenTime: "Screen time",
    nightUse: "Night use",
    unlocks: "Unlocks",
    streak: "Streak",
    // analytics
    patterns: "Patterns",
    riskTab: "Risk",
    timeTab: "Time of day",
    appsTab: "Apps",
    riskTrend: "Risk trend",
    actual: "Actual",
    forecast: "Forecast",
    trendNote: "You moved into G3 in week 46 and stayed there. Timing is the only dimension still rising.",
    lastFiveWeeks: "Last five weeks",
    whenUse: "When you use your phone",
    today: "Today",
    peak: "Peak 22:00–01:00. 38% of today's use sits in the night window.",
    nightWindow: "Night window",
    longestSession: "Longest session",
    sessions: "Sessions",
    acrossDay: "Across the day",
    appCategories: "App categories",
    thisWeek: "This week",
    weekStackNote: "Social and video take 73% of the week. Today looks different — see",
    whereWeekWent: "Where the week went",
    moodCheckin: "Mood check-in",
    optional: "Optional",
    moodQ: "How is the day sitting with you?",
    moodVeryLow: "Very low",
    moodLow: "Low",
    moodNeutral: "Neutral",
    moodGood: "Good",
    moodVeryGood: "Very good",
    moodCorr: "Across 12 check-ins, calmer days track lower risk r = −0.41. Small sample — a hint, not a verdict.",
    // apps
    screenTimeToday: "Screen time",
    moreThanYesterday: "12m more than yesterday",
    period: "Period",
    week7: "7 days",
    month30: "30 days",
    twoApps: "Two apps carry 55% of today",
    appsInsight: "Instagram and TikTok lift your Timing dimension the most, and most of that time lands after 22:00.",
    // plan
    adaptedTo: "Adapted to Night-Time Browser · G3",
    week: "Week 49",
    almostThere: "Almost there",
    progSub: "One goal left before Sunday's check-in. Small steps, no penalties.",
    xp: "+60 XP",
    thisWeeksGoals: "This week's goals",
    goalCount: "2 of 3",
    recommended: "Recommended",
    library: "Library",
    achievements: "Achievements",
    noPenalties: "No penalties",
    weekComplete: "Week complete",
    weekCompleteSub: "All goals done. Sunday's check-in sets next week's plan, a little harder.",
    freshStart: "Fresh start",
    accept: "Accept",
    snooze: "Snooze",
    dismiss: "Dismiss",
    addedToPlan: "added to next week.",
    snoozedToNext: "snoozed to next week.",
    dismissed: "Dismissed. We will suggest a different cue instead.",
    // profile
    you: "You",
    profileTitle: "Profile",
    student: "Student · joined 3 weeks ago",
    level3: "Level 3",
    xpProgress: "240 / 400 XP",
    personaMembership: "Persona membership",
    soft: "Soft",
    dataTracking: "Data and tracking",
    goalsReminders: "Goals and reminders",
    difficulty: "Difficulty",
    difficultyVal: "Adaptive",
    checkinDay: "Check-in day",
    checkinDayVal: "Sunday",
    exportData: "Export my data",
    exportVal: "JSON",
    disclaimer: "A self-awareness tool, not a diagnosis. Scores describe patterns, not a condition.",
    // common
    back: "Back",
    next: "Next",
    reviewAnswers: "Review answers",
    startTheApp: "Start the app",
    skip: "Skip to dashboard preview",
    chooseOne: "Choose one",
    notDiagnosis: "Self-awareness tool, not a medical diagnosis. In this demo, answers stay in your browser session only.",
    toastDifficulty: "Difficulty is adaptive: steps shrink or grow with your progress.",
    toastCheckin: "Check-in day is Sunday. You can move it later.",
    toastExport: "Export ready: scrollers-export-morse.json (mock).",
    toastScoreInfo: "A weighted index of 12 behaviours. Higher means more strain, not a diagnosis.",
    // dynamic / extra
    dateEyebrow: "Wednesday, 10 December",
    unlocksLower: "unlocks",
    atNight: "at night",
    otherApps: "Other apps",
    trendAria: "Risk rose from 39 to 62 over eight weeks. Forecast: 66 and 69.",
    forecastLabel: "FORECAST",
    forecastLower: "forecast",
    dimTiming: "Timing",
    dimFrequency: "Frequency",
    dimInterference: "Interference",
    dimIntensity: "Intensity",
    dimContent: "Content",
    splitNight: "Night",
    splitAfternoon: "Afternoon",
    splitMorning: "Morning",
    splitEvening: "Evening",
    catSocial: "Social",
    catVideo: "Video",
    catStudy: "Study",
    catOther: "Other",
    rec1Title: "Charger away from the bed",
    rec1Why: "Environmental restructuring — removes the cue instead of relying on willpower.",
    rec2Title: "Silence notifications after 22:00",
    rec2Why: "Prompts and cues — fewer pings means fewer pickups, no self-control needed.",
    ach1: "4-day streak",
    ach2: "Early Bird",
    ach3: "Score −10",
    ach4: "Calm Week",
    personaNote: "Soft membership. One person can carry traits of several profiles.",
    toggleUsage: "Usage collection",
    toggleMood: "Mood check-in",
    toggleAlerts: "Predictive alerts",
    toggleShare: "Anonymous research sharing",
    turnedOn: "turned on.",
    turnedOff: "turned off.",
    g1Title: "Phone out of bed by 23:30",
    g1Meta: "5 of 7 nights",
    g2Title: "Night usage under 30%",
    g2Meta: "38% → 30%",
    g3Title: "Under 100 unlocks per day",
    g3Meta: "Today: 118",
    moodSaved: "Mood saved. It stays on your device.",
    themeAria: "Switch colour theme",
    langAria: "Switch language",
    pageTitle: "Scrollers — Digital Wellbeing",
    qComplete: "Questionnaire complete. Showing demo dashboard.",
  },
  ar: {
    // chrome
    themeLight: "فاتح",
    themeDark: "داكن",
    langEn: "EN",
    langAr: "AR",
    // bottom tab bar (kept short so labels never clip)
    tabDashboard: "الرئيسية",
    tabAnalytics: "التحليلات",
    tabApps: "التطبيقات",
    tabPlan: "الخطة",
    tabProfile: "حسابي",
    // dashboard
    dashboard: "لوحة التحكم",
    analytics: "التحليلات",
    apps: "التطبيقات",
    plan: "الخطة",
    profile: "الملف الشخصي",
    goodEvening: "مساء الخير، مورس",
    riskHero: "المخاطر على رفاهيتك الرقمية",
    scoreTag: "G3 · مرتفع",
    delta: "<bdi dir=\"ltr\">+6</bdi> هذا الأسبوع",
    heroNote: "الاستخدام الليلي هو السبب الأكبر: 38% من وقتك بعد الساعة 22:00، وفتحات القفل المتأخرة زادت 18%.",
    whyScore: "ما سبب هذه الدرجة؟",
    gotoAnalytics: "التحليلات",
    profilePanel: "النمط",
    profilePanelTitle: "متصفّح الليل",
    profileMatch: "تطابق 78%",
    nextWeek: "الأسبوع القادم",
    trendWorsen: "يُرجَّح أن تزداد سوءًا",
    trendChance: "احتمال 68%",
    screenTime: "وقت الشاشة",
    nightUse: "الاستخدام الليلي",
    unlocks: "مرات فتح الهاتف",
    streak: "سلسلة الأيام",
    // analytics
    patterns: "أنماط",
    riskTab: "الخطر",
    timeTab: "أوقات الاستخدام",
    appsTab: "التطبيقات",
    riskTrend: "اتجاه الخطر",
    actual: "فعلي",
    forecast: "توقع",
    trendNote: "دخلت النطاق G3 في الأسبوع 46 وبقيت فيه. التوقيت هو البعد الوحيد الذي لا يزال يرتفع.",
    lastFiveWeeks: "آخر خمسة أسابيع",
    whenUse: "متى تستخدم هاتفك",
    today: "اليوم",
    peak: "الذروة بين 22:00 و01:00. 38% من استخدام اليوم يقع في الفترة الليلية.",
    nightWindow: "الفترة الليلية",
    longestSession: "أطول جلسة",
    sessions: "الجلسات",
    acrossDay: "طوال اليوم",
    appCategories: "فئات التطبيقات",
    thisWeek: "هذا الأسبوع",
    weekStackNote: "تطبيقات التواصل والفيديو تأخذ 73% من الأسبوع. اليوم مختلف — راجع",
    whereWeekWent: "توزيع وقت الأسبوع",
    moodCheckin: "تسجيل المزاج",
    optional: "اختياري",
    moodQ: "كيف حالك اليوم؟",
    moodVeryLow: "منخفض جداً",
    moodLow: "منخفض",
    moodNeutral: "محايد",
    moodGood: "جيد",
    moodVeryGood: "جيد جداً",
    moodCorr: "خلال 12 تسجيلًا، الأيام الأهدأ ترتبط بخطر أقل (r = −0.41). العينة صغيرة — مؤشر مبدئي وليس حكمًا نهائيًا.",
    // apps
    screenTimeToday: "وقت الشاشة",
    moreThanYesterday: "12 دقيقة أكثر من أمس",
    period: "الفترة",
    week7: "7 أيام",
    month30: "30 يومًا",
    twoApps: "تطبيقان يستهلكان 55% من وقت اليوم",
    appsInsight: "إنستغرام وتيك توك هما الأكثر تأثيرًا في بُعد التوقيت لديك، ومعظم وقتهما بعد الساعة 22:00.",
    // plan
    adaptedTo: "مُعدّة لمتصفّح الليل · G3",
    week: "الأسبوع 49",
    almostThere: "أوشكت على الإكمال",
    progSub: "باقي هدف واحد قبل مراجعة الأحد. خطوات صغيرة وبدون عقوبات.",
    xp: "+60 نقطة خبرة",
    thisWeeksGoals: "أهداف هذا الأسبوع",
    goalCount: "2 من 3",
    recommended: "مُقترَح",
    library: "المكتبة",
    achievements: "الإنجازات",
    noPenalties: "بدون عقوبات",
    weekComplete: "الأسبوع مكتمل",
    weekCompleteSub: "أنجزت كل الأهداف. مراجعة الأحد تحدد خطة الأسبوع القادم بخطوة أصعب.",
    freshStart: "بداية جديدة",
    accept: "قبول",
    snooze: "تأجيل",
    dismiss: "تجاهل",
    addedToPlan: "أُضيف للأسبوع القادم.",
    snoozedToNext: "تم التأجيل للأسبوع القادم.",
    dismissed: "تم التجاهل. سنقترح عليك بديلًا مختلفًا.",
    // profile
    you: "أنت",
    profileTitle: "الملف الشخصي",
    student: "طالب · معنا منذ 3 أسابيع",
    level3: "المستوى 3",
    xpProgress: "240 / 400 نقطة خبرة",
    personaMembership: "أنماط الشخصية",
    soft: "مرن",
    dataTracking: "البيانات والتتبع",
    goalsReminders: "الأهداف والتذكيرات",
    difficulty: "الصعوبة",
    difficultyVal: "تتكيّف تلقائيًا",
    checkinDay: "يوم المراجعة",
    checkinDayVal: "الأحد",
    exportData: "تصدير بياناتي",
    exportVal: "JSON",
    disclaimer: "أداة للتوعية الذاتية وليست تشخيصًا. الدرجات تصف أنماط سلوكك، لا حالة مرضية.",
    // common
    back: "رجوع",
    next: "التالي",
    reviewAnswers: "مراجعة الإجابات",
    startTheApp: "ابدأ التطبيق",
    skip: "تخطَّ إلى لوحة التحكم",
    chooseOne: "اختر إجابة واحدة",
    notDiagnosis: "أداة للتوعية الذاتية وليست تشخيصًا طبيًا. في هذا العرض التجريبي، إجاباتك تبقى في جلسة المتصفح فقط.",
    toastDifficulty: "الصعوبة تتكيّف تلقائيًا: الخطوات تصغر أو تكبر مع تقدمك.",
    toastCheckin: "يوم المراجعة هو الأحد. يمكنك تغييره لاحقًا.",
    toastExport: "التصدير جاهز: scrollers-export-morse.json (تجريبي).",
    toastScoreInfo: "مؤشر مرجّح من 12 سلوكًا. ارتفاعه يعني ضغطًا أكبر، وليس تشخيصًا طبيًا.",
    // dynamic / extra
    dateEyebrow: "الأربعاء، 10 ديسمبر",
    unlocksLower: "مرات الفتح",
    atNight: "ليلًا",
    otherApps: "تطبيقات أخرى",
    trendAria: "ارتفع الخطر من 39 إلى 62 خلال ثمانية أسابيع. التوقع: 66 و69.",
    forecastLabel: "توقع",
    forecastLower: "توقع",
    dimTiming: "التوقيت",
    dimFrequency: "التكرار",
    dimInterference: "التداخل",
    dimIntensity: "الكثافة",
    dimContent: "المحتوى",
    splitNight: "ليل",
    splitAfternoon: "بعد الظهر",
    splitMorning: "صباح",
    splitEvening: "مساء",
    catSocial: "اجتماعي",
    catVideo: "فيديو",
    catStudy: "دراسة",
    catOther: "أخرى",
    rec1Title: "الشاحن بعيد عن السرير",
    rec1Why: "إعادة تنظيم البيئة — إزالة المحفّز بدل الاعتماد على قوة الإرادة.",
    rec2Title: "كتم الإشعارات بعد 22:00",
    rec2Why: "الإشارات والتنبيهات — إشعارات أقل تعني فتحات أقل للهاتف، دون الاعتماد على ضبط النفس.",
    ach1: "4 أيام متتالية",
    ach2: "بداية مبكرة",
    ach3: "الدرجة −10",
    ach4: "أسبوع هادئ",
    personaNote: "عضوية مرنة. الشخص الواحد قد يحمل صفات عدة أنماط.",
    toggleUsage: "جمع الاستخدام",
    toggleMood: "تسجيل المزاج",
    toggleAlerts: "تنبيهات توقعية",
    toggleShare: "مشاركة بحثية مجهولة",
    turnedOn: "تم تفعيله.",
    turnedOff: "تم إيقافه.",
    g1Title: "الهاتف بعيد عن السرير قبل 11:30",
    g1Meta: "5 من 7 ليالٍ",
    g2Title: "الاستخدام الليلي أقل من 30%",
    g2Meta: "من 38% إلى 30%",
    g3Title: "أقل من 100 مرة أفتح فيها الهاتف يوميًا",
    g3Meta: "اليوم: 118",
    moodSaved: "تم حفظ المزاج. يبقى على جهازك.",
    themeAria: "تبديل السمة اللونية",
    langAria: "تبديل اللغة",
    pageTitle: "سكرولرز — الرفاهية الرقمية",
    qComplete: "اكتمل الاستبيان. هذه لوحة التحكم التجريبية.",
  },
};

let CURRENT_LANG = "en";

function loadLang() {
  try {
    const saved = localStorage.getItem("scrollers-lang");
    if (saved === "en" || saved === "ar") CURRENT_LANG = saved;
  } catch (e) {}
  document.documentElement.dataset.lang = CURRENT_LANG;
  document.documentElement.dir = CURRENT_LANG === "ar" ? "rtl" : "ltr";
}

function t(key) {
  return LANG[CURRENT_LANG] && LANG[CURRENT_LANG][key] !== undefined
    ? LANG[CURRENT_LANG][key]
    : LANG.en[key] || key;
}

function applyLang() {
  const isAr = CURRENT_LANG === "ar";
  document.documentElement.lang = isAr ? "ar" : "en";
  document.documentElement.dataset.lang = CURRENT_LANG;
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.title = t("pageTitle");
  // Translate static elements marked with data-t (text leaves only)
  $$("[data-t]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-t"));
  });
  // Trusted strings that need inline markup (e.g. <bdi> around +6)
  $$("[data-t-html]").forEach((el) => {
    el.innerHTML = t(el.getAttribute("data-t-html"));
  });
  // Translate placeholder attributes
  $$("[data-t-placeholder]").forEach((el) => {
    el.placeholder = t(el.getAttribute("data-t-placeholder"));
  });
  // Translate aria-label attributes
  $$("[data-t-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-t-aria")));
  });
  // Theme toggle labels
  const themeBtn = $("#theme-toggle");
  if (themeBtn) {
    themeBtn.setAttribute("aria-label", t("themeAria"));
    const light = document.documentElement.dataset.theme === "light";
    themeBtn.querySelector(".tt-to-light").textContent = t(light ? "themeDark" : "themeLight");
    themeBtn.querySelector(".tt-to-dark").textContent = t(light ? "themeLight" : "themeDark");
  }
  // Lang toggle labels
  const langBtn = $("#lang-toggle");
  if (langBtn) {
    langBtn.setAttribute("aria-label", t("langAria"));
    langBtn.querySelector(".lang-en").style.display = isAr ? "inline" : "none";
    langBtn.querySelector(".lang-ar").style.display = isAr ? "none" : "inline";
  }
}

function refreshDynamic() {
  renderSpark();
  renderDims();
  renderTrend();
  renderWeeklist();
  renderDaySplit();
  renderWeekCats();
  renderApps(document.querySelector(".chip.is-active")?.dataset.period || "today");
  renderRecs();
  renderAchievements();
  renderToggles();
  applyPersonalization();
  lucide.createIcons();
}

function initLang() {
  loadLang();
  const btn = $("#lang-toggle");
  if (!btn) return;
  const sync = () => {
    btn.setAttribute("aria-pressed", String(CURRENT_LANG === "ar"));
  };
  btn.addEventListener("click", () => {
    CURRENT_LANG = CURRENT_LANG === "en" ? "ar" : "en";
    try { localStorage.setItem("scrollers-lang", CURRENT_LANG); } catch (e) {}
    applyLang();
    sync();
    refreshDynamic();
    if (typeof window.qRerender === "function") window.qRerender();
  });
  sync();
  applyLang();
}

/* ── fit the device to any window, no page scroll ─────── */
function fitDevice() {
  const stage = $("#stage");
  const dev = $("#device");
  if (!stage || !dev) return;
  dev.style.transform = "none";
  if (window.innerWidth <= 520) return;
  const w = dev.offsetWidth;
  const h = dev.offsetHeight;
  const s = Math.min((stage.clientHeight - 20) / h, (stage.clientWidth - 20) / w, 1);
  dev.style.transform = `scale(${s})`;
}

/* ── init ─────────────────────────────────────────────── */
function init() {
  lucide.createIcons();
  initTheme();
  initLang();

  renderSpark();
  renderDims();
  renderTrend();
  renderWeeklist();
  renderHourly();
  renderDaySplit();
  renderWeekCats();
  renderApps("today");
  renderGoals();
  renderRecs();
  renderAchievements();
  renderPersonas();
  renderToggles();

  /* ── personalise from questionnaire answers (if any exist yet) ── */
  applyPersonalization();

  lucide.createIcons();
  fitDevice();
  setTimeout(animateBars, 120);

  window.addEventListener("resize", () => requestAnimationFrame(fitDevice));

  $$(".tab").forEach((t) => t.addEventListener("click", () => goScreen(t.dataset.screen)));
  $$("[data-jump]").forEach((b) => b.addEventListener("click", () => goScreen(b.dataset.jump)));

  $$(".tab-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".tab-pill").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      $$(".pane").forEach((p) => p.classList.toggle("is-active", p.dataset.panel === btn.dataset.panel));
    });
  });

  $$(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".chip").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      renderApps(btn.dataset.period);
    });
  });

  $("#goals").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-goal]");
    if (!btn) return;
    const goals = ACTIVE_GOALS || GOALS;
    const goal = goals.find((g) => g.id === btn.dataset.goal);
    if (!goal) return;
    goal.done = !goal.done;
    btn.classList.toggle("is-done", goal.done);
    btn.setAttribute("aria-pressed", String(goal.done));
    syncPlan();
    if (goals.every((g) => g.done)) toast(t("weekCompleteSub"));
  });

  $("#recs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const card = btn.closest(".rec");
    const title = $(".rec-title", card).textContent;
    if (btn.dataset.act === "accept") {
      card.classList.add("is-accepted");
      btn.textContent = t("addedToPlan");
      toast(`"${title}" ${t("addedToPlan")}`);
    } else if (btn.dataset.act === "snooze") {
      card.classList.add("is-gone");
      toast(`"${title}" ${t("snoozedToNext")}`);
    } else {
      card.classList.add("is-gone");
      toast(t("dismissed"));
    }
  });

  $("#toggles").addEventListener("click", (e) => {
    const sw = e.target.closest(".switch");
    if (!sw) return;
    const on = sw.getAttribute("aria-checked") === "true";
    sw.setAttribute("aria-checked", String(!on));
    toast(`${sw.getAttribute("aria-label")} ${t(!on ? "turnedOn" : "turnedOff")}`);
  });

  $$("[data-t-toast]").forEach((n) => n.addEventListener("click", () => toast(t(n.getAttribute("data-t-toast")))));

  $("#mood-scale").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mood]");
    if (!btn) return;
    $$("#mood-scale button").forEach((b) => b.classList.toggle("is-picked", b === btn));
    toast(t("moodSaved"));
  });
}

document.addEventListener("DOMContentLoaded", init);
