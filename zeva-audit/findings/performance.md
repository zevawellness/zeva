# Performance / Core Web Vitals — zevawellness.github.io/zeva/

**URL:** https://zevawellness.github.io/zeva/ · **Date:** 2026-12-09 · **Type:** GitHub Pages static site (home page only)

## Method & honesty about lab vs field

| Source | Result |
|---|---|
| PageSpeed Insights API (`pagespeed_check.py`) | **Failed — keyless rate limit.** Error: *"PSI rate limit exceeded. No API key was used…"* No PSI scores exist for this audit. |
| Local Lighthouse **13.5.0**, mobile (direct full LHR, simulated throttling: 150 ms RTT, ~1.47 Mbps, 4× CPU, Moto G Power 412×823) | **Score 48/100** — full JSON saved to `raw/lighthouse-performance-mobile.json` |
| Local Lighthouse 13.5.0 mobile via guarded wrapper (`lighthouse_agentic.py --local`) | Score 41/100 (run-to-run variance; wrapper returns score only) |
| Local Lighthouse 13.5.0, desktop preset | **Score 75/100** — `raw/lighthouse-performance-desktop.json` |
| Direct asset/header measurement (`curl`, this machine, India → GitHub edge `centralindia` / Fastly `cache-bom`) | Sizes, cache headers, cold-connection TTFB below |
| `render_page.py --mode auto` | `mode_used: "raw"`, `is_spa: false` — server HTML is the real page; no JS-render gap |
| **CrUX / field data (LCP, INP, CLS at p75)** | **UNMEASURED — no field data was obtained and none is invented here.** No Google API key was available, and this low-traffic `github.io` path may not qualify for CrUX yet. Field pass/fail cannot be claimed. |

Lighthouse is a **lab** diagnostic. INP **cannot** be measured in a lab run (no real user interaction); TBT and max-potential-FID below are lab proxies only and are **not** INP.

## Scores & Core Web Vitals (lab vs thresholds; field = unmeasured)

Thresholds (good): LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1 (75th percentile of real visits).

| Metric | Lab mobile (simulated) | Lab desktop | Field (p75, 28-day) | Lab verdict mobile |
|---|---|---|---|---|
| Performance score | **48/100** | 75/100 | — | — |
| LCP | **4.94 s** | 2.03 s | *unmeasured* | ❌ Poor (>4.0 s) |
| FCP | 3.53 s | 1.03 s | *unmeasured* | ❌ |
| CLS | **0.000** | 0.062 (web-font swap, §CLS) | *unmeasured* | ✅ Good |
| INP | *not measurable in lab* — proxy TBT 1,698 ms | TBT 280 ms | *unmeasured* | ⚠️ Proxy poor on mobile |
| TTI | 8.18 s | 2.39 s | — | ❌ |
| Speed Index | 3.53 s | — | — | ⚠️ |
| Total transfer | 893,582 B (28 req) | 1,096,401 B (23 req) | — | Scripts = 598 KB (67%) |

**What is actually causing the mobile LCP:** the LCP element on mobile is **not** the hero image — it is hero text (`p.lede`, 372×139 px). LCP breakdown: TTFB subpart 93 ms (simulated), **element render delay 1,287 ms** — i.e. the browser had the bytes but didn't paint the text, because (a) both stylesheets are render-blocking (est. 1,750 ms savings, below) and (b) the hero copy starts at `opacity:0` via the `.reveal` animation (below). On desktop the LCP element is the hero `<img>` with the same render-delay problem (1,437 ms).

## Bottlenecks, prioritised

### 🔴 CRITICAL 1 — Three Google tag libraries loaded at once (~590 KB, 66% of page weight)
Measured in the mobile lab run (Google Tag Manager entity: **590,837 B transfer, 557 ms main-thread time**):

| Loader | Transfer | Parsed size | Main-thread |
|---|---|---|---|
| `gtag/js?id=AW-18230801801` (direct, in `<head>`) | 204,312 B | 628,578 B | 287 ms |
| `gtm.js?id=GTM-T8Z89NZL` (direct, in `<head>`) | 185,534 B | 556,288 B | 157 ms |
| `gtag/js?id=G-DRYV3XCVF6&cx=c&gtm=…` (**loaded by GTM**, not in HTML) | 200,687 B | 610,181 B | 113 ms |

~1.79 MB of uncompressed JS to parse for what is, functionally, one measurement job. Bootup time: AW script 1,238 ms, GTM 641 ms, GTM-loaded gtag 458 ms (own `main.min.js`: only 63 ms). Unused-JS audit: **173 KiB savings, all in these three files** (GTM 52% unused, G- gtag 53%, AW 30%).
⚠️ **Also observed:** GTM additionally fires pageviews to a property **not present in the HTML — `G-G1G6XRLR08`** (`google-analytics.com/g/collect?tid=G-G1G6XRLR08…`) alongside `G-DRYV3XCVF6`, plus AW viewthrough/remarketing pings to DoubleClick. Verify the container contents and whether both GA4 properties are intended.

