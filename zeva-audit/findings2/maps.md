# Maps Intelligence Findings (Delta, Round 2) — ZEVA Women's Fitness & Wellness Studio

**Capability tier: Tier 0: free APIs only, no DataForSEO data was passed to this agent.** No DataForSEO datasets were supplied; no geo-grid ranks, SoLV, GBP API fields, or review-API metrics were measured or fabricated. Orchestrator-reported facts (GBP posts live, GBP Sunday-open) are labelled as such and were not independently fetch-verifiable (Google Maps CID fetch returned an empty/lite response, as in round 1).

- Business: ZEVA Women's Fitness & Wellness Studio · Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 · +91 99818 45253 · 22.6953898, 75.8598368
- Delta audit date: 10 Dec 2026 · Baseline: `zeva-audit/findings/maps.md` (9 Dec 2026, 64/100 provisional)
- Changes since round 1 (orchestrator-reported): `/khatiwala-tank.html` live; GBP Offer + Update posts live; root robots fixed.

## Maps Health Score (Tier 0, provisional) — 65 / 100 (round 1: 64)

Geo-grid (25%) remains unavailable at Tier 0 and redistributed per rubric (GBP +10 → 30%, Reviews +10 → 30%, Cross-Platform +5 → 20%). This is a provisional public-signal score, **not** a measured ranking score.

| Dimension | Weight (Tier 0) | Round 1 | Round 2 | Delta | Basis |
|---|---|---|---|---|---|
| Geo-Grid Visibility / SoLV | 0% (redistributed) | unmeasured | **unmeasured** | — | No Maps SERP access; no free method used here measures Google Maps ranks |
| GBP Profile Completeness | 30% | 62 | 66 | +4 | Offer+Update posts now live (orchestrator-reported): +activity; Sunday-hours inaccuracy vs site: −accuracy |
| Review Health | 30% | 75 | 75 | 0 | Still 5.0★ / 89 (site-corroborated); velocity/response still unmeasured |
| Cross-Platform Presence | 20% | 35 | 35 | 0 | FITPASS still absent, OSM still 0, UltraFit360 still incomplete, Bing/Apple still unmeasured |
| Competitor Position | 10% | 70 | 70 | 0 | FITPASS ≤3 km set identical (9 gyms, same ratings); UltraFit360 same 7 |
| Schema & AI Readiness | 10% | 85 | 85 | 0 | Homepage schema now Mon–Sat only (Sunday correctly omitted) +, but visible visit-hours blocks still show Sunday 7–12 − |
| **Total** | **100%** | **63.6 → 64** | **64.8 → 65** | **+1** | |

Confidence: medium-low (unchanged). GBP/Review sub-scores still rest partly on orchestrator-reported/unmeasured dashboard fields.

## 1. What changed since round 1

