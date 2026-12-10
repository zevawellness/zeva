# ZEVA Women's Fitness & Wellness Studio — Local SEO Delta Re-Audit (Round 2)

**Site:** https://zevawellness.github.io/zeva/ (live fetch 10 Dec 2026, homepage `Last-Modified: Thu, 10 Dec 2026 14:42 GMT`; local source in `zeva-website/*.html` matches live)
**Round-1 baseline:** 62/100 (`findings/local.md`, 9 Dec 2026)
**Method:** live homepage fetch + full local-source sweep of all 17 HTML pages + llms.txt + sitemap.xml + live Magicpin re-fetch (10 Dec). GBP facts below are **brief-supplied known facts** (Sunday 7–12 still on GBP; Offer post text/dates) — this audit has no GBP dashboard/API access and does not claim to observe GBP internals. No DataForSEO data supplied or called.
**Canonical facts now:** Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 (first floor, above Zepto) · +91 99818 45253 · **Mon–Sat 06:00–21:00, Sunday CLOSED** · geo 22.6953898, 75.8598368 · 5.0★ / 89 Google reviews · **₹500 trial, adjusted against membership if joining**

## Score: 65 / 100 (Δ +3 vs round-1 62) — provisional, capped by off-site contradictions

| Dimension | Weight | R1 | R2 | Δ | Verdict |
|---|---:|---:|---:|---:|---|
| GBP Signals | 25% | 14 | 13 | −1 | Posts live, but both visible GBP facts (hours, offer price) now contradict the site; category/attributes/services/Q&A still unverified |
| Reviews & Reputation | 20% | 17 | 17 | 0 | 5.0★/89 unchanged and consistent sitewide; added "Read reviews" proof links on new pages |
| Local On-Page SEO | 20% | 12 | 15 | +3 | Locality + trial pages live, contact fixed, ₹500 CTAs sitewide — held back by Sunday-open and "free" residuals on live pages |
| NAP Consistency & Citations | 15% | 8 | 8 | 0 | Site NAP clean; GBP Sunday hours contradict site; Magicpin defects unchanged; Tier-1 India citations still not observable |
| Local Schema Markup | 10% | 7 | 8 | +1 | Mon–Sat-only hours, ₹500 offer, all pages now entity-linked; sameAs/areaServed gaps unchanged |
| Local Link & Authority | 10% | 4 | 4 | 0 | sameAs still Instagram-only; internal linking to new pages improved (counted under on-page) |
| **Total** | **100%** | **62** | **65** | **+3** | Gains are real but the two GBP contradictions + same-page Sunday residuals stop a larger rise |

**Business type:** brick-and-mortar (unchanged). **Industry:** women-only gym / `ExerciseGym` (unchanged).

---

## 🔴 Critical — contradictions that must be fixed before anything else

### C1. GBP still shows Sunday 7:00–12:00 while the (new) canonical hours are Sunday CLOSED — off-site contradiction
Site side verified live 10 Dec: homepage schema has a **single** `openingHoursSpecification` Mon–Sat 06:00–21:00 with no Sunday entry; homepage quick-answer/AEO/entity blocks, contact.html hours block, free-trial.html and llms.txt all say "Sunday closed". Per brief, the public GBP profile still lists **Sun 07:00–12:00**. A Sunday searcher/directions user is being sent to a closed studio, and Google now sees site (closed) vs GBP (open) disagreement on the highest-weight local entity.

