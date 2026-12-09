# Maps Intelligence Findings — ZEVA Women's Fitness & Wellness Studio

**Capability tier: Tier 0: free APIs only, no DataForSEO data was passed to this agent.** No DataForSEO datasets were supplied in the prompt; no geo-grid ranks, SoLV, GBP API fields, or review-API metrics were measured or fabricated. Anything not directly observed with a free method below is labelled **unmeasured**.

- Business: ZEVA Women's Fitness & Wellness Studio (alternate name in schema: "ZEVA Ladies Gym Indore")
- Canonical NAP: Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014, Madhya Pradesh, IN · +91 99818 45253 · 22.6953898, 75.8598368
- Website: https://zevawellness.github.io/zeva/ · Google Maps CID (in schema `hasMap`): https://www.google.com/maps?cid=4506405204382723486
- Audit date: 9 Dec 2026 · Corpus reused: `raw/homepage.json`, `raw/crawl-summary.json`, `raw/keyword-discovery.json`, schema corpus under `raw/`

## Maps Health Score (Tier 0, provisional) — 64 / 100

Geo-grid (25%) is unavailable at Tier 0 and redistributed per rubric: GBP +10 → 30%, Review Health +10 → 30%, Cross-Platform +5 → 20%. This score is a **provisional public-signal score**, not a measured ranking score.

| Dimension | Weight (Tier 0) | Score /100 | Weighted | Basis |
|---|---|---|---|---|
| Geo-Grid Visibility / SoLV | 0% (redistributed) | unmeasured | — | No Maps SERP access; see §2 |
| GBP Profile Completeness | 30% | 62 (provisional) | 18.6 | Publicly observable subset only; dashboard fields unmeasured |
| Review Health | 30% | 75 (provisional) | 22.5 | 5.0★ / 89 reviews (orchestrator-verified 9 Dec 2026); velocity/response unmeasured |
| Cross-Platform Presence | 20% | 35 | 7.0 | Google + Instagram confirmed; aggregators mixed/absent; several unmeasured |
| Competitor Position | 10% | 70 (provisional) | 7.0 | 9 FITPASS competitors ≤3.0 km; ZEVA rating is top-tier, volume mid-pack; no rank data |
| Schema & AI Readiness | 10% | 85 | 8.5 | Strong homepage ExerciseGym schema; missing on other pages |
| **Total** | **100%** | | **63.6 → 64** |

Confidence: medium-low. The two largest weights (GBP, Reviews) rest partly on unmeasured dashboard/API fields.

## 1. GBP profile — publicly observable signals

Orchestrator-verified on the public panel, 9 Dec 2026: **5.0★, 89 reviews**. Corroborated independently in the reused corpus: homepage hero ("Rated 5.0 on Google · 89 reviews"), meta description, entity card, and `aggregateRating` (5.0 / 89) in the homepage `ExerciseGym` JSON-LD. A direct fetch of the Maps CID URL returned only the Maps "lite" JS shell with no parseable business data (0 occurrences of "ZEVA"/"Khatiwala" in 894 KB) — panel fields beyond rating/count are therefore **unmeasured**, not absent.

| Field | Public signal | Status |
|---|---|---|
| Name / address / pin | Matches canonical NAP; geo in schema + `geo.position` meta + directions links (`destination=22.6953898,75.8598368`) | Observed ✓ |
| Phone / website | +91 99818 45253 and site URL consistent across site/schema | Observed ✓ |
| Hours | Mon–Sat 06:00–21:00, Sun 07:00–12:00 on website + `openingHoursSpecification`; GBP hours themselves | Website ✓ / GBP unmeasured |
| Rating / review count | 5.0★, 89 | Observed ✓ (orchestrator-verified) |
| Category | Schema type `ExerciseGym`; GBP primary category | Schema ✓ / GBP unmeasured |
| Women-only attribute, services list, price range (₹₹ in schema), photos, Q&A, posts, messaging, booking, accessibility/parking attributes | — | **Unmeasured** (needs GBP dashboard or Tier 1) |
| `hasMap` CID link | Present in schema and "Read reviews" CTA | Observed ✓ |

