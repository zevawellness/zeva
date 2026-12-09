# Sitemap Architecture Audit — zevawellness.github.io/zeva/sitemap.xml

- **Target (task):** `https://zevawellness.github.io/zeva/sitemap.xml` (12 URLs claimed)
- **Audit date:** 2026-12-09
- **Context (given):** Sitemap re-submitted in GSC 9 Dec 2026 after an earlier fetch failure; 11/12 pages had Request Indexing submitted the same day.
- **Raw inputs reused:** `raw/robots.txt`, `raw/sitemap-discovery.json`, `raw/crawl-summary.json`, `raw/homepage.json`
- **Method (per skill):** `claude-seo.ps1 run sitemap_discovery.py <url> --expand --json`, then direct fetch + XML parse + per-URL status/canonical/robots-meta checks of the task URL (see Discovery discrepancy below).

## Discovery discrepancy (declared failure retained)

`sitemap_discovery.py --expand` normalises the target to the host origin `https://zevawellness.github.io` and loses the `/zeva/` subpath:

```json
{"target":"https://zevawellness.github.io","declared":[],"found":[],
 "checked":[
  {"url":"https://zevawellness.github.io/sitemap.xml","status_code":404,"kind":null,"valid":false,"error":"HTTP 404"},
  {"url":"https://zevawellness.github.io/sitemap_index.xml","status_code":404,"valid":false,"error":"HTTP 404"},
  {"url":"https://zevawellness.github.io/sitemap-index.xml","status_code":404,"valid":false,"error":"HTTP 404"},
  {"url":"https://zevawellness.github.io/wp-sitemap.xml","status_code":404,"valid":false,"error":"HTTP 404"}],
 "warnings":["robots.txt returned HTTP 404"],
 "expanded":{"files":[],"totals":{"sitemap_files":0,"total_urls":0,"unique_urls":0,"duplicates_within_files":0,"duplicates_across_files":0,"invalid_locs":0},"truncated":false}}
```

This exactly matches the pre-existing `raw/sitemap-discovery.json` (same root-only checks, `found: []`). **Per skill rules this declared failure is retained as a finding** — but it is a script/subpath limitation, not evidence about the task URL. Direct fetch of the task URL (below) succeeds. `expanded.files`/`expanded.totals` therefore report 0 files / 0 URLs for the *host root*; all file facts for `/zeva/sitemap.xml` below are labelled "direct parse". Do not merge the two.

## Direct verification of https://zevawellness.github.io/zeva/sitemap.xml

| Field | Evidence |
|---|---|
| Status | HTTP 200 |
| Content-Type | `application/xml` |
| Size | 2,306 bytes (raw), ≪ 50 MiB limit |
| Last-Modified header | `Wed, 09 Dec 2026 16:22:46 GMT` |
| XML root | `urlset`, xmlns `http://www.sitemaps.org/schemas/sitemap/0.9` (+ `xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"`) |
| URL count (direct parse) | 12 (`url_count=12`), all unique, all absolute https on `zevawellness.github.io/zeva/` |
| Index structure | Single urlset, not a sitemap index; no nested index |
| Limits | 12 ≪ 50,000 URLs/file; 2,306 B ≪ 50 MiB — PASS |
| News/video | None declared — N/A |

### URLs as declared (direct parse, exact)

| # | loc | lastmod | changefreq | priority | image |
|---|---|---|---|---|---|
| 1 | https://zevawellness.github.io/zeva/ | 2026-12-05 | weekly | 1.0 | hero.jpg |
| 2 | https://zevawellness.github.io/zeva/services.html | 2026-12-05 | monthly | 0.9 | — |
| 3 | https://zevawellness.github.io/zeva/pricing.html | 2026-12-05 | monthly | 0.9 | — |
| 4 | https://zevawellness.github.io/zeva/contact.html | 2026-12-05 | monthly | 0.9 | — |
| 5 | https://zevawellness.github.io/zeva/guides.html | 2026-12-05 | weekly | 0.8 | — |
| 6 | https://zevawellness.github.io/zeva/guide-first-gym.html | 2026-12-05 | monthly | 0.8 | — |
| 7 | https://zevawellness.github.io/zeva/guide-pcos-training.html | 2026-12-05 | monthly | 0.8 | — |
| 8 | https://zevawellness.github.io/zeva/guide-postnatal.html | 2026-12-05 | monthly | 0.8 | — |
| 9 | https://zevawellness.github.io/zeva/guide-women-only-gym.html | 2026-12-05 | monthly | 0.8 | — |
| 10 | https://zevawellness.github.io/zeva/about.html | 2026-12-05 | monthly | 0.8 | — |
| 11 | https://zevawellness.github.io/zeva/privacy.html | 2026-12-05 | yearly | 0.2 | — |
| 12 | https://zevawellness.github.io/zeva/terms.html | 2026-12-05 | yearly | 0.2 | — |