**Exact GBP edit steps (owner, business.google.com):**
1. Sign in at business.google.com → select ZEVA Women's Fitness & Wellness Studio → **Edit profile**.
2. Open **Hours** (in the Google Maps app: profile icon → *Your Business Profile* → *Edit profile* → *Hours*).
3. Set **Sunday = Closed** (remove the 7:00 am–12:00 pm entry; set the day to Closed). Leave Mon–Sat 06:00–21:00 unchanged.
4. Also open **Special hours / holiday hours** if present and delete any Sunday entry that re-adds 7–12.
5. **Save/Apply**, then verify the public listing in a fresh Google Search/Maps view shows "Closed · Sunday" (allow normal propagation time; re-check, don't assume).
6. Note: if the GBP editor *already* shows Sunday Closed when you open it, the public display is lagging/propagating — record that instead of re-editing blindly (see Magicpin note in H1: Magicpin's embedded Google-sourced timings already read `Sunday: Closed`, which conflicts with the brief-known public GBP state — one of the two sources is stale; only the dashboard view settles which).

### C2. GBP Offer post still promotes a FREE trial (9–16 Dec) while the site trial is now ₹500 adjustable
Per brief: the Offer post published 9 Dec, valid **9–16 Dec 2026**, still says "Free trial session this week". The site now consistently prices the trial at **₹500 (adjusted against membership if you join)** — titles, offer strip, schema offer name, free-trial.html H1/form. Every GBP click arriving 10–16 Dec is promised something the studio now charges ₹500 for. The post auto-expires after 16 Dec, but six days of contradiction (plus screenshots/reviews mentioning it) is the damage window.

**Exact GBP edit steps (owner):**
1. business.google.com → ZEVA profile → **Posts** → find the Offer post published 9 Dec ("Free trial session this week", redeem 9–16 Dec).
2. Open its **⋯ menu → Edit post**. Change headline/body to the site truth, e.g. title: *"₹500 trial session — adjusted against your membership if you join"*, body: assessment + coached workout, no commitment, book on WhatsApp/call.
3. Keep the existing WhatsApp redeem link (`wa.me/919981845253…`, per round-1 report) — only the price wording/dates change. Set validity dates afresh; do not leave a stale end date.
4. **If the dashboard offers no Edit option for the published Offer:** end/delete that Offer post and publish a corrected replacement Offer — never leave the "free" version live alongside a corrected one.
5. Publish/Save, then check the public profile's Posts/Offer section shows the ₹500 wording. Also check any GBP **Products/Services** entries naming a free trial in the same pass (not observable in this audit — owner check only).

### C3. "Sunday closed everywhere" is NOT yet true on the live site — same-page contradictions remain
The brief states Sunday is now closed everywhere on site. Re-verification shows the *majority* of surfaces updated, but three high-visibility residuals still advertise Sunday OPEN, on pages whose own FAQ/schema/entity text says Closed:

| Location | Residual | Same page also says |
|---|---|---|
| `index.html:725` — Visit-section hours list | `Sunday 7:00 am – 12:00 pm` | Quick-answer, AEO card, entity paragraph + facts list: "Sunday closed"; schema: no Sunday |
| `khatiwala-tank.html:218` — hours list | `Sunday 7:00 am – 12:00 pm` | Its FAQ + FAQPage schema: "Sunday closed" |
| `khatiwala-tank.html:248` — lede | "…batches Monday–Saturday, **Sunday mornings**, plus one-to-one slots" | As above |

Fix: change both hours lists to `Sunday — Closed` and delete ", Sunday mornings" from the locality lede. Until then, homepage + the new locality page — the two pages most likely to be quoted by search/AI grounding — contradict themselves and the GBP (which, per C1, currently agrees with the *residual*, not the intended truth).

### C4. "Free trial" residuals remain live across the site (₹500 is canonical)
Most CTAs/titles were updated to ₹500, but the old free offer still leaks in live copy/meta:

- `index.html:639` CTA band H2: **"Your first session is on us."** (form button below it says ₹500)
- `index.html:816` entity facts: Trial = **"Free first session"**
- `pricing.html:45/51/60/76` meta/OG/Twitter/JSON-LD descriptions: **"a free first trial"**; `pricing.html:380–381` FAQ: Q "Is the trial really free?" A "Yes. One session plus a short assessment…" — now factually wrong
- `free-trial.html:112/296` FAQ Q (visible + FAQPage schema): **"Is the trial really free?"** — answer correctly says ₹500, so question and answer contradict; `:225` step heading **"3. Come train, free"**
- `guide-first-gym.html:190` CTA: **"Book your free first session"** → still points to `contact.html` (old destination; should be `free-trial.html` + ₹500 wording)
- `pcos-programme.html:212` H2: **"Talk it through first — free."**
- `llms.txt:40`: under the "Does ZEVA offer a ₹500 trial?" heading — **"The first session is free and includes…"** (AI-grounding file; same error presumably in llms-full.txt — owner to sweep)

Fix pattern: replace with the site's canonical line ("₹500 trial, adjusted against your membership if you join"); rename the FAQ question to "What does the trial cost?" / "Is the ₹500 trial adjusted if I join?". The slug `free-trial.html` itself can stay (URL stability) — the *copy* must not keep promising free.

---

## 🟠 High

### H1. Magicpin defects still open (re-verified live 10 Dec) — unchanged from round 1
Live fetch of the Magicpin store page today confirms every round-1 defect persists on the **visible** listing:
- Category breadcrumb **Healthcare** (Khatiwala Tank › Healthcare) — wrong vertical
- Address scrambled: "scheme no 44, 796, Khatiwala Tank, Indore, Madhya Pradesh 452014, Khatiwala Tank, Indore"
- WhatsApp enquire buttons → **`wa.me/918796576868`** (verified in page HTML today); call button correctly `tel:+919981845253`
- Rating **5.0 (50)** "Online Ratings" vs GBP 5.0/89 — stale subset
- Product still **"Free No-Obligation Studio Walkthrough"** — now doubly wrong (price model changed to ₹500) and misnamed vs the trial
- No hours visible on the rendered page

One new nuance: Magicpin's embedded data carries Google-sourced timings (`multiSourceTimings`, source: google) reading **Mon–Sat 6 AM–9 PM, Sunday: Closed**, and Google-sourced categories (Gym, Fitness center, Yoga studio, Physiotherapy Center, Dietitian, Nutritionist, Sauna, Wellness center, Women's personal trainer). These are embedded feed values (reviews feed crawled 22 Aug 2026), **not** proof of current GBP dashboard values — notably "Women's gym" does not appear in that Google category list. Treat as a hint for the owner's C3/H2 dashboard check, not as verification. Fix list for Magicpin merchant dashboard unchanged: category → Fitness/Gym, address → canonical string, WhatsApp → `wa.me/919981845253`, add visible hours (Mon–Sat 6–9, Sun Closed), rename product to the ₹500 trial, align "nutrition guidance" copy to site truth.

### H2. GBP primary category / attributes / services / Q&A — still unverified (unchanged constraint)
No new evidence either way since round 1 (no GBP access in this audit; posts/replies evidenced 9 Dec only). Primary category remains the #1 local factor and remains unconfirmed — owner to verify in business.google.com → Info: primary = Women's gym (fallback Gym), Storefront type (not service-area), exact pin, canonical phone/website/hours, WhatsApp booking link; attributes only-where-true (first-floor-above-Zepto access question still open; parking claim is on-site). Record/screenshot the values into the owner pack so this item can finally close.

### H3. Tier-1 India citations — still not observable
Not re-scored this round: Justdial/Sulekha/IndiaMART/Bing/Apple/Facebook presence remains **unknown** (round-1 attempts: 403/shell/404/bot-challenge; internal checklists unchecked). Nothing in the round-2 changes evidences new citations. Confirmed citation remains Magicpin only (with H1 defects). Do not claim these profiles exist or are correct until verified in-dashboard with the identical NAP string.

---

## ✅ Resolved / improved since round 1

- **Contact page fixed (was C1/H1):** now Mon–Sat 6:00 am–9:00 pm + **Sunday Closed** with clock times (`contact.html:210–218`); map embed standardised to geo coordinates (`q=22.6953898,75.8598368`, matching homepage); ContactPage schema with visibility-matched breadcrumb; ₹500 trial wording. Still missing parking/floor-access prose (homepage Visit section has it; contact doesn't) — carry-over, medium.
- **Schema hours corrected:** homepage `ExerciseGym` `openingHoursSpecification` is now Mon–Sat 06:00–21:00 **only** (verified live) — matches canonical hours; offer renamed "₹500 trial session"; catalog now 8 offers with provider/anchor URLs for the newer programmes. Schema coverage gap closed: contact (ContactPage), about, services (ItemList of 8 Services), pricing, guides hub (CollectionPage), privacy/terms and both new pages all carry schema referencing `#gym`/`#website`. `aggregateRating` 5.0/**89** still matches GBP-known count. Remaining schema gaps: `sameAs` Instagram-only, `areaServed` bare `"Indore"`, telephone still dashed variant (`+91-99818-45253`), logo = favicon.svg, `priceRange ₹₹`/payment fields retained live without re-verification.
- **Freeze contradiction fixed (was H4):** `pricing.html:385` now "No — memberships can't be paused or frozen…" matching Terms §4. Closed.
- **Hero crop verified:** pixels inspected this round — the cropped `hero.jpg` (560×900) shows a **single woman** training; no male trainee in frame. Round-1 C4 resolved site-side. Alt/og alt now "Female coach guiding a training session…" — slightly overclaims ("guiding/coach" not evident in frame; she is alone) — low-priority alt tightening. Homepage og:image dims updated to 560×900; **all subpages still declare 1400×900** for the same file (low, batch-fix). GBP lead photo should be checked/replaced by owner with the same crop or real studio photos — not observable here.
- **4 stock women photos added, honestly labelled:** squat/deadlift/band on homepage, deadlift on free-trial, band on post-natal, equipment on khatiwala-tank (+ squat on pcos page). All carry visible "Illustrative photo(s) (Wikimedia Commons)… CC BY 2.0" credits with photographer links, and alt text is generic/truthful ("Woman performing a barbell squat…") rather than claiming ZEVA members — correct handling. Residual risks: same image reused across different programme pages; two different women (squat photo's athlete) appear in different programme contexts. Acceptable as illustrative; do **not** upload these stock images to GBP as if they were the studio — GBP photos should be real ZEVA photography.
- **Locality + free-trial pages live and well-formed:** `khatiwala-tank.html` (unique local copy: address block, parking, MG Road/travel times, geo map embed, "Read our 89 Google reviews" cid link, visible FAQ + FAQPage/WebPage/Breadcrumb schema, canonical NAP) and `free-trial.html` (date/slot picker → WhatsApp, ₹500-adjusted H1, visible FAQ matching schema, review proof link). Both in sitemap.xml (16 URLs) and footer-linked sitewide ("₹500 trial", "Khatiwala Tank studio"). Homepage areas list now links Khatiwala Tank. Minor: khatiwala-tank nav still marks "Contact" as `aria-current="page"` (template copy error, low). No doorway-page risk: single real location, genuinely local copy — but see C3, its hours list currently undermines it.
- **Review count 89 re-verified:** GBP-known count (brief) = site schema, meta descriptions, hero proof, entity facts, llms.txt, free-trial and locality pages — all 5.0★/89, no drift. Magicpin's syndicated Google-review sample is the same six reviewers as round 1 (newest "12 hours ago"); no full velocity/response-rate recomputation possible from accessible data (unchanged limitation).

## NAP consistency (round 2)

Canonical: **ZEVA Women's Fitness & Wellness Studio · Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 · +91 99818 45253 · Mon–Sat 06:00–21:00, Sunday Closed · 22.6953898, 75.8598368**

| Source | Name/Address/Phone | Hours | Note |
|---|---|---|---|
| Homepage visible+schema+meta | ✅ match (schema phone dashed variant) | ⚠️ schema/AEO/entity Closed; **Visit list Sun 7–12 (C3)** | Trial ₹500 except C4 residuals |
| contact.html | ✅ match visible; meta still abbreviated "Plot 796… Scheme 44" | ✅ Mon–Sat clock times + Sunday Closed | Geo embed now coordinates ✅ |
| khatiwala-tank.html / free-trial.html (new) | ✅ match | ⚠️ khatiwala Visit list Sun 7–12 + "Sunday mornings" (C3); free-trial ✅ Closed | Both canonical, geo/rating links correct |
| about/services/pricing/footers/guides | ✅ match | Mostly absent (no hours block) | Pricing meta/FAQ still promise free trial (C4) |
| llms.txt | ✅ match | ✅ Sunday closed | Trial answer still says "first session is free" (C4) |
| GBP (brief-known, not observed) | ✅ per brief | ❌ **Sun 07:00–12:00 vs site Closed (C1)** | Offer post also stale (C2) |
| Magicpin (live 10 Dec) | ❌ scrambled address; ❌ WhatsApp 8796576868; category Healthcare | ❌ none visible (embedded Google feed: Sun Closed) | H1 |
| Justdial/Sulekha/IndiaMART/Bing/Apple/Facebook | **Not observable** (carried from R1) | — | Unknown, not scored |

## GBP checklist (detected vs missing — delta only)

| Signal | Status |
|---|---|
| Rating/count 5.0★/89 | ✅ unchanged, site-consistent |
| Posts | ⚠️ Offer+Update published 9 Dec; **Offer content now factually wrong (C2), expires 16 Dec**; cadence beyond the burst unverified |
| Hours | ❌ GBP Sun 7–12 vs site Sun Closed (C1) — owner edit steps above |
| Primary/secondary category, attributes, services, products, Q&A, booking link | ❓ still unverified (H2) — Magicpin embedded Google categories are a weak Aug-2026 hint only |
| Photos | ⚠️ site hero fixed + stock added (illustrative, credited); GBP photo set unverified — check lead photo isn't the old uncropped hero; never pass stock off as real studio photos |
| Owner review replies | ✅ latest replied (9 Dec report); response rate across 89 not computable |

## Location-page quality (single location)

Homepage Visit section remains the strongest local hub (address, parking, landmark, geo directions, coordinate embed, areas list — now with Khatiwala Tank linked). The new `khatiwala-tank.html` is a genuine locality page (not a doorway swap): unique parking/travel/landmark copy, map, FAQ, review link — undermined only by its C3 hours residual. Contact is improved but still not at homepage parity (no parking/access prose, no review proof). Catchment-list mismatch from round 1 persists: footer blurb lists 6 areas everywhere; homepage locality copy lists 9.

## Top actions (prioritised)

**Critical**
1. GBP dashboard: Sunday → Closed steps in C1 (incl. special-hours check + public-listing verification). Do today.
2. GBP dashboard: edit/replace the free-trial Offer post to ₹500-adjustable steps in C2 — before its 16 Dec expiry.
3. Site: fix the 3 Sunday-open residuals (`index.html:725`, `khatiwala-tank.html:218`, `:248`).
4. Site: sweep all C4 "free" residuals (index CTA band + entity fact, pricing meta/FAQ, free-trial FAQ question + "Come train, free", guide-first-gym CTA + destination, pcos H2, llms.txt) to the canonical ₹500-adjusted wording.

**High**
5. Magicpin merchant fixes (H1): WhatsApp number, category, address, visible hours, product rename to ₹500 trial.
6. Verify/record GBP Info in-dashboard (H2): primary category Women's gym, Storefront, pin, phone, hours, UTM website, WhatsApp booking; attributes/services/Q&A only-where-true; check GBP lead photo crop.
7. Verify-or-create Tier-1 citations (Justdial/Sulekha/IndiaMART/Bing/Apple/Facebook) with identical NAP + new hours; then extend schema `sameAs` beyond Instagram.

**Medium / Low**
8. Contact page: add parking/first-floor-access prose + review proof link (parity with homepage/locality).
9. Normalise schema telephone format; enrich `areaServed` beyond bare "Indore"; fix subpage og:image dims 1400×900 → 560×900; fix khatiwala nav `aria-current`; unify 6-vs-9 catchment list; tighten hero alt ("guiding/coach" overclaim).
10. Sustain GBP posts 2–3×/week (real studio photos, not stock) and ≤48h review replies; keep schema/site review count synced to GBP whenever it moves off 89.

## Limitations

- No GBP dashboard or readable public-listing access: GBP Sunday hours and Offer text/dates are brief-supplied known facts, **not independently observed**; Magicpin's embedded Google feed (Sunday Closed; Aug-2026 categories/reviews) conflicts with the brief-known GBP Sunday state — flagged, not resolved, pending owner dashboard check. No GBP internal (category/attributes/services/Q&A/photos/booking) is claimed as verified or failed.
- No DataForSEO data supplied or called (no MCP as subagent); map-pack/geo-grid rankings and exact review velocity/response rate remain unmeasurable here.
- Tier-1 citation status (Justdial 403 / IndiaMART shell / Sulekha 404 / search limits in round 1) was not re-probed this round — carried as unknown, unchanged.
- Hero pixels *were* inspected this round (local `hero.jpg`); stock-photo content judged from alt/credits in HTML, not pixel-by-pixel.
- Review health: total 89 corroborated brief-vs-site; velocity sample is Magicpin's syndicated six (same set as round 1) — not a full export.
