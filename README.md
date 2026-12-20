# Scrollers — Digital Wellbeing UI

An interactive mobile-app prototype for a digital-wellbeing product. Five screens, one consistent mock dataset, no backend, no build step.

**Live demo:** https://monzir995.github.io/scrollers-demo/ — or open `index.html` through a local server (see below); `file://` blocks the bundled web fonts.

```
python -m http.server 8000 --bind 0.0.0.0
# then open http://localhost:8000
```

On Windows you can just double-click `Open-in-Browser.bat` in the parent folder.

---

## Themes

The whole UI is driven by one token set with two palettes, switched from the pill button in the top-right corner. The choice is stored in `localStorage` and applied before first paint, so there is no flash on reload.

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
| **Dashboard** | Greeting, risk hero `62/100 · G3 Elevated · +6 this week`, five-dimension breakdown, persona + forecast panels, four daily stats |
| **Analytics** | Weekly risk trend `39 → 62` with dashed forecast and hover tooltips, 24-hour bars, category split, mood check-in |
| **Apps** | Today / week / month filters, totals strip, seven app rows with proportional bars, night-use flags |
| **Plan** | Progress ring, XP, three tickable goals, two recommendations with Accept / Snooze / Dismiss, achievements |
| **Profile** | Profile card, persona membership bars, toggles, difficulty picker, check-in day, export |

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
- All numbers are mock data held in `app.js`. Nothing is persisted or sent anywhere.
- Colour contrast of body and label text was checked against WCAG AA (4.5:1) on the light palette across all five screens.
