# Technical SEO Findings (DELTA round 2) — ZEVA (https://zevawellness.github.io/zeva/)

- Round: 2 (delta re-audit after 9–10 Dec changes; round-1 `findings/technical.md` preserved unchanged)
- Audit date: 2026-12-10
- Technical score: **88/100** (round 1: 80 — the sole High, root robots/sitemap 404, is resolved; no Critical/High findings remain. Deductions: 3 carried Mediums, 5 Lows below)
- Tools run live 2026-12-10:
  - `sitemap_discovery.py https://zevawellness.github.io/zeva/ --json`
  - `transport_check.py https://zevawellness.github.io/zeva/`
  - `crawl_site.py https://zevawellness.github.io/zeva/ --max-pages 100` → 16 pages, `robots_status: ok`, `sitemap_urls_count: 16`, `crawl_complete: true`
  - `render_page.py https://zevawellness.github.io/zeva/ --mode never --output <fresh homepage.html> --json` (raw fetch, `is_spa: false`, `mode_used: raw`; no Playwright/sandbox involved)
  - `page_checks.py --file <fresh homepage.html> --base-url https://zevawellness.github.io/zeva/` → 45 checks, Critical 0 / High 0 / Medium 2 (title/meta length only)
  - Sitewide extraction sweep over all 16 sitemap URLs (status, canonical, meta/X-Robots, GTM/gtag IDs, font pattern, hreflang, H1, `index.html` hrefs) + `curl -I` probes for root robots/sitemap and http→https

## Delta verdicts on the 5 requested checks

### (1) Root robots.txt + sitemap.xml at zevawellness.github.io — ✅ PASS (was High T1 FAIL)

| URL | Round 1 (9 Dec) | Round 2 (10 Dec, evidence) |
|---|---|---|
| `https://zevawellness.github.io/robots.txt` | 404 | **200, 543 bytes** (`curl -I`: `Content-Type: text/plain; charset=utf-8`). Body: `User-agent: * / Allow: /zeva/`, then explicit `Allow: /` for GPTBot, ChatGPT-User, OAI-SearchBot, **Claude-SearchBot, Claude-User**, ClaudeBot, PerplexityBot, Google-Extended, Applebot, Applebot-Extended, Bingbot; declares `Sitemap: https://zevawellness.github.io/zeva/sitemap.xml` |
| `https://zevawellness.github.io/sitemap.xml` | 404 | **200, 210 bytes**, valid `<sitemapindex>` containing only `<loc>https://zevawellness.github.io/zeva/sitemap.xml</loc>` (`application/xml`) |
| `sitemap_discovery.py` | `declared=[], found=[], warnings=["robots.txt returned HTTP 404"]` | `declared=[https://zevawellness.github.io/zeva/sitemap.xml]`, `found=[/zeva/sitemap.xml (robots.txt, 200, urlset, valid), /sitemap.xml (common_path, 200, sitemapindex, valid)]`, `warnings=[]`, `error=null` |
| Crawler view | `crawl-summary.json`: `robots_status: unavailable_4xx`, `robots_http_status: 404`, `sitemap_urls_count: 0` | `crawl_site.py`: `robots_status: ok`, `robots_http_status: 200`, `robots_skipped: 0`, `sitemap_urls_count: 16` |

Notes: origin root `/` still returns GitHub's 404 page (no user-site index file) and `/llms.txt` at root still 404s (only `/zeva/llms.txt`, now 3,687 bytes, 200) — see Low D5. Neither blocks crawling/indexing of `/zeva/`. `http://zevawellness.github.io/` now 301→https in 1 hop (transport_check), and `http://…/zeva/` 301→`https://…/zeva/` (curl).

### (2) Sitemap = 16 URLs incl. 4 new pages, all 200 — ✅ PASS

`/zeva/sitemap.xml` (200, 2,954 bytes) parses to exactly 16 `<loc>`s. The 4 new entries carry `lastmod 2026-12-09` (the original 12 still `2026-12-05` — Low D3):

`…/zeva/`, `services.html`, `pricing.html`, `contact.html`, `guides.html`, `guide-first-gym.html`, `guide-pcos-training.html`, `guide-postnatal.html`, `guide-women-only-gym.html`, `about.html`, `privacy.html`, `terms.html`, **`free-trial.html`**, **`khatiwala-tank.html`**, **`pcos-programme.html`**, **`post-natal-programme.html`**

All 16 fetched 200 with `final_url == url` (0 redirect hops) in both `crawl_site.py` (`status_counts {"200": 16}`, `uncrawled_sitemap_urls: []`, `orphan_urls: []`, `orphans_verified: true`) and the sitewide sweep. Word counts (crawl): free-trial 501, khatiwala-tank 482, post-natal-programme 321, pcos-programme 310. Inlinks (crawl): free-trial 15, khatiwala-tank 13, pcos-programme **1**, post-natal-programme **1** (Low D6).

