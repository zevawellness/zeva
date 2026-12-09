# Technical SEO Findings — ZEVA (https://zevawellness.github.io/zeva/)

- Site: ZEVA Women's Fitness & Wellness Studio, Indore women-only gym, 12-page static site on GitHub Pages (project site under `/zeva/`)
- Crawl corpus reused: `raw/homepage.html`, `raw/homepage.json`, `raw/robots.txt`, `raw/sitemap-discovery.json`, `raw/crawl-summary.json`
- Tools run live 2026-12-09: `transport_check.py https://zevawellness.github.io/zeva/`, `page_checks.py --file raw/homepage.html --base-url https://zevawellness.github.io/zeva/`, `sitemap_discovery.py https://zevawellness.github.io/zeva/ --json`, plus direct `curl -I` HEAD/redirect probes for root vs `/zeva/` paths
- Technical score: **80/100** (no Critical indexing/crawl block on linked pages; one High discovery-architecture issue from the GitHub Pages project-site path, several Medium/Low items)
- Verified business facts used only for context (not re-litigated): Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014; +91 99818 45253; Mon–Sat 06:00–21:00, Sun 07:00–12:00; 22.6953898,75.8598368; 5.0 / 89 Google reviews

## Pass/fail by category

| Category | Status | Evidence |
|---|---|---|
| Crawlability (robots/sitemap discovery) | **FAIL (architecture)** | Root `https://zevawellness.github.io/robots.txt` = 404; root `/sitemap.xml` = 404. `sitemap_discovery.py` confirmed root 404s. Files exist only under the project path: `/zeva/robots.txt` 200, `/zeva/sitemap.xml` 200 — crawlers look for robots.txt at the origin root, not under `/zeva/`. Pages themselves are crawlable via internal links (13 URLs crawled, all 200). |
| Indexability (canonical/noindex) | **PASS with Medium duplicate-alias issue** | Homepage canonical self-referencing `https://zevawellness.github.io/zeva/`; `page_checks.py` canonical_status=`self`, meta robots `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`, no noindex. Crawl-summary: all 13 crawled URLs have unique titles/descriptions except alias pair `/zeva` + `/zeva/index.html` (both canonical to `/zeva/`). Internal nav/footer links point to `index.html` (non-canonical alias) — see Issue T2. |
| Security (HTTPS/headers) | **PARTIAL** | TLS verified, TLSv1.3, cert `*.github.io` expires 2027-02-26 (79 days at check). `http://zevawellness.github.io/zeva/` 301 → `https://zevawellness.github.io/zeva/` (1 hop, verified by curl). HSTS present `max-age=31556952` (no includeSubDomains/preload). Missing CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy, Permissions-Policy — GitHub Pages cannot set custom response headers; needs CDN/custom domain to fix properly. |
| URL structure & redirects | **PARTIAL** | `/zeva` (no slash) 301 → `/zeva/`; `/zeva/index.html` 200 duplicate alias (canonical mitigates). No redirect chains or broken internal links in crawl (13 pages all 200, `redirect_chains: []`, `broken_internal_links: []`). Internal links use `.html` filenames consistently. |
| Mobile-friendliness | **PASS (static inspection)** | `viewport: width=device-width, initial-scale=1` present; 0 images missing alt, 0 links without text (`page_checks.py`, 30 links). Touch-target sizes cannot be verified from static HTML alone — needs rendered-device test; no failure claimed. |
| Core Web Vitals (potential) | **NOT MEASURED — source risks only** | No field/lab metrics in corpus; none invented. Positive: hero image has width/height (1400×900), `<link rel=preload as=image fetchpriority=high>` WebP hero, fonts `preconnect` + `display=swap`, Maps iframe `loading=lazy`, main JS `defer`. Risks: two Google tag scripts (gtag AW + GTM + GA4 config) in `<head>` compete for early bandwidth; variable fonts Fraunces+Manrope. Thresholds for reference: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1. |
| Structured data (detection) | **DETECTED (homepage)** | 5 JSON-LD blocks on homepage: ExerciseGym, FAQPage, QAPage, WebSite, BreadcrumbList; 0 invalid (`page_checks.py`). Crawl: guide pages have Article+BreadcrumbList+FAQPage; about/contact/pricing/services/privacy/terms have no schema types listed. Validation is schema-skill scope; detection only here. |
| JavaScript rendering | **PASS** | Static HTML/SSR-equivalent: `homepage.json` `is_spa: false`; all title/H1/body content present in raw HTML (1,399 words measured). Only deferred `main.min.js` + analytics tags; no CSR dependency for indexable content. |
| IndexNow | **NOT DETECTED** | No IndexNow script/key reference in homepage HTML. Key filename is unknown so absence in-sample is not proof of no key file — verify in repo root/`/zeva/` before claiming. |

