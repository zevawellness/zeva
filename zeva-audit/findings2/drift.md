# SEO Drift — https://zevawellness.github.io/zeva/ — Round 2 (vs 9 Dec 2026 baseline)

**Baseline:** id 1, 2026-12-09T16:50:55Z · **Comparison:** 2026-12-10T14:43:16Z (`drift_compare.py`, comparison id 1 via `drift_history.py`) · **Live fetch:** SSRF-protected `fetch_page.py` 2026-12-10, status 200 both pages.

## Summary

**Tool result (17 rules): 0 CRITICAL · 3 WARNING · 2 INFO (5 triggered). No critical regression.**

All triggered rules trace to the intentional deployments (₹500 trial rename, schema cleanup). Manual live-HTML inspection of the same fetch adds **3 WARNING defects from incomplete rollout** (Sunday-hours list, lingering “free” copy, OG image dimensions) — none indexation-critical. Everything else untriggered: canonical unchanged, no `noindex`, H1 100% unchanged, title present, status 200→200, OG tags present.

**Verdict: PASS with warnings — intentional improvements, fix the 3 copy/OG leftovers, then re-baseline.**

## Triggered rules (drift_compare)

| # | Rule / severity (tool) | Old → New (evidence) | Classification |
|---|---|---|---|
| 1 | `title_changed` WARNING | `… \| Free Trial · Khatiwala Tank` → `… \| ₹500 Trial · Khatiwala Tank` | **Intentional improvement.** Matches paid offer; drops “Free” keyword (CTR trade-off). Monitor GSC CTR ~2 weeks (`/seo google`). |
| 2 | `meta_description_changed` WARNING | `Rated 5.0★ by 89+ women. Book a free trial…` → `Rated 5.0★ · 89 Google reviews. Book a ₹500 trial…` (+91 99818 45253 retained) | **Intentional improvement.** Same keywords/CTA/phone, accurate offer + clearer rating source. |
| 3 | `schema_modified` WARNING | schema hash `439fc8e7158f…` → `85e3a81ad081…`; 5 blocks → 4 blocks (detail below) | **Intentional improvement overall** (sub-items 3a–3h). Validate with `/seo schema`. |
| 4 | `h2_structure_changed` INFO | 8 H2s → 9 H2s; inserted `Strong looks good on you.` (3rd H2, after “Batches that fit around your day”) | **Intentional improvement.** No heading removed; H1 unchanged. |
| 5 | `content_hash_changed` INFO | html `e4c3720b3a23…` → `cfd8ba21c334…` | Expected catch-all for all edits above. |

### Schema detail — baseline (9 Dec, 5 blocks) vs live (4 blocks)

Baseline types: `ExerciseGym, FAQPage, QAPage, WebSite(+SearchAction), BreadcrumbList` → Live: `ExerciseGym, FAQPage, WebSite, WebPage`.

