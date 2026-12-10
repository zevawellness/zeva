# SXO Delta Re-Audit (Round 2) — ZEVA Women's Fitness & Wellness Studio

**Target:** https://zevawellness.github.io/zeva/
**New pages scored:** `/free-trial.html` · `/khatiwala-tank.html` · `/pcos-programme.html` · `/post-natal-programme.html` (+ homepage/pricing/services changes)
**Date:** 2026-12-10 · **Mode:** Audit subagent (standalone PDF prompt omitted per instructions)
**Round-1 baseline:** SXO Gap Score **47/100**, overall mismatch **HIGH** (CRITICAL locality; HIGH free-trial/PCOS/post-natal). See `findings/sxo.md`.
**Corpus/method (proxy-labelled):** Live `free-trial.html` fetched once via `render_page.py --mode auto` (HTTP 200, static page, identical to local source; Last-Modified 2026-12-10). Other new pages + index/pricing/services assessed from local repo source (`zeva-website/*.html`, `assets/js/main.js`, `assets/css/style.css`) — same-day live parity verified on free-trial. **SERP:** WebSearch failed HTTP 402 (4 attempts); DuckDuckGo Lite returned bot challenges (4 attempts); Bing-IN via fetch returned 2 queries — 1 usable (locality top-10, unchanged vs Round 1), 1 mangled (`site:` ignored). Trial/PCOS/post-natal intent scored against the Round-1 DDG proxy SERP (2026-12-09, formats assumed unchanged — labelled baseline, not observed today). Searches run: 10 (bounded as briefed).

---

## ⚠️ PRIMARY FINDING — Distribution mismatch FIXED; coherence mismatch is the new lead

> **Round 1's core defect is gone: ZEVA now has a dedicated page per intent** — trial Landing (`/free-trial.html`, date+slot→WhatsApp, nav CTA rerouted sitewide), Locality Local Page (`/khatiwala-tank.html`), and PCOS/post-natal Service+Content hybrids. Page-type alignment is no longer the problem.
>
> **What replaced it:** the new pages contradict themselves and each other on the two facts a first-time visitor must trust — **price** ("Is the trial really free?" → *"Yes. Your first session is a ₹500 trial…"* in visible FAQ *and* FAQPage schema; "Come train, free"; PCOS CTA "Talk it through first — free."; pricing meta still "a free first trial") and **Sunday hours** ("Sunday closed" in AEO/FAQ vs "Sunday 7:00 am – 12:00 pm" in the visit-hours list on the *same* homepage and the *same* locality page). Add unpriced memberships, unnamed coaches, and stock-only photos, and the weakest persona is now the **price-anxious woman (53/100 — down from 57)** because the ₹500 headline raised clarity while the leftover "free" copy destroyed it again.

**SXO Gap Score: 63 / 100** (alignment score; 37 points of gap) — **+16 vs Round 1 (47)**. *SXO Gap Score, separate from SEO Health Score.*
Overall mismatch severity: **MEDIUM** (was HIGH). Per-intent: locality **CRITICAL→MEDIUM** (format fixed; not yet ranking — Bing-IN today still shows no ZEVA page in top 10, normal for a days-old page), trial **HIGH→MEDIUM**, PCOS **HIGH→MEDIUM**, post-natal **HIGH→MEDIUM**, fees/pricing intent **remains HIGH** (unchanged opacity).

---

## 1. What changed (verified in source/live)

