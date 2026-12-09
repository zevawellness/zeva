# Backlink Profile — ZEVA — https://zevawellness.github.io/zeva/

**Tier: 0 — Common Crawl + verification crawler only**
Auth check (`backlinks_auth.py --check --json`, 2026-12-09): Moz unavailable, Bing Webmaster unavailable, Keywords Everywhere unavailable; Common Crawl available, verify crawler available.

**Health score: INSUFFICIENT DATA — Not Assessed (no numeric score).**
0 of 7 scoring factors have data (< 4 required). Producing a XX/100 score at Tier 0 would be misleading. Validator: `validate_backlink_report.py` → **PASS** (0 errors, 0 warnings, 1 info for CC interpretation).

Target parsing (Parsed 0.95, `raw/homepage.html`):
- Host `zevawellness.github.io`, path `/zeva/`, canonical `https://zevawellness.github.io/zeva/`
- Platform signal: GitHub Pages project site — `*.github.io` host + `/zeva/` path (Parsed 0.95, hostname observed; no WordPress/Shopify signals in homepage HTML)
- H1: "Strong is a feeling. Let's build it." (Parsed 0.95)

## 1) Source coverage

| Source | Status | Confidence | Freshness |
|---|---|---|---|
| Common Crawl web graph — `zevawellness.github.io` | Ran, **not found** | 0.50 | Release `cc-main-2026-sep-oct-nov` (2026-12-09T16:56:23Z) |
| Verification crawler — 2 known candidates | Ran, **0 verified** | 0.95 (status per page) | 2026-12-09T16:54:27Z |
| Homepage parse — outbound + schema claims (`raw/homepage.html`, `raw/crawl-summary.json`) | Ran (reused corpus, no re-fetch) | 0.95 | Audit corpus |
| Moz API | Not available (no key) | — | — |
| Bing Webmaster | Not available (no key) | — | — |
| DataForSEO (orchestrator-passed) | None passed in | — | — |

## 2) Common Crawl domain metrics (Common Crawl, confidence: 0.50)

| Metric | Value | Rating |
|---|---|---|
| In crawl | `false` | Not assessed |
| In rankings | `false` | Not assessed |
| PageRank | null | Not assessed |
| PageRank rank | null | Not assessed |
| Harmonic centrality / rank | null / null | Not assessed |
| n_hosts | null | Not assessed |

CC note (verbatim): *"Domain not found in Common Crawl data. It may be too new, too small, or not yet crawled."*

**Interpretation (validator info): do NOT read this as "low authority".** CC has not crawled/seeded this host in the Sep–Oct–Nov 2026 graph. Consistent with a recently launched site (context provided). No referring-domain count, anchor, follow/nofollow, toxicity, or geographic data exists in this source — CC provides domain-level graph presence/rank only, and here it provides neither.

## 3) Verified inbound links (Verify 0.95)

| Source page (candidate) | HTTP | Status | Link to target |
|---|---|---|---|
| https://www.instagram.com/zeva.in._/ | 200 | `unverifiable_js` | Unconfirmed (`target_found: null`) |
| https://www.google.com/maps?cid=4506405204382723486 (GBP) | 200 | `unverifiable_js` | Unconfirmed (`target_found: null`) |

Totals: **2 checked, 0 verified, 0 link_removed, 0 lost, 0 server_error, 2 unverifiable_js.**

Honest reading: both source pages load (200) but are JS-rendered; the crawler's HTTP GET cannot confirm or deny a link to `https://zevawellness.github.io/zeva/`. These are therefore **claimed entities**, not verified referring domains. GBP website-field and Instagram bio-link status must be confirmed manually (logged-in/manual browser check) — see recommendations. Do not count them in a referring-domain total.

No other inbound source URLs were provided or observed, so no broader verification was run. No referring domains are invented anywhere in this report.

## 4) Outbound links observed on the site itself (Parsed 0.95, `raw/homepage.html`)

External `<a>` tags observed: **8** — `wa.me` ×3, `google.com/maps/dir/` ×3, `google.com/maps?cid=…` ("Read reviews") ×1, `instagram.com/zeva.in._` ×1. Plus multiple `tel:` links (not counted as web backlinks).

