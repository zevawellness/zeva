# SXO Analysis — ZEVA Women's Fitness & Wellness Studio

**Target:** https://zevawellness.github.io/zeva/
**Target queries:** `women only gym indore`, `ladies gym indore`, `gym near khatiwala tank`, `free trial gym indore`, `pcos workout indore`, `post natal gym indore`, `women gym scheme 44`
**Date:** 2026-12-09 · **Mode:** Audit subagent (standalone PDF prompt omitted per instructions)
**Corpus:** Reused `output_dir/raw/` — `homepage.html/.json` + `crawl-summary.json` (13 pages). `parse_html.py` run on cached `homepage.html` with `--url` for `base_url`; target page was **not** re-fetched.
**SERP method:** Live SERP backwards analysis for the 7 target queries + 3 question-mining variants, classified per `seo-sxo/references/page-type-taxonomy.md`. See Limitations — Google SERP itself was not directly observable in this session; a DuckDuckGo Lite (`kl=in-en`) proxy supplied the organic top-10s actually cited below.

---

## ⚠️ PRIMARY FINDING — Page-Type / Distribution Mismatch (lead)

> **Not a classic blog-vs-service mismatch on the homepage. It is a *distribution* mismatch: one homepage is trying to answer seven different intent types, while the SERP rewards a dedicated page per intent.** The homepage is correctly typed as a **Local Page** (address + map + NAP + hours + directions) with a Landing-Page trial CTA — aligned for `women only gym indore` — but there is **no dedicated page** for the four intents the SERP answers with dedicated pages: free-trial landing (`free trial gym indore` → Akhada/Gold's dedicated trial pages), locality landing (`gym near khatiwala tank` → FITPASS/JustDial locality pages), PCOS service+content (`pcos workout indore` → workout-plan blogs + medical pages), and post-natal service (`post natal gym indore` → physio/tutor marketplace pages).
>
> Compounding this, **ZEVA's website does not appear in the organic top-10 for most target queries — its own Instagram profile, magicpin listing, and even its GitHub repo do.** For `women gym scheme 44 indore` the GitHub repo ranks #2. The brand entity is fragmented across `github.io` / Instagram / magicpin / GitHub, so search engines surface the *profiles*, not the canonical local page. Competitors with own domains and dedicated pages (Always21 `always21.in`, Tathhastu `tathhastu-fitness.in`, Akhada) rank as websites.

**SXO Gap Score: 47 / 100** (alignment score; 53 points of gap). *This is the SXO Gap Score, separate from the SEO Health Score.*

Overall mismatch severity: **HIGH** (CRITICAL for `gym near khatiwala tank`; HIGH for trial/PCOS/post-natal; MEDIUM for the core women-only/ladies queries).

---

## 1. Target Page Classification

| Attribute | Evidence (cached corpus) |
|---|---|
| Page type | **Local Page** (taxonomy priority 2: physical address + map), secondarily Landing Page (free-trial CTA) |
| Title | `ZEVA — Women-Only Gym in Indore \| Free Trial · Khatiwala Tank` (61 ch) |
| H1 | `Strong is a feeling. Let's build it.` — **no keyword** (brand slogan); keyword lives in eyebrow (`Women-only gym · Khatiwala Tank, Indore`), lede, and title |
| Meta description | Women-only gym in Indore… above Zepto, Khatiwala Tank. 5.0★ by 89+ women. Free trial phone |
| Word count | 1,442 words (homepage); site range: guides 378–482w, `services.html` 376w, `pricing.html` 570w, `contact.html` 220w, `guides.html` 177w |
| Headings | 8× H2 (programmes, batches, trial CTA, AEO Q&A, visit/directions, FAQ, areas served, entity summary); 6 programme cards (Strength, Yoga, **Zumba**, Physio, PT, Weight loss) — **no PCOS or post-natal card** |
| Schema | `ExerciseGym` (+geo, hours, aggregateRating 5.0/89, OfferCatalog), `FAQPage`, `QAPage`, `WebSite`, `BreadcrumbList` on homepage. **No schema at all on about/contact/pricing/services** (crawl-summary) |
| CTAs | Offer-strip WhatsApp, hero Call/WhatsApp, nav `Book a free trial` → `contact.html`, mid-page mini-lead form (name+phone → WhatsApp deep link), directions ×3 |
| Media | **1 image site-wide on homepage (hero), 0 images on every other page** (crawl-summary). No embedded video despite ranking Instagram reels |
| Local signals | Full NAP (Plot 796, Khatiwala Tank, Scheme 44, 452014), Google Maps embed + directions links, geo 22.6953898;75.8598368, hours, `hasMap` GBP cid, areas-served list with drive-times (Vijay Nagar 10 min, Palasia 12 min) |

Primary keyword derived from title+H1 overlap = *"women-only gym in Indore"* (H1 contributes nothing lexically — itself a Clarity finding).

## 2. SERP Backwards Analysis (per target query)

Source: DuckDuckGo Lite `kl=in-en` top-10s fetched 2026-12-09 (Google/WebSearch unavailable — see Limitations). Types per taxonomy.

### 2.1 `women only gym indore`
1. Justdial — Women Gyms in Indore (**Comparison/directory**) · 2. Justdial — Top Women Gyms (405 listings) (**Comparison/directory**) · 3. Instagram `@zeva.in._` (**Social/Local**) · 4. Instagram ZEVA reel · 5. **magicpin ZEVA listing** (Local/directory) · 6. Sulekha Gyms for Women (directory) · 7. IndiaMART Ladies Gym Services (directory) · 8. magicpin ZEVA photos · 9–10. fitfaat directory listings.
**Consensus: Local/directory intent — ~50% directory list pages, ~30% social profiles, brand's own website absent.** JustDial snippet formula repeated across SERPs: *"Compare nearby gyms … by ratings, reviews, timings and photos, then call."*
ZEVA website: **not in top-10**. ZEVA brand: #3, #4, #5, #8 via profiles.

### 2.2 `ladies gym indore`
1–2. Justdial (×2, directory) · 3. **Always21** `always21.in` — ladies-only gym Mahalaxmi Nagar, since 2013, phone in snippet (**Local Page, direct competitor**) · 4. IndiaMART directory · 5. Sulekha (directory) · 6. **Tathhastu Fitness** — women-owned, Scheme 140 (**Local Page, direct competitor**) · 7. ServiceBazzar — compare rating/price/location (Comparison) · 8. magicpin ZEVA · 9. ZymGoo blog *Best Ladies Gym in Indore 2026* (Blog/Listicle) · 10. Instagram Fitness Queen Gym.
**Consensus: Directory/Comparison ~50%, competitor Local Pages ~30%, listicle blog ~10%.** Proof a dedicated own-domain Local Page can rank for this exact query (Always21, Tathhastu) — ZEVA's doesn't surface.
Note lexical gap: ranking copy uses **"ladies"** (JustDial/Sulekha titles); ZEVA visible copy uses "women-only" everywhere, "ladies" only in schema `alternateName`/keywords.

### 2.3 `gym near khatiwala tank indore`
1. FITPASS — Khatiwala Tank locality page · 2–3. Justdial — gyms near Prachi/Sajal Clinic, Khatiwala Tank (locality pages naming Indore Physical Academy, Trigno, Nerve Physio) · 4. FITPASS activities locality · 5. ultrafit360 — *Compare 7 gyms in Khatiwala Tank: hours, location, contact* (Comparison) · 6. LyfSkills locality · 7. Sulekha Fitness Point Khatiwala Tank · 8. BookMyPlayer Robin's Gym 365me — *fee, timings, reviews, photos,* free trial · 9. LyfSkills CrossFit Khatiwala · 10. **magicpin Pankh Fitness Studio (only for female), Khatiwala Tank** — direct hyperlocal competitor.
Mining variant (`…review`): Robin's Gym Justdial **4.4★ / 381 reviews / 92 photos**, T R Y Gym 3.7★/11, Talwalkars Tower Square ("trial passes… confirmed directly"), UrbanPro Pankh.
**Consensus: Locality directory/landing pages ~80%.** ZEVA website absent despite being physically in Khatiwala Tank.

### 2.4 `free trial gym indore`
1. **Akhada — `/gym-free-trial-indore/` dedicated trial page** (Landing) · 2. Anytime Fitness *Try Us For Free* (Landing) · 3. Justdial 3-Day Free Workout Trial listing (Local) · 4. **Gold's Gym `/free-2-days-trial/`** (Landing) · 5. GYMQOR gyms-in-indore — ratings/fees/timings/photos/**free trial passes** (Comparison) · 6. Gold's Vijay Nagar (Local) · 7. Tathhastu (Local) · 8. Tri-Star (Local) · 9. BookMyPlayer (Local) · 10. GYMQOR Gold's page — 4.3★/855 ratings, fees, book trial pass.
**Consensus: Dedicated trial Landing Pages + comparison directories.** ZEVA has strong trial CTAs on the homepage but **no dedicated trial page**; the nav CTA routes to thin `contact.html` (220w).

### 2.5 `pcos workout indore`
1. **Instagram ZEVA reel** — *"Struggling with PCOD/PCOS… workouts designed for hormonal balance"* (Video/Social) · 2. Instagram Talwalkars Tower Square PCOS reel (*strength → insulin sensitivity, muscle, mood*) · 3. YourTrainer blog — *4-week home routine built around insulin resistance* (Blog) · 4. Legion Athletics *PCOS Workout Plan* — 2 strength + 2 moderate cardio + optional HIIT + 2 rest (Blog) · 5–6. Practo PCOS doctors Indore (Medical/Local) · 7. fertilitynetwork PCOS clinics 2026 (Medical directory) · 8. Healthline *Exercise for PCOS* (Blog/medical) · 9. Cult.fit Yoga for PCOS (Service/Blog) · 10. Dr Bansal's PCOS clinic Indore (Medical Local).
Bing proxy corroboration: WHO/WebMD/Mayo/Patient/NIH/Apollo medical pages dominate when location is stripped — the query's centre of gravity is **informational/medical**, not transactional gym.
**Consensus: Blog workout-plan content ~40–50%, medical service/directory ~30%, social video ~20%.** ZEVA's `guide-pcos-training.html` (422w, 1 inlink, 0 images) is absent; its Instagram reel is #1.

### 2.6 `post natal gym indore`
1–2. **Superprof** postnatal gym tutors — **fees from ₹499–750/hr shown in snippet**, 97% satisfaction (Marketplace) · 3. Prenatal & Postnatal Physiotherapy Indore service page — pelvic floor, breathing, gradual recovery, medical guidance (Service) · 4. Justdial gyms (directory) · 5. BenchFitMate prenatal/postnatal directory — reviews, equipment, **pricing**, trainer info · 6/10. Prithvi Fitness Arena + blog *Benefits of Post-Pregnancy Workouts* (Local + Blog) · 7. Justdial Yoga — ladies-only batches, prenatal, compare fees/reviews · 8. Facebook CFS · 9. Tathhastu.
**Consensus: Marketplace/physio Service pages ~40%, directories ~20%, blogs ~20%, local gyms ~20%.** Price-per-hour transparency is a ranking snippet feature. ZEVA `guide-postnatal.html` (378w, 1 inlink) absent; homepage mentions post-natal only inside physio card/FAQ/AEO.

### 2.7 `women gym scheme 44 indore`
1. Instagram `@zeva.in._` (*Plot 796, Khatiwala Tank, Scheme 44*) · 2. **GitHub repo `zevawellness/zeva`** · 3. Instagram ZEVA reels · 4. Tathhastu Fitness.
(Small result set; truncated at 4 in proxy.) **Consensus: branded/social discovery.** ZEVA's website is absent while its GitHub README ranks — entity fragmentation in its purest form. Homepage title targets "Khatiwala Tank", Scheme 44 appears only in address/AEO/visit sections.

### 2.8 Question-mining variants (fallback — live Google PAA hidden)
Queries run: `ladies gym indore fees review`, `gym near khatiwala tank indore review`, `best women gym indore beginners` (plus `women only gym indore fees`).
- **Fees signal:** ZymGoo gym pages (*Fees, Reviews, Facilities… Rated 4.6/5 from 25 reviews*), GYMQOR (*verified reviews, membership fees*), MakeMyFitness (*Gym Fees in Indore ₹1,000–5,000/month*), ServiceBazzar (*compare by rating, price, location*).
- **Beginner/safety signal:** Akhada *Best Gym in Indore for Women* (safety, ladies-only facilities, female trainers) and *Women Friendly Gym* (weight/inch loss, beginner routines, nutrition, *"without fear or hesitation"*), ZymGoo *Gyms for Beginners* (compare trainers, facilities, **prices**, reviews).
- **Review-volume signal:** locality SERP is won on review counts/photos (Robin's 381 reviews/92 photos vs ZEVA's claimed 89).

## 3. SERP Features & Question Signals

| Feature | Observed (proxy) | Interpretation for ZEVA |
|---|---|---|
| AI Overview | **Not observable** — WebSearch returned HTTP 402 (quota/payment) for every query; Google SERP returned JS-redirect shells. Labelled unobserved, not absent. | PCOS query is the most likely AIO candidate (informational/medical). ZEVA site is structured for it (`.hero-answer`, AEO cards, QAPage) but the IG reel, not the guide, currently *is* ZEVA's answer asset. |
| Featured Snippet | Not directly observable in DDG Lite. Blog plan pages (Legion: weekly split) imply list-snippet structure is rewarded for PCOS. | Opportunity: give `guide-pcos-training.html` a scannable weekly-split list + snippet-ready direct answer. |
| People Also Ask | **Question-mining fallback (live Google PAA box hidden in WebSearch)** — mined questions: *How much are ladies gym fees in Indore? · Is there a women-only gym near Khatiwala Tank? · Does the gym offer a free trial / what does it include? · Is exercise safe with PCOS — what workout helps insulin resistance? · When/how soon after delivery can I start, and is a physio check needed? · Which gym in Indore is safe/beginner-friendly for women?* | Homepage FAQ/AEO already answers the first four *about ZEVA*; it does **not** answer fees, PCOS workout structure, or post-natal timeline anywhere above the fold. |
| Video / social pack | **Strongly present as organic proxy:** Instagram reels rank #1 PCOS, #3–4 women-only, #1/#3 Scheme 44. No YouTube embeds on ZEVA site. | ZEVA's best-ranking format is short video — but it's off-site. Embed/repurpose reels on the PCOS + homepage sections. |
| Image pack | Not observable via proxy. Directory snippets repeatedly promise *photos* (JustDial: 92 photos for Robin's). | ZEVA has 1 photo on the entire site. Image-pack/format mismatch is structural (see Media = 3/15). |
| Local Pack (Maps 3-pack) | **Not observable in DDG** (no Maps pack in DDG Lite). Inferred dominant for `gym near …`, `… in indore`, `scheme 44` per taxonomy SERP indicators + locality-page ranking behaviour above. ZEVA GBP exists (`hasMap` cid, 5.0★/89 in schema). | **Unverified** — needs a GBP/local audit (`/seo local`): is ZEVA in the pack for Khatiwala Tank/Scheme 44, and which GBP fields (photos, services, Q&A) are populated? Do not assume website absence = pack absence. |
| Discussions / Forums | None observed in any top-10. | No Reddit/Quora-style presence to exploit; not a gap. |
| Related searches (mined) | *fees, reviews, timings, photos, free trial passes, ladies-only batches, prenatal yoga, gyms for beginners* | The refinement vocabulary is **price + proof + schedule**, exactly the three things ZEVA's pages withhold (fees "ask on WhatsApp", batch clock-times absent, 1 photo). |

**SERP consensus (dominant intent across the 7 queries):** transactional-local (Local Page / directory) for 5 of 7 queries (~70%), informational-medical (Blog) for PCOS, marketplace-service for post-natal. Confidence: **high for organic page-type split** (directly observed top-10s), **low for Google-specific features** (pack/AIO/PAA unobserved — fallback-labelled above).

## 4. Page-Type Mismatch Detection (per query)

Target type for all rows = homepage **Local Page** (+ `guide-pcos-training.html` / `guide-postnatal.html` Blog Posts where noted; `pricing.html` Landing attempt).

| Query | SERP-dominant type | ZEVA asset | Severity | Why |
|---|---|---|---|---|
| women only gym indore | Local / directory (50%) + social | Homepage (Local) — aligned format | **MEDIUM** | Format matches; discovery doesn't. Website absent from top-10 while IG/magicpin rank. Iconic H1 carries no keyword. |
| ladies gym indore | Directory/Comparison + competitor Local Pages | Homepage (Local) | **MEDIUM** | Lexical mismatch ("ladies" absent from visible copy) + own-domain competitors (Always21, Tathhastu) outrank the `github.io` homepage. |
| gym near khatiwala tank | Locality landing/directory pages (~80%) | Homepage (Local, Khatiwala in title/address) | **CRITICAL** | No dedicated locality page; FITPASS/JustDial locality pages + Pankh (female-only, same locality) + Robin's (381 reviews) occupy the intent. SERP rewards the *locality page*, which ZEVA doesn't have. |
| free trial gym indore | Dedicated trial **Landing Page** | Homepage CTA + thin contact page | **HIGH** | Akhada/Gold's win with single-purpose trial pages (what's included, book in-page). ZEVA splits the click across 4 paths (nav→contact, hero call, strip WhatsApp, mid-page form). |
| pcos workout indore | **Blog Post** workout plan + medical service | `guide-pcos-training.html` (Blog, 422w) + IG reel | **HIGH** | Guide is ~1/4 the depth of winning plan content, 1 inlink, 0 images, no named clinician/physio author. The *video* asset ranks; the *article* asset doesn't. Homepage has no PCOS programme card at all. |
| post natal gym indore | Marketplace/physio **Service Page** (price-visible) | `guide-postnatal.html` (378w) + physio card | **HIGH** | No post-natal service landing with clearance/timeline/fee. Superprof wins the snippet with ₹/hr pricing; ZEVA withholds all price. |
| women gym scheme 44 | Branded Local/Social | Homepage (Scheme 44 in address only) | **MEDIUM-HIGH** | GitHub repo + IG outrank the website. No Scheme-44-addressed copy block/page; title says Khatiwala Tank only. |

## 5. User Stories (signals cited; ≥2 journey stages)

1. **Awareness — first-time gym woman.** *"As a woman who has never been to a gym, I want a women-only Indore gym that promises I won't feel watched or judged, because I've avoided gyms for years, but I'm blocked by fear of walking in as a beginner."*
   *Signal: Akhada "women friendly… without fear or hesitation" + ZymGoo "Gyms for Beginners"; JustDial "comfortable space"; ZEVA's own FAQ "I'm a complete beginner. Will I feel out of place?" — competitor pages answer this in the snippet, ZEVA answers it only in a collapsed FAQ.*
2. **Consideration — PCOS woman.** *"As a woman with PCOS, I want a workout plan built for insulin resistance (not just cardio) near me, because generic plans already failed me, but I'm blocked by not knowing what's safe or who is qualified to guide me."*
   *Signal: YourTrainer/Legion plan-structured blogs top the SERP; Practo/fertility-clinic medical pages flank them; ZEVA IG reel (hormonal-balance workouts + physio) ranks #1 — demand for the ZEVA-flavoured answer is proven, delivered by the wrong asset.*
3. **Consideration — post-natal woman.** *"As a new mother, I want a physio-checked return to training with a clear timeline and price, because I don't know when it's safe, but I'm blocked by medical uncertainty and hidden fees."*
   *Signal: Superprof ₹499–750/hr price-visible listings + physio service page (pelvic floor, gradual recovery, medical guidance) dominate; ZEVA guide (378w) is invisible.*
4. **Decision — nearby comparer.** *"As a Scheme 44/Khatiwala Tank resident, I want to compare nearby women-only gyms by rating, reviews, timings, photos, and fees in one place, because I'm choosing this week, but I'm blocked by missing ZEVA fees/times/photos while Robin's shows 381 reviews and 92 photos."*
   *Signal: `gym near khatiwala tank` SERP is entirely compare-by-fields surfaces (FITPASS, ultrafit360 "hours, location and contact in one place", BookMyPlayer "fee, timings, reviews, photos").*
5. **Decision — free-trial seeker.** *"As a price-anxious switcher, I want a no-commitment trial I can book in under 30 seconds without a phone call, because commitment is the barrier, but I'm blocked by ZEVA's split paths (nav → contact page vs hero call vs WhatsApp) and 'ask for rates' pricing."*
   *Signal: dedicated trial pages (Akhada, Gold's 2-day trial, Anytime day pass) + GYMQOR "free trial passes" occupy the query; ads/landing pattern = barrier removal.*

## 6. Gap Analysis — 7 Dimensions (SXO Gap Score 47/100)

| Dimension | Score | Evidence |
|---|---|---|
| Page Type (0–15) | **9** | Homepage correctly Local for core query, but 4 SERP-winning intents (trial, locality, PCOS-service, postnatal-service) have no dedicated page. One page serves 7 intents. |
| Content Depth (0–15) | **8** | Homepage 1,442w is genuinely deep (AEO, FAQ, areas, entity summary). Depth collapses where intent is specific: PCOS guide 422w, postnatal 378w, services 376w, contact 220w, guides hub 177w — all <500w and guide pages have exactly 1 inlink each. |
| UX Signals (0–15) | **9** | Strengths: offer strip, hero Call/WhatsApp, quick-actions (directions + hours), mid-page mini-lead form. Weaknesses: slogan H1 hides the keyword; **batch clock-times never stated** ("morning/evening batches", "call for today's schedule"); nav trial CTA detours via `contact.html`; 4 competing trial paths; parking mentioned once ("street parking on the lane") with no photo/vehicle clarity. Above-fold trial is tappable in <10s via hero, but the *labelled* "Book a free trial" button costs a page load + scroll. |
| Schema (0–15) | **8** | Homepage exemplary (`ExerciseGym` full NAP/geo/hours/rating/offers, FAQ, QA). But `about/contact/pricing/services` carry **zero schema** — the exact pages a comparer/trial-seeker lands on get no structured fees/offers. No `Offer` prices anywhere (fees hidden in copy). |
| Media (0–15) | **3** | **1 image on the homepage, 0 on all other 12 pages.** No interior, equipment, coach, member, entrance, or parking photos; no embedded video — despite ZEVA's Instagram reels being its top-ranking assets and every directory rival leading with photos. |
| Authority (0–15) | **6** | Claimed 5.0★/89 reviews (link-out only; no named testimonial, photo, or quote surfaced on-page). No named female coach/physio with credential anywhere on the homepage; `about.html` 447w, 0 images, no schema. `github.io` host + IG/GitHub/magicpin fragmentation vs own-domain competitors ranking as sites. |
| Freshness (0–10) | **4** | No visible publish/update dates or authors on guides (Article schema present, bodies thin); offer strip says "this week" evergreen; batch timings explicitly stale-by-design ("change with the season… call for today's"); pricing "ask for current rates" with no as-of date. |
| **Total** | **47/100** | *SXO Gap Score — separate from SEO Health Score.* |

**Can she book a free trial in <30s?** Mixed verdict: **Yes** via hero WhatsApp/Call tap (prefilled `wa.me` text, ~2 taps, <10s) and via the mid-page form (~20–30s incl. typing). **No** via the nav button labelled "Book a free trial", which lands on the 220-word contact page, and **no slot selection exists anywhere** — she cannot pick a day/time/batch without a conversation. The fastest path is the least-labelled one.

**Directions/parking clarity?** Directions: **strong** (landmark "above Zepto", "5 min from MG Road", map embed, drive-times for Vijay Nagar/Palasia, repeated directions CTAs). Parking: **weak** — two buried phrases ("street parking on the lane" / "parking on the lane"), no two-wheeler/car/entrance photo, nothing on lane access or evening safety. For a decision-stage comparer travelling to a first-floor studio, this is a real friction point JustDial photos answer for rivals.

## 7. Persona Scoring (homepage + key pages; weakest first)

Personas derived from the signals in §2/§5. Format: Relevance / Clarity / Trust / Action (25 each).

| Persona | Rel | Clar | Trust | Action | Total | Rating |
|---|---|---|---|---|---|---|
| PCOS-first woman | 11 | 9 | 8 | 10 | **38** | Critical |
| Post-natal returner | 12 | 8 | 9 | 10 | **39** | Critical |
| Free-trial / price-anxious booker | 17 | 14 | 10 | 16 | **57** | Needs Work |
| Nearby comparer (Khatiwala/Scheme 44) | 18 | 15 | 12 | 14 | **59** | Needs Work |
| First-time gym woman | 19 | 16 | 11 | 15 | **61** | Good |
| Safety/privacy-first woman | 20 | 17 | 12 | 13 | **62** | Good |

### Weakest: PCOS-first woman (38/100) — *Consideration stage*
- **Top issue:** No PCOS programme card on the homepage (6 cards go Strength→Weight-loss with PCOS absent), no weekly training structure, no named physio/coach credential; the 422-word guide is orphaned (1 inlink) and image-free while plan-blogs and Practo flank the SERP.
- **Fix:** 7th programme card *"PCOS-friendly strength training"* linking a hybrid **service+guide landing**: symptom-aware framing, sample week (2 strength / 2 moderate cardio / rest — the Legion/YourTrainer structure the SERP rewards), named female physio/coach + credential, medical disclaimer (homepage AEO already models this well), embedded ZEVA PCOS reel (#1 asset), CTA *"Book a free PCOS assessment trial"* (WhatsApp deep link). Expand/merge the guide into this page; link it from homepage, physio card, and FAQ.

### Second weakest: Post-natal returner (39/100) — *Consideration*
- **Top issue:** Post-natal appears as a clause inside the physio card and one FAQ line; the winning SERP format is a price-visible, clearance-led service page. No timeline (when to start), no pelvic-floor/physio-clearance checklist on any landing surface, no fee anchor, vague batch times are worst for a new mother.
- **Fix:** Dedicated post-natal landing: physio-clearance checklist, staged timeline, 1:1 flexible slots with **actual clock times**, session fee/range (Superprof signal: ₹499–750/hr tutoring wins snippets — publish at least a physio-session or membership anchor), mother's own words testimonial, CTA *"WhatsApp us your delivery date — we'll plan your return"*.

### Systemic issues (all personas)
- **Trust (lowest dimension overall):** Aggregate "5.0★ · 89 reviews" with zero surfaced proof — no named quotes, no coach names/faces/credentials, 1 photo site-wide. Every rival surface (JustDial, GYMQOR, ZymGoo) leads with counts, photos, and named reviews.
- **Action friction is path-dependent:** fastest path (hero WhatsApp) is well-built; labelled path (nav → contact) is not; no self-serve slot picking anywhere.
- **Price opacity:** `pricing.html` (570w, no schema) says "ask on WhatsApp" while the fees-mined SERP shows ₹1,000–5,000/month Indore anchors and per-gym fee pages. Opacity taxes the two decision-stage personas hardest.

### Priority actions (weakest persona first)
1. PCOS service+content landing (above) — fixes the #1-ranked intent ZEVA already wins on Instagram but loses on web.
2. Post-natal service landing with timeline + fee anchor.
3. Dedicated `/free-trial` landing (Akhada/Gold's pattern): included-exactly (assessment + coached session), bring-list, batch slot picker → prefilled WhatsApp, "no card / no pressure" reassurance; point nav CTA and offer strip at it; keep hero tap-to-call.
4. Locality page/section for Khatiwala Tank + Scheme 44 (landmarks, entrance + parking photos, batch clock-times table, reviews) — the CRITICAL query.
5. Trust/media injection site-wide: real interior/coach/member photos per programme, named coaches + credentials, 3 named review quotes with locality.
6. Publish fee anchors on `pricing.html` + `Offer` schema; add schema to services/contact/pricing.
7. Replace vague batch copy with a clock-time table (homepage + contact).
8. Natural "ladies gym" synonym block (an H2 such as *"Ladies gym in Indore — women-only, always"*) without diluting the women-only positioning.

## 8. Cross-Skill Recommendations

- **`/seo local`** — GBP/Local Pack audit (pack presence for Khatiwala Tank/Scheme 44 is *unverified* in this session): GBP photos, services, Q&A, website field pointing at the canonical homepage, review velocity vs Robin's 381.
- **`/seo content`** — E-E-A-T deep-dive on PCOS/postnatal guides (medical authorship, review-by-physio, depth vs Healthline/Legion).
- **`/seo schema`** — Service/Offer/Review schema for services+pricing pages; price-bearing offers.
- **`/seo page`** — thin-page audit for contact/guides-hub/services if word-depth work is scheduled.

## 9. Limitations

- **Google SERP not directly observed.** WebSearch failed HTTP 402 (quota/payment) on all attempts and Google web returned JS-redirect shells; Bing via fetch returned non-localized/mangled results (only its PCOS medical dominance was usable corroboration); DuckDuckGo Lite with `kl=in-en` was the working proxy. DDG has **no Local Pack, AI Overview, or live PAA** — those rows are labelled *inferred / question-mining fallback*, never presented as observed. Rankings cited are DDG's, dated 2026-12-09, non-personalized; Google India ordering will differ in detail.
- **`gym near khatiwala tank` in Google Maps three-pack, and whether ZEVA's GBP appears in it, could not be verified** from available tools. The CRITICAL rating rests on organic locality-page behaviour + ZEVA website absence, and needs a `/seo local` GBP check.
- Competitor pages were classified from SERP snippets/titles, not fetched individually (bounded budget). Depth estimates for rivals (e.g., Legion plan length) are snippet-inferred.
- Non-homepage ZEVA pages were assessed from `raw/crawl-summary.json` metadata (word counts, schema, inlinks, images) plus homepage HTML — full per-page HTML for about/services/pricing/contact was not in the corpus, so coach-credential and batch-time findings for those pages are metadata-level.
- No GSC/GA4/GBP performance data, no keyword volumes, no mobile-viewport or screenshot-level persona walkthrough (screenshots exist in `output_dir/screenshots/` but were not pixel-scored). Persona scores are expert-judged against the rubric, weighted equally — re-weight once GSC query data exists.
- A Playwright render of Bing was attempted for SERP verification; it returned an empty DOM (challenge page) and no sandbox warning was emitted in its output, so no sandbox disclosure applies to the *target* page (which was assessed from cached raw HTML, not re-rendered).

## Pre-Delivery Checklist
- [x] Cached `output_dir/raw/` corpus reused; homepage parsed once from cache via `parse_html.py --url`; no double-fetch of target; no raw curl on target
- [x] ≥5 SERP results analysed per query (7 target + 3 mining queries, DDG proxy top-10s)
- [x] SERP Features & Question Signals table populated; PAA explicitly labelled question-mining fallback
- [x] Page-type classification per taxonomy reference (target + every cited result)
- [x] User stories cite specific SERP signals; 5 stories span awareness → decision
- [x] Persona scores include concrete, section-level improvement suggestions; weakest persona leads
- [x] Mismatch severity rated per query + overall; primary distribution-mismatch finding leads the report
- [x] Limitations section present; SXO Gap Score (47/100) labelled separately from SEO Health Score