| Round-1 gap | Round-2 state | Evidence |
|---|---|---|
| No trial page; nav CTA → thin contact page | ✅ `/free-trial.html` (492w main); nav CTA "Book a ₹500 trial" → free-trial.html on index, all 4 new pages, pricing nav | free-trial.html:186, index.html:368, pricing.html:238 |
| No slot picking | ⚠️ Date + slot-range fields → prefilled WhatsApp (JS builds message; phone validation 10–15 digits) | free-trial.html:244-260, main.js:169-184. Defects §3 |
| No locality page (CRITICAL) | ✅ `/khatiwala-tank.html` (466w): NAP, map embed, directions, parking, hours, drive-times, FAQ schema | khatiwala-tank.html:205-234 |
| No PCOS programme surface | ✅ `/pcos-programme.html` (300w) hybrid + linked guide; disclaimer present | pcos-programme.html:162-185 |
| No post-natal landing | ✅ `/post-natal-programme.html` (305w) hybrid + linked guide; clearance/red-flag disclaimer | post-natal-programme.html:162-185 |
| "Free trial" everywhere | ⚠️ Headlines/titles/nav now ₹500; residual "free" copy remains (§4) | index.html:46,334,368 (₹500 ✅) vs pricing.html:45,51,60,76 (free ❌) |
| Sunday hours vague/stale | ⚠️ "Sunday closed" added to AEO/FAQ/entity blocks, but stale "Sun 7–12" survives (§4) | index.html:417,679,810 ✅ vs :725 ❌; khatiwala-tank.html:139 ✅ vs :218 ❌ |

## 2. SERP intent check (proxy-labelled, bounded)