### (3) GTM loader removed sitewide; single gtag AW + GA4 configs remain — ✅ PASS

Sitewide sweep of all 16/16 pages, identical result on every page:

- `gtm_js_count: 0`, `gtm_ids: []`, `gtm_ns_count: 0` — no `googletagmanager.com/gtm.js`, no `GTM-*` ID, no `ns.html` noscript anywhere (homepage grep for `GTM-|gtm.js|G-G1G6XRLR08` also 0 hits)
- Exactly **1 external gtag loader per page**: `gtag_loader_count: 1`, `gtag_loaders: ["AW-18230801801"]` (`<script async src="https://www.googletagmanager.com/gtag/js?id=AW-18230801801">`)
- `aw_configs: ["AW-18230801801"]`, `ga_configs: ["G-DRYV3XCVF6"]`, `all_tag_ids` exactly those two — no stray `G-G1G6XRLR08`, no second GA4/Ads property

Implementation note (not a finding): each page has two small inline `window.dataLayer`/`gtag()` blocks (one issuing the AW config + conversion helper, one the GA4 config). That is queued config on the single AW loader, not a duplicate external load. Collapsing them into one inline block is optional tidiness only.

### (4) Async fonts pattern present — ✅ PASS (16/16)

Every one of the 16 pages: `async_font_preload_onload: true`, `noscript_font_fallback: true`, `blocking_font_stylesheet_link: false` (no plain `<link rel="stylesheet">` to Google Fonts outside `<noscript>`). Exact pattern (homepage):

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Manrope:wght@300..800&display=swap" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Manrope:wght@300..800&display=swap" rel="stylesheet"></noscript>
```

This removes the render-blocking fonts CSS chain flagged in round 1. No CWV numbers claimed from this (see Core Web Vitals row).

### (5) No regressions — ✅ PASS

| Check | Round-2 evidence (all 16 pages unless stated) |
|---|---|
| Canonicals | `canonical_self: true` 16/16; homepage `https://zevawellness.github.io/zeva/` → canonical `…/zeva/`; crawl canonical == page URL for every page. `page_checks` homepage: `canonical_status: self` |
| Noindex | `noindex: false` 16/16 — meta robots `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` on every page, `X-Robots-Tag` absent (null), `ai_directive_pages: []` |
| Broken links / redirects | `crawl_site`: `broken_internal_links: []`, `redirect_chains: []`, `errors_count: 0`, all 200, 0 hops. `href="index.html"` count **0 on all 16 pages** (round-1 T2 fix holds; home links are `./` ×3 homepage / ×4 inner pages) |
| Titles/descriptions/H1 | `duplicate_titles: []`, `duplicate_descriptions: []`, `duplicate_h1s: []`, `missing_titles: []`, `missing_descriptions: []`; H1 count = 1 on 16/16 pages (round 1 had the `/zeva` vs `/zeva/index.html` duplicate pair — gone) |
| Hreflang | `hreflang_count: 0` on 16/16 pages and in `page_checks` — correct for this single-language (`en`/`en-IN`) site; n/a, no action |
| Images (homepage, page_checks) | 4 images, 0 missing alt, 0 missing dimensions; crawl: 0 missing-alt on all pages |

## Pass/fail by category (round 2)

| Category | Status | Evidence |
|---|---|---|
| Crawlability | **PASS** (was FAIL architecture) | Root robots 200 + declared sitemap; discovery `warnings: []`; crawl `robots_status: ok`, 0 skipped, 16/16 200, 0 orphans |
| Indexability | **PASS** | Self-canonical 16/16, no noindex anywhere, no duplicate titles/descriptions/H1s, thin-page list unchanged (D2) |
| Security | **PARTIAL** (unchanged) | TLS verified TLSv1.3, cert `*.github.io` expires 2027-02-26 (78 days); HSTS `max-age=31556952` only (no includeSubDomains/preload); CSP, X-Content-Type-Options, framing protection, Referrer-Policy, Permissions-Policy absent — GitHub Pages cannot set response headers (D1). `transport_check` summary: Critical 0 / High 0 / Medium 1 (www-sibling cert mismatch — `www.zevawellness.github.io` is not a ZEVA-controlled host, same tool artifact as round 1) / Low 4 / Info 3 |
| URL structure & redirects | **PASS** (was PARTIAL) | `http→https` 301 1-hop (`/zeva/` and root), `/zeva`→`/zeva/` 301, 0 chains, 0 broken links, `index.html` alias no longer linked (still resolves 200 with canonical to `/zeva/`, but receives no inlinks) |
| Mobile-friendliness | **PASS (static)** | `viewport: width=device-width, initial-scale=1` present (`page_checks has_viewport: true`); touch targets not measurable from static HTML — no failure claimed |
| Core Web Vitals | **NOT MEASURED — source risk reduced** | No field/lab metrics in this delta; none invented. Source positives now confirmed live: GTM removed (one less 180KB+ tag load), async fonts with noscript fallback, hero WebP preload `fetchpriority=high` with width/height, `loading=lazy` below-fold imagery/map, `main.min.js defer`. Reference thresholds: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 — re-measure with Lighthouse/CrUX before claiming a pass |
| Structured data (detection) | **DETECTED** | Homepage `page_checks`: 4 JSON-LD blocks, 0 invalid; crawl schema types present on all 16 pages. Validation depth is schema-skill scope |
| JavaScript rendering | **PASS** | Static HTML: `render_page --mode never` → `is_spa: false`; all titles/H1/body in raw HTML; only deferred `main.min.js` + the single gtag loader |
| IndexNow | **NOT DETECTED** | 0 `indexnow` hits in fresh homepage HTML (key-file absence at root not proven — same caveat as round 1; Low D4) |

