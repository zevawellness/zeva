# ZEVA — Visual / UX Audit

**URL:** https://zevawellness.github.io/zeva/
**Audited:** 2026-12-09 · Playwright/Chromium via `claude-seo.ps1` — `doctor: browser_ready=true, ready=true`; `render_page.py` reported `"sandbox": true` (no sandbox warning to report), `render_engine: playwright-chromium`, accessibility tree present, no console errors.
**Evidence base:** `{output_dir}/raw/homepage.html` + live `assets/css/style.min.css` + live `assets/js/main.min.js` (sticky bar is JS-injected, not in raw HTML) + rendered DOM/a11y tree (raw 30 links → rendered 32; +3 words "Call WhatsApp Directions" = injected bar) + screenshots below.

## Screenshots (in `../screenshots/`)

| File | Viewport | What it proves |
|---|---|---|
| `zevawellness_github_io_desktop.png` | 1920×1080 | Desktop ATF: H1, both hero CTAs, quick-actions, Quick-answer, 5★ proof **and full hero photo** visible |
| `zevawellness_github_io_laptop.png` | 1366×768 | Hero CTAs visible; hero photo bottom ~20% cropped by fold; proof/Quick-answer below fold |
| `zevawellness_github_io_tablet.png` | 768×1024 | **Broken header at 768px** (see H3); hero photo only a sliver at bottom edge |
| `zevawellness_github_io_mobile.png` | 375×812 | Mobile ATF: offer strip (3 lines), H1, lede, Call + WhatsApp buttons visible, **hero photo 0% visible**, sticky bar at bottom |
| `zevawellness_github_io_mobile_full.png` | 375 CSS px wide, ~13,149 CSS px tall full page | Page-length, form stacking in `#book` CTA band, footer. (Mid-page band across the stitch after the hero is a fixed-bar capture artefact, not a layout bug.) |

No horizontal scroll visible at any tested width (headings, buttons and the sticky bar fit; `body{overflow-x:hidden}` is also set).

---

## Critical

### C1 — Hero photo contradicts the core "women-only" promise, and its alt text is false
- **Where:** `.hero-art` right column (desktop/laptop screenshots, fully visible at 1920px).
- **Evidence:** Photo shows one standing woman doing manual/physio treatment on a prone client on an orange couch. It is **not** "women strength training together" (the `img alt` and `og:image:alt`). The prone client's presentation (short dark hair, build, black tee) reads male/ambiguous to a first-time viewer — for a studio whose #1 differentiator is "every person in the room is a woman / no audience" (hero trust row, FAQ, lede), the first image a visitor studies raises the opposite question in the first 2 seconds.
- **Compounding overlays:** giant soft-light `ZEVA` word across the lower third obscures the prone subject; a peach decorative orb (top-right) reads as a floating exercise ball covering the photo corner; the circular spinning badge (bottom-left, `left:-4%` inside `overflow:hidden`) is **clipped by the container edge** — its ring text is cut off in both desktop and laptop shots. The only unobscured face is the standing woman's.
- **Fix:** Replace with an unmistakable photo of women strength-training together (multiple women, faces visible, gym floor), remove/relocate overlays so faces are never covered, stop the badge overlapping/clipping, and make alt text describe the actual photo.

### C2 — Sticky-bar "Call" button fails WCAG 2.2 AA contrast (primary mobile CTA)
- ` .call-bar__call{background:#c07a8c;color:#fff}` — white on `#c07a8c` = **3.28:1** (computed from live CSS tokens). Text is 13.5px/600, i.e. normal text, needs 4.5:1 (AA). Visible in the mobile screenshot: white "Call" is washed out on pale pink vs. the crisp dark text on the green WhatsApp and cream Directions pills.
- **Fix:** Darken Call pill to `--rose-ink #8a3f54` (white on it = 6.74:1, already the hero `.btn` colour) or use ink text.

---

## High