## Validation report (pass/fail per check)

| Check | Severity if fail | Verdict | Evidence |
|---|---|---|---|
| Valid XML, reachable (`/zeva/sitemap.xml`) | Critical | **PASS** | 200, `application/xml`, parses as `[xml]`, root `urlset` in sitemap 0.9 ns |
| ≤50,000 URLs / ≤50 MB per file | Critical | **PASS** | 12 URLs, 2,306 bytes |
| Sitemap index structure | — | **PASS** | Single urlset; no `nested_sitemap_index` |
| Non-200 URLs in sitemap | High | **PASS** | All 12 live-checked 200 (pricing.html 200 on retry after one transient abort); final URL == loc for all 12, no redirects |
| Noindexed URLs in sitemap | High | **PASS** | All 12 carry `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">` live; none noindex |
| Redirected URLs | Medium | **PASS** | 0 redirects; `final_url == loc` ×12 |
| Canonical alignment | — | **PASS** | Sitemap loc == page canonical ×12 (see table below) |
| Cross-host URLs | — | **PASS** | 0; all on `zevawellness.github.io/zeva/` |
| Duplicates / invalid locs | — | **PASS** | 12 locs, 12 unique, 0 invalid, 0 token/session URLs |
| Deprecated `priority` / `changefreq` | Info | **FAIL (info)** | Present on 12/12 URLs — both ignored by Google; harmless but useless bloat |
| lastmod present & valid W3C Datetime | Low | **PASS (form)** | 12/12 present, all `2026-12-05` (valid date form) |
| lastmod accuracy / variation | Low | **FAIL (low)** | Identical across 12/12 (`lastmod_identical_share = 1.0`); every page's HTTP `Last-Modified` is `Wed, 09 Dec 2026 16:22:46 GMT` (deploy time). 2026-12-05 is not future-dated vs 9 Dec audit, but reads as a build/template date, not per-page significant-change dates (privacy/terms "yearly" changing same day as guides is implausible) |
| robots.txt Sitemap directive | Medium | **PASS textually / FAIL functionally** | `/zeva/robots.txt:35` declares `Sitemap: https://zevawellness.github.io/zeva/sitemap.xml`, but Google/Bing only read `https://zevawellness.github.io/robots.txt`, which is **404** — directive is ignored (see Findings F2) |
| Host-root sitemap discovery | Medium | **FAIL** | `https://zevawellness.github.io/sitemap.xml` = 404; `sitemap_discovery.py` `found: []` (above). GSC manual submission of the full `/zeva/sitemap.xml` path is the working discovery route |
| Image sitemap correctness | Info/Low | **PARTIAL PASS** | 1 image entry, valid + reachable; hero.webp missing (F4) |
| News sitemap ≤1,000 `<news:news>` | — | **N/A** | No news sitemap declared |

## URL completeness vs actual pages

Scope list checked: index, about, services, pricing, contact, guides, guide-first-gym, guide-pcos-training, guide-postnatal, guide-women-only-gym, privacy, terms.

Cross-checked against `raw/crawl-summary.json`: 13 pages crawled, all HTTP 200, `orphan_urls: []`, `orphans_verified: true`. (Caveat: crawl-summary `sitemap_urls_count: 0` and `robots_status: unavailable_4xx` because that crawl also discovered from the host root — so its empty `uncrawled_sitemap_urls: []` is not sitemap-ingestion proof; the page-by-page comparison here is.)

