# Scrollers — Digital Wellbeing UI

An interactive mobile-app prototype for a digital-wellbeing product. Five screens, one consistent mock dataset, no backend, no build step.

**Live demo:** https://monzir995.github.io/scrollers-demo/ — or open `index.html` through a local server (see below); `file://` blocks the bundled web fonts.

```
python -m http.server 8000 --bind 0.0.0.0
# then open http://localhost:8000
```

On Windows you can just double-click `Open-in-Browser.bat` in the parent folder.

---

## Demo controls

The prototype ships with its own light chrome, outside the phone frame:

- **Desktop (≥1080px)** — a fixed showcase panel on the left: screen switcher (Dashboard → Profile), Dark/Light and English/العربية segmented controls, *Replay questionnaire*, *Reset demo data* (two-step confirm) and a shortcut cheat sheet. The floating pills are hidden here so controls never duplicate.
- **Phones (≤520px)** — a slim top bar with the brand, a theme button and a language button. It replaces the old floating pills that used to sit on top of the content.
- **Tablets in between** — the original floating pills remain in the top-right corner.

Keyboard shortcuts (ignored while typing): `1`–`5` jump to a screen, `T` toggles theme, `L` toggles language, `Q` replays the questionnaire, `Esc` closes an open sheet.

## Themes

The whole UI is driven by one token set with two palettes, switched from the showcase panel, the mobile bar or the floating pill. The choice is stored in `localStorage` and applied before first paint, so there is no flash on reload.

| | Dark (default) | Light |
|---|---|---|
| Screen | `#0B0F0D` ink | `#F6F3EC` warm paper |
| Card surface | `#111614` | `#FFFDF8` |
| Risk hero | `#121815` | `#07332C` deep pine |
| Accent | `#F2A65A` amber / `#CDE87A` lime | `#D97742` amber / `#0C6B5C` pine |

The risk hero stays a dark pine card in both themes — it is the focal point of the layout, not a themed surface. `.hero` remaps the ink and accent tokens locally instead of duplicating rules.

All colours live in `styles.css` under `:root` and `:root[data-theme="light"]`. Nothing is hard-coded in a rule except brand logos (Instagram, TikTok, YouTube, WhatsApp, Notion, Chrome) which must keep their own colours.

Charts are generated in `app.js` and reference the same CSS variables, so they recolour with the theme without re-rendering.

## Screens

| Tab | Contents |
|---|---|
| **Dashboard** | Greeting, risk hero `62/100 · G3 Elevated · +6 this week`, five tappable dimension rows (each opens a detail sheet), persona + forecast panels, four daily stats. The ⓘ button opens a "How the score works" sheet with the G1–G4 scale |
| **Analytics** | Weekly risk trend `39 → 62` on G2/G3/G4 bands with smooth curve, dashed forecast, value badge and scrub tooltip, interactive 24-hour bars (hover or tap any bar), category split, mood check-in |
| **Apps** | Today / week / month filters, totals strip, sort by time or by night use, seven app rows with proportional bars and night-use flags |
| **Plan** | Progress ring, XP, tickable goals (state is remembered), two recommendations with Accept / Snooze / Dismiss and an **Undo** action in the toast. Accepting a recommendation adds it to this week's goals |
| **Profile** | Profile card, persona membership bars, persisted toggles, difficulty picker sheet, check-in day sheet, real JSON export (`scrollers-export-morse.json`), retake questionnaire |

## Onboarding

A multi-step questionnaire opens on the first visit (EN/AR, intro cards, single/multi/matrix questions, summary). Completing **or** skipping it sets `scrollers-onboarded`, so reloads land straight on the dashboard. Answers are saved as you go and feed the dashboard persona, hero note and first-week goals. Replay it any time from the showcase panel, the mobile shortcut `Q`, or *Profile → Retake questionnaire*; each step has a close button and a sticky Back/Next bar.

## Bottom sheets

Score explanation, dimension detail, difficulty and check-in day use a native-feeling bottom sheet inside the phone frame: scrim tap, close button and `Esc` dismiss it, focus returns to the trigger, and the page behind stays put. Toasts move to the top while a sheet is open so they never cover the options.

## Persistence

Everything stays in this browser (`localStorage`, keys prefixed `scrollers-`): theme, language, onboarding answers, goal ticks, accepted/snoozed/dismissed recommendations, difficulty, check-in day, mood, toggles and app sort. *Reset demo data* clears them all and returns to onboarding.

## Files

```
index.html                 markup for all five screens + theme switch
styles.css                 token set, two palettes, every component
app.js                     mock data, charts, navigation, interactions
vendor/lucide.min.js       icon set (local, no CDN)
assets/                    app logos + Geist and Instrument Serif (woff2)
```

## Notes

- The name and avatar in the demo are placeholders. The avatar is a letter, not a photo — there is no image asset for it.
- All numbers are mock data held in `app.js`. Nothing is sent anywhere; only the demo preferences listed above are kept in `localStorage`.
- Colour contrast of body and label text was checked against WCAG AA (4.5:1) on the light palette across all five screens; the hero eyebrow now has its own light-on-dark token so it no longer inherits the light-theme green on the dark hero card.
- `verify.js` (Playwright, kept outside this repo in the workspace `tools/` folder) runs 62 checks across desktop/mobile, dark/light, EN/AR RTL, sheets, onboarding, persistence and export.