| # | Change | Evidence | Classification / severity |
|---|---|---|---|
| 3a | Sunday hours removed from `ExerciseGym.openingHoursSpecification` | Old: Mon–Sat 06:00–21:00 **plus** Sunday 07:00–12:00 → New: Mon–Sat only | **Intentional improvement** in schema — but see regression M1 (visible list still shows Sunday hours). Tool WARNING only. |
| 3b | Trial offer renamed | Offer 1: `Free trial session` → `₹500 trial session` | **Intentional improvement**, aligns title/meta/schema. |
| 3c | 3 offers **added** | `Weight loss and transformation` (`services.html#weightloss`), `Functional training` (#functional), `Cardio` (#cardio) — each with provider `@id #gym`, serviceType, url. Catalog 6 → 9 offers | **Intentional improvement** (INFO). Not in the task list — flagged here as observed. |
| 3d | `speakable` moved | Removed from `ExerciseGym`; now on new `WebPage` (selectors unchanged: `.hero-answer, .aeo-card h3, .aeo-card p`) | Neutral restructure, INFO. |
| 3e | `QAPage` **removed** | Baseline block 2 gone. Its text was stale: “Sun 7 am–12 pm… A free trial session is available” | **Intentional cleanup / improvement**, INFO. Removes contradiction; no supported rich result lost. *Not in task list — confirm intentional.* |
| 3f | `BreadcrumbList` **removed (homepage)** | Baseline block 4 (Home + Programmes/Membership/Contact as positions 2–4) gone | **Intentional improvement/neutral**, INFO. That was sibling pages, not a hierarchy to Home. Proper breadcrumb retained on free-trial (Home › ₹500 trial). |
| 3g | `SearchAction` **removed** | `WebSite.potentialAction` target `…/zeva/?q={search_term_string}` gone; `WebSite` gains `@id #website` | **Intentional improvement**, INFO. Site has no search endpoint — broken sitelinks-searchbox eligibility removed. |
| 3h | `WebPage` **added** | New block: `@id #webpage`, `isPartOf #website`, `about #gym`, `primaryImageOfPage hero.jpg`, speakable | **Intentional improvement**, INFO (new graph node). |
| 3i | `FAQPage` — **NOT removed** | Byte-equivalent: same 6 Q&A in baseline and live (verified block-by-block diff) | **No drift.** Clarifies task query: FAQ removal is *not* present on homepage at either date (present 9 Dec, present 10 Dec). Breadcrumb/SearchAction/QAPage removals above *are* post-baseline. |

## Intentional deployments verified in live HTML (outside the 17 rules)

| Change | Evidence (live 2026-12-10) | Classification |
|---|---|---|
| GTM container removed | 0 `GTM-` ids, 0 `gtm.js` loaders. Retained: single async `gtag/js?id=AW-18230801801`, configs `AW-18230801801` + `G-DRYV3XCVF6`, `ZEVA_TRACK` (call/whatsapp/form), `gtag_report_conversion()` intact | **Improvement, INFO.** Measurement preserved direct. Residual risk: any GTM-only tags silently lost — verify GA4/Ads diagnostics (`/seo google`). (`findings2/technical.json` identifies removed container `GTM-T8Z89NZL` + stray `G-G1G6XRLR08`.) |
| Fonts async | `<link rel=preload as=style onload="this.onload=null;this.rel='stylesheet'">` (Fraunces+Manrope) + preconnects + `<noscript>` stylesheet fallback | **Improvement, INFO.** FOUT-only risk. CWV not in baseline (`has_cwv:false`) — drift rules 11/12 skipped, perf delta unproven here. |
| Hero reveal removed | `.hero-copy`/`.hero-art` carry no `.reveal`; H1/lede/CTAs visible immediately. Residual: `.hero-proof` inside hero still `.reveal` | **Improvement, INFO** (partial — residual hero-proof is LOW note, not a regression). |
| Hero image cropped 560×900 (coach) | `<img width=560 height=900 loading=eager fetchpriority=high alt="Female coach guiding…">` in picture (webp+jpg); OG alt updated `Women training…` → coach alt, OG width 1400 → 560 | **Inline: improvement, INFO.** **OG/social: WARNING regression risk (M3).** |

## Regressions found — incomplete rollout (manual, live evidence)

| # | Severity | Defect | Evidence | Fix |
|---|---|---|---|---|
| M1 | **WARNING** | Sunday hours contradiction on homepage | Schema, hero-answer (“Sunday closed”), AEO hours card, About paragraph and footer facts all say Mon–Sat/Sunday closed — but the visit-hours list still reads `<li><span>Sunday</span><span>7:00 am – 12:00 pm</span></li>` | Change that list item to “Closed” or remove it. |
| M2 | **WARNING** | “Free / on us” copy still live against the ₹500 rename | Homepage H2 section `Your first session is on us.`; homepage facts `Trial: Free first session`; free-trial FAQ Q `Is the trial really free?` → A `Yes. … ₹500 trial (adjusted against your membership if you join)`; free-trial step 3 `Come train, free`. URL slug `free-trial.html` retained everywhere | Rewrite those strings to ₹500/adjusted wording (keep the slug for link continuity). “Yes” to “really free?” is self-contradictory. |
| M3 | **WARNING** | OG image dimension conflict | Same `hero.jpg` declared `560×900` on homepage vs stale `1400×900` on free-trial.html; portrait 560w is unsuitable as a 1200×630 share image | Publish a dedicated 1200×630 OG image (separate URL) and sync width/height/alt on both pages. |

No CRITICAL manual findings: no canonical/noindex/H1/title/status regressions anywhere.

## Spot-check: free-trial.html (new page, no 9-Dec baseline)

First baseline captured today: **baseline id 2, 2026-12-10T14:46:00Z** (`drift_baseline.py --skip-cwv`).

- **200**, self-canonical `…/zeva/free-trial.html`, robots `index, follow, max-*` (same as homepage).
- Title `Book a ₹500 Trial — Women-Only Gym in Indore | ZEVA`; meta ₹500 + WhatsApp slot, no commitment. **Pass.**
- Single H1: `Your first session is a ₹500 trial, adjusted against your membership if you join. Book your slot.` — exact “₹500 adjustable” wording. **Pass** (4 H2s, 3 blocks, 8 OG tags).
- Schema (3): `WebPage` (`about/publisher #gym`), correct `BreadcrumbList` Home › ₹500 trial, `FAQPage` 5 Q. No `Offer`/price node for the ₹500 trial on the landing page itself (relies on homepage `#gym` graph) — INFO opportunity, not a regression.
- GTM removed + fonts async, consistent with homepage. Sunday copy correct (“Sunday closed”). **Pass.**
- Defects carried only: M2 FAQ “Yes…really free?” + step 3 “Come train, free”; M3 OG image `1400×900` stale + missing `og:image:alt`/`og:locale` (8 OG tags vs homepage’s 10).

## Untriggered critical checks (all pass)

Canonical `https://zevawellness.github.io/zeva/` unchanged · robots unchanged, no noindex · H1 `Strong is a feeling. Let's build it.` 100% similar · title present · status 200→200 · OG present (10 tags; title/description/alt/width values updated per above) · schema not removed (4 blocks) · CWV/perf rules skipped (no baseline CWV).

## Recommended actions

1. Fix M1 (Sunday list), M2 (free/on-us strings incl. free-trial FAQ/step 3), M3 (dedicated OG image + synced dims). → `/seo content <url>` / `/seo page <url>`
2. Validate the restructured graph (WebPage/WebSite/offers/FAQ) → `/seo schema <url>`
3. Monitor title/meta CTR in Search Console ~2 weeks → `/seo google`
4. Confirm GA4/Ads conversions still fire post-GTM (AW labels present in code) → `/seo google`
5. **Re-baseline homepage** (`drift_baseline.py`) only after M1–M3 are fixed/accepted — comparison vs 9-Dec baseline id 1 is preserved in `drift_history.py`; free-trial baseline id 2 already set.

*HTML stakeholder report available on request via `drift_report.py`.*