Schema entity links (Parsed 0.95):
- `"sameAs": ["https://www.instagram.com/zeva.in._/"]` — Instagram only
- `"hasMap": "https://www.google.com/maps?cid=4506405204382723486"` — GBP listing

No Facebook, Justdial, Sulekha, Bing Places, Apple Maps, IndiaMART or other directory links are present in homepage HTML or schema (Parsed 0.95, grep of `raw/homepage.html`). Outbound-vs-inbound consistency check: homepage outbound count above matches what was directly observed in the raw HTML; crawl corpus (`raw/crawl-summary.json`) separately shows internal linking only (13 pages, internal inlinks/outlinks) — it contains no external inbound data and is not used as backlink evidence.

## 5) BACKLINK-KIT.md — plan vs observed reality

Kit file: `zeva-website/BACKLINK-KIT.md` (§§3–7, 10). Every Tier 1–3 row shows status ☐ and the submission tracker (§7) is empty. Per the kit's own honest note (§intro, §8), these are planned submissions, not evidence of live links.

| Kit item | Kit status | Observed evidence | Classification |
|---|---|---|---|
| Google Business Profile | ☐ in kit; context says GBP is a main entity; site claims 5.0★ / 89 reviews; `hasMap` cid present | GBP URL loads (200); website-field link `unverifiable_js` | **Claimed entity — inbound link unconfirmed** (Verify 0.95) |
| Instagram @zeva.in._ | ☐ in kit; context says main entity; footer + `sameAs` link out | Profile loads (200); bio link `unverifiable_js` | **Claimed entity — inbound link unconfirmed** (Verify 0.95) |
| Bing Places, Apple Maps, Justdial, Sulekha, Facebook Page | ☐ Tier 1 | No URL in schema/`sameAs`, no homepage link, no tracker entry | **Planned, not observed — execute (§10 quick start)** |
| Tier 2 directories (IndiaMART, Yellow Pages India, Cybo, Yelp India, Foursquare, MapQuest…) | ☐ Tier 2 | None observed | **Planned, not observed** |
| Tier 3 niche/blog/Indore lists, influencer roundups | ☐ Tier 3 | None observed | **Planned, not observed** |
| Tier 4 earned (local press, partnerships, events, guest posts) | Monthly habit (§6) | None observed in corpus/CC | **Planned, not observed** |

Bottom line vs plan: the kit is well-formed (consistent NAP block §1, copy blocks §2, avoid-list §8) but execution is at step 0 beyond the two pre-existing entities (GBP + Instagram). The predicted near-term link profile, if §10 is executed, is a small set of legitimate local citation/directory links — the correct shape for a new local gym — *not* editorial authority links, which will take Tier 4 effort over months.

## 6) Scoring factors — all skipped (Tier 0)

| Factor | Weight | Data? | Source that would provide it |
|---|---|---|---|
| Referring domain count | 20% | No | DataForSEO > Moz (CC does not provide this) |
| Domain quality distribution | 20% | No | DataForSEO > Moz DA |
| Anchor text naturalness | 15% | No | DataForSEO > Moz/Bing anchors |
| Toxic link ratio | 20% | No | DataForSEO > Moz Spam Score |
| Link velocity trend | 10% | No | DataForSEO only |
| Follow/nofollow ratio | 5% | No | DataForSEO > Bing (verify returned `rel_attributes: []` on JS pages — not a ratio) |
| Geographic relevance | 10% | No | DataForSEO > Bing country data |

Factors with data: **0/7**. Score: **INSUFFICIENT DATA** (null). Nothing is scored from Common Crawl presence/absence.

## 7) github.io path-linking limitations (Parsed/hostname 0.95 + CC method 0.50)

