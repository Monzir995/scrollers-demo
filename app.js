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
  { name: "Timing", value: 81, cls: "is-warm" },
  { name: "Frequency", value: 66, cls: "is-warm" },
  { name: "Interference", value: 58, cls: "" },
  { name: "Intensity", value: 49, cls: "" },
  { name: "Content", value: 44, cls: "" },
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
  { id: "g1", title: "Phone out of bed by 23:30", meta: "5 of 7 nights", done: true },
  { id: "g2", title: "Night usage under 30%", meta: "38% → 30%", done: true },
  { id: "g3", title: "Under 100 unlocks per day", meta: "Today: 118", done: false },
];

const RECS = [
  {
    id: "r1", icon: "unplug", title: "Charger away from the bed",
    why: "Environmental restructuring — removes the cue instead of relying on willpower.",
  },
  {
    id: "r2", icon: "bell-off", title: "Silence notifications after 22:00",
    why: "Prompts and cues — fewer pings means fewer pickups, no self-control needed.",
  },
];

const ACHIEVEMENTS = [
  { name: "4-day streak", icon: "flame", tone: "warm" },
  { name: "Early Bird", icon: "sunrise", tone: "green" },
  { name: "Score −10", icon: "trending-down", tone: "green" },
  { name: "Calm Week", icon: "leaf", tone: "green" },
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
function renderDims() {
  $("#dims").innerHTML = DIMS.map(
    (d) => `<div class="dim">
      <div class="dim-top"><span class="dim-name">${d.name}</span><span class="dim-val">${d.value}</span></div>
      <div class="dim-track"><span class="dim-fill ${d.cls}" style="width:${d.value}%"></span></div>
    </div>`
  ).join("");
}

/* ── trend chart ──────────────────────────────────────── */
function renderTrend() {
  const host = $("#trend-chart");
  if (!host) return;

  const w = 320, h = 152, left = 20, right = 18, top = 12, bottom = 22;
  const min = 30, max = 80;
  const all = TREND.concat(FORECAST);
  const x = (i) => left + (i * (w - left - right)) / (all.length - 1);
  const y = (v) => top + (1 - (v - min) / (max - min)) * (h - top - bottom);

  const svg = el("svg", {
    viewBox: `0 0 ${w} ${h}`, role: "img",
    "aria-label": "Risk rose from 39 to 62 over eight weeks. Forecast: 66 and 69.",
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
  fl.textContent = "FORECAST";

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

  host.addEventListener("pointermove", (ev) => {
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
    tip.innerHTML = `${best.label} · ${best.v}${best.f ? " <em>forecast</em>" : ""}`;
    tip.classList.add("is-on");
  });
  host.addEventListener("pointerleave", () => {
    tip.classList.remove("is-on");
    scrubLine.setAttribute("opacity", "0");
    scrubDot.setAttribute("opacity", "0");
  });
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
      <span class="nm">${d.name}</span>
      <span class="tr"><span class="${d.warm ? "warm" : ""}" style="width:${d.pct}%"></span></span>
      <span class="pc">${d.pct}%</span>
    </div>`
  ).join("");
}

/* ── weekly categories ────────────────────────────────── */
function renderWeekCats() {
  $("#week-stack").innerHTML = WEEK_CATS.map(
    (c) => `<span style="width:${c.pct}%;background:${c.color}"></span>`
  ).join("");
  $("#week-cats").innerHTML = WEEK_CATS.map(
    (c) => `<div class="cat">
      <span class="dt" style="background:${c.color}"></span>
      <span class="nm">${c.name}</span>
      <span class="vl">${c.pct}%</span>
    </div>`
  ).join("");

  const week = APPS.week;
  const top = [...week.rows].sort((a, b) => b.min - a.min).slice(0, 5);
  $("#week-apps").innerHTML = top.map((r) => `
    <div class="wa">
      <span class="tile-sm">${r.key ? `<img src="${LOGOS[r.key]}" alt="">` : `<i data-lucide="shapes"></i>`}</span>
      <div>
        <div class="nm">${r.name} · ${fmt(r.min)}</div>
        <div class="tr"><span style="width:${(r.min / top[0].min) * 100}%"></span></div>
      </div>
      <span class="vl">${r.cat}</span>
    </div>`).join("");
}

/* ── apps list ────────────────────────────────────────── */
function renderApps(period) {
  const data = APPS[period];
  const rows = [...data.rows].sort((a, b) => b.min - a.min);
  const max = rows[0].min;

  $("#apps-total").textContent = fmt(data.total);
  $("#apps-unlocks").textContent = data.unlocks;
  $("#apps-night").textContent = `${data.night}%`;

  $("#applist").innerHTML = rows.map((r) => `
    <div class="approw">
      <span class="tile ${r.cls}">${r.key ? `<img src="${LOGOS[r.key]}" alt="${r.name} logo">` : `<i data-lucide="${r.icon}"></i>`}</span>
      <div class="app-main">
        <div class="app-line"><span class="app-name">${r.name}</span><span class="app-dur">${fmt(r.min)}</span></div>
        <div class="app-sub"><span>${r.cat}</span><span class="sep"></span><span>${r.unlocks} unlocks</span></div>
        <div class="app-bar"><span style="width:${(r.min / max) * 100}%"></span></div>
      </div>
      <span class="night-pill${r.night >= 30 ? " hot" : ""}">${r.night}%</span>
    </div>`).join("");

  const top2 = Math.floor(((rows[0].min + rows[1].min) / data.total) * 100);
  $("#insight-title").textContent = `Two apps carry ${top2}% of ${data.label}`;
  $("#insight-text").textContent = period === "today"
    ? "Instagram and TikTok lift your Timing dimension the most, and most of that time lands after 22:00."
    : "Instagram and TikTok lead again, with most of their time after 22:00. Short sessions still add up.";

  lucide.createIcons();
}

/* ── plan ─────────────────────────────────────────────── */
function renderGoals() {
  $("#goals").innerHTML = GOALS.map(
    (g) => `<button class="goal${g.done ? " is-done" : ""}" data-goal="${g.id}" aria-pressed="${g.done}">
      <span class="goal-box"><i data-lucide="check"></i></span>
      <span class="goal-copy">
        <span class="goal-title">${g.title}</span>
        <span class="goal-meta">${g.meta}</span>
      </span>
    </button>`
  ).join("");
  syncPlan();
}

function syncPlan() {
  const done = GOALS.filter((g) => g.done).length;
  const total = GOALS.length;
  const c = 2 * Math.PI * 50;

  $("#plan-done").textContent = done;
  $("#goal-count").textContent = `${done} of ${total}`;
  $("#xp-count").textContent = `+${done * 30} XP`;
  $("#ring-fg").style.strokeDasharray = `${c}`;
  $("#ring-fg").style.strokeDashoffset = `${c * (1 - done / total)}`;

  $(".prog-title").textContent = done === total ? "Week complete" : done === 0 ? "Fresh start" : "Almost there";
  $(".prog-sub").textContent = done === total
    ? "All goals done. Sunday's check-in sets next week's plan, a little harder."
    : "One goal left before Sunday's check-in. Small steps, no penalties.";
}

function renderRecs() {
  $("#recs").innerHTML = RECS.map(
    (r) => `<article class="rec" data-rec="${r.id}">
      <div class="rec-head">
        <span class="rec-icon"><i data-lucide="${r.icon}"></i></span>
        <div>
          <p class="rec-title">${r.title}</p>
          <p class="rec-why">${r.why}</p>
        </div>
      </div>
      <div class="rec-actions">
        <button class="btn primary" data-act="accept">Accept</button>
        <button class="btn" data-act="snooze">Snooze</button>
        <button class="btn ghost" data-act="dismiss">Dismiss</button>
      </div>
    </article>`
  ).join("");
}

function renderAchievements() {
  $("#achievements").innerHTML = ACHIEVEMENTS.map(
    (a) => `<div class="ach">
      <span class="ach-ico ${a.tone === "green" ? "green" : ""}"><i data-lucide="${a.icon}"></i></span>
      <span class="ach-name">${a.name}</span>
    </div>`
  ).join("");
}

function renderPersonas() {
  const rows = [
    { name: "Night-Time Browser", pct: 78, cls: "" },
    { name: "Frequent Checker", pct: 17, cls: "dim" },
    { name: "Balanced User", pct: 5, cls: "faint" },
  ];
  $("#personas").innerHTML = rows.map(
    (r) => `<div class="persona-row">
      <div class="persona-top"><span>${r.name}</span><span>${r.pct}%</span></div>
      <div class="persona-track ${r.cls}"><span style="width:${r.pct}%"></span></div>
    </div>`
  ).join("") + `<p class="persona-note">Soft membership. One person can carry traits of several profiles.</p>`;
}

function renderToggles() {
  const rows = [
    { label: "Usage collection", icon: "smartphone", on: true },
    { label: "Mood check-in", icon: "smile", on: true },
    { label: "Predictive alerts", icon: "bell-ring", on: false },
    { label: "Anonymous research sharing", icon: "share-2", on: false },
  ];
  $("#toggles").innerHTML = rows.map(
    (r) => `<div class="row">
      <span class="row-main"><i data-lucide="${r.icon}"></i><span>${r.label}</span></span>
      <button class="switch" role="switch" aria-checked="${r.on}" aria-label="${r.label}"></button>
    </div>`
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
    btn.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  };
  btn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    sync();
    try { localStorage.setItem("scrollers-theme", next); } catch (e) {}
  });
  sync();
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
    const goal = GOALS.find((g) => g.id === btn.dataset.goal);
    goal.done = !goal.done;
    btn.classList.toggle("is-done", goal.done);
    btn.setAttribute("aria-pressed", String(goal.done));
    syncPlan();
    if (GOALS.every((g) => g.done)) toast("All three done. Sunday's check-in builds on this.");
  });

  $("#recs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const card = btn.closest(".rec");
    const title = $(".rec-title", card).textContent;
    if (btn.dataset.act === "accept") {
      card.classList.add("is-accepted");
      btn.textContent = "Added to plan";
      toast(`"${title}" added to next week.`);
    } else if (btn.dataset.act === "snooze") {
      card.classList.add("is-gone");
      toast(`"${title}" snoozed to next week.`);
    } else {
      card.classList.add("is-gone");
      toast("Dismissed. We will suggest a different cue instead.");
    }
  });

  $("#toggles").addEventListener("click", (e) => {
    const sw = e.target.closest(".switch");
    if (!sw) return;
    const on = sw.getAttribute("aria-checked") === "true";
    sw.setAttribute("aria-checked", String(!on));
    toast(`${sw.getAttribute("aria-label")} turned ${!on ? "on" : "off"}.`);
  });

  $$("[data-toast]").forEach((n) => n.addEventListener("click", () => toast(n.dataset.toast)));

  $("#mood-scale").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mood]");
    if (!btn) return;
    $$("#mood-scale button").forEach((b) => b.classList.toggle("is-picked", b === btn));
    toast("Mood saved. It stays on your device.");
  });
}

document.addEventListener("DOMContentLoaded", init);