| Task page | In sitemap? | Status (live) | Canonical == sitemap loc? | In crawl? |
|---|---|---|---|---|
| index (as `/zeva/`) | ✅ `https://zevawellness.github.io/zeva/` | 200 | ✅ canonical `https://zevawellness.github.io/zeva/` | ✅ (`/zeva`, inlinks 0) |
| about | ✅ about.html | 200 | ✅ self | ✅ 12 inlinks |
| services | ✅ services.html | 200 | ✅ self | ✅ 12 |
| pricing | ✅ pricing.html | 200 | ✅ self | ✅ 12 |
| contact | ✅ contact.html | 200 | ✅ self | ✅ 12 |
| guides | ✅ guides.html | 200 | ✅ self | ✅ 10 |
| guide-first-gym | ✅ | 200 | ✅ self | ✅ 1 (depth 2, via guides) |
| guide-pcos-training | ✅ | 200 | ✅ self | ✅ 1 (depth 2) |
| guide-postnatal | ✅ | 200 | ✅ self | ✅ 1 (depth 2) |
| guide-women-only-gym | ✅ | 200 | ✅ self | ✅ 1 (depth 2) |
| privacy | ✅ privacy.html | 200 | ✅ self | ✅ 12 |
| terms | ✅ terms.html | 200 | ✅ self | ✅ 12 |

- **Missing pages (crawled/canonical, not in sitemap): NONE.** 12/12 scope pages present. The 4 leaf guides depend on sitemap + a single inlink from guides.html — sitemap inclusion is doing real discovery work here.
- **Extra pages (in sitemap but 404/redirect/noindex): NONE.** 12/12 are 200, unredirected, indexable, self-canonical.
- **Correctly excluded duplicate:** `https://zevawellness.github.io/zeva/index.html` is crawled (200, 12 inlinks, duplicate title/description/H1 vs `/zeva/` in crawl-summary) but is **not** in the sitemap, and its canonical points to `https://zevawellness.github.io/zeva/` which **is** the sitemap entry. This is the right call — listing `index.html` would have contradicted the canonical.
- **Orphans:** none. Leaf guides have 1 inlink each (guides.html) but are linked + sitemap-listed.

## Canonical alignment (exact)

Live-fetched canonicals match sitemap locs 12/12: `/zeva/` → `https://zevawellness.github.io/zeva/`; every `.html` page → itself. No sitemap URL canonicalises elsewhere, and no canonical target is missing from the sitemap.

## Image sitemap correctness

- Namespace declared correctly; exactly **1** `<image:image>` entry, under the homepage `<url>` only.
- Entry: `<image:loc>https://zevawellness.github.io/zeva/assets/img/hero.jpg</image:loc>` + `<image:title>Women strength training at ZEVA, a women-only gym in Indore</image:title>`.
- Live check: hero.jpg = 200, `image/jpeg`, 201,124 bytes. Absolute URL, same host/subpath — valid.
- Title vs page: homepage `<img alt="Women strength training together at ZEVA women-only studio in Indore">` and `og:image:alt="Women training at ZEVA, a women-only fitness studio in Indore"` — sitemap title is a close paraphrase, not an exact match. Cosmetic only.
- **Gap:** `assets/img/hero.webp` (200, `image/webp`, 96,272 bytes) is the actual `<source>`/preload image on the homepage and is **not** declared. All other pages have `images_total: 0` in crawl-summary, so hero.jpg+hero.webp are the site's only content images. Google discovers page images without an image sitemap, so impact is Low/Info.

## robots.txt Sitemap directive