**Fix (pick ONE loading path, don't run both):** either GTM-only (delete the direct AW `gtag.js` script + inline `gtag('config', …)` blocks; keep the `gtag_report_conversion()` stub queuing to `dataLayer` — it already returns `true` immediately, which is good) **or** direct-gtag-only for AW + GA4 (delete GTM). Target: a single ~200 KB gtag library, not 590 KB. Expected impact (estimate): −390 KB transfer, most of the 1,698 ms lab TBT, and a materially lower INP risk (see §INP).

### 🔴 CRITICAL 2 — Render-blocking CSS, dominated by the Google Fonts stylesheet (est. 1,750 ms)
`render-blocking-insight`: `fonts.googleapis.com/css2?…` wasted **944 ms** (only 1,257 B transfer — it's RTT + the font chain it unlocks), `style.min.css` wasted 172 ms. Dependency tree: fonts CSS finishes ~423 ms, then Fraunces woff2 files finish ~1,506–1,507 ms — the longest chain on the page, gating LCP text paint.
**Fix:** stop shipping fonts CSS as a blocking `<link rel=stylesheet>`: self-host the subset woff2 files with local `@font-face` (see Critical/Font finding) and `preload` only the 1–2 latin files actually needed above the fold; or use the async `media=print onload` pattern **with a `<noscript>` fallback** (watch CLS). Also inline critical above-fold CSS or trim `style.min.css` (41,969 B raw / 9,844 B gzip — small; the delay is the round trip, not the bytes). Preconnects to `fonts.googleapis.com`/`gstatic` are already correct — keep them only if fonts stay remote.

### 🟠 HIGH 3 — Above-the-fold hero is behind a `opacity:0` reveal animation
`.reveal{opacity:0;transform:translateY(22px);transition:opacity .7s …}` — both `.hero-copy` (mobile LCP element) and `.hero-art` (desktop LCP element) carry `.reveal`, so the LCP element starts invisible and fades in over 0.7 s (+ up to 0.08 s `data-delay`) once deferred `main.min.js` runs its IntersectionObserver. This is a direct contributor to the 1,287/1,437 ms element-render-delay subparts.
**Fix:** never put scroll-reveal on above-the-fold elements — render hero copy/art visible by default and reserve `.reveal` for below-fold sections. Keep the existing `prefers-reduced-motion` handling (present in JS and 2× in CSS — good).

### 🟠 HIGH 4 — Font payload 174 KB for 3 variable woff2 files; desktop CLS culprit
Actually downloaded (lab): Fraunces **italic** latin **81,565 B**, Fraunces normal latin 67,457 B, Manrope latin 24,978 B. The 81 KB italic file serves essentially one `<span class="display-italic">` in the H1. CSS requests full variable axes (`Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600 & Manrope:wght@300..800` — 24 `@font-face` subset rules, 4,890 B CSS). `font-display:swap` is set (audit passes).
**Fix:** narrow to the weights/styles actually used (check `style.css` `font-weight` usage), subset + self-host, drop the italic axis or accept a static italic cut; this also removes the fonts.googleapis round trip in Critical 2. Expected: −80 to −120 KB and earlier text paint. Preload at most the Manrope latin (body/LCP text) file — do **not** preload all three.

### 🟠 HIGH 5 — GitHub Pages cache lifetime is 10 minutes for everything (platform-imposed)
Every first-party asset returns `Cache-Control: max-age=600`, `Expires +600 s`, weak/strong `ETag`, `Server: GitHub.com` — **not configurable on `github.io`** (no `_headers` support on Pages). Lighthouse `cache-insight`: est. **99 KiB savings** wasted (hero.webp 88,620 B, CSS 9,023 B, JS 3,141 B per repeat view after 10 min). ETag revalidation (304) softens this on repeat visits.
**Fix (structural):** custom domain behind a CDN (e.g. Cloudflare) with long `immutable` caching for fingerprinted CSS/JS/images — fingerprinting alone does nothing while GitHub Pages caps TTL at 600 s. Until then: accept it, keep filenames stable (they are), and don't add cache-busting query strings.

### 🟡 MEDIUM 6 — Hero image: right format, no responsive sizes (≈40 KiB lab savings)
`hero.webp` **96,272 B** (matches brief ~94 KB), preloaded with `fetchpriority=high` and matched by `<picture><source type=image/webp>` — correct, keep. `hero.jpg` **201,124 B** is only a non-WebP fallback (+ `og:image`) — it is *not* downloaded by modern browsers, so it is not a page-weight problem. But there is a single 1400×900 source with **no `srcset`/`sizes`**: on mobile it renders in a tall `aspect-ratio:1/1.05` container at 376×910 CSS px (`object-fit:cover`), wasting an estimated 40,472 B. `image-delivery-insight` also flags compression.
**Fix:** add responsive WebP widths (e.g. 480w/828w/1200w with `sizes="(max-width:768px) 100vw, 520px"`), recompress (~q70–75 / AVIF candidate), and keep width/height attrs (present — `unsized-images` passes). Recompressing the JPG alone won't help page speed.

### 🟡 MEDIUM 7 — Continuous animation & paint cost (INP-adjacent, not LCP)
Infinite CSS animations: marquee 34 s linear, `art-breathe` 16 s, badge spin, orb float; inline `backdrop-filter:blur(6px)` on the hero-answer card; forced-reflow insight shows 593 ms unattributed reflow (own `main.min.js` lines 75/79 contribute ~0.5 ms — negligible). Main-thread work: Style & Layout 2,446 ms, Script Evaluation 2,017 ms.
**Fix:** pause the marquee/hero animations when offscreen (`IntersectionObserver` toggle or `animation-play-state` in JS — `main.min.js` already has the observer pattern), keep them `transform/opacity`-only (they mostly are), consider `will-change` sparingly. Low priority vs Critical 1–2.

### ✅ Positives (keep)
- HTML gzip **10,463 B** (44,491 B raw); `main.min.js` **9,813 B raw / 3,232 B gzip**, `defer` — own JS is lean (63 ms bootup).
- CLS lab **0 mobile / 0.062 desktop**; all images sized; map `<iframe loading=lazy>` with fixed height; DOM **458 elements** (healthy); `font-display:swap` + preconnects in place; HSTS on.
- Server/edge is fast when warm: HTML served `X-Cache: HIT` from BOM (Mumbai) edge, `x-github-edge-region: centralindia`; cold-connection TTFB measured locally 0.39–0.66 s incl. DNS/TLS (server VE ~210–240 ms). TTFB is **not** the bottleneck — render-blocking + tags are.

## INP assessment (field unmeasured)
No lab INP exists; proxy signals on a Moto-G-class CPU are poor (TBT 1,698 ms, max-potential-FID 898 ms, bootup 2.3 s) but these are driven almost entirely by the tag stack, not site code: own handlers are `passive` scroll + rAF-throttled, IO-based reveal, rAF pointermove tilt, 458-node DOM. Real-world INP risk is therefore **concentrated in the first interactions while gtag/GTM are still parsing** (nav toggle, taps). Fixing Critical 1 is also the INP fix. To *measure* INP: ship the `web-vitals` library (or CrUX once eligible) and report `onINP` to GA4 — until then, INP pass/fail is **unknown**, not "good".

## CLS assessment (field unmeasured)
Lab CLS is good on both form factors. The single desktop shift (0.062) is web-font swap moving `.hero-art` (culprits: Manrope + Fraunces woff2) — i.e. the Georgia/system-ui fallbacks don't match the webfont metrics. Risks in the field: same font swap, plus reveal transforms (opacity/transform — no layout shift by design). Fixes: High 4 (subset/self-host + preload the body font) and, if self-hosting, `size-adjust`/`ascent-override` on fallback faces. Keep explicit image dimensions and the map iframe height — already correct. Field CLS remains **unmeasured**.

## Recommended order
1. Consolidate to **one** tag loader (Critical 1) — verify why `G-G1G6XRLR08` fires from GTM. Biggest single win for LCP-adjacent main thread, TBT/INP risk, and bytes.
2. Unblock fonts/CSS (Critical 2 + High 4): self-host subset fonts, narrow axes, async/preload strategy with noscript fallback; remove `.reveal` from hero (High 3).
3. Responsive hero `srcset` + recompression (Medium 6).
4. Add RUM (`web-vitals` → GA4) and re-run PSI with an API key to get **field** p75 LCP/INP/CLS; check CrUX eligibility (`cruxvis.withgoogle.com`). Re-run local Lighthouse to confirm lab LCP < 2.5 s.
5. Structural (when custom domain exists): CDN long-cache for fingerprinted assets (High 5); pause offscreen animations (Medium 7).

## Evidence appendix (measured 2026-12-09)
- HTML: 44,491 B raw, `Content-Length 10463` gzip; `Cache-Control: max-age=600`, ETag `W/"6b198056-ae62"`.
- `style.min.css`: 41,969 B raw / 9,844 B transfer (gzip). `main.min.js`: 9,813 B / 3,427 B.
- `hero.webp`: 96,272 B · `hero.jpg`: 201,124 B (fallback/og only) · `favicon.svg`: 653 B.
- Google Fonts CSS: 4,890 B raw, 24 woff2 `@font-face` rules; 3 files actually fetched in lab = 174,000 B.
- Tags: AW gtag 204,312 B · GTM 185,534 B · GTM-loaded G- gtag 200,687 B (transfer sizes, Lighthouse mobile run).
- All GitHub Pages assets: `max-age=600`, `Expires` +600 s, varying `Vary: Accept-Encoding`, no `immutable` — platform behaviour on `github.io`.
- Full lab JSON: `raw/lighthouse-performance-mobile.json`, `raw/lighthouse-performance-desktop.json` (Lighthouse 13.5.0).