### H1 — Tablet header (761–980px) collapses: 3-line brand + 3-line vertical CTA pill
- **Evidence:** tablet screenshot at 768px. `.nav-toggle` only appears ≤760px and `.nav-call` hides ≤980px, but at 761–980px the full desktop nav row (6 links + gaps `1.7rem`, nav gap `2rem`) plus brand plus "Book a free trial" must fit one row. Result: brand sub-text `WOMEN'S FITNESS & WELLNESS` wraps to 3 lines, and the "Book a free trial" button wraps into a narrow vertical pill ("Book / a / free / trial" stacked). Header grows well beyond `--header-h:78px`, so `scroll-padding-top:calc(var(--header-h)+16px)` anchor offset is also wrong in this range.
- **Fix:** Move the hamburger breakpoint to ~980px (hide full nav ≤980px), or let the CTA button `white-space:nowrap` and shrink nav gaps/font between 761–980px.

### H2 — Mobile above-the-fold: photo and proof are invisible; hero CTA sits at the very bottom (below fold on small phones)
- **Evidence (375×812 screenshot):** offer strip wraps to **3 lines** and splits the phone number mid-link ("call +91 / 99818 45253"); then sticky header (68px), eyebrow (2 lines), H1 (3 lines), lede (6 lines). The primary "Call to book a free trial" button only appears at ≈74% of viewport height and the ghost "WhatsApp us" button just above the sticky bar. **Hero photo, quick-actions, trust row, Quick-answer box and 5.0★/89-reviews proof are all below the fold** — on mobile the photo comes after the *entire* copy column (`.hero-inner` becomes 1 column ≤980px). At 375×667 (iPhone SE class) the Call button's bottom lands on the fold and the hero WhatsApp button is fully below it.
- Value proposition itself is textually clear (eyebrow "Women-only gym · Khatiwala Tank, Indore" + H1 + lede naming strength/yoga/Zumba/physio + "minutes from MG Road"), and the sticky bar keeps Call/WhatsApp/Directions always reachable — that rescues conversion, but the visual proof (real women training, ratings) that sells a women-only studio is absent from the first mobile screen.
- **Fix:** Shorten the mobile offer strip to one line (or drop the phone number from it — it duplicates the sticky bar), tighten hero top padding/H1-lede spacing on mobile, and/or move the hero-art above the Quick-answer box in the mobile column order.

### H3 — Duplicated contact CTAs everywhere; sticky bar is always-on with no dismiss
- Above the fold a mobile user is offered Call/WhatsApp in **four** places: offer strip, hero buttons, quick-actions (Directions + a tel: link disguised as "Open 6 am–9 pm"), and the JS-injected sticky bar (Call/WhatsApp/Directions). Desktop adds nav-call + "Book a free trial". All go to 2–3 destinations, so this is choice noise, not choice.
- The sticky bar (`.call-bar`, injected by `main.min.js` at end of `<body>`, `role="region" aria-label="Quick contact"`) never dismisses, occupies ~55px + safe-area of every mobile viewport (~7% of 812px height, ~8% of a 667px phone), and covers whatever scrolls beneath it (visible in the mobile screenshot covering the rule/content peeking under the hero WhatsApp button).
- **Fix:** Keep the sticky bar (it is the mobile conversion path) but remove the redundant hero/quick-action duplicates on mobile, or slim the bar to Call/WhatsApp only.

### H4 — Lead form (`#book`, name/phone → WhatsApp): small inputs trigger iOS zoom, no visible labels, weak validation, no confirmation
- Markup: `<form class="mini-lead" data-whatsapp-form novalidate>`, inputs `placeholder="Your name" / "Phone number"`, `aria-label` only (no visible `<label>`), `autocomplete=name/tel`, `inputmode=tel`, `type=tel` — the last three are good.
- **Input font is 0.95rem = 15.2px** (`.mini-lead__row input{font:500 0.95rem/1 …}`) — below 16px, so iOS Safari auto-zooms on focus. Field height itself is fine (42–48px, see tap-target table).
- **Validation:** JS handler only checks `if (!name || !phone) { leadForm.reportValidity(); return; }`. It never enforces the input's `pattern="[0-9+][0-9 ]{9,14}"`/`title` before opening `wa.me/919981845253?text=…` — a mistyped/letter-containing phone goes straight into the WhatsApp message. There is no inline error text, `aria-invalid`, or error summary; the user depends on the native bubble, and the form carries `novalidate`.
- **No completion state on the page:** `window.open(url,"_blank","noopener")` (synchronous, so popup-blocker risk is low — good) sends the user to WhatsApp to press Send themselves. The microcopy "We'll open WhatsApp with your details ready to send" sets that expectation well, but after returning there is no "We opened WhatsApp — if nothing happened, tap Chat on WhatsApp" confirmation/fallback message in the band (adjacent Call/Chat ghost buttons partially mitigate).
- **Fix:** 16px input font; visible labels; JS-side phone check (strip spaces, 10–15 digits) with an inline `role="alert"` message linked via `aria-describedby`; show a status line after submit.