## Prioritized issues

### Critical
- _(none)_

### High
- _(none — round-1 T1 root robots/sitemap 404 is RESOLVED; see check (1))_

### Medium (all carried from round 1, unchanged)

**D1 (= round-1 T5). Security headers absent — GitHub Pages platform limit.** HSTS present without `includeSubDomains`/`preload`; CSP, `X-Content-Type-Options`, `X-Frame-Options`/frame-ancestors, `Referrer-Policy`, `Permissions-Policy` all absent (`transport_check.py` 2026-12-10, identical posture to round 1). Fix only via custom domain + CDN header injection, or documented acceptance on `*.github.io`.

**D2 (= round-1 T3). Two thin pages under 300 words.** `contact.html` 222 words, `guides.html` 177 words (`crawl_site thin_pages_under_300w`, identical list to round 1; all other pages 310–1,481 words). Fix as round 1: directions/parking/hours detail on contact; real hub summaries on guides.

**D3a (= round-1 T4). Homepage title/meta marginally over display heuristics.** `page_checks` (45 checks, Medium 2, nothing higher): title 61 chars `ZEVA — Women-Only Gym in Indore | ₹500 Trial · Khatiwala Tank`; meta 171 chars (was 164 in round 1 — the ₹500 wording lengthened it). Low truncation risk only; trim ~5–11 chars if tightening copy.

### Low

**D3b (= round-1 T6, partially improved). Sitemap `lastmod` hygiene.** The 4 new URLs correctly carry `2026-12-09`, but the original 12 still all read `2026-12-05` despite documented 9–10 Dec edits to those very pages (e.g. homepage title/meta). Update `lastmod` per file on real edits; `changefreq`/`priority` are ignored by Google.

**D4 (= round-1 T7). IndexNow not detected.** No IndexNow reference in fresh homepage HTML. If Bing freshness matters, add it on the new user-site root (now possible) and submit changed URLs on publish.

**D5 (new, minor). Root discovery leftovers at the origin root.** `https://zevawellness.github.io/llms.txt` → 404 and `/` → GitHub 404 page, while `/zeva/llms.txt` is 200 (3,687 bytes). Optional: copy `llms.txt` into the user-site repo alongside the now-live root robots/sitemap if agent discovery at origin root is wanted; the `/zeva/robots.txt` non-standard `LLMs-Txt:`/`AI-Summary:` lines remain ignored by crawlers (harmless).

**D6 (new). New programme spokes have a single inlink.** `pcos-programme.html` and `post-natal-programme.html`: 1 inlink each (crawl `least_linked_pages`); `guide-first-gym.html` and `guide-women-only-gym.html` also still at 1. They are in the sitemap and crawlable, but add contextual inlinks (services anchors, reciprocal guide links, homepage programme cards) to ≥3 per spoke.

**D7 (= round-1 T9). `lang="en"` vs `en-IN`.** `page_checks lang: en` while OG locale is `en_IN` and schema `inLanguage` is `en-IN`. Harmless; align to `en-IN`. No hreflang (correct single-language).

## What passes cleanly (evidence)

- Root (origin) robots.txt 200 with explicit AI-bot allows + sitemap declaration; root sitemap index 200; discovery helper clean (`warnings: []`)
- 16/16 sitemap URLs 200 direct, 0 redirect hops, 0 broken internal links, 0 orphans, 0 uncrawled sitemap URLs
- Self-canonical + indexable on 16/16; unique titles/descriptions; exactly 1 H1 per page
- Zero GTM (`gtm.js`/`GTM-*`/`ns.html`) on 16/16; exactly one external gtag loader (AW-18230801801) + one AW config + one GA4 config (G-DRYV3XCVF6) per page
- Async-fonts preload/onload pattern + noscript fallback on 16/16; no blocking Google Fonts stylesheet link
- `http→https` 301 in 1 hop; TLS verified (TLSv1.3, expires 2027-02-26); viewport present; 0 missing-alt images site-wide (crawl); static SSR-equivalent HTML (`is_spa: false`)
