# Performance / Core Web Vitals — DELTA round 2 — zevawellness.github.io/zeva/

**URL:** https://zevawellness.github.io/zeva/ · **Date:** 2026-12-10 · **Status: PARTIAL (lab re-measure in progress)**

Round-1 baseline (2026-12-09, findings/performance.md): mobile lab 48/100 (wrapped run 41), LCP 4.94s poor, TBT 1,698ms, CLS 0 mobile / 0.062 desktop; desktop lab 75/100, LCP 2.03s. Field/CrUX was unmeasured in round 1 and remains unmeasured until checked below.

## Source-verified fixes (live HTML/CSS/JS, 2026-12-10)
- GTM loader removed: no `gtm.js`/`GTM-` in HTML; single `gtag/js?id=AW-18230801801` async loader in head + inline `gtag('config','AW-…')` and inline `gtag('config','G-DRYV3XCVF6')`.
- Fonts async: `<link rel=preload as=style onload=…rel=stylesheet>` for css2 (Fraunces+Manrope) with `<noscript>` fallback; preconnects retained. `style.min.css` still a normal blocking stylesheet.
- Hero reveal removed: `.hero-copy` and `.hero-art` no longer carry `.reveal` (residual: `.hero-proof` inside hero still `.reveal`).
- Images: `hero.webp` now 40,618 B (was 96,272 B), still preloaded/fetchpriority=high, picture/webp, width/height present, no srcset; `hero.jpg` 66,812 B (was 201,124 B, fallback/og only). New lazy WebPs: women-squat 46,492 B, women-deadlift 34,040 B, women-band 38,004 B (all `loading=lazy decoding=async`, sized).
- Scroll/3D FX: JS rAF-throttled passive scroll sets `transform:scaleX` on progress bar and `--hero-p` custom property; CSS consumes it via `translate` + `opacity:calc(...)` on hero-copy/art/orb/badge (compositor properties, no layout props); at p=0 hero is fully opaque/untranslated. Tilt is pointer-fine only, rAF-throttled, transform-only; `prefers-reduced-motion` disables FX.
- Assets: HTML 47,442 B raw; `style.min.css` 44,040 B raw (was 41,969); `main.min.js` 10,764 B raw (was 9,813; +scroll FX). All first-party `Cache-Control: max-age=600` (GitHub Pages cap, unchanged).

## Lab re-measure
PENDING — local Lighthouse 13.5.0 mobile+desktop. Field/CrUX: to be checked, labelled unmeasured if no data.