1. **Shared-host metrics:** all domain-level tools (CC graph as run here; Moz DA and Bing site data if later configured) operate at host/domain level. Querying `zevawellness.github.io` cannot isolate equity or authority attributable to the `/zeva/` path alone, and any other present/future paths on the same host are aggregated into the same host-level numbers.
2. **Exact-URL sensitivity:** directory/GBP/Instagram submissions must link to the exact canonical `https://zevawellness.github.io/zeva/`. The crawl corpus shows a duplicate homepage URL `…/zeva/index.html` with identical title/H1 (`raw/crawl-summary.json`, Parsed 0.95) — links split between `/zeva/`, `/zeva/index.html`, and the host root would fragment what little signal a new site earns.
3. **Crawler file location:** host-root `robots.txt` returned 404 in the crawl corpus (`raw/crawl-summary.json`: `robots_status: unavailable_4xx`), while a path-level robots file exists in the corpus referencing `/zeva/sitemap.xml`. Crawlers only read host-root robots — flagged here for link-discovery completeness; full analysis belongs to seo-technical.
4. **Long-term option (not a defect):** a custom domain would give path-independent host metrics and cleaner citation URLs. It is a strategic decision, not required to execute the kit now; if adopted later, redirect the github.io URL 1:1 and update every citation.

## 8) Findings & recommendations (priority order)

| Priority | Finding | Source / confidence |
|---|---|---|
| **High** | 0 verified inbound links observed; the only 2 claimed entities (GBP, Instagram) are `unverifiable_js` — link existence is genuinely unknown, not negative | Verify (0.95 status) |
| **High** | Tier 1 citations in BACKLINK-KIT.md (Bing Places, Apple Maps, Justdial, Sulekha, Facebook) are planned-only: no live URLs observed in schema, homepage, or tracker | Parsed (0.95) + kit file |
| **Medium** | Canonical/URL-variant fragmentation risk (`/zeva/` vs `/zeva/index.html` both live) applies to every future citation | Parsed (0.95) |
| **Medium** | Anchor text, toxicity, follow ratio, velocity, geo relevance: **not measured** — no statement about them is possible at Tier 0, and none is implied | not-assessed |
| **Low** | Common Crawl absence is a newness/coverage artifact, expected to resolve in later releases if the site earns links/crawls | Common Crawl (0.50) |

Recommendations:
1. **Manually verify the 2 claimed links today** (5 min): open the GBP listing and confirm the Website field points to `https://zevawellness.github.io/zeva/`; open Instagram and confirm the bio/link points to the same exact URL. Log results in BACKLINK-KIT.md §7. (Do not re-run HTTP verification on these JS pages expecting a different answer.)
2. **Execute kit §10 quick start** (30 min): Bing Places import from GBP → Justdial → Sulekha → Facebook Page, all with the §1 NAP block verbatim and the exact canonical URL. Then Apple Maps + IndiaMART. Record each created URL in the §7 tracker.
3. **After profiles are live**, add only the real profile URLs to schema `sameAs` (kit §9 target state) — never add planned URLs speculatively.
4. **One Tier 4 earned link per month** (kit §6): local press angle (women-only studio / PCOS / post-natal), one partnership cross-link (women's clinic, physio, nutritionist), or the PCOS guest post. Keep the §8 avoid-list (no bought/farm links).
5. **Re-audit triggers:** re-run Tier 0 in ~1 month (CC may ingest the host once linked/crawled). Add a free Moz API key only if DA/anchor/toxicity detail is needed — at current link volume it will mostly report zeros; DataForSEO via the orchestrator would be the meaningful upgrade. Recommend `/seo local` for GBP/citation execution quality and `/seo technical` for the host-root robots/sitemap issue; E-E-A-T content depth is `/seo content` scope.

## 9) Pre-delivery review

- Automated validator: **PASS** (schema claims, JS false-negative check, H1 accuracy, reciprocal links, CC interpretation, health-score sufficiency, source/score consistency). 1 info: CC not-found must not be read as low authority — applied above.
- Manual: every claim carries a source label (Parsed 0.95 / CC 0.50 / Verify 0.95 / kit file); no unobserved referring domain, anchor, or metric is stated as fact; platform detection rests on observed hostname/path signals; homepage outbound count (8 external `<a>`) matches direct HTML observation.
- Artifacts: `findings/backlinks.json` (structured), `findings/report_data.json` (validator input), `findings/known-link-candidates.json` (verify inputs).