- **Locality (observed today, Bing-IN proxy):** top results unchanged vs Round 1 — FITPASS Khatiwala Tank, JustDial Prachi/Sajal Clinic locality pages, ultrafit360 "compare 7 gyms: hours, location, contact", BookMyPlayer Robin's Gym (fee/timings/reviews/photos), magicpin Pankh Fitness Studio (only for female). **ZEVA's new locality page absent from top 10** — expected at days-old; format now matches the winning type, so severity drops on format, discovery pending.
- **Trial / PCOS / post-natal (Round-1 DDG baseline, labelled):** dedicated trial Landing Pages (Akhada, Gold's), plan-structured PCOS blogs + medical pages, price-visible post-natal physio/marketplace surfaces. ZEVA's new pages now match those *types*; gaps are execution (proof, price, names), not format.
- Google SERP/Local Pack/AIO/PAA again **not directly observable** (WebSearch 402; DDG bot-walled; Bing is a proxy). No live PAA — question-mining fallback label retained from Round 1.

### SERP Features & Question Signals (delta)

| Feature | Round-2 observation | Delta interpretation |
|---|---|---|
| AI Overview | Not observable (WebSearch 402 ×4) | Unchanged, unverified. PCOS remains likeliest AIO candidate. |
| Featured Snippet | Not observable via proxies | Free-trial/khatiwala FAQPage schema now snippet-eligible; PCOS/post-natal pages have **no FAQ schema** — missed eligibility. |
| People Also Ask | **Question-mining fallback (live Google PAA box hidden in WebSearch)** — Round-1 mined set stands: fees, trial inclusion, PCOS safety/structure, post-natal timing/clearance | New pages answer trial-inclusion, locality, clearance; still do **not** answer membership fees or PCOS weekly structure on the landing itself. |
| Video / social pack | Proxy: ZEVA IG reels still its strongest format (Round 1); no video embedded on new pages | Unchanged gap — PCOS page recommends the guide but not the #1-ranking reel. |
| Image pack | Not observable; all 4 new pages carry 1 **labelled-illustrative stock** photo each | Count improved (was 0 on inner pages); authenticity did not. See Media §6. |
| Local Pack | Not observable in Bing web results; GBP presence unverified (as Round 1) | Locality page gives the pack a canonical URL to cite; pack membership still needs `/seo local`. |
| Discussions / Forums | None observed | Unchanged. |
| Related searches (mined, Round 1) | fees · reviews · timings · photos · free trial passes · ladies-only batches | ZEVA now answers timings/photos partially (locality page); fees remain the open refinement. |

## 3. Direct answers to the briefed questions

### Can she book in <30s on mobile?
**Conditionally yes — only if she skips the slot picker.** Paths: (a) JS sticky WhatsApp bar (every page): 1 tap + WhatsApp send ≈ <10s, but message is generic ("know more about the studio"), no date/slot. (b) Nav "Book a ₹500 trial" → free-trial page → **scroll past hero, a 860×1288 portrait stock photo (~500px tall at 375px wide), and 3 stacked step-cards** before the form appears (~2,000px down on mobile) → type name + 10-digit phone (required) ≈ 10–15s → optional date wheel + slot select ≈ +10–20s → submit → WhatsApp press-send. **With defaults ("First available"): ~20s ✅. Actually picking date+slot: ~35–50s ❌** — the page's own "Takes 30 seconds" claim only holds for the default path. Booking completes only when the coach replies (Step 2), which the page honestly states.

### Is ₹500-adjustable clearer than "free" was?
**At the headline layer, yes; inside the page, no.** ✅ Title, meta, H1 first clause, nav CTA, form heading/button, homepage strip all say ₹500 "adjusted against your membership if you join" — searchable, unambiguous. ❌ Then: FAQ Q "Is the trial really free?" answered **"Yes."** (visible + FAQ schema, free-trial.html:112-115,296-297); Step 3 heading "Come train, free" (:225); PCOS CTA band "Talk it through first — free." (pcos-programme.html:212); pricing.html meta/OG/schema still "a free first trial" (:45,51,60,76) and its bottom "Book a ₹500 trial" CTA still links to contact.html (:406); guide-first-gym.html:190 "Book your free first session". A searcher arriving on "free trial gym indore" is told free, ₹500, and yes-free within one scroll. Also undefined: when the ₹500 is paid (UPI at studio?), adjustment expiry, refund if she doesn't join, and what membership costs — so "adjusted" has no anchor value. **Net: clearer offer, murkier page. Fix the five remnants and this flips to a genuine win.**

### Slot-picker usability on mobile?
**Native controls = reliable; logic = defective.** ✅ `<input type="date">` + native `<select>`s, fields stack 1-col ≤760px, inputs 16px (no iOS zoom), labels/autocomplete correct, JS phone validation + well-prefilled WhatsApp message (main.js:169-184). ❌ (1) **No `min` date and no Sunday block** — HTML has no min attr; JS passes the raw date string through, so she can book a past date or a Sunday (closed) and only learn via coach reply. (2) **Empty trailing `<option></option>`** in the slot select (free-trial.html:257) — a blank row in the mobile picker. (3) Slots are 4-hour ranges ("Morning 6–10 am"), not bookable slots with capacity — "Preferred slot" + coach confirmation, despite the lede promising "Pick a date and time". (4) Sunday-closed hint lives in a card *above* the form, not beside the date field. Fixes: JS-set `min=today`, reject/warn Sundays with inline message, delete empty option, rename to "Preferred time window", move form above the photo/cards.

## 4. Remaining mismatches (ranked)

1. **HIGH — Fees opacity (unchanged).** pricing.html: "nothing here is priced until we quote you" (:296), rationale FAQ (:377), enquire buttons → contact.html not WhatsApp (:308-344) despite copy saying WhatsApp. Trial FAQ: "longer terms cost less per month. Message us for current details." SERP still rewards visible fees (Superprof ₹499–750/hr Round-1 signal; GYMQOR/ZymGoo fee pages). No-freeze/transfer/refund terms exist but sit late in pricing FAQ (:385) — a price-anxious woman discovers them after the trial pitch.
2. **HIGH→MEDIUM — Sunday contradiction.** Truth per brief = Sunday closed. Stale "Sunday 7:00 am – 12:00 pm" remains at index.html:725 (visit hours) and khatiwala-tank.html:218 (hours list) + :248 "Sunday mornings", while the same pages' FAQs/AEO say closed (index:417,679,810,814; khatiwala:139,291). A nearby comparer can literally arrive on a Sunday to a closed studio. Also the slot picker permits Sunday booking (§3).
3. **MEDIUM — No named coaches.** PCOS/post-natal pages say "our physiotherapist / our coaches" — no names, credentials, photos, or member quotes anywhere on the 4 pages. Trust ceiling for both medical-adjacent personas.
4. **MEDIUM — Stock photos, honestly labelled, still stock.** Each new page: 1 Wikimedia photo with credit line ("Illustrative photo by…"). Honesty ✅, but the locality page's photo is a generic kettlebell shot — not the entrance, lane parking, or studio a comparer needs; trial/PCOS/post-natal photos show strangers, not ZEVA. Alt text presents them as real scenes.
5. **MEDIUM — Orphan-page pattern repeats.** PCOS/post-natal pages are linked only from services.html physio card (:358) (+ their guides). Homepage programme cards don't link them (mentions only: index.html:556,703-704); footer "Programmes" list on every new page still omits both. 1-inlink pages were a Round-1 finding for the guides; the programmes inherited it.
6. **MEDIUM — Schema thin on the medical pages.** PCOS/post-natal: WebPage + Breadcrumb only — no Service, FAQPage, or MedicalBusiness signals; free-trial FAQ schema carries the contradictory "really free? Yes" answer into structured data.
7. **LOW — Copy defects:** khatiwala-tank.html nav marks Contact `aria-current="page"` (:180); free-trial lede "Pick a date and time below" vs ranges; pricing meta "free" (§3).

## 5. User stories — Round-1 blockers, re-scored

1. **Awareness — first-timer:** *"I want to try a women-only gym without feeling watched, booked in under 30 seconds, but I'm blocked by a form buried under a stock photo and steps that say free while the price says ₹500."* Signal: Akhada beginner/safety pages (Round-1 SERP); now partially answered by dedicated trial page + bring-list + assessment framing.
2. **Consideration — PCOS woman:** *"I want physio-supported, strength-led PCOS training near me, but I'm blocked by an unnamed physio, no weekly structure on the landing, and a stock photo of a stranger."* Signal: Round-1 plan-blogs (Legion/YourTrainer weekly split) + Practo; landing now exists with weeks-1–4 expectations + guide — structure/credential still missing.
3. **Consideration — post-natal woman:** *"I want a physio-checked return priced transparently, but I'm blocked by no start timeline on the landing, no 1:1 fee anchor, and no named physiotherapist."* Signal: Round-1 Superprof ₹/hr price-visible listings + physio service page; clearance/red-flag content now strong, price/timeline still guide-bound.
4. **Decision — nearby comparer:** *"I want to compare Khatiwala Tank gyms by fees, batch times, photos and reviews, but ZEVA's locality page contradicts its own Sunday hours and shows no real photos or fees."* Signal: Bing-IN today — FITPASS/JustDial/ultrafit360/BookMyPlayer compare-by-fields surfaces still top; ZEVA page absent (new).
5. **Decision — price-anxious booker:** *"I want the ₹500 trial's true cost and membership price up front, but I'm blocked by 'really free? Yes' copy, unpriced memberships, and no-freeze terms revealed late."* Signal: Round-1 fees-mined SERP (₹1,000–5,000/mo Indore anchors) + dedicated trial pages; headline fixed, interior contradicts.

## 6. Gap Analysis — 7 dimensions (SXO Gap Score 63/100)

| Dimension | R1 → R2 | Evidence |
|---|---|---|
| Page Type (0–15) | 9 → **13** | Dedicated Landing / Local / Service+Content pages now match each SERP-winning type. −2: PCOS/post-natal orphan-linked, no Service schema type signals. |
| Content Depth (0–15) | 8 → **11** | New mains: trial 492w, locality 466w, PCOS 300w, post-natal 305w (+ linked guides 422/378w). Landing+guide combo works; landings alone are thin, PCOS lacks the weekly-split specifics SERP blogs show. |
| UX Signals (0–15) | 9 → **11** | Nav reroute ✅, date/slot form ✅, sticky bar ✅, mobile stacking/16px ✅. −: form buried below photo+cards, empty `<option>`, no date/Sunday guard, Sunday contradictions. |
| Schema (0–15) | 8 → **9** | New pages: WebPage+Breadcrumb; trial/locality FAQPage. −: PCOS/post-natal no FAQ/Service; trial FAQ schema still says "really free? Yes"; pricing meta stale; still no priced Offers. |
| Media (0–15) | 3 → **6** | 0→1 photo per new page. All labelled stock; no real studio/coach/member/entrance/parking imagery; no embedded reels. |
| Authority (0–15) | 6 → **7** | Disclaimers + physio framing added; 5.0/89 still link-out only. −: no named coaches/credentials/testimonials; github.io fragmentation unchanged. |
| Freshness (0–10) | 4 → **6** | Pages built 2026-12-10, ₹500/Sunday-closed copy propagated to most surfaces. −: stale Sunday 7–12 + "free" remnants are yesterday's copy contradicting today's. |
| **Total** | 47 → **63** | *SXO Gap Score — separate from SEO Health Score.* |

## 7. Persona Scores — NEW pages (weakest first; R1 homepage scores in brackets)

| Persona (primary page) | Rel | Clar | Trust | Action | Total | Rating | Δ |
|---|---|---|---|---|---|---|---|
| Price-anxious booker (free-trial + pricing) | 16 | 12 | 10 | 15 | **53** | Needs Work | −4 [57] |
| PCOS-first woman (pcos-programme) | 19 | 15 | 11 | 15 | **60** | Good | +22 [38] |
| Post-natal returner (post-natal-programme) | 19 | 14 | 12 | 15 | **60** | Good | +21 [39] |
| Nearby comparer (khatiwala-tank) | 19 | 13 | 12 | 16 | **60** | Good | +1 [59] |
| First-time gym woman (free-trial) | 20 | 14 | 12 | 18 | **64** | Good | +3 [61] |

### Weakest: Price-anxious booker (53/100) — *Decision*
- **Top issue:** ₹500 headline vs "really free? Yes" FAQ (visible + schema), "Come train, free", pricing meta "free first trial"; membership price still "ask", adjustment terms (when paid/expiry/refund) unstated, no-freeze/no-refund buried late in pricing FAQ.
- **Fix:** Global find-replace of the 5 free-remnants (§3) with dated ₹500 copy; rewrite FAQ Q as "What does the trial cost?" → "₹500, adjusted in full against any membership started within 14 days; payable by UPI/card at the studio; non-refundable if you don't join" (confirm terms with owner first); publish at least an anchor ("memberships from ₹X/month") on pricing + free-trial FAQ; point pricing bottom CTA + enquire buttons to WhatsApp/free-trial.html.

### Nearby comparer (60) — *Decision* [format fixed, execution capped]
- **Top issue:** Same-page Sunday contradiction (hours list Sun 7–12 vs FAQ "Sunday closed") + no fees, no batch clock-times, stock photo instead of entrance/parking, reviews link-out only.
- **Fix:** One source of truth for hours (Sunday closed) swept sitewide incl. index:725, khatiwala:218,248; add batch clock-time table; replace stock figure with entrance/lane-parking/studio photos; surface 2–3 named review quotes with locality; fix `aria-current` (:180).

### PCOS-first woman (60) & Post-natal returner (60) — *Consideration*
- **Top issues:** Unnamed physio/coaches (no credential/photo), stock photo, no member quote; PCOS landing lacks the weekly-split structure SERP blogs lead with; post-natal landing lacks an on-page timeline (guide-bound) and any 1:1 fee anchor; both CTAs bottom out generic ("Chat on WhatsApp") and PCOS band says "free".
- **Fix:** Named physio + coach cards with credentials/photos (even interim: role + years + photo); PCOS sample week (2× strength / 2× moderate cardio / rest) as scannable list; post-natal timeline strip (doctor clearance → physio assessment → light weeks → progression) + session-fee anchor; embed ZEVA's ranking PCOS reel; add FAQPage/Service schema; link both programmes from homepage cards + footer.

### Systemic issues
- **Trust is again the lowest dimension** (10–12 across personas): aggregate rating, unnamed staff, stock imagery. Every fix above is a trust fix.
- **Copy coherence:** "free" and Sunday-7–12 remnants are Round-1 copy surviving a find-replace by headline only. One sweep pass fixes premium trust damage cheaply.
- **Internal linking:** new money pages at 1 inlink repeat the guide-era mistake; homepage/footer linkage is the cheapest ranking lever left.

### Priority actions (weakest persona first)
1. Purge/align all "free trial" remnants + Sunday hours sitewide (5 spots §3 + 3 spots §4.2); rewrite trial FAQ Q/A in copy *and* schema.
2. Publish fee anchors: trial payment/adjustment/refund terms + membership-from price on pricing/free-trial; repoint pricing CTAs to WhatsApp/free-trial.html.
3. Slot-picker repairs: `min=today`, Sunday warn/block, delete empty option, move form above photo/cards (or add hero "Book" anchor to #trial-form).
4. Named-coach trust block on PCOS/post-natal (+ real studio photos programme-wide; entrance/parking on locality page).
5. Internal-link the programmes: homepage cards + footer programmes list; PCOS sample-week list on landing; post-natal timeline strip + fee anchor; FAQ/Service schema on both medical pages.
6. Embed ranking IG reels (PCOS first) on programme pages.

## 8. Cross-Skill Recommendations

- **`/seo local`** — GBP/Local Pack presence for Khatiwala Tank/Scheme 44 (still unverified); point GBP website at locality page where relevant; review velocity.
- **`/seo content`** — E-E-A-T depth: named physio authorship/review on PCOS + post-natal pages and guides.
- **`/seo schema`** — Service + FAQPage for PCOS/post-natal; priced Offer for the ₹500 trial; fix trial FAQ schema answer.
- **`/seo page`** — pricing.html conversion pass (CTAs, fee anchors).

## 9. Limitations

- **Google SERP/Local Pack/AIO/PAA not observed:** WebSearch HTTP 402 (×4), DDG Lite bot challenge (×4), Bing-IN proxy (2 queries, 1 usable). Trial/PCOS/post-natal intent uses the Round-1 DDG baseline (2026-12-09) labelled as such; only the locality top-10 was corroborated today. Rankings will differ in detail.
- Pages other than free-trial assessed from local repo source; live parity verified only for free-trial.html (200, identical). If the remaining pages differ live, scores shift ±few points.
- No GSC/GA4/GBP data, no volumes, no device-lab mobile walkthrough — `<30s` timings are step-count estimates from DOM/CSS/JS, not measured task times. Persona scores are expert judgement per rubric, equal-weighted (R1 basis retained for comparability).
- Word counts are main-content counts from source (trial 492w, locality 466w, PCOS 300w, post-natal 305w).

## Pre-Delivery Checklist
- [x] Live free-trial fetched once via `render_page.py --mode auto` (200, static; no sandbox warning emitted); no double-fetch, no raw curl on target
- [x] ≥5 SERP results analysed (Bing-IN locality top 10 today + Round-1 DDG baseline top-10s for trial/PCOS/post-natal, labelled)
- [x] SERP Features & Question Signals table populated; PAA labelled question-mining fallback
- [x] Page-type classification per taxonomy (Landing / Local / Service+Content hybrids)
- [x] User stories cite specific SERP signals; span awareness→decision
- [x] Persona scores (5 briefed personas) with concrete fixes; weakest (price-anxious) leads
- [x] Mismatch severity updated per intent; SXO Gap Score 63/100 labelled separately from SEO Health Score
- [x] Limitations section present