### H5 — Contrast failures beyond the sticky bar (measured from live tokens)
| Pair | Ratio | Verdict |
|---|---|---|
| Sticky Call: `#fff` on `#c07a8c` | **3.28:1** | FAIL AA normal (needs 4.5) — see C2 |
| Footer bottom: cream 45% on ink `#241722` → `#857c80`, 0.78rem (12.5px) | **4.25:1** | FAIL AA normal (marginal) — Privacy/Terms line |
| Focus indicator in dark bands: `:focus-visible` outline `var(--rose-ink) #8a3f54` on ink `#241722` | **2.39:1** | FAIL 3:1 for focus/UI indicators (CTA-band buttons, footer links). Inputs override with peach (9.61:1, pass) |
| Ghost-button border: `rgba(36,23,34,.22)` on cream → `#ccc6c4` | **1.58:1** | FAIL 1.4.11 boundary contrast — the hero "WhatsApp us" ghost button is a barely-visible hairline on cream in the mobile shot |
| Hero star glyphs `#d9a227` on cream | 2.15:1 | Decorative (`aria-hidden`) and rating is repeated in text ("Rated 5.0"), so acceptable — noted only |

Everything else measured passes comfortably: muted on cream 6.13:1, rose-ink on cream / cream on rose-ink 6.74:1, ink on cream 16.13:1, WhatsApp pill `#06301a` on `#25d366` 7.33:1, form placeholder ~7.14:1, sage meta 5.36:1 — the palette is fundamentally sound; three specific pairings are not.

---

## Medium

### M1 — Tap targets: AA-minimum (24px) mostly met, 48px mobile guideline missed on the main thumb actions
Computed from live CSS (heights at inherited 1.65 line-height where no explicit line-height is set):

| Element | Size | WCAG 2.2 AA 2.5.8 (≥24px / spacing) | 48px guideline |
|---|---|---|---|
| Hero `.btn` | `min-height:50px`, full-width ≤420px | ✅ Pass | ✅ Pass |
| Sticky-bar links | padding 12px + 13.5px text = **~37.5px** tall, ~114px wide at 375px | ✅ Pass | ❌ Under — on the *primary* mobile action |
| `.quick-actions__item` | no padding; 14.5px + 12.5px stacked = ~34.6px | ✅ Pass | ❌ Under |
| `.nav-toggle` | 46×46px | ✅ Pass | ~Borderline (2px under) |
| Mobile nav links | 0.85rem vertical padding, 1rem text ≈ 43–49px | ✅ Pass | ~Borderline |
| Desktop/tablet nav links | 0.35rem padding, 0.9rem ≈ 35px tall, 27px gaps | ✅ Pass (spacing) | ❌ Under — matters at 768px tablet touch (see H1) |
| `.faq summary` | 1.05rem padding ≈ 59px | ✅ Pass | ✅ Pass |
| Form inputs / submit | 48px (`min-height`) | ✅ Pass | ✅ (exactly) |
| Offer-strip links | 0.82rem inline ≈ 21.6px line box, number splits across lines on mobile | ⚠️ Likely covered by inline-link exception, but the tap area fragments across two lines | ❌ |
| Footer links | 0.9rem ≈ 23.8px rows, 9.6px row gaps; footer-bottom 0.78rem ≈ 20.6px inline | ⚠️ Passes only via spacing/inline exceptions | ❌ |

No main CTA fails the 24px AA floor outright; the issue is finger comfort on the always-visible mobile bar.