## Prioritized issues

### Critical
- _(none)_ — No page is blocked from crawling/indexing by robots meta, X-Robots, canonical error, or redirect loop. All 13 crawled URLs returned 200.

### High
**T1. Robots.txt and sitemap are invisible at the origin root (GitHub Pages project-site limitation)**
- Observed: `https://zevawellness.github.io/robots.txt` → 404; `https://zevawellness.github.io/sitemap.xml` → 404 (`sitemap_discovery.py`: declared=[], found=[], warnings=["robots.txt returned HTTP 404"], common-path checks all 404). Meanwhile `https://zevawellness.github.io/zeva/robots.txt` → 200 (590 bytes, Allow:/ for `*`, GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot(-Extended), Bingbot, OAI-SearchBot, Google-InspectionTool; declares `Sitemap: https://zevawellness.github.io/zeva/sitemap.xml`) and `/zeva/sitemap.xml` → 200.
- Why it matters: Google/Bing fetch robots.txt only from `https://zevawellness.github.io/robots.txt`. The `/zeva/` copy is ignored for discovery, so the declared sitemap line is never seen. Mitigation in place: sitemap still exists at `/zeva/sitemap.xml` (12 canonical URLs, valid XML, all `lastmod 2026-12-05`) and can be submitted manually in Search Console/Bing Webmaster Tools; all pages are internally linked (crawl complete, no orphans).
- Fix: (a) Short-term — submit `https://zevawellness.github.io/zeva/sitemap.xml` manually in GSC + Bing Webmaster Tools; keep internal linking complete. (b) Proper — move to a custom domain (e.g. zevawellness.in) so root robots.txt/sitemap are controllable, or publish a user-site root repo at `zevawellness.github.io` containing a root robots.txt declaring the `/zeva/` sitemap. (c) Drop non-standard `LLMs-Txt:` / `AI-Summary:` lines from robots.txt (ignored by crawlers; keep llms.txt file itself, it returns 200).

### Medium
**T2. Internal links point to the duplicate alias `/zeva/index.html` instead of the canonical `/zeva/`**
- Observed: homepage HTML lines 233/249/703 use `href="index.html"` (brand + nav Home + footer brand). Crawl: `/zeva/index.html` has 12 inlinks, `/zeva/` (canonical start URL) has 0 inlinks. Both URLs 200 with identical title/description/H1; both canonicalize to `https://zevawellness.github.io/zeva/`.
- Impact: canonical consolidation works, but link equity and crawl signals split to a non-canonical duplicate; GSC will show the alias as alternate page.
- Fix: change every `href="index.html"` to `href="./"` (or absolute `https://zevawellness.github.io/zeva/`) across all 12 templates.

**T3. Two thin pages under 300 words**
- Observed (crawl-summary): `https://zevawellness.github.io/zeva/contact.html` = 220 words; `https://zevawellness.github.io/zeva/guides.html` = 177 words. All other pages 376–1,442 words. No missing titles/descriptions site-wide.
- Fix: expand contact page with directions/parking/areas/hours detail (facts already verified) and guides hub with 1–2 sentence summaries + links context per guide, or accept as utility pages.

**T4. Homepage title/description marginally over display heuristics (`page_checks.py`, 45 checks, 0 Critical/High)**
- Title 61 chars (limit heuristic 60): `ZEVA — Women-Only Gym in Indore | Free Trial · Khatiwala Tank`.
- Meta description 164 chars (heuristic 160): `Women-only gym in Indore — strength, yoga, Zumba & physio above Zepto, Khatiwala Tank. Rated 5.0★ by 89+ women. Book a free trial: call or WhatsApp +91 99818 45253.`
- Impact: low truncation risk only; both contain primary keywords/phone/rating. Trim ~5 chars each if tightening (e.g. drop `· Khatiwala Tank` from title only if local/package intent is preserved elsewhere).