GBP completeness provisional **62/100** is scored only on the observable subset above; unmeasured fields were not scored as missing — they are listed as limitations.

## 2. Geo-grid rank context — rankings unmeasured

**All ranks and SoLV for "gym near me", "women gym Indore" and "gym Khatiwala Tank" are unmeasured.** Tier 0 has no Maps SERP access, and no rank is estimated here. What was measured is the reference-point geography and which competitors directories surface near each point (directory presence ≠ Google Maps rank).

| Grid point | Coordinates (source) | Straight-line distance from studio | Directory competitors at/near point* |
|---|---|---|---|
| Studio (Plot 796) | 22.6953898, 75.8598368 (brief + site geo meta) | 0 km | ZEVA itself; UltraFit360 Khatiwala Tank list (below) |
| Khatiwala Tank Garden | 22.6976789, 75.8611180 (Nominatim, bounded) | 0.29 km NE | Same Khatiwala Tank set |
| MG Road (M.G.ROAD segment) | 22.7194499, 75.8485572 (Nominatim "M G Road Indore") | 2.91 km NW | Dense central-Indore gym market; no point-specific rank measured |
| Vijay Nagar Square | 22.7511477, 75.8955492 (Nominatim) | 7.20 km NE | LyfSkills Vijay Nagar listing: The Fitness Lounge |
| Nipania (SICA area) | 22.7557635, 75.9288749 (Nominatim) | 9.76 km NE | LyfSkills Nipania listing: BOLT FITNESS CLUB |

\* LyfSkills Indore directory (123 listings) locality pages, fetched 9 Dec 2026. Context only: at Vijay Nagar (≈7 km) and Nipania (≈10 km) ZEVA competes from distance against in-locality gyms; proximity advantage should decay with distance, but the size of any rank decay is **unmeasured** until a Tier 1 geo-grid (Maps SERP with `location_coordinate`) is run.

## 3. Review health snapshot

- Google: **5.0★ / 89 reviews** (orchestrator-verified 9 Dec 2026; corroborated by site schema/hero).
- Velocity (reviews/month), recency distribution, response rate, and keyword themes: **unmeasured** (no Reviews API at Tier 0; Maps fetch returned no panel data).
- Cross-platform reviews (Justdial etc.): **unmeasured** — Justdial returned HTTP 403 to the fetcher.
- Interpretation: a perfect rating at 89 reviews is a strong trust signal for a women-only studio, but with velocity/response unknown, Review Health is capped at a provisional 75/100.

## 4. Competitor radius snapshot (~3 km)

**FITPASS "Khatiwala Tank" page** (fetched; distances are FITPASS-stated from Khatiwala Tank, ratings are FITPASS/Google-sourced as displayed there — treat source as FITPASS):

| Competitor | Area | Distance | Rating (count) |
|---|---|---|---|
| Gold's | Bhanwar Kuwa | 1.0 km | 4.6 (213) |
| Shree Gym | Indra Puri Colony | 1.3 km | not shown |
| Fitness Point Health Club | Navlakha | 1.5 km | 4.6 (7) |
| CJ's Fitness And Dance | Navlakha | 1.5 km | 5 (1) |
| Maxx Fit The Fitness Studio | Bhanwar Kuwa | 1.6 km | 4.8 (19) |
| The Gym Hut | Navlakha | 1.7 km | 4.8 (78) |
| Titans Gym | Navlakha | 2.4 km | 5 (57) |
| Ultimate Desire Gym | Raj Mohalla | 2.7 km | 4.3 (8) |
| Cosmos The Gym | Sudama Nagar | 3.0 km | 4.5 (89) |

Just beyond 3 km on the same page: Tarun's Gym, Jeet Fitness Studio, Alpha Forj, Maruti Fitness Temple (all Sudama Nagar), Iron Cans The Gym (Bijalpur), Peak Physique by Karan (New Palasia), Body Power's Fitness Gym (Annapurna Road).

