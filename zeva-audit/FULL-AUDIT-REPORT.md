# FULL AUDIT REPORT — ZEVA Women's Fitness & Wellness Studio (zevawellness.github.io/zeva)

**Date:** 2026-12-09 · **Audit type:** Full site (Claude SEO suite, 13 agents) · **Business type:** Local Service — brick-and-mortar women-only gym, Indore

## 1. Executive verdict (answer-first)

ZEVA's site is technically clean and unusually citable for a small local business — static SSR HTML, valid schema, direct-answer blocks — but it was invisible where it matters: every page was unindexed until today, the Google Ads conversion label pointed at a deleted action, and origin-root robots/sitemap discovery is broken by GitHub Pages project-path hosting.

**SEO Health Score: 68/100** (pre-fix audit state; same-day fixes applied — see §7).

Biggest lever: **distribution** — dedicated locality/trial/PCOS/post-natal pages + citations + women-only photo proof, not more on-page tweaks to the homepage. Top 3 blockers at audit time: (1) root robots/sitemap 404, (2) triple-loaded Google tags (590KB), (3) fact contradictions (contact hours, pricing freeze) + fictitious/invisible schema.

## 2. Coverage & data limitations (upfront)

| Item | Value / status |
|---|---|
| Pages crawled | 13 (12 HTML + aliases), 0 errors, crawl complete, not truncated |
| Sitemap URLs | 12 (valid, GSC resubmitted 9 Dec; Request Indexing 12/12 after quota reset) |
| Tools used | render_page, crawl_site, keyword_discover (no autocomplete), transport_check, page_checks, Lighthouse 13.5.0 local lab, Playwright visual (sandbox:true), Common Crawl Tier-0 |
| Unavailable | GSC/GA4/CrUX/PSI APIs (no credentials; PSI keyless 429) — field CWV **unmeasured** |
| WebSearch | HTTP 402 — assistant-visibility queries logged `appeared: null`; DDG-Lite proxy used, labelled |
| Backlinks | Tier 0 only (Common Crawl + verification); Moz/Bing/DataForSEO not configured |
| GBP internals | Posts/reviews verified live in owner's Chrome; dashboard category/attributes unconfirmed by owner |

## 3. Weighted score breakdown

| Category | Score | Weight | Weighted | Top takeaway |
|---|---|---|---|---|
| Technical SEO | 80 | 22% | 17.6 | Clean crawl; root discovery broken by hosting |
| Content Quality | 62 | 23% | 14.3 | Clean prose; factual contradictions + thin YMYL guides |
| On-Page SEO | 72 | 20% | 14.4 | Unique metadata; thin hubs, marginal title/meta lengths |
| Schema | 65 | 10% | 6.5 | 19 valid blocks, but 5 High fakes/graph breaks |
| Performance | 55 | 10% | 5.5 | Mobile lab LCP 4.94s poor; tags+fonts dominate |
| AI Search Readiness | 68 | 10% | 6.8 | Citability 21/25 strong; root AI discovery 404 |
| Images | 50 | 5% | 2.5 | 1 photo site-wide; hero contradicts women-only claim |
| **Total** | | | **68/100** | |

Local supplement: **62/100** (GBP 14/25, Reviews 17/20, On-page 12/20, NAP 8/15, Schema 7/10, Links 4/10). Maps (free tier): **64/100 provisional**. SXO gap: **47/100**. Backlinks: **insufficient data** (not scored).

## 4. Keyword opportunities & questions

20 opportunities (`findings/cluster.json`, volumes null — unmeasured without paid tool/GSC). Top 5:

1. `women-only gym in Indore` / `ladies gym Indore` — transactional core → Home pillar. Directories dominate; ZEVA absent top-8 in proxy SERPs.
2. `women-only gym Khatiwala Tank` — hyperlocal, highest conversion intent → locality landing (missing).
3. `ladies gym fees Indore` — pricing intent; competitors publish numbers, ZEVA publishes none (owner decision TO CONFIRM).
4. `how to choose a women-only gym` — commercial-investigation bridge → expand choosing guide.
5. `pcos workout indore` / post-natal variants — local variants only (national SERP is medical); physio bundle is uncontested differentiator.

13 PAA/question items mined (`findings/cluster.json`), all labelled question-mining fallback. Unanswered on site: fees, locality, batch timetable.

## 5. Competitor snapshot & content gaps

| Dimension | ZEVA | Competitors | Winner |
|---|---|---|---|
| Published prices | None | Fees/timetables published | Competitors |
| Physio-led rehab bundle | Yes, one roof | None bundles it | **ZEVA** |
| Locality/trial landings | None (address only) | Dedicated locality + trial pages | Competitors |
| Photo/trust proof | 1 photo, no named coaches | Galleries, trainer bios | Competitors |

Gap matrix (priority order): fees transparency (owner decision) · free-trial landing + slot picker · Khatiwala Tank/Scheme 44 locality page · PCOS + post-natal hybrid service landings · guide expansion 1200–1800w + ≥3 inlinks/spoke + named reviewers.

## 6. AI / agentic readiness, grounding check, entity consistency