| Item | Round 1 | Round 2 (verified) |
|---|---|---|
| Locality page | Did not exist | **Live** at zevawellness.github.io/zeva/khatiwala-tank.html — verified by direct fetch 10 Dec: NAP, embedded map (`q=22.6953898,75.8598368`), directions links, street-parking copy, FAQPage/WebPage/Breadcrumb schema, "Rated 5.0 on Google by 89 members" |
| Root robots.txt | (fixed per orchestrator) | **Verified live**: `User-agent: * Allow: /` plus explicit allows for Google/Bing/Apple bots; sitemap + llms/ai hints present |
| GBP posts | Unmeasured (gap) | **Offer + Update posts live** — orchestrator-reported; not independently verifiable via public fetch (CID response unparseable). Copy deck exists in repo (`GBP-POSTS.md`), incl. an Update post titled "Sunday closed" |
| GBP rating/count | 5.0 / 89 | **Unchanged**: live homepage hero ("Rated 5.0 on Google · 89 reviews"), locality lede, and homepage `aggregateRating` 5.0/89 all corroborate; GBP panel itself unmeasured via fetch |
| Homepage schema hours | Mon–Sat 06–21 + Sun 07–12 | **Now Mon–Sat 06–21 only** in `openingHoursSpecification` (Sunday omitted = closed) — matches intended site-side hours |
| FITPASS ≤3 km competitors | 9 gyms | **Identical**: same 9 names, distances, ratings (Gold's 4.6/213 @1.0 km … Cosmos 4.5/89 @3.0 km). Just beyond 3 km an Ananda Yoga Centre (Gumasta Nagar, 3.4 km) appears in the fetched list — outside the 3 km radius, no position impact |
| OSM presence | 0 | **Still 0**: Nominatim name search 0, address search 0; Overpass (kumi.systems) `leisure=fitness_centre` + name-regex @3 km = 0 elements |
| FITPASS ZEVA listing | Likely absent | **Still absent** from fetched FITPASS Khatiwala Tank page (no "ZEVA" in page text) |
| UltraFit360 | Listed, incomplete | **Unchanged**: still 1 of 7 Khatiwala Tank gyms, still "No prices or facilities yet" |

## 2. Critical flag — Sunday hours contradiction (three-way)

Canonical intent (orchestrator + majority of site): **Monday–Saturday 06:00–21:00, Sunday closed**.

1. **GBP (orchestrator-reported): Sunday open** — contradicts the site. Fix GBP hours to Mon–Sat, Sunday closed. *(Not independently fetch-verified by this agent; CID fetch returned no parseable panel.)*
2. **Site visit-hours blocks still say Sunday 7:00 am–12:00 pm** — verified live on BOTH the homepage "Come and see it" block and the new locality page's visit block (plus locality lede copy "Sunday mornings"). These contradict the same pages' FAQ/entity/schema text ("Sunday closed"). Likely a shared template block. Fix these before/while editing GBP, or the contradiction simply flips direction.
3. Correct already: contact page hours (Sunday Closed), free-trial page, homepage FAQ + entity card + quick-answer, locality FAQ + FAQPage schema, homepage `openingHoursSpecification`.

Until all three agree, expect lost Sunday walk-ins/direction attempts and inconsistent AI/directory answers.

## 3. Geo-grid ranks — still unmeasured (by design)

No free method in this pass measures Google Maps pack ranks; **all ranks/SoLV for "gym near me", "women gym Indore", "gym Khatiwala Tank" remain unmeasured** and none are estimated. Directory presence (FITPASS/UltraFit360/OSM) is not a Google rank. A Tier 1 geo-grid (Maps SERP with `location_coordinate`) is still required — see action 10.

## 4. Cross-platform NAP status (round 2)

Canonical NAP: `ZEVA Women's Fitness & Wellness Studio · Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 · +91 99818 45253`

| Platform | Status | Evidence (10 Dec) |
|---|---|---|
| Google GBP | Present; posts live (reported); **Sunday hours wrong** (reported) | 5.0/89 site-corroborated; CID fetch unparseable |
| Instagram | Present, active (round 1); not re-fetched this pass | unchanged per round-1 fetch |
| UltraFit360 | Present, incomplete | Still "No prices or facilities yet" |
| FITPASS | **Still absent** | No ZEVA in fetched Khatiwala Tank page |
| OpenStreetMap | **Still absent** | Nominatim 0/0; Overpass @3 km 0 |
| Bing Maps / Apple Maps | Unmeasured (unchanged) | Search pages fetched; no parseable ZEVA entity — not proof of absence |
| Justdial / Magicpin / Sulekha / LyfSkills | Unmeasured/absent per round 1 | Not re-checked this delta pass (bounded scope) |

## 5. Top prioritized actions (delta-adjusted)

**Critical**
1. **Fix Sunday hours everywhere**: GBP → Mon–Sat 06–21, Sunday closed; fix the homepage + locality visit-hours blocks (and "Sunday mornings" lede) that still show Sun 7–12. One canonical hours statement on every surface.
2. Claim/complete aggregators with exact canonical NAP + women-only copy: FITPASS (still absent), LyfSkills (absent round 1); verify-then-claim Justdial/Magicpin/Sulekha (unmeasured).
3. Add the ZEVA node to OpenStreetMap (`leisure=fitness_centre`, addr Plot 796/Scheme 44/452014, `opening_hours=Mo-Sa 06:00-21:00`, phone, website, women-only note). Still zero OSM footprint.

**High**
4. Keep the GBP post cadence going (Offer + Update live is round 2's one clear GBP gain; expire/refresh Offer posts so they never show stale dates) and reply to 100% of reviews — response rate still unmeasured.
5. Claim UltraFit360; add hours/prices/facilities/photos (still "No prices or facilities yet").
6. Manually verify Bing Places + Apple Business Connect (still unmeasured via fetch).

**Medium**
7. Review system: steady member asks (+5–10/month target; count was still 89 — no velocity measurement possible at Tier 0).
8. Seed/answer GBP Q&A (trial, ladies batches, physio, parking, women-only, Sunday closed) after in-dashboard check.

**Low**
9. Add phone + booking link to Instagram bio/link-in-bio (round-1 gap, not re-checked).
10. Run Tier 1 geo-grid (DataForSEO Maps SERP, `location_coordinate`) for the 3 queries at studio/MG Road/Vijay Nagar/Nipania; track SoLV monthly. Until then ranks remain unmeasured.

## 6. Limitations

- Tier 0 only: **no geo-grid ranks/SoLV, GBP API fields, review velocity/response/themes, GBP post counts/insights measured.** DataForSEO credits consumed: **0**.
- GBP posts-live and GBP-Sunday-open are orchestrator-reported; the Google Maps CID public fetch returned no parseable business data (empty/textless), so neither could be independently confirmed or refuted here.
- FITPASS figures are platform-displayed (reference: Khatiwala Tank), not measured Google ratings/ranks. Overpass 0-result is an OSM-coverage finding, not a competitor census (≥9 directory competitors ≤3 km).
- Bing/Apple listings remain unmeasured (fetch yields no parseable entity), not proven absent. Justdial/Magicpin/Sulekha/LyfSkills not re-checked in this bounded delta pass.
- External content treated as untrusted data; only structured name/address/rating/hours fields extracted.

Cost report: DataForSEO credits consumed: **0** (Tier 0; direct fetches + Nominatim + Overpass only).