**UltraFit360 "Gyms in Khatiwala Tank"** lists 7: Robin's Gym 365me, Talwalkars Tower Square, Body Rock Cardio Gym, **ZEVA Women's Fitness & Wellness Studio**, Pankh fitness studio, Fitance Studio, Herbalife weight Loss. ZEVA's entry shows "No prices or facilities yet" — present but unclaimed/incomplete.

**OSM/Overpass:** `leisure=fitness_centre` and name-regex (`gym|fitness|crossfit|ZEVA`) queries at 3 km and 5 km (overpass.kumi.systems; overpass-api.de intermittently 502) returned **0 elements** — OSM tagging of gyms here is sparse. This is evidence about OSM coverage, **not** evidence of no competitors: directories show at least 9 within ~3 km. None of the directory competitors above is positioned as women-only in the fetched text; ZEVA's women-only niche appears uncontested in these lists (absence in these two directories only — not a market-wide claim).

Competitor position provisional **70/100**: rating 5.0/89 beats every FITPASS rating shown except near-zero-count 5s (CJ's 1, Titans 57), but Gold's (213) and Cosmos (89) match/exceed ZEVA's review volume. Google-rank position is unmeasured.

## 5. Cross-platform NAP verification

Canonical NAP for all checks: `ZEVA Women's Fitness & Wellness Studio · Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 · +91 99818 45253`

| Platform | Finding | NAP/status |
|---|---|---|
| Google (GBP) | Exists; CID in schema `hasMap`; 5.0★/89 verified | Present ✓ |
| Instagram `@zeva.in._` | Fetched live: 598 followers, 12 following; bio "ZEVA-Women-only gym in Indore … 📍Plot no. 796, Khatiwala Tank,…"; highlights (Clients Diaries, Achievements, Zumba, Yoga…); posts/reels dated 19 Nov–8 Dec 2026 — active | Present, active ✓ (phone/link not visible in fetched bio) |
| UltraFit360 | Listed among 7 Khatiwala Tank gyms; "No prices or facilities yet" | Present, incomplete ⚠ |
| FITPASS | Not found in fetched Khatiwala Tank page HTML nor Indore landing page (247 KB, no "ZEVA"); guessed studio URL 404 | Likely absent — verify in app ⚠ |
| LyfSkills Discover | Khatiwala Tank locality shows 1 listing (Robin's Gym 365me) of 123 Indore listings; ZEVA not listed there | Absent from that directory ⚠ |
| OpenStreetMap | Nominatim searches for ZEVA/address: 0 results (×3); Overpass 0 gym/fitness nodes within 5 km | Absent/unmeasured in OSM index ⚠ |
| Justdial | Fetcher blocked (HTTP 403) | **Unmeasured** |
| Magicpin | Probe URL returned 404; no valid listing URL tested | **Unmeasured** |
| Sulekha / BookMyPlayer | Competitors found (Fitness Point Gym; Robin's Gym 365me); no ZEVA page fetched | **Unmeasured** for ZEVA |
| Bing Places / Apple Business Connect | Search pages fetched; no parseable ZEVA entity extracted | **Unmeasured** (not proof of absence) |

Website-side consistency is good: footer, visit section, schema, and `sameAs` Instagram all carry the same address/phone. Note: homepage `msvalidate.01` content is the literal placeholder `ZEVA-BING-VERIFY` — verify real Bing Webmaster/Bing Places ownership.

## 6. Schema & AI readiness

Homepage (corpus): `ExerciseGym` with geo, postal address, `openingHoursSpecification`, `aggregateRating` 5.0/89, `hasMap` CID, `sameAs` Instagram, `priceRange ₹₹`, offer catalog (free trial, strength, yoga, Zumba, physio, PT), plus FAQPage/QAPage/WebSite/BreadcrumbList; `geo.position`/`ICBM` meta; areas-served list naming MG Road, Nipania, Vijay Nagar. Gaps: crawl shows **no schema on about/contact/pricing/services/privacy/terms pages** — add the same `@id` ExerciseGym block to the contact page at minimum so every surface carries identical NAP/geo. Score 85/100. Schema does not need generating (it exists); a paste-ready block for other pages is in `maps.json` (`generated_schema_for_subpages`).

## 7. Top prioritized actions

**Critical**
1. Claim/complete the missing aggregators with exact canonical NAP + women-only copy: FITPASS and LyfSkills (confirmed absent), then verify-then-claim Justdial, Magicpin, Sulekha (currently unmeasured — check first, don't assume absence).
2. Add a ZEVA node to OpenStreetMap (`leisure=fitness_centre`, name, `addr:*` Plot 796/Scheme 44/452014, `opening_hours`, phone, website, `sport` tags; note women-only). Currently zero OSM footprint.
3. In the GBP dashboard (unmeasured here — check, then fix): primary category gym/fitness, women-only/female-owned attributes if offered, services (strength, yoga, Zumba, physio, personal training), photos of floor + entrance-above-Zepto signage, messaging/booking links, and a GBP-post cadence mirroring the active Instagram.

**High**
4. Verify Bing Places and Apple Business Connect listings manually (both unmeasured via fetch) and replace the placeholder Bing verification token; Bing feeds Copilot and Apple is the default map on iOS.
5. Claim the UltraFit360 listing and add hours, prices, facilities and photos (currently "No prices or facilities yet").
6. Set up a review system: ask every happy member (target steady monthly velocity, e.g. +5–10/month), reply to 100% of reviews — response rate is currently unmeasured; keep the 5.0 average honest, never incentivise.
7. Seed/answer GBP Q&A (free trial, ladies batch timings, physiotherapy, parking, women-only policy) once existing Q&A is inspected in-dashboard (unmeasured here).

**Medium**
8. Add the `@id` ExerciseGym schema to contact/services/pricing pages; extend `sameAs` as listings are claimed.
9. Build area content for MG Road (2.9 km), Vijay Nagar (7.2 km) and Nipania (9.8 km) — distance, route, batch fit — beyond the current areas list; validate later with a Tier 1 grid.
10. Put phone + booking link in the Instagram bio/link-in-bio (not visible in fetched bio) so the NAP is complete on the one social profile that is confirmed active.

**Low**
11. Run a Tier 1 geo-grid (DataForSEO Maps SERP, `location_coordinate`) for "gym near me" / "women gym Indore" / "gym Khatiwala Tank" at studio + MG Road + Vijay Nagar + Nipania points and track SoLV monthly. Until then, all ranks remain unmeasured by design.

## 8. Limitations (explicit)

- Tier 0 only: **no geo-grid ranks, SoLV, GBP API/business-info fields, review velocity/response/themes, GBP posts/Q&A counts, or insight metrics (calls, directions, searches) were measured.** No DataForSEO credits consumed (0).
- WebSearch tool failed (HTTP 402), DuckDuckGo presented a bot challenge, Brave returned 429; Bing web search via shell was partially usable for directory discovery. Justdial 403, Magicpin probe 404, Google Maps CID fetch returned a JS shell only, Bing/Apple Maps searches yielded no parseable entity — all labelled unmeasured above rather than treated as absence.
- Overpass public endpoints were capacity-limited (502 on overpass-api.de); the kumi.systems mirror answered 0 elements consistently at 3 km and 5 km — a coverage finding, not a competitor census.
- FITPASS distances/ratings are as displayed by FITPASS (reference point = Khatiwala Tank, unspecified); LyfSkills locality data is directory presence only. Neither is a Google Maps rank.
- GBP completeness (62) and Review Health (75) sub-scores are provisional on publicly observable signals; dashboard inspection could move them materially in either direction.
- External listings/pages were treated as untrusted data: only structured name/address/rating fields were extracted; no embedded directives were followed.

Cost report: DataForSEO credits consumed: **0** (Tier 0; free Nominatim/Overpass/direct fetches only).
