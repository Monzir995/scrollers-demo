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

/* ── local persistence (demo only, stays on device) ───── */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const val = JSON.parse(raw);
    return val === null || val === undefined ? fallback : val;
  } catch (e) { return fallback; }
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

const PREF = {
  difficulty: "Adaptive",
  checkin: 0, // 0 = Sunday
  mood: 0,
  toggles: { usage: true, mood: true, alerts: false, share: false },
  goals: {}, // done overrides by goal id
  recs: {}, // rec id -> accepted | snoozed | dismissed
  appsSort: "time", // time | night
};

function loadPrefs() {
  const saved = loadJSON("scrollers-prefs", null);
  if (!saved || typeof saved !== "object") return;
  if (typeof saved.difficulty === "string") PREF.difficulty = saved.difficulty;
  if (typeof saved.checkin === "number" && saved.checkin >= 0 && saved.checkin <= 6) PREF.checkin = saved.checkin;
  if (typeof saved.mood === "number" && saved.mood >= 0 && saved.mood <= 5) PREF.mood = saved.mood;
  if (saved.toggles && typeof saved.toggles === "object") Object.assign(PREF.toggles, saved.toggles);
  if (saved.goals && typeof saved.goals === "object") PREF.goals = saved.goals;
  if (saved.recs && typeof saved.recs === "object") PREF.recs = saved.recs;
  if (saved.appsSort === "night" || saved.appsSort === "time") PREF.appsSort = saved.appsSort;
}
function savePrefs() { saveJSON("scrollers-prefs", PREF); }