- `https://zevawellness.github.io/zeva/robots.txt` (200, 590 bytes): line 35 `Sitemap: https://zevawellness.github.io/zeva/sitemap.xml`; rules are allow-all for `*` and named AI/search bots. Textually correct, exact URL.
- `https://zevawellness.github.io/robots.txt`: **HTTP 404**. Crawlers (Google/Bing) read robots.txt only at the host root, so the `/zeva/robots.txt` Sitemap directive — and its Allow rules — are not honoured by Google/Bing. Practical effect today: root 404 = allow-all default (crawl-summary: `robots_skipped: 0`, 13 pages crawled), so nothing is blocked; only the discovery hint is lost. GSC manual submission of the full path compensates.
- Non-standard lines in `/zeva/robots.txt` (`LLMs-Txt:`, `AI-Summary:`) are ignored by crawlers — noted only for completeness, no sitemap impact.

## Quality gates

- Location pages: **0** (single-location Indore studio; no programmatic city pages). 30-page warning / 50-page hard-stop gates: **N/A — PASS**.
- No `news:` sitemap, so the 1,000 `<news:news>`-per-file check is N/A.

## Findings (prioritised)

### F1 — Root-level discovery is absent; script/GSC-root checks 404 *(Medium)*
`https://zevawellness.github.io/sitemap.xml` and `/robots.txt` are 404; `sitemap_discovery.py --expand` returns `found: []`, `expanded.files: []`, totals 0. Any tool (or GSC property) probing the host root will reproduce the original "fetch failure" pattern. The working path is the explicit subpath URL, consistent with the 9 Dec 2026 re-submission. **Fix if the root user-site repo (`zevawellness.github.io`) is controllable:** add a root `robots.txt` containing `Sitemap: https://zevawellness.github.io/zeva/sitemap.xml` (and optionally a root `sitemap.xml` index pointing at it). If the root repo is not controlled, rely on the GSC submission with the full `/zeva/sitemap.xml` path matched to a URL-prefix property, and verify in GSC → Sitemaps that it reports 12 discovered URLs.

### F2 — Sitemap directive in subpath robots.txt is ignored by Google/Bing *(Medium, same fix as F1)*
`/zeva/robots.txt:35` is correct text in a file crawlers never read for this host. Not harmful (no Disallow rules are being lost — root 404 is allow-all), but do not rely on it for discovery.

### F3 — Identical boilerplate lastmod on all 12 URLs *(Low)*
All `2026-12-05`; identical share 1.0; HTTP Last-Modified uniformly `09 Dec 2026 16:22:46 GMT`. Google may learn to ignore lastmod if it never reflects significant per-page change. **Fix:** update lastmod only when a page's substantive content changes; a wrong/boilerplate date is worse than none.

### F4 — Deprecated `priority` + `changefreq` on 12/12 URLs *(Info)*
Both are ignored by Google. Remove them; keep `loc`, `lastmod` (when accurate), and the image entry.

### F5 — Image sitemap omits hero.webp; image:title paraphrases alt *(Low/Info)*
Add hero.webp under the homepage url (or accept jpg-only coverage — Google finds page images anyway). Align `image:title` with the on-page alt text for tidiness.

### F6 — Leaf guides rely on sitemap + single inlink *(Info, coverage note)*
4 guides: depth 2, 1 inlink each. They are in the sitemap, so discovery is covered; internal linking from guides.html is the only path. No sitemap action needed.

## What is already correct (do not "fix")

- Homepage sitemap entry uses the canonical `/zeva/` — not `/zeva/index.html`, and the duplicate `index.html` URL is correctly absent.
- All 12 locs are absolute, https, same-host, 200, self-canonical, indexable.
- Privacy/terms included at low priority is fine (they are indexable, linked pages).
- File is tiny and valid; no index/splitting needed now or at foreseeable scale.

## Suggested minimal sitemap shape (after F3/F4/F5)

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://zevawellness.github.io/zeva/</loc>
    <lastmod>2026-12-05</lastmod>
    <image:image>
      <image:loc>https://zevawellness.github.io/zeva/assets/img/hero.jpg</image:loc>
      <image:title>Women strength training together at ZEVA women-only studio in Indore</image:title>
    </image:image>
    <image:image>
      <image:loc>https://zevawellness.github.io/zeva/assets/img/hero.webp</image:loc>
    </image:image>
  </url>
  <!-- remaining 11 <url> entries: loc + accurate lastmod only -->
</urlset>
```

Note: keep per-URL lastmod only where it reflects a real significant change.