### M2 — Sticky-bar overlap mechanics (footer, anchors, keyboard)
- Good design intent: `@media(max-width:760px){ .call-bar{display:flex} body{padding-bottom:76px} }` reserves space before JS even injects the bar (fixed positioning → no CLS from injection), and bar height without safe-area is ~55.5px (9px pad + 37.5px links + 9px pad) < 76px, so at absolute bottom the footer clears it by ~20px on typical Android Chrome.
- Risk: bar height grows by `env(safe-area-inset-bottom)` while body padding does not — if the device reports a home-indicator inset >~20px, the last ~14px (footer-bottom Privacy/Terms line) sits under the bar at max scroll. The viewport meta has no `viewport-fit=cover`, which limits when the inset is non-zero, so this is conditional — verify on a real iPhone.
- There is no `scroll-margin-bottom`/`padding-bottom` offset for anchor targets (only `scroll-padding-top` for the header): sections jumped to mid-page can have their lower content pass under the bar, and when the mobile keyboard opens for the `#book` form the fixed bar stays glued to the visual viewport bottom over the focused field area.
- A11y note: bar is appended after `<footer>`, so screen-reader/keyboard order meets "Quick contact" Call/WhatsApp/Directions *after* the footer content, duplicating ~10 existing tel:/wa.me links on the page. Labelled and icon-hidden correctly, but landmark-after-contentinfo is unusual ordering.

### M3 — Tiny text sizes
Brand sub-text is **0.58rem ≈ 9.3px** (and wraps to 3 lines at tablet width, H1); eyebrow 0.74rem ≈ 11.8px; hero-trust 0.8rem ≈ 12.8px; footer-bottom 0.78rem ≈ 12.5px; program-meta 0.72rem ≈ 11.5px. Ratios pass (see H5 table) but sizes are small for the likely demographic. Body/lede are a healthy 16px/16.3px on mobile (no forced zoom except form inputs, H4).

### M4 — Layout-shift & motion risks (mostly well controlled)
- **Good:** hero photo container has `aspect-ratio:1/1.05` + img `width/height` + `preload` webp + `fetchpriority=high`; map iframes have fixed heights; `.reveal` uses transform/opacity only; sticky bar is fixed with CSS-reserved body padding; `prefers-reduced-motion` disables animations, marquee and parallax in both CSS and JS.
- **Risks:** (1) Google Fonts (`Fraunces`, `Manrope`, `display=swap`, no preload/`size-adjust`) — fallback metrics rewrap the tight 3-line mobile H1 and the already-wrapping offer strip, shifting everything below the fold line; (2) tablet header height instability (H1) vs fixed scroll-padding; (3) hero scroll parallax: JS sets `--hero-p` so `.hero-copy` translates −230px and fades to 38% opacity while scrolling through the long mobile hero — text visibly glides/fades while being read (transform-only, so no CLS, but a readability/vestibular annoyance even beyond reduced-motion users); (4) continuous infinite animations: spinning badge (26s), floating orb/badge, hero "breathe", marquee — all correctly disabled under `prefers-reduced-motion`.

---

## What's working (keep)

- Desktop ATF is genuinely strong: offer → header (nav + phone pill + maroon CTA) → eyebrow → H1 → lede → Call/WhatsApp → quick-actions → image, all inside 1080px with the value proposition (women-only, Khatiwala Tank, services, minutes from MG Road) unmistakable.
- Mobile: no horizontal scroll, full-width 50px hero buttons, hamburger 46px with correct `aria-expanded`/label swap, Escape/outside-click close, 16px body text.
- Conversion plumbing under the visuals is careful: tel: handler never blocks the dialer, WhatsApp `window.open` is synchronous with `noopener`, `encodeURIComponent` on the form message, autocomplete/inputmode present.
- Palette core contrasts (ink/cream/rose-ink/muted) all pass AA with margin — the failures are specific pairings (H5/C2), not systemic.

## Priority fix order

1. **C1** hero photo + alt (trust-critical, visible on every desktop/tablet-laptop first screen).
2. **C2** sticky Call pill → rose-ink background (one-line CSS).
3. **H1** move hamburger breakpoint to 980px (fixes tablet header + anchor offset).
4. **H2/H3** one-line mobile offer strip; de-duplicate mobile CTAs; consider moving hero-art up the mobile column.
5. **H4** form: 16px inputs, visible labels, real phone validation + inline error + post-submit status.
6. **H5** footer-bottom opacity 0.45→0.65+, peach focus outline on dark backgrounds, stronger ghost-button border (≥3:1).
7. **M1** sticky-bar links to ≥44–48px tall (increase padding, keep 13.5px→15px text).