/* ── smooth path helper (Catmull-Rom → cubic Bézier) ──── */
function smoothD(pts, k = 0.17) {
  if (!pts.length) return "";
  if (pts.length === 1) return `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) * k;
    const c1y = p1[1] + (p2[1] - p0[1]) * k;
    const c2x = p2[0] - (p3[0] - p1[0]) * k;
    const c2y = p2[1] - (p3[1] - p1[1]) * k;
    d += ` C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

/* ── hero sparkline ───────────────────────────────────── */
function renderSpark() {
  const host = $("#spark");
  if (!host) return;
  host.innerHTML = "";
  const w = 320, h = 54, pad = 6;
  const vals = TREND.map((d) => d.v);
  const min = 30, max = 70;
  const x = (i) => pad + (i * (w - pad * 2)) / (vals.length - 1);
  const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
  const svg = el("svg", { viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: "none", "aria-hidden": "true" }, host);

  const grad = el("linearGradient", { id: "sparkFill", x1: 0, y1: 0, x2: 0, y2: 1 }, el("defs", {}, svg));
  el("stop", { offset: "0%", "stop-color": "var(--amber)", "stop-opacity": "0.3" }, grad);
  el("stop", { offset: "100%", "stop-color": "var(--amber)", "stop-opacity": "0" }, grad);

  const pts = vals.map((v, i) => [x(i), y(v)]);
  const d = smoothD(pts, 0.16);
  el("path", { d: `${d} L${pts.at(-1)[0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`, fill: "url(#sparkFill)" }, svg);
  el("path", {
    d, fill: "none", stroke: "var(--amber)", "stroke-width": 1.9,
    "stroke-linecap": "round", "stroke-linejoin": "round", "vector-effect": "non-scaling-stroke",
  }, svg);
  el("circle", { cx: pts.at(-1)[0], cy: pts.at(-1)[1], r: 6.5, fill: "var(--amber)", "fill-opacity": "0.18" }, svg);
  el("circle", { cx: pts.at(-1)[0], cy: pts.at(-1)[1], r: 3, fill: "var(--hero-ink)" }, svg);
}

/* ── dimension bars (tappable for detail) ─────────────── */
const DIM_AR = { Timing: "التوقيت", Frequency: "التكرار", Interference: "التداخل", Intensity: "الكثافة", Content: "المحتوى" };

function dimLabel(name) {
  return CURRENT_LANG === "ar" ? (DIM_AR[name] || name) : name;
}

function renderDims() {
  $("#dims").innerHTML = DIMS.map(
    (d) => `<button type="button" class="dim" data-dim="${d.name}">
      <span class="dim-top"><span class="dim-name">${dimLabel(d.name)}</span><span class="dim-val">${d.value}<i data-lucide="chevron-right"></i></span></span>
      <span class="dim-track"><span class="dim-fill ${d.cls}" style="width:${d.value}%"></span></span>
    </button>`
  ).join("");
}

/* ── trend chart ──────────────────────────────────────── */
function renderTrend() {
  const host = $("#trend-chart");
  if (!host) return;
  host.innerHTML = "";

  const w = 320, h = 170, left = 24, right = 18, top = 18, bottom = 26;
  const min = 30, max = 80;
  const all = TREND.concat(FORECAST);
  const x = (i) => left + (i * (w - left - right)) / (all.length - 1);
  const y = (v) => top + (1 - (v - min) / (max - min)) * (h - top - bottom);
  const font = "Geist, sans-serif";

  const svg = el("svg", {
    viewBox: `0 0 ${w} ${h}`, role: "img",
    "aria-label": t("trendAria"),
  }, host);

  /* forecast region backdrop */
  const fx = x(TREND.length - 1);
  el("rect", { x: fx, y: top - 4, width: w - right - fx + 2, height: h - top - bottom + 4, rx: 6, fill: "var(--forecast-bg)" }, svg);

  /* grade bands: G2 watchful · G3 elevated · G4 high */
  const bands = [
    { from: 30, to: 50, fill: "var(--band-g2)", label: "G2", at: 50, dy: 11 },
    { from: 50, to: 75, fill: "var(--band-g3)", label: "G3", at: 75, dy: 18 },
    { from: 75, to: 80, fill: "var(--band-g4)", label: "G4", at: 80, dy: 9 },
  ];
  bands.forEach((b) => {
    const y1 = y(b.to);
    const y2 = y(b.from);
    el("rect", { x: left, y: y1, width: w - left - right, height: Math.max(0, y2 - y1), fill: b.fill }, svg);
    const zl = el("text", {
      x: left + 5, y: y(b.at) + b.dy, "text-anchor": "start", "font-size": "8",
      "font-weight": "650", "letter-spacing": "0.1em", fill: "var(--ink-4)", "font-family": font,
    }, svg);
    zl.textContent = b.label;
  });

  /* grid lines + y ticks */
  [40, 60, 80].forEach((v) => {
    el("line", { x1: left, x2: w - right, y1: y(v), y2: y(v), stroke: "var(--grid)", "stroke-width": 1 }, svg);
    const tick = el("text", {
      x: left - 6, y: y(v) + 3, "text-anchor": "end", "font-size": "9",
      fill: "var(--ink-4)", "font-family": font,
    }, svg);
    tick.textContent = v;
  });

  /* today marker (actual → forecast boundary) */
  el("line", { x1: fx, x2: fx, y1: top - 4, y2: h - bottom, stroke: "var(--line-4)", "stroke-width": 1, "stroke-dasharray": "2 3" }, svg);

  const series = TREND.map((d, i) => [x(i), y(d.v)]);
  const dLine = smoothD(series, 0.16);

  const grad = el("linearGradient", { id: "areaFill", x1: 0, y1: 0, x2: 0, y2: 1 }, el("defs", {}, svg));
  el("stop", { offset: "0%", "stop-color": "var(--amber)", "stop-opacity": "0.26" }, grad);
  el("stop", { offset: "100%", "stop-color": "var(--amber)", "stop-opacity": "0" }, grad);
  const baseY = y(min);
  el("path", { d: `${dLine} L${series.at(-1)[0].toFixed(1)},${baseY.toFixed(1)} L${series[0][0].toFixed(1)},${baseY.toFixed(1)} Z`, fill: "url(#areaFill)" }, svg);

  el("path", {
    d: dLine, fill: "none", stroke: "var(--amber)", "stroke-width": 2.2,
    "stroke-linecap": "round", "stroke-linejoin": "round",
  }, svg);

  /* forecast (dashed, continuing from last actual point) */
  const fpts = [[x(TREND.length - 1), y(TREND.at(-1).v)]]
    .concat(FORECAST.map((p, i) => [x(TREND.length + i), y(p.v)]));
  el("path", {
    d: smoothD(fpts, 0.16),
    fill: "none", stroke: "var(--forecast)", "stroke-width": 1.9,
    "stroke-dasharray": "4 4", "stroke-linecap": "round",
  }, svg);
  fpts.slice(1).forEach((p, i) => {
    el("circle", { cx: p[0], cy: p[1], r: 2.6, fill: "var(--surf)", stroke: "var(--forecast)", "stroke-width": 1.6 }, svg);
    const ft = el("text", {
      x: p[0], y: h - 6, "text-anchor": "middle", "font-size": "9",
      fill: "var(--ink-4)", "font-family": font,
    }, svg);
    ft.textContent = FORECAST[i].w;
  });

  /* actual points + week labels */
  series.forEach((p, i) => {
    const last = i === series.length - 1;
    el("circle", {
      cx: p[0], cy: p[1], r: last ? 3.6 : 2.2,
      fill: last ? "var(--ink)" : "var(--surf)",
      stroke: last ? "var(--ink)" : "var(--amber)", "stroke-width": last ? 0 : 1.6,
    }, svg);
    if (i % 2 === 0 || last) {
      const wl = el("text", {
        x: p[0], y: h - 6, "text-anchor": "middle", "font-size": "9",
        fill: "var(--ink-4)", "font-family": font,
      }, svg);
      wl.textContent = TREND[i].w;
    }
  });

  /* value badge on the latest actual point */
  const lastP = series.at(-1);
  el("rect", { x: lastP[0] - 12, y: lastP[1] - 25, width: 24, height: 15, rx: 7.5, fill: "var(--ink)" }, svg);
  const badge = el("text", {
    x: lastP[0], y: lastP[1] - 14, "text-anchor": "middle", "font-size": "9.5",
    "font-weight": "700", fill: "var(--surf)", "font-family": font,
  }, svg);
  badge.textContent = TREND.at(-1).v;

  const fl = el("text", {
    x: w - right - 1, y: top + 5, "text-anchor": "end", "font-size": "7.5",
    "font-weight": "650", fill: "var(--ink-4)", "font-family": font, "letter-spacing": "0.1em",
  }, svg);
  fl.textContent = t("forecastLabel");

  /* scrub */
  const points = TREND.map((p, i) => ({ x: x(i), y: y(p.v), label: p.w, v: p.v, f: false }))
    .concat(FORECAST.map((p, i) => ({ x: x(TREND.length + i), y: y(p.v), label: p.w, v: p.v, f: true })));

  const scrubLine = el("line", {
    x1: 0, x2: 0, y1: top, y2: h - bottom,
    stroke: "var(--ink)", "stroke-width": 1, "stroke-dasharray": "3 3", opacity: 0,
  }, svg);
  const scrubDot = el("circle", { r: 4.5, fill: "var(--ink)", stroke: "var(--surf)", "stroke-width": 1.5, opacity: 0 }, svg);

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
      data-h="${String(i).padStart(2, "0")}" data-m="${v}"
      style="height:${Math.max(4, (v / max) * 88)}px"></span>`;
  }).join("") + `<span class="chart-tip hour-tip" id="hour-tip" aria-hidden="true"></span>`;

  const tip = $("#hour-tip", host);
  if (!tip) return;
  const show = (bar) => {
    const hh = bar.dataset.h;
    const mm = bar.dataset.m;
    tip.textContent = CURRENT_LANG === "ar" ? `${hh}:00 · ${mm} دقيقة` : `${hh}:00 · ${mm}m`;
    tip.style.left = `${bar.offsetLeft + bar.offsetWidth / 2}px`;
    tip.style.top = `${bar.offsetTop}px`;
    tip.classList.add("is-on");
  };
  host.onpointermove = (ev) => {
    const under = document.elementFromPoint(ev.clientX, ev.clientY);
    const bar = under && under.closest ? under.closest(".hour") : null;
    if (bar && host.contains(bar)) show(bar);
    else tip.classList.remove("is-on");
  };
  host.onpointerdown = host.onpointermove;
  host.onpointerleave = () => tip.classList.remove("is-on");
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
function activePeriod() {
  return document.querySelector(".chip.is-active")?.dataset.period || "today";
}

function renderApps(period) {
  const data = APPS[period];
  const byTime = [...data.rows].sort((a, b) => b.min - a.min);
  const max = byTime[0].min;
  const byNight = PREF.appsSort === "night";
  const rows = byNight
    ? [...data.rows].sort((a, b) => b.night - a.night || b.min - a.min)
    : byTime;
  const ar = CURRENT_LANG === "ar";
  const catName = catLabel;
  const unlocksLbl = t("unlocksLower");

  $("#apps-total").textContent = fmt(data.total);
  $("#apps-unlocks").textContent = data.unlocks;
  $("#apps-night").textContent = `${data.night}%`;

  const sortBtn = (id, label) => {
    const on = (PREF.appsSort === "night") === (id === "night");
    return `<button type="button" class="al-sort${on ? " is-active" : ""}" data-sort="${id}" aria-pressed="${on}">${label}${on ? `<i data-lucide="arrow-down"></i>` : ""}</button>`;
  };

  $("#applist").innerHTML =
    `<div class="applist-head" role="group" aria-label="${t("period")}">${sortBtn("time", t("sortTime"))}${sortBtn("night", t("sortNight"))}</div>` +
    rows.map((r) => `
    <div class="approw">
      <span class="tile ${r.cls}">${r.key ? `<img src="${LOGOS[r.key]}" alt="${rowName(r)} logo">` : `<i data-lucide="${r.icon}"></i>`}</span>
      <div class="app-main">
        <div class="app-line"><span class="app-name">${rowName(r)}</span><span class="app-dur">${fmt(r.min)}</span></div>
        <div class="app-sub"><span>${catName(r.cat)}</span><span class="sep"></span><span>${ar ? `فُتح ${r.unlocks} مرة` : `${r.unlocks} ${unlocksLbl}`}</span></div>
        <div class="app-bar"><span style="width:${(r.min / max) * 100}%"></span></div>
      </div>
      <span class="night-pill${r.night >= 30 ? " hot" : ""}">${r.night}%</span>
    </div>`).join("");

  const top2 = Math.floor(((byTime[0].min + byTime[1].min) / data.total) * 100);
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

function goalTitle(g) {
  if (g.titleKey) return t(g.titleKey);
  return g.key ? t(g.key + "Title") : g.title;
}
function goalMeta(g) {
  if (g.metaKey) return t(g.metaKey);
  return g.key ? t(g.key + "Meta") : g.meta;
}

/* Apply saved done-states and re-attach accepted recommendations as goals. */
function applyGoalPrefs() {
  const goals = ACTIVE_GOALS || GOALS;
  goals.forEach((g) => {
    if (Object.prototype.hasOwnProperty.call(PREF.goals, g.id)) g.done = !!PREF.goals[g.id];
  });
  Object.keys(PREF.recs).forEach((rid) => {
    if (PREF.recs[rid] !== "accepted") return;
    const id = "rec-" + rid;
    if (goals.some((g) => g.id === id)) return;
    const rec = RECS.find((r) => r.id === rid);
    if (rec) goals.push({ id, titleKey: rec.titleKey, metaKey: "recMeta", done: false });
  });
}

function addRecGoal(rec) {
  const goals = ACTIVE_GOALS || GOALS;
  const id = "rec-" + rec.id;
  if (goals.some((g) => g.id === id)) return;
  goals.push({ id, titleKey: rec.titleKey, metaKey: "recMeta", done: false });
}

function removeRecGoal(rid) {
  const goals = ACTIVE_GOALS || GOALS;
  const i = goals.findIndex((g) => g.id === "rec-" + rid);
  if (i >= 0) goals.splice(i, 1);
}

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
    applyGoalPrefs();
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
  applyGoalPrefs();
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
        <span class="goal-title">${goalTitle(g)}</span>
        <span class="goal-meta">${goalMeta(g)}</span>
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

  const left = total - done;
  const badge = $("#tab-plan-badge");
  if (badge) {
    badge.hidden = left === 0;
    badge.textContent = left > 0 ? String(left) : "";
    badge.setAttribute("aria-label", CURRENT_LANG === "ar" ? `${left} أهداف متبقية` : `${left} goals left`);
  }

  $(".prog-title").textContent = done === total ? t("weekComplete") : done === 0 ? t("freshStart") : t("almostThere");
  $(".prog-sub").textContent = done === total
    ? t("weekCompleteSub")
    : t("progSub");
}

function renderRecs() {
  const statusMap = {
    accepted: ["addedShort", "check", "is-accepted"],
    snoozed: ["snoozedShort", "clock", "is-gone"],
    dismissed: ["dismissedShort", "eye-off", "is-gone"],
  };
  $("#recs").innerHTML = RECS.map((r) => {
    const st = statusMap[PREF.recs[r.id]];
    const actions = st
      ? `<span class="rec-status"><i data-lucide="${st[1]}"></i>${t(st[0])}</span><button class="btn ghost" type="button" data-act="undo">${t("undo")}</button>`
      : `<button class="btn primary" type="button" data-act="accept">${t("accept")}</button>
         <button class="btn" type="button" data-act="snooze">${t("snooze")}</button>
         <button class="btn ghost" type="button" data-act="dismiss">${t("dismiss")}</button>`;
    return `<article class="rec${st ? " " + st[2] : ""}" data-rec="${r.id}">
      <div class="rec-head">
        <span class="rec-icon"><i data-lucide="${r.icon}"></i></span>
        <div>
          <p class="rec-title">${t(r.titleKey)}</p>
          <p class="rec-why">${t(r.whyKey)}</p>
        </div>
      </div>
      <div class="rec-actions">${actions}</div>
    </article>`;
  }).join("");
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
    { key: "usage", label: "Usage collection", arLabel: "جمع الاستخدام", icon: "smartphone" },
    { key: "mood", label: "Mood check-in", arLabel: "تسجيل المزاج", icon: "smile" },
    { key: "alerts", label: "Predictive alerts", arLabel: "تنبيهات توقعية", icon: "bell-ring" },
    { key: "share", label: "Anonymous research sharing", arLabel: "مشاركة بحثية مجهولة", icon: "share-2" },
  ];
  $("#toggles").innerHTML = rows.map(
    (r) => {
      const lbl = ar ? r.arLabel : r.label;
      const on = PREF.toggles[r.key] === true;
      return `<div class="row" data-toggle="${r.key}">
      <span class="row-main"><i data-lucide="${r.icon}"></i><span>${lbl}</span></span>
      <button class="switch" type="button" role="switch" aria-checked="${on}" aria-label="${lbl}"></button>
    </div>`;
    }
  ).join("");
}

/* ── toast (optionally with one inline action) ────────── */
let toastTimer;
function toast(msg, actionLabel, onAction) {
  const box = $("#toast");
  box.textContent = "";
  const span = document.createElement("span");
  span.textContent = msg;
  box.appendChild(span);
  if (actionLabel && typeof onAction === "function") {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "toast-act";
    b.textContent = actionLabel;
    b.addEventListener("click", () => {
      box.classList.remove("is-on");
      clearTimeout(toastTimer);
      onAction();
    }, { once: true });
    box.appendChild(b);
  }
  box.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("is-on"), actionLabel ? 4500 : 2600);
}

/* ── navigation ───────────────────────────────────────── */
const SCREENS = ["dashboard", "analytics", "apps", "plan", "profile"];
const SCREEN_ICON = {
  dashboard: "house",
  analytics: "chart-line",
  apps: "grid-2x2",
  plan: "list-checks",
  profile: "user-round",
};

function goScreen(name) {
  $$(".screen").forEach((s) => s.classList.toggle("is-active", s.id === `screen-${name}`));
  $$(".tab").forEach((t) => {
    const on = t.dataset.screen === name;
    t.classList.toggle("is-active", on);
    t.setAttribute("aria-selected", String(on));
  });
  $$(".sh-screen-btn").forEach((b) => {
    const on = b.dataset.screen === name;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", String(on));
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
function setTheme(next, persist = true) {
  const value = next === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = value;
  if (persist) { try { localStorage.setItem("scrollers-theme", value); } catch (e) {} }
  const btn = $("#theme-toggle");
  if (btn) {
    btn.setAttribute("aria-pressed", String(value === "light"));
    btn.setAttribute("aria-label", t("themeAria"));
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", value === "light" ? "#f6f3ec" : "#0b0f0d");
  syncShowcase();
}

function toggleTheme() {
  setTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
}

function initTheme() {
  const btn = $("#theme-toggle");
  if (btn) btn.addEventListener("click", toggleTheme);
  setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark", false);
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
    // showcase (demo chrome)
    shScreen: "Screen",
    shAppearance: "Appearance",
    shOnboarding: "Onboarding",
    shShortcuts: "Shortcuts",
    shDark: "Dark",
    shLight: "Light",
    shReplay: "Replay questionnaire",
    shReset: "Reset demo data",
    shResetConfirm: "Click again to confirm",
    shNote: "Answers and settings stay in this browser only.",
    shKeyJump: "Jump to screen",
    shKeyTheme: "Toggle theme",
    shKeyLang: "Toggle language",
    shKeyReplay: "Replay questionnaire",
    // sheets
    close: "Close",
    undo: "Undo",
    scoreSheetEyebrow: "Digital wellbeing risk",
    scoreSheetTitle: "How the score works",
    scoreSheetIntro: "A weighted index of 12 behaviours from the last 7 days. Higher means more strain — not a diagnosis.",
    scoreSheetDims: "What feeds into your score",
    gradeG1: "Calm",
    gradeG2: "Watchful",
    gradeG3: "Elevated",
    gradeG4: "High",
    gradeYou: "You are here",
    scoreSheetNote: "Scores describe patterns, not a condition. If things feel heavy, talk to someone you trust or a professional.",
    dimSheetMoves: "What moves it",
    dimTimingDesc: "When you use your phone — late-night scrolling and use close to bedtime push this up.",
    dimTimingTip: "Try a screens-off window 30 minutes before bed.",
    dimFrequencyDesc: "How often you pick the phone up, including quick checks with no clear purpose.",
    dimFrequencyTip: "Batch notifications and keep the phone out of reach while focusing.",
    dimInterferenceDesc: "How much phone use cuts into sleep, study, work or time with people.",
    dimInterferenceTip: "Keep meals and focus blocks phone-free.",
    dimIntensityDesc: "How long each session runs once you start — short picks versus long binges.",
    dimIntensityTip: "Set a timer before opening short-video apps.",
    dimContentDesc: "The kind of content that pulls you in most — social feeds, short video, news or games.",
    dimContentTip: "Mute or unfollow accounts that leave you drained.",
    difficultySheetTitle: "Goal difficulty",
    difficultyIntro: "How hard weekly goals feel. You can change this any time.",
    diffGentle: "Gentle",
    diffGentleDesc: "One small goal at a time.",
    diffSteady: "Steady",
    diffSteadyDesc: "Two to three goals a week.",
    diffAdaptive: "Adaptive",
    diffAdaptiveDesc: "Goals grow or shrink with your progress.",
    diffChallenging: "Challenging",
    diffChallengingDesc: "Push harder when you have momentum.",
    difficultySet: "Difficulty set to ",
    checkinSheetTitle: "Check-in day",
    checkinIntro: "When your week resets and new goals are set.",
    day0: "Sunday",
    day1: "Monday",
    day2: "Tuesday",
    day3: "Wednesday",
    day4: "Thursday",
    day5: "Friday",
    day6: "Saturday",
    checkinSet: "Check-in moved to ",
    exportDone: "Export ready: scrollers-export-morse.json",
    sortTime: "Time",
    sortNight: "At night",
    addedShort: "Added to next week's goals",
    snoozedShort: "Snoozed to next week",
    dismissedShort: "Dismissed — we'll suggest a different cue.",
    recMeta: "From recommendations · next week",
    retake: "Retake questionnaire",
    retakeVal: "Open",
    sheetCloseAria: "Close",
    removedFromPlan: "Removed from next week's goals.",
    restoredRec: "Restored.",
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
    // showcase (demo chrome)
    shScreen: "الشاشة",
    shAppearance: "المظهر",
    shOnboarding: "التهيئة",
    shShortcuts: "الاختصارات",
    shDark: "داكن",
    shLight: "فاتح",
    shReplay: "إعادة الاستبيان",
    shReset: "تصفير بيانات العرض",
    shResetConfirm: "اضغط مرة أخرى للتأكيد",
    shNote: "الإجابات والإعدادات تبقى في هذا المتصفح فقط.",
    shKeyJump: "الانتقال للشاشة",
    shKeyTheme: "تبديل السمة",
    shKeyLang: "تبديل اللغة",
    shKeyReplay: "إعادة الاستبيان",
    // sheets
    close: "إغلاق",
    undo: "تراجع",
    scoreSheetEyebrow: "المخاطر على رفاهيتك الرقمية",
    scoreSheetTitle: "كيف تُحسب الدرجة؟",
    scoreSheetIntro: "مؤشر مرجّح من 12 سلوكًا خلال آخر 7 أيام. ارتفاعه يعني ضغطًا أكبر — وليس تشخيصًا طبيًا.",
    scoreSheetDims: "ما يساهم في درجتك",
    gradeG1: "هادئ",
    gradeG2: "يقظ",
    gradeG3: "مرتفع",
    gradeG4: "عالٍ",
    gradeYou: "أنت هنا",
    scoreSheetNote: "الدرجات تصف أنماطًا وليست حالة مرضية. إن كان الأمر يثقل عليك فتحدث مع شخص تثق به أو مختص.",
    dimSheetMoves: "ما يحرّك هذا البعد",
    dimTimingDesc: "متى تستخدم هاتفك — التقليب ليلًا والاستخدام قرب النوم يرفعان هذا البعد.",
    dimTimingTip: "جرّب إيقاف الشاشة قبل النوم بنصف ساعة.",
    dimFrequencyDesc: "كم مرة ترفع الهاتف، بما فيها الفتحات السريعة بلا هدف واضح.",
    dimFrequencyTip: "اجمع الإشعارات وابقِ الهاتف بعيدًا وقت التركيز.",
    dimInterferenceDesc: "كم يقتحم استخدام الهاتف نومك ودراستك وعملك ووقتك مع الناس.",
    dimInterferenceTip: "اجعل الوجبات وفترات التركيز بلا هاتف.",
    dimIntensityDesc: "كم تطول الجلسة بعد أن تبدأ — فتحات قصيرة أم جلسات طويلة.",
    dimIntensityTip: "اضبط مؤقتًا قبل فتح تطبيقات الفيديو القصير.",
    dimContentDesc: "نوع المحتوى الذي يجذبك أكثر — التواصل، الفيديو القصير، الأخبار أم الألعاب.",
    dimContentTip: "اكتم أو ألغِ متابعة الحسابات التي تستنزفك.",
    difficultySheetTitle: "صعوبة الأهداف",
    difficultyIntro: "ما مدى صعوبة أهدافك الأسبوعية؟ يمكنك تغييرها في أي وقت.",
    diffGentle: "لطيف",
    diffGentleDesc: "هدف صغير واحد في كل مرة.",
    diffSteady: "ثابت",
    diffSteadyDesc: "هدفان إلى ثلاثة أهداف أسبوعيًا.",
    diffAdaptive: "متكيّف",
    diffAdaptiveDesc: "الأهداف تكبر أو تصغر مع تقدمك.",
    diffChallenging: "متحدٍّ",
    diffChallengingDesc: "اضغط أكثر حين تكون لديك دفعة.",
    difficultySet: "تم ضبط الصعوبة على ",
    checkinSheetTitle: "يوم المراجعة",
    checkinIntro: "متى يبدأ أسبوعك من جديد وتُحدَّد الأهداف الجديدة؟",
    day0: "الأحد",
    day1: "الاثنين",
    day2: "الثلاثاء",
    day3: "الأربعاء",
    day4: "الخميس",
    day5: "الجمعة",
    day6: "السبت",
    checkinSet: "نُقلت المراجعة إلى ",
    exportDone: "التصدير جاهز: scrollers-export-morse.json",
    sortTime: "الوقت",
    sortNight: "ليلًا",
    addedShort: "أُضيف إلى أهداف الأسبوع القادم",
    snoozedShort: "تم التأجيل للأسبوع القادم",
    dismissedShort: "تم التجاهل — سنقترح عليك بديلًا مختلفًا.",
    recMeta: "من الاقتراحات · الأسبوع القادم",
    retake: "إعادة الاستبيان",
    retakeVal: "فتح",
    sheetCloseAria: "إغلاق",
    removedFromPlan: "أُزيل من أهداف الأسبوع القادم.",
    restoredRec: "تمت الاستعادة.",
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
  renderHourly();
  renderDaySplit();
  renderWeekCats();
  renderApps(activePeriod());
  renderRecs();
  renderAchievements();
  renderToggles();
  syncDifficultyRow();
  syncCheckinRow();
  syncMood();
  applyPersonalization();
  lucide.createIcons();
}

function setLang(lang, persist = true) {
  CURRENT_LANG = lang === "ar" ? "ar" : "en";
  if (persist) { try { localStorage.setItem("scrollers-lang", CURRENT_LANG); } catch (e) {} }
  closeSheet();
  const btn = $("#lang-toggle");
  if (btn) btn.setAttribute("aria-pressed", String(CURRENT_LANG === "ar"));
  applyLang();
  refreshDynamic();
  if (typeof window.qRerender === "function") window.qRerender();
  syncShowcase();
}

function toggleLang() {
  setLang(CURRENT_LANG === "en" ? "ar" : "en");
}

function initLang() {
  loadLang();
  const btn = $("#lang-toggle");
  if (btn) btn.addEventListener("click", toggleLang);
  applyLang();
}

/* ── desktop showcase panel ───────────────────────────── */
function showcaseVisible() { return window.innerWidth >= 1080; }

function buildShowcase() {
  const host = $("#sh-screens");
  if (host && !host.children.length) {
    host.innerHTML = SCREENS.map((name, i) =>
      `<button type="button" class="sh-screen-btn" role="tab" data-screen="${name}" aria-selected="false">
        <i data-lucide="${SCREEN_ICON[name]}"></i><span class="sh-screen-name">${t(name)}</span><span class="sh-kbd" dir="ltr">${i + 1}</span>
      </button>`).join("");
  }
  syncShowcase();
}

function syncShowcase() {
  const host = $("#sh-screens");
  if (!host) return;
  $$(".sh-screen-btn", host).forEach((b) => {
    const name = b.dataset.screen;
    const label = b.querySelector(".sh-screen-name");
    if (label) label.textContent = t(name);
    const active = $(`#screen-${name}`)?.classList.contains("is-active");
    b.classList.toggle("is-active", !!active);
    b.setAttribute("aria-selected", String(!!active));
  });
  $$("[data-sh-theme]").forEach((b) => {
    const on = b.dataset.shTheme === document.documentElement.dataset.theme;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  $$("[data-sh-lang]").forEach((b) => {
    const on = b.dataset.shLang === CURRENT_LANG;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  const replay = $("#sh-replay");
  if (replay) replay.disabled = document.body.classList.contains("flow-open");
}

let resetArmed = false;
let resetTimer = null;

function initShowcase() {
  const panel = $("#showcase");
  if (!panel) return;
  buildShowcase();
  document.body.classList.toggle("has-showcase", showcaseVisible());
  window.addEventListener("resize", () => document.body.classList.toggle("has-showcase", showcaseVisible()));

  const host = $("#sh-screens");
  if (host) host.addEventListener("click", (e) => {
    const b = e.target.closest("[data-screen]");
    if (!b) return;
    if (document.body.classList.contains("flow-open") && typeof window.qExit === "function") window.qExit(true);
    goScreen(b.dataset.screen);
  });

  $$("[data-sh-theme]").forEach((b) => b.addEventListener("click", () => setTheme(b.dataset.shTheme)));
  $$("[data-sh-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.shLang)));
  $$("[data-m-theme]").forEach((b) => b.addEventListener("click", toggleTheme));
  $$("[data-m-lang]").forEach((b) => b.addEventListener("click", toggleLang));

  const replay = $("#sh-replay");
  if (replay) replay.addEventListener("click", () => {
    closeSheet();
    if (typeof window.qStart === "function") window.qStart();
  });

  const reset = $("#sh-reset");
  if (reset) reset.addEventListener("click", () => {
    const span = reset.querySelector("span");
    if (!resetArmed) {
      resetArmed = true;
      reset.classList.add("is-arming");
      if (span) span.textContent = t("shResetConfirm");
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        resetArmed = false;
        reset.classList.remove("is-arming");
        if (span) span.textContent = t("shReset");
      }, 3200);
      return;
    }
    clearTimeout(resetTimer);
    try {
      Object.keys(localStorage)
        .filter((k) => k.indexOf("scrollers-") === 0)
        .forEach((k) => localStorage.removeItem(k));
    } catch (e) {}
    location.reload();
  });

  document.addEventListener("keydown", onGlobalKey);
}

function onGlobalKey(e) {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
  const tag = ((e.target && e.target.tagName) || "").toLowerCase();
  if (tag === "input" || tag === "textarea" || (e.target && e.target.isContentEditable)) return;
  const k = e.key.toLowerCase();
  if (k === "escape") { closeSheet(); return; }
  if (k === "t") { toggleTheme(); return; }
  if (k === "l") { toggleLang(); return; }
  if (k === "q") { closeSheet(); if (typeof window.qStart === "function") window.qStart(); return; }
  if (k >= "1" && k <= "5") {
    if (document.body.classList.contains("flow-open") || isSheetOpen()) return;
    goScreen(SCREENS[Number(k) - 1]);
  }
}

/* ── fit the device to any window, no page scroll ─────── */
function fitDevice() {
  const stage = $("#stage");
  const dev = $("#device");
  if (!stage || !dev) return;
  dev.style.transform = "none";
  if (window.innerWidth <= 520) return;
  const cs = getComputedStyle(stage);
  const availW = stage.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
  const availH = stage.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
  const w = dev.offsetWidth;
  const h = dev.offsetHeight;
  const s = Math.min((availH - 24) / h, (availW - 24) / w, 1);
  dev.style.transform = `scale(${s})`;
}

/* ── bottom sheets ────────────────────────────────────── */
const DIFFICULTIES = [
  { id: "Gentle", key: "diffGentle", descKey: "diffGentleDesc", icon: "feather" },
  { id: "Steady", key: "diffSteady", descKey: "diffSteadyDesc", icon: "target" },
  { id: "Adaptive", key: "diffAdaptive", descKey: "diffAdaptiveDesc", icon: "sparkles" },
  { id: "Challenging", key: "diffChallenging", descKey: "diffChallengingDesc", icon: "flame" },
];

const DIM_INFO = {
  Timing: { desc: "dimTimingDesc", tip: "dimTimingTip" },
  Frequency: { desc: "dimFrequencyDesc", tip: "dimFrequencyTip" },
  Interference: { desc: "dimInterferenceDesc", tip: "dimInterferenceTip" },
  Intensity: { desc: "dimIntensityDesc", tip: "dimIntensityTip" },
  Content: { desc: "dimContentDesc", tip: "dimContentTip" },
};

let sheetLastFocus = null;
let sheetCloseTimer = null;

function isSheetOpen() {
  const s = $("#sheet");
  return !!s && !s.hidden && s.classList.contains("is-open");
}

function openSheet(opts) {
  const sheet = $("#sheet");
  const scrim = $("#sheet-scrim");
  if (!sheet || !scrim) return;
  clearTimeout(sheetCloseTimer);
  if (!isSheetOpen()) sheetLastFocus = document.activeElement;
  const eyebrow = $("#sheet-eyebrow");
  eyebrow.textContent = opts.eyebrow || "";
  eyebrow.hidden = !opts.eyebrow;
  $("#sheet-title").textContent = opts.title || "";
  $("#sheet-body").innerHTML = opts.html || "";
  if (window.lucide) lucide.createIcons();
  sheet.hidden = false;
  scrim.hidden = false;
  void sheet.offsetWidth;
  sheet.classList.add("is-open");
  scrim.classList.add("is-open");
  document.body.classList.add("sheet-open");
  sheet.dataset.kind = opts.kind || "";
  const target = sheet.querySelector("[aria-selected='true']") || $("#sheet-close");
  if (target) target.focus({ preventScroll: true });
}

function closeSheet() {
  const sheet = $("#sheet");
  const scrim = $("#sheet-scrim");
  if (!sheet || sheet.hidden) return;
  sheet.classList.remove("is-open");
  scrim.classList.remove("is-open");
  document.body.classList.remove("sheet-open");
  clearTimeout(sheetCloseTimer);
  sheetCloseTimer = setTimeout(() => {
    sheet.hidden = true;
    scrim.hidden = true;
    $("#sheet-body").innerHTML = "";
  }, 240);
  if (sheetLastFocus && document.contains(sheetLastFocus)) {
    try { sheetLastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  sheetLastFocus = null;
}

function openScoreSheet() {
  const grades = [
    { g: "G1", cls: "g1", name: t("gradeG1"), range: "0–24" },
    { g: "G2", cls: "g2", name: t("gradeG2"), range: "25–49" },
    { g: "G3", cls: "g3", name: t("gradeG3"), range: "50–74" },
    { g: "G4", cls: "g4", name: t("gradeG4"), range: "75–100" },
  ];
  const dims = [...DIMS].sort((a, b) => b.value - a.value).map((d) => `
    <div class="sh-dim">
      <span class="sh-dim-name">${dimLabel(d.name)}</span>
      <span class="sh-dim-track"><span class="${d.cls}" style="width:${d.value}%"></span></span>
      <span class="sh-dim-val">${d.value}</span>
    </div>`).join("");
  const html = `
    <p class="sheet-lead">${t("scoreSheetIntro")}</p>
    <div class="grade-scale" role="list">
      ${grades.map((x) => `<div class="grade ${x.cls}${x.cls === "g3" ? " is-on" : ""}" role="listitem">
        <span class="grade-id">${x.g}</span>
        <span class="grade-name">${x.name}</span>
        <span class="grade-range" dir="ltr">${x.range}</span>
        ${x.cls === "g3" ? `<span class="grade-you">${t("gradeYou")}</span>` : ""}
      </div>`).join("")}
    </div>
    <p class="sheet-sub">${t("scoreSheetDims")}</p>
    <div class="sh-dims">${dims}</div>
    <p class="sheet-foot"><i data-lucide="shield-check"></i><span>${t("scoreSheetNote")}</span></p>`;
  openSheet({ eyebrow: t("scoreSheetEyebrow"), title: t("scoreSheetTitle"), html, kind: "score" });
}

function openDimSheet(name) {
  const d = DIMS.find((x) => x.name === name);
  const info = DIM_INFO[name];
  if (!d || !info) return;
  const label = dimLabel(d.name);
  const html = `
    <div class="dim-hero">
      <div class="dim-hero-top"><span>${label}</span><strong>${d.value}<small>/100</small></strong></div>
      <div class="dim-hero-track"><span class="${d.cls}" style="width:${d.value}%"></span></div>
    </div>
    <p class="sheet-lead">${t(info.desc)}</p>
    <div class="sheet-tip">
      <i data-lucide="lightbulb"></i>
      <div><p class="sheet-sub">${t("dimSheetMoves")}</p><p class="sheet-tip-text">${t(info.tip)}</p></div>
    </div>`;
  openSheet({ eyebrow: t("whyScore"), title: label, html, kind: "dim" });
}

function openDifficultySheet() {
  const html = `<p class="sheet-lead">${t("difficultyIntro")}</p>
    <div class="opt-list" role="listbox" aria-label="${t("difficultySheetTitle")}">
      ${DIFFICULTIES.map((d) => {
        const on = PREF.difficulty === d.id;
        return `<button type="button" class="opt-row${on ? " is-on" : ""}" role="option" aria-selected="${on}" data-pick-diff="${d.id}">
          <span class="opt-ico"><i data-lucide="${d.icon}"></i></span>
          <span class="opt-copy"><span class="opt-name">${t(d.key)}</span><span class="opt-desc">${t(d.descKey)}</span></span>
          <span class="opt-check"><i data-lucide="check"></i></span>
        </button>`;
      }).join("")}
    </div>`;
  openSheet({ eyebrow: t("goalsReminders"), title: t("difficultySheetTitle"), html, kind: "difficulty" });
}

function openCheckinSheet() {
  const html = `<p class="sheet-lead">${t("checkinIntro")}</p>
    <div class="opt-list" role="listbox" aria-label="${t("checkinSheetTitle")}">
      ${[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const on = PREF.checkin === i;
        return `<button type="button" class="opt-row opt-row-plain${on ? " is-on" : ""}" role="option" aria-selected="${on}" data-pick-day="${i}">
          <span class="opt-copy"><span class="opt-name">${t("day" + i)}</span></span>
          <span class="opt-check"><i data-lucide="check"></i></span>
        </button>`;
      }).join("")}
    </div>`;
  openSheet({ eyebrow: t("goalsReminders"), title: t("checkinSheetTitle"), html, kind: "checkin" });
}

function openSheetByName(name) {
  if (name === "score") openScoreSheet();
  else if (name === "difficulty") openDifficultySheet();
  else if (name === "checkin") openCheckinSheet();
}

function diffKey(id) {
  const d = DIFFICULTIES.find((x) => x.id === id);
  return d ? d.key : "diffAdaptive";
}
function syncDifficultyRow() {
  const el = $("#row-difficulty-val");
  if (el) el.textContent = t(diffKey(PREF.difficulty));
}
function syncCheckinRow() {
  const el = $("#row-checkin-val");
  if (el) el.textContent = t("day" + PREF.checkin);
}
function syncMood() {
  $$("#mood-scale button").forEach((b) => {
    const on = Number(b.dataset.mood) === PREF.mood;
    b.classList.toggle("is-picked", on);
    b.setAttribute("aria-pressed", String(on));
  });
}

/* ── export (real JSON download) ──────────────────────── */
function buildExport() {
  const st = getQState();
  return {
    app: "Scrollers (demo)",
    exportedAt: new Date().toISOString(),
    profile: {
      name: "Morse",
      persona: st && st.persona ? st.persona.name : "Night-Time Browser",
      matchPct: st && st.persona ? Math.min(50 + st.persona.score * 9, 97) : 78,
    },
    score: { value: 62, grade: "G3", label: t("scoreTag") },
    dimensions: DIMS.map((d) => ({ name: d.name, value: d.value })),
    trend: { actual: TREND, forecast: FORECAST },
    apps: {
      today: APPS.today.rows.map((r) => ({ name: r.name, minutes: r.min, category: r.cat, unlocks: r.unlocks, nightPct: r.night })),
      weekTotalMinutes: APPS.week.total,
      monthTotalMinutes: APPS.month.total,
    },
    goals: (ACTIVE_GOALS || GOALS).map((g) => ({ id: g.id, title: goalTitle(g), done: !!g.done })),
    recommendations: RECS.map((r) => ({ id: r.id, title: t(r.titleKey), status: PREF.recs[r.id] || "new" })),
    preferences: {
      theme: document.documentElement.dataset.theme,
      language: CURRENT_LANG,
      difficulty: PREF.difficulty,
      checkinDay: t("day" + PREF.checkin),
      mood: PREF.mood || null,
      toggles: PREF.toggles,
    },
    questionnaire: st ? { persona: st.persona, answers: st.answers } : null,
  };
}

function exportData() {
  try {
    const blob = new Blob([JSON.stringify(buildExport(), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "scrollers-export-morse.json";
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  } catch (e) {}
  toast(t("exportDone"));
}

function initSheets() {
  const scrim = $("#sheet-scrim");
  const closeBtn = $("#sheet-close");
  if (scrim) scrim.addEventListener("click", closeSheet);
  if (closeBtn) closeBtn.addEventListener("click", closeSheet);

  const body = $("#sheet-body");
  if (body) body.addEventListener("click", (e) => {
    const diff = e.target.closest("[data-pick-diff]");
    if (diff) {
      PREF.difficulty = diff.dataset.pickDiff;
      savePrefs();
      syncDifficultyRow();
      closeSheet();
      toast(`${t("difficultySet")}${t(diffKey(PREF.difficulty))}.`);
      return;
    }
    const day = e.target.closest("[data-pick-day]");
    if (day) {
      PREF.checkin = Number(day.dataset.pickDay);
      savePrefs();
      syncCheckinRow();
      closeSheet();
      toast(`${t("checkinSet")}${t("day" + PREF.checkin)}.`);
    }
  });

  $$("[data-sheet]").forEach((n) => n.addEventListener("click", () => openSheetByName(n.dataset.sheet)));
  $$('[data-action="export"]').forEach((n) => n.addEventListener("click", exportData));
  $$('[data-action="retake"]').forEach((n) => n.addEventListener("click", () => {
    closeSheet();
    if (typeof window.qStart === "function") window.qStart();
  }));
}

/* ── init ─────────────────────────────────────────────── */
function init() {
  lucide.createIcons();
  loadPrefs();
  initTheme();
  initLang();
  initShowcase();
  initSheets();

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
  syncDifficultyRow();
  syncCheckinRow();
  syncMood();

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

  const applist = $("#applist");
  if (applist) applist.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-sort]");
    if (!btn) return;
    PREF.appsSort = btn.dataset.sort === "night" ? "night" : "time";
    savePrefs();
    renderApps(activePeriod());
  });

  const dims = $("#dims");
  if (dims) dims.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-dim]");
    if (btn) openDimSheet(btn.dataset.dim);
  });

  $("#goals").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-goal]");
    if (!btn) return;
    const goals = ACTIVE_GOALS || GOALS;
    const goal = goals.find((g) => g.id === btn.dataset.goal);
    if (!goal) return;
    goal.done = !goal.done;
    PREF.goals[goal.id] = goal.done;
    savePrefs();
    btn.classList.toggle("is-done", goal.done);
    btn.setAttribute("aria-pressed", String(goal.done));
    syncPlan();
    if (goals.every((g) => g.done)) toast(t("weekCompleteSub"));
  });

  $("#recs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const card = btn.closest(".rec");
    if (!card) return;
    const rid = card.dataset.rec;
    const rec = RECS.find((r) => r.id === rid);
    if (!rec) return;
    const act = btn.dataset.act;
    const title = t(rec.titleKey);

    if (act === "undo") {
      delete PREF.recs[rid];
      savePrefs();
      removeRecGoal(rid);
      renderRecs();
      renderGoals(ACTIVE_GOALS || GOALS);
      toast(t("restoredRec"));
      return;
    }

    if (act === "accept") {
      PREF.recs[rid] = "accepted";
      savePrefs();
      addRecGoal(rec);
      renderRecs();
      renderGoals(ACTIVE_GOALS || GOALS);
      toast(`"${title}" ${t("addedToPlan")}`, t("undo"), () => undoRec(rid));
    } else if (act === "snooze") {
      PREF.recs[rid] = "snoozed";
      savePrefs();
      renderRecs();
      toast(`"${title}" ${t("snoozedToNext")}`, t("undo"), () => undoRec(rid));
    } else {
      PREF.recs[rid] = "dismissed";
      savePrefs();
      renderRecs();
      toast(t("dismissed"), t("undo"), () => undoRec(rid));
    }
  });

  function undoRec(rid) {
    delete PREF.recs[rid];
    savePrefs();
    removeRecGoal(rid);
    renderRecs();
    renderGoals(ACTIVE_GOALS || GOALS);
    toast(t("restoredRec"));
  }

  $("#toggles").addEventListener("click", (e) => {
    const sw = e.target.closest(".switch");
    if (!sw) return;
    const row = sw.closest(".row");
    const key = row ? row.dataset.toggle : "";
    const on = sw.getAttribute("aria-checked") === "true";
    if (key) PREF.toggles[key] = !on;
    savePrefs();
    sw.setAttribute("aria-checked", String(!on));
    toast(`${sw.getAttribute("aria-label")} ${t(!on ? "turnedOn" : "turnedOff")}`);
  });

  $$("[data-t-toast]").forEach((n) => n.addEventListener("click", () => toast(t(n.getAttribute("data-t-toast")))));

  $("#mood-scale").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mood]");
    if (!btn) return;
    PREF.mood = Number(btn.dataset.mood);
    savePrefs();
    syncMood();
    toast(t("moodSaved"));
  });
}

document.addEventListener("DOMContentLoaded", init);
