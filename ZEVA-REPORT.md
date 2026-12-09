# ZEVA Women-Only Gym (Indore) — Lead Gen & Ads/GSC/GBP Report
_Updated: 9 Dec 2026 (live account work in owner's logged-in Chrome)_

## ✅ Ads conversion tracking — FIXED & LIVE
- **Root cause:** site sent conversions to `AW-18230801801/4lHpCKfrvLMdEInrj_VD`, a deleted conversion action bound to the dead `zeva-indore.surge.sh` domain → every website lead was discarded. Call clicks also double-counted (inline + listener), WhatsApp/directions had no Ads label.
- **Fix:** created primary conversion **"ZEVA Lead - Call / WhatsApp / Form"** = `AW-18230801801/7-pDCNiL2cgdEInrj_VD`; wired into all 12 site pages (call via inline `gtag_report_conversion`, WhatsApp + form via `main.min.js`); Directions stays GA4-only (weak intent); dedupe guard so call fires once.
- **Result:** conversions now flowing — Ads shows 268 conversions (1–9 Dec), ~51 today, cost/conv ₹3.06 on the active PMax "indore new" campaign (₹250/day, Target CPA, 5 km around Indore 452014).
- ⚠️ **Owner action:** Ads UI warns **"Balance is running low"** (prepaid) — top up or ads stop.

## ✅ Google Search Console — indexing requested
- Sitemap re-submitted successfully: `https://zevawellness.github.io/zeva/sitemap.xml` (12 URLs).
- **Request Indexing submitted (11/12):** services, pricing, contact, guides, guide-first-gym (showed "URL is on Google" on recheck), guide-pcos-training, guide-postnatal, guide-women-only-gym, about, privacy + homepage already indexed.
- `terms.html`: Google **daily quota exceeded** — retry tomorrow or let sitemap crawl it. Indexing typically lands within 24–72h.

## ✅ Google Business Profile — 2 posts published + review replied
1. **Offer:** "Free trial session this week" — 9–16 Dec 2026, WhatsApp redeem link (`wa.me/919981845253...`), hero photo. Published.
2. **Update:** studio tour ("A women-only floor, a dedicated physio corner...") with photo + Learn more → WhatsApp button. Published.
3. **Review replied:** Nilofar Multani 5★ (11h ago) — thanked + reinforced safe/judgment-free positioning.
- Next posts ready in `GBP-POSTS.md` (post 2–3×/week; next: Update 2 beginners, then Offer 2 tiers).

## ✅ Site accuracy fix
- Review count **68 → 89** everywhere (index.html meta/schema/hero proof/entity card, llms.txt, ai.txt, GBP-POSTS.md) to match GBP's live **5.0★ / 89 reviews**.

## 📌 Owner to-do
1. **Top up Google Ads prepaid balance** (low-balance warning live now).
2. **Retry `terms.html` Request Indexing tomorrow** (GSC quota resets daily).
3. **Post GBP 2–3×/week** from `GBP-POSTS.md`; reply to new reviews same week.
4. **Add women-only photos** to site + GBP — current hero photo also shows a male trainee; a women-training shot will match the positioning better.
5. **Before enabling the paused Search campaign:** fix its final URL (still stale `zeva-indore.surge.sh`) → `https://zevawellness.github.io/zeva/?utm_source=google&utm_medium=cpc&utm_campaign=zeva_indore_2026`.
6. **In 7 days:** check Ads → Conversions (new label) + GSC Pages indexed count; expect indexing to climb from 1 toward 12.