**T5. Security headers largely absent on GitHub Pages responses**
- Observed (`transport_check.py` + curl): present — HSTS `max-age=31556952` only (issue: includeSubDomains not set). Absent — Content-Security-Policy, X-Content-Type-Options: nosniff, X-Frame-Options/CSP frame-ancestors, Referrer-Policy, Permissions-Policy. `Access-Control-Allow-Origin: *` sent by GitHub on HTML (low risk for public static pages). Cookies: none.
- Note on tool artifact: `transport_check.py` flagged High `http-no-https-redirect` and Medium www-sibling TLS — both scoped to the origin **root** (`http://zevawellness.github.io/` returns GitHub 404 with no redirect; `www.zevawellness.github.io` cert mismatch — `*.github.io` does not cover `www.*`, and that hostname is not a zeva-controlled host). For the actual site path, `http://…/zeva/` 301s to HTTPS in one hop (verified). Do not treat as zeva-page failures; they resolve only with a custom domain.
- Fix: GitHub Pages cannot add response headers and supports no `_headers` file. Options: put site behind a CDN that injects headers (Cloudflare in front of a custom domain), or at minimum add a `<meta http-equiv="Content-Security-Policy">` (limited subset only; breaks inline gtag/JSON-LD if careless — test thoroughly). Accept-and-document if staying on `*.github.io`.

### Low
**T6. Sitemap hygiene:** `/zeva/sitemap.xml` is valid and lists exactly the 12 canonical URLs (correctly excludes the `index.html` alias), but every `lastmod` is identical `2026-12-05` and `changefreq`/`priority` values are ignored by Google. Update lastmod per-file on real edits; keep image entry (hero.jpg) only. Also note `https://medium.com/`-style root-file expectations do not apply — submit the full `/zeva/sitemap.xml` URL in GSC.

**T7. IndexNow not detected:** no IndexNow reference in homepage HTML. If Bing freshness matters, add IndexNow (key file at domain root — again constrained by project-path hosting; on a custom domain this becomes trivial) and submit changed URLs on publish.

**T8. Analytics tag weight (CWV risk, unmeasured):** three tag loads in head (gtag.js AW-18230801801, GTM-T8Z89NZL, plus inline GA4 config G-DRYV3XCVF6) — all `async`, but they compete with hero preload/fonts. Consolidate to GTM-only if INP/LCP field data later shows problems. Do not claim a CWV failure without CrUX/PageSpeed data.

**T9. `lang="en"` vs `en-IN`:** HTML `lang="en"` (page_checks) while OG locale/`inLanguage` use `en_IN`/`en-IN`. Harmless; align to `en-IN` for consistency. No hreflang present (single-language site — correct, no action).

## Redirect-chain summary
- `http://zevawellness.github.io/zeva/` → 301 → `https://zevawellness.github.io/zeva/` (1 hop) ✓
- `https://zevawellness.github.io/zeva` → 301 → `https://zevawellness.github.io/zeva/` ✓
- All in-site pages 200 direct, 0 redirect hops (crawl). Origin root `/` is a GitHub 404 (no user-site index) — expected on a project site, not a zeva redirect chain.

## What passes cleanly (evidence)
- 200s everywhere linked; 0 broken internal links; 0 orphan URLs (verified); 1 H1 per page; titles/descriptions present on all pages; 0 missing-alt images (homepage: 1 image total, alt present, dimensions present); 0 mixed content; UTF-8 charset; DOCTYPE present; JSON-LD parse-valid homepage.
- TLS: verified chain, TLSv1.3 / TLS_AES_128_GCM_SHA256, leaf `*.github.io`, Let's Encrypt YR2, expires 2027-02-26.
- AI-crawler robots posture in `/zeva/robots.txt`: explicit Allow for GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, OAI-SearchBot, Google-Extended, Applebot-Extended (effective only once at a crawlable root location / custom domain).
- `llms.txt` (200, 3,294 bytes) and `ai.txt` (200, 1,699 bytes) exist under `/zeva/` — discovery hints only, not crawler-enforced.