- **Citability 21/25:** 41-word hero quick-answer, 8 Yes-first AEO cards (21–45w), 99-word entity paragraph with name/address/hours/services/5.0·89/phone — all standalone-extractable. **Readability 17/20, Multi-modal 7/15, Authority 10/20, Technical 12/20** (heuristic).
- **Agentic:** Lighthouse Agentic Browsing **2/2** (mobile + desktop, local fallback; PSI 429), agent-UX heuristic **100/100** (988 nodes, 0 unnamed interactive). Markdown/WebMCP/`.well-known` absent = opportunities, not defects, on GitHub Pages.
- **Grounding check (WebSearch Proxy):** could not execute — WebSearch HTTP 402 on all queries. Logged `appeared: null`, recheck **2027-01-08**. Not a Live Snapshot; nothing invented.
- **Root discovery (shared High):** `/zeva/robots.txt` + `llms.txt` are well-formed, but crawlers/agents only fetch origin-root files, which 404. Fix = root user-site repo (kit file `03-robots-root.txt`) or custom domain.
- **Entity:** GBP + Instagram aligned (89 reviews ✓ after 9 Dec fix; final stale "68" was in `llms-full.txt`, fixed same day). GitHub profile has no website/bio. Magicpin contradicts (Healthcare category, wrong WhatsApp `918796576868`, scrambled address, stale 50 reviews) — owner fix list in `fixes/05-copy-and-offsite.md`.

## 7. Top fixes — applied 9 Dec 2026 (codebase, deployed same day)

1. **Schema truthfulness:** homepage BreadcrumbList/QAPage/SearchAction removed; speakable moved to WebPage; OfferCatalog completed (9 offers); guide FAQPages (invisible) dropped; Article `@id` graph + headlines/dates repaired (fixes 01–06); hub converted to CollectionPage (02); visible crumbs + schema added to about/services/pricing/contact/privacy/terms (07–12). All JSON re-validated.
2. **Fact contradictions:** contact Sunday "By appointment" → Sun 07:00–12:00 (+ Mon–Sat clock times, coords map); pricing freeze FAQ → no-freeze policy matching Terms.
3. **Performance:** GTM duplicate loader removed from all 12 pages (single direct gtag path: Ads `AW-18230801801` + GA4 `G-DRYV3XCVF6` verified per page, GA4 block added to services.html) — **conversions verified still flowing post-change (271 by evening check)**; Google Fonts async (preload+noscript); hero above-fold `reveal` removed.
4. **Accessibility/UX:** sticky-bar Call `#c07a8c` (3.28:1) → `var(--rose-ink)` (6.74:1); ghost-button border → rose-ink; footer text alpha 0.45→0.62; dark-section focus outline → peach; tablet header (761–980px) fixed; form inputs 16px (iOS zoom) + real phone-digit validation in JS; offer-strip mobile sizing.
5. **Link hygiene:** 41× `href="index.html"` → `href="./"`; guide read-times corrected (3–4 min); meta rating wording aligned to "89 Google reviews"; llms.txt gained GBP Maps link.

Remaining kit files for owner deployment: `03-robots-root.txt`, `04-titles-and-descriptions.csv` (candidates, owner approval), `05-copy-and-offsite.md`.

## 8. Category findings (condensed, evidence-backed)

Full detail in `findings/*.md|json`. Status key: **DONE** = deployed 9 Dec (`532e8ea` + audit-fix commit), **OPEN** = owner/Phase-2.

- **Technical 80:** DONE index-alias links. OPEN root robots/sitemap (High, Hosting/DNS), security headers (Medium, needs CDN/custom domain).
- **Content 62:** DONE freeze + hours + read-times. OPEN guide expansion + named reviewers, services expansion (owner-confirmed details).
- **On-page 72:** DONE canonical links. OPEN title/meta trims (CSV candidates), hub expansion.
- **Schema 65:** DONE all High fakes/graph/inner-page gaps same-day. OPEN named Person author (TO CONFIRM credentials).
- **Performance 55:** DONE tags/fonts/hero-reveal. OPEN font subsetting, custom-domain caching/CDN. Field CWV unmeasured (no API key).
- **Images 50:** OPEN women-only photo set (hero alt currently mismatches pixels — fix alt or replace photo first).
- **AI 68:** DONE llms-full count, Claude-SearchBot explicit in `/zeva/robots.txt`. OPEN root repo, grounding recheck 2027-01-08.
- **Local 62:** DONE GBP posts (Offer+Update) + review reply (owner Chrome, pre-audit). OPEN GBP dashboard confirmation, Magicpin fix, Tier-1 citations (Justdial/Sulekha/Bing/Apple/Facebook — tracker in `BACKLINK-KIT.md`, all still ☐).
- **SXO 47 / Cluster:** OPEN dedicated locality/trial/PCOS/post-natal landings; ≥3 inlinks per guide spoke.
- **Backlinks:** insufficient data (site not yet in Common Crawl; GBP/IG links `unverifiable_js` — owner confirms GBP Website field + IG bio link point to `https://zevawellness.github.io/zeva/`).
- **Ads (live check 9 Dec evening):** only PMax "indore new" running — ₹825.47 spend 1–9 Dec, 1,134 clicks, 271 conversions, ~₹3.05/conv, underspending ₹250/day budget, **prepaid balance low warning**. Paused Search ad still has surge.sh final URL + Pilates/gynae copy — manual fix strings in `fixes/05-copy-and-offsite.md` (automation editor would not persist; campaign paused, ₹0 risk).

## 9. Limitations

No GSC/GA4/CrUX/PSI/DataForSEO/Moz/Bing credentials in this environment; WebSearch 402 limited SERP/assistant checks (DDG-Lite proxy labelled); GBP dashboard internals unconfirmed. Nothing numeric was invented — unmeasured fields are `null` in `audit-data.json` (validator PASS).
