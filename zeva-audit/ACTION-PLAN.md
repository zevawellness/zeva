# ACTION PLAN — ZEVA (zevawellness.github.io/zeva)

_Sources: FULL-AUDIT-REPORT.md (9 Dec 2026, Claude SEO suite). Tags: Priority · Surface · Effort · Unblocks/Depends On · Verify/Falsify · Leading Indicator._

## Quick Wins (Days 1–7)

| # | Task | Pri | Surface | Effort | Unblocks | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 1 | ~~Schema fakes removed (@id graph, guide FAQ drop, inner schema+crumbs)~~ **DONE 9 Dec** | Critical | Codebase | Low | Rich results eligibility | Rich Results Test clean all pages | Schema warnings = 0 in GSC |
| 2 | ~~Contact hours + pricing freeze contradictions fixed~~ **DONE 9 Dec** | Critical | Codebase | Low | Trust / local accuracy | contact.html Sun 7–12; pricing FAQ no-freeze | — |
| 3 | ~~GTM duplicate removed; async fonts; hero reveal off~~ **DONE 9 Dec** | Critical | Codebase | Low | LCP | Ads conversions still recording (271 evening 9 Dec ✓); Lighthouse LCP improves | Mobile LCP < 2.5s lab |
| 4 | ~~Contrast/tablet/form fixes + phone validation + 16px inputs~~ **DONE 9 Dec** | High | Codebase | Low | WCAG AA, lead quality | Visual re-audit C2/H1/H4 pass | 0 contrast failures |
| 5 | **Owner: top up Ads prepaid balance** (low warning live) | Critical | Off-Site Accounts | Low | Ad delivery | Ads UI warning clears; cap spend/day rises toward ₹250 | Daily spend → ₹250 |
| 6 | **Owner: create root repo `zevawellness.github.io`** with `fixes/03-robots-root.txt` + sitemap index | High | Hosting/DNS | Low | Root robots/llms discovery (Tech/Agentic/GEO/sitemap High) | `curl -I /robots.txt` 200; discovery finds sitemap | GSC sitemap fetch = Success |
| 7 | **Owner: manual paused-Search-ad fix** (steps + exact strings in `fixes/05-copy-and-offsite.md`) | High | Off-Site Accounts | Low | Safe re-enable of Search campaign | Ads list shows github.io URL, no Pilates/gynae | Ad approves when enabled |
| 8 | **Owner: Magicpin claim/fix** (category Gym, NAP, hours, WhatsApp 9981845253, reviews sync) | High | Off-Site Accounts | Medium | Citation NAP integrity | Magicpin listing matches GBP | Enquire-now number correct |
| 9 | **Owner: GBP dashboard confirm** — primary category women's gym, attributes, services list, Q&A seeds, website field with UTM, WhatsApp booking link | High | Off-Site Accounts | Low | Map-pack relevance (Local C3) | Dashboard screenshots/checklist in `fixes/05` | Profile strength = Complete |
| 10 | **Owner: replace hero photo** with women-only training shot (site + GBP) or fix alt text to match | Critical | Codebase/CMS | Medium | Women-only trust (Visual C1) | Screenshot re-audit passes | GBP photo views/clicks |
| 11 | GBP cadence: post Update 2 (beginners) + Offer 2 (tiers) this week from `GBP-POSTS.md`; reply new reviews <48h | Medium | Off-Site Accounts | Low | Freshness + reviews velocity | GBP posts list timestamps | Weekly interactions ↑ (was 1,929/mo) |

## Strategic Investments (Weeks 2–8)

| # | Task | Pri | Surface | Effort | Unblocks | Verify / Falsify | Leading indicator |
|---|---|---|---|---|---|---|---|
| 12 | Locality landing: Khatiwala Tank / Scheme 44 (entrance+parking photos, clock-time batches, review quotes) | High | Codebase | Medium | "gym near khatiwala tank" (SXO Critical) | Page indexed, impressions in GSC | Locality query impressions |
| 13 | Dedicated `/free-trial` landing + slot→WhatsApp picker; point nav CTA there | High | Codebase | Medium | Trial conversion path (SXO High) | GA4 `trial_form_submit` + Ads form conversions ↑ | Trial bookings/week |
| 14 | Expand guides (PCOS, post-natal, first-gym, choosing) to 1200–1800w, named reviewers, ≥3 inlinks/spoke; services expansion | High | Codebase | High | Cluster spokes visibility | Word counts, inlink counts ≥3, GSC impressions per guide | Guide impressions/clicks |
| 15 | PCOS + post-natal hybrid service landings (named physio, structure, disclaimer) — after owner confirms names/credentials | High | Codebase | High | Physio differentiation | Landings indexed; IG reel embeds drive clicks | Physio enquiries |
| 16 | Publish fee anchors **only if owner approves** (cluster P0) + Offer schema prices | High | Codebase | Low | Pricing intent capture | Owner sign-off recorded; schema valid | Pricing page clicks |
| 17 | Citation build-out Tier 1–3 per `BACKLINK-KIT.md` (Justdial, Sulekha, IndiaMART, Bing Places, Apple, Facebook, FITPASS/LyfSkills, UltraFit360 claim) | High | Off-Site Accounts | Medium | Local links/NAP (score was 8/15) | Tracker rows checked with URLs | Verified referring domains > 0 |
| 18 | Photo system: studio/coach/member sets (consent) across site + GBP weekly uploads | Medium | Codebase/CMS | Medium | Trust layer (SXO personas 38–62) | ≥6 real photos live | GBP photo views |
| 19 | Custom domain + CDN: long-cache hashed assets, security headers, root control | Medium | Hosting/DNS | High | Perf cache finding + headers | Cache-Control >600s on assets; headers present | Lighthouse cache insight clears |
| 20 | Font optimization: subset/narrow weights (drop unused italic axis if design allows) | Medium | Codebase | Medium | LCP/CLS | Font transfer < 100KB | Desktop CLS < 0.05 |

## 30-Day Recheck Protocol — **2027-01-08**

1. Re-run 5–6 assistant-visibility queries (Search & Entity Grounding Check): `women only gym indore`, `best ladies gym Khatiwala Tank`, `ZEVA Indore reviews`, `pcos workout indore`, `free trial gym indore`, `gym near khatiwala tank` — record appeared/cited honestly.
2. Rich Results Test: homepage + 1 guide + contact (schema fixes persist?).
3. GSC: Pages indexed (target: 12/12), sitemap fetch status, impressions/clicks trend.
4. Ads: conversions on label `AW-18230801801/7-pDCNiL2cgdEInrj_VD` still recording post-GTM-removal; prepaid balance healthy; Search campaign URL fixed before any enable.
5. Lighthouse mobile LCP/CLS re-run (tags/fonts/hero fixes); transport_check headers if CDN added.
6. Drift: `drift_history.py` compare vs 9 Dec baseline — any title/schema/H1 regressions?
7. Success thresholds: indexed ≥10/12 · mobile lab LCP < 2.5s · root robots 200 (if repo created) · ≥2 GBP posts/week sustained · 0 unverified-WhatsApp citations live.
