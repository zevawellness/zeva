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

---

## Addendum — Claude SEO audit + lead pages + 3D design (9 Dec 2026, evening)

- **Full Claude SEO audit (13 agents): score 68/100** — reports in `zeva-audit/FULL-AUDIT-REPORT.md` + `ACTION-PLAN.md` + `audit-data.json` (validator PASS), fixes in `zeva-audit/fixes/`.
- **Code fixes deployed + live-verified:** schema truthfulness (dropped invisible FAQPages, fictitious BreadcrumbList/QAPage/SearchAction; @id graph repaired; inner-page schema + visible crumbs), contact Sunday hours + pricing freeze contradictions fixed, GTM duplicate loader removed (single gtag Ads+GA4 path — conversions verified still flowing, 271 by evening), async fonts, hero reveal off, contrast/tablet/form fixes + phone validation.
- **4 new lead pages live + indexing requested (all SUCCESS):** `free-trial.html` (date/slot picker → WhatsApp, visible FAQ), `khatiwala-tank.html` (locality: parking, map, hours, FAQ), `pcos-programme.html`, `post-natal-programme.html` (disclaimers, WhatsApp CTAs). Nav "Book a free trial" now points to free-trial page site-wide; sitemap 16 URLs resubmitted in GSC.
- **3D scroll design:** perspective curtain reveals (rotateX/rotateY variants), [data-tilt] 3D cards on programme/step cards (pointer-fine only, reduced-motion safe), parallax depth orbs in hero, depth grids + card lift, themed rose scrollbar, section heading accent bars. Impeccable detector: clean.
- **Live ads (evening check):** PMax "indore new" only running campaign — ₹825.47 spend (1–9 Dec), 1,134 clicks, 271 conversions (~₹3.05/conv), underspending ₹250/day budget, **prepaid balance low warning still active**.
- **Still owner-side:** top up Ads balance; create root user-site repo (`zeva-audit/fixes/03-robots-root.txt`); manual paused-Search-ad fix (strings in `fixes/05-copy-and-offsite.md` — surge.sh URL + Pilates/gynae copy); Magicpin claim/fix (wrong category + WhatsApp leak); women-only photos to replace hero; GBP dashboard confirm; guide expansion with named reviewers (TO CONFIRM list in `fixes/README.md`). Recheck: **2027-01-08**.

---

## Addendum — New Search lead campaign PUBLISHED (10 Dec 2026)

- **"ZEVA Trial Search - Indore Dec" (ID 24618907838) is LIVE and Enabled**, Search only (partners/display off), postcode 452014, Mon–Sat 06:00–21:00 schedule, AI Max off, Target CPA ₹93.59, budget **₹340/day** (≈₹1,000/3 days). Final URL `free-trial.html?utm_source=google&utm_medium=cpc&utm_campaign=zeva_free_trial_dec2026`.
- **Ad:** 7 headlines, 3 descriptions (restored after a bulk-edit overwrite — final copy: 5.0★/89 women + beginner batches; Khatiwala Tank Strength/Yoga/Zumba/physio; WhatsApp-trial CTA **without phone digits** after policy flag fix), account-level calls, WhatsApp message asset.
- **Assets filled:** 6 sitelinks, 7 callouts (Physio On Site + 6 custom), Promotion "₹500 off Membership", 4 images (women-squat/deadlift/band + hero, uploaded), business logo (account ZEVA logo), structured snippet "Service catalog" (Strength/Yoga/Zumba/Physio/PCOS/Post-Natal), lead form "Book Your ₹500 Trial Session" (Full name + Email + Phone; privacy URL = terms.html; manual CSV download delivery; form-submit conversion optimisation ON). Prices asset intentionally skipped (needs ≥3 prices; only the ₹500 trial price is public).
- **Policy fix applied:** initial publish flagged "Phone number in ad text" (Description 3 had +91 number) → removed digits → ad status now **Eligible**.
- **⚠️ Owner actions still pending:** (1) **Top up Ads balance** — "Balance is running low" warning active; campaign spends only once topped up (₹1,000+). (2) GBP dashboard: set **Sunday = Closed** and edit the Offer post from "Free trial" to ₹500-adjusted wording (steps in `zeva-audit/fixes/05-copy-and-offsite.md`). (3) Magicpin claim (wrong category, WhatsApp-number leak). (4) Paused Search campaign manual fix string ready in same file — do not re-enable until fixed.
- Note: wizard draft was briefly lost (accidental close) and recovered via browser-history draft URL — campaign settings verified intact at publish (Review: ₹340/day, 452014, 10 keywords, tCPA ₹93.59).

---

## Addendum — Christmas offer: website + Google Ads synced (22–23 Dec 2026)

- **Website (live, committed `850ec23` → amended `715b11d`):** sitewide Christmas strip on all 16 pages + pricing-page 12-month badge, live countdown to **25 Dec 2026 23:59 IST**, auto-removes after deadline (no manual cleanup). Final offer wording (owner-amended): **"12-month membership + 1 month Personal Training FREE (worth ₹10,000)"** — the earlier 45%-off variant was fully replaced (0 occurrences verified). No membership ₹ prices published; Claim-on-WhatsApp carries prefilled Christmas text.
- **Google Ads promotion asset changed to match (23 Dec):** new campaign promotion **"₹10,000 off 12-Month Membership"** (Monetary discount, INR, Item = 12-Month Membership, Final URL `free-trial.html?...utm_campaign=zeva_xmas_dec2026`, end date 25/12/2026) **selected**; old "₹500 off Membership" asset **unchecked** (still exists in library, not attached). Ad saved — Google confirmed **no policy issues**; campaign status Eligible (Limited: lead-form asset disapproved + limited by search volume).
- **Learning resolved:** after switching to Maximise Conversions (12 Dec), ad began serving — 23 Dec: 119 impressions, ₹20.43 spend that day; status moved Learning → Eligible (Limited).

---

## Addendum — Keyword/alt-text refresh + GBP call-leads package (23 Dec 2026)

- **Alt text (keyword-hooked, descriptive):** all 7 live images across 5 pages rewritten to include high-intent local keywords naturally (women-only gym Indore, ladies gym, Khatiwala Tank, women-only fitness studio) while keeping image descriptions accurate (e.g. squat/deadlift/band/equipment + ZEVA context). Pages: `index.html` (hero + 3 gallery), `free-trial.html`, `khatiwala-tank.html`, `pcos-programme.html`, `post-natal-programme.html`.
- **`og:image:alt` added** to the 15 pages that were missing it (all root pages except `index.html` which already had it) — improves share-preview accessibility + image context signal.
- **Keyword/meta upgrades (professional/call intent):** `services.html` title/description now targets “Women-Only Classes & Personal Training in Indore”; `about.html` and `pricing.html` descriptions include “ladies gym / personal training for women / call+WhatsApp”; `contact.html` title/description include “Ladies Gym Khatiwala Tank, Indore | Call +91 99818 45253” for direct-call intent; `index.html` JSON-LD `keywords` extended with “personal training for women Indore, gym near Khatiwala Tank, best ladies gym Indore 452014”.
- **GBP (owner action, ready-to-paste):** `zeva-audit/fixes/06-gbp-calls-professionals.md` — keyword-rich business description (≤750 chars), categories, 8 services, 5 posts (professional/call, personal-training, Christmas-gift matching site+Ads, trust, local/near-me), seeded Q&A, photo filename plan, review-reply guidance, and UTM’d appointment link. This is the main lever for “more calls and professional leads” (GBP Call button + local pack).
- **Not changed:** no fabricated reviews/prices/claims; Sunday-closed and ₹500-trial rules preserved; no audit-snapshot files edited.

---

## Addendum — Learning-period fix + audience added (12 Dec 2026)

- **Diagnosis (owner: "2 days learning only"):** campaign showed 2 impressions / 0 clicks / ₹0 spend in 2 days. Balance verified healthy (**₹1,105.06 available**, ₹1,000 top-up 10 Dec) and PMax "indore new" spending normally (₹763.48 / 1,395 clicks, 4–12 Dec) — so the blocker was campaign-level: **Target CPA ₹93.59 with zero campaign conversion history** starved Smart Bidding out of auctions.
- **Fix applied 12 Dec:** bidding switched **Target CPA ₹93.59 → Maximise Conversions** (budget unchanged ₹340/day). Panel verified: "Your bidding strategy is Maximise conversions". Expect impressions/spend to ramp within hours; "Learning" label is normal until ~50 conversions — then set a data-driven tCPA from real lead cost. Do not judge performance on the first 2 days.
- **Audience:** no audience segments existed at publish (targeting was women-intent exact keywords + locations + Mon–Sat 06:00–21:00 schedule + women-only copy). Google Search Ads has **no gender targeting**, so added the closest business-aligned layer: **In-market "Sports & Fitness" segment, Observation mode** (does not narrow reach; enables segment reporting + future bid adjustments), attached at Campaign level, status Eligible. Custom-intent (keyword-based) segments are not creatable in this picker (data segments only: lists/lead-form/GA4/website visitors).
- **Audience expanded same day (owner request — high-level + business owners):** 5 Observation segments now attached at Campaign level, all Eligible — Affinity **Business Professionals** (Lifestyles & Hobbies), Affinity **Sports & Fitness**, Affinity **Beauty & Wellness**, In-market **Sports & Fitness**, In-market **Sports & Fitness > Fitness Products & Services > Gyms & Athletic Clubs**. Observation mode verified in picker before save (reach not narrowed). Note: no Age/Gender segments exist in the Search audience picker (detailed demographics = Parental/Marital/Education/Home-ownership/Employment only); women reach comes from keywords + copy + landing page.
- **Audience expanded further (owner request — family/women/students):** +4 Observation segments, same campaign level, all Eligible (9 total, verified in Audiences table 12 Dec): Affinity **Family-Focused** (Lifestyles & Hobbies), Detailed demographics **Married**, Detailed demographics **Parents of Primary-Schoolers (5-11 years)**, Detailed demographics **Current University Students**. "Women" has no direct segment in the Search picker (searched female/women — no results); closest platform proxies attached are Married + Family-Focused + Beauty & Wellness, alongside women-intent exact keywords/copy.
- **Audience expanded further (owner request — women health issues/fear):** +2 Observation segments = **11 total**, all Eligible (verified 12 Dec): Affinity **Yoga Lovers** (Sports & Fitness > Health & Fitness Buffs — gentle/low-impact entry point aligned with PCOS/post-natal positioning), In-market **Fitness Classes & Personal Training Services**. Searched weight/pregnancy/nutrition: pregnancy + nutrition = no results; "weight" only returns Weightlifters/equipment buyers (wrong intent, skipped). No fear/anxiety segment exists in Google Ads — fear barriers are handled by ad/landing messaging (women-only, all-female coaches, physio on site, ₹500 trial adjusted on joining, PCOS + post-natal programme pages), with segments providing health-interest observation.
- **Audience expanded further (owner requests — iPhone/LinkedIn-type, pet lovers, working women, teachers, actress/modeling):** +8 Observation segments = **19 total**, all Eligible, Campaign level (verified in Audiences table "1 - 10 of 19", 12 Dec): In-market **iOS Phones** (closest to iPhone users — people researching/buying iOS devices; no true device/OS segment exists for Search), Affinity **Pet Lovers**, Detailed demographics **Education Sector** (teachers), Affinity **Fashionistas** + In-market **Photo & Video Services** (actress/modeling aspirants — search "actress" returns film-fan affinities, "model" returns car models; no actress/model segment exists), Detailed demographics **Healthcare Industry** + In-market **Executive & Management Jobs** (working-women/LinkedIn-user proxies; LinkedIn itself is not targetable in Google Ads — Affinity Business Professionals already attached covers professionals), Affinity **Health & Fitness Buffs**. Income search returns only financial-product In-market segments (no household-income segment in Search picker). How to find audiences: Campaign → Audiences, keywords and content → Audiences → pencil (Edit audience segments) → Campaign level → Search tab type a keyword OR Browse tab (Who they are = Detailed demographics / interests = Affinity / actively researching = In-market) → keep **Observation** (recommended) → tick segments → Save.
- **Locations verified live:** `452014, Madhya Pradesh, India` (postcode, Reach 249,000) **+ 5 km radius around Indore 452014** — both cover the Khatiwala Tank studio.
- **Balance note:** prepaid balance ₹1,105.06 on 12 Dec covers ~3 days at ₹340/day for this campaign plus PMax draw — top up again before it runs low (owner action, Billing → Add funds).

---

## Addendum - GBP (Google Business Profile) edits APPLIED LIVE (25 Dec 2026)

Owner account accessed via logged-in Chrome (`info.zevawellness@gmail.com`, verified location ID `14883162331775271835`, shop code `08861003766453055354`). Direct `/local/business/14883162331775271835/...` editor URLs worked; all changes below were made in the live GBP dashboard, not just drafted.

- **Hours verified:** Mon-Sat 06:00-21:00, **Sunday = Closed already set correctly** (no fix needed). Phone `099818 45253`, WhatsApp `https://wa.me/919981845253`, website `https://zevawellness.github.io/zeva/` all verified correct.
- **Categories verified:** Primary Gym; secondary Wellness Centre, Sauna, Dietitian, Yoga studio, Nutritionist, Fitness centre, Physiotherapy Center, Women's personal trainer (9 additional categories already live).
- **Description:** first submission (₹500 trial + phone number) was **NOT APPROVED** and Google briefly showed "posting turned off to prevent policy-violating edits" - GBP policy discourages prices/promotions/phone numbers in descriptions. A **clean, policy-compliant 609-char keyword-rich description** was submitted and accepted ("Your edit is pending... up to 10 minutes to be reviewed"): women-only gym / ladies fitness studio, Khatiwala Tank Scheme 44 above Zepto, all-female coaches, strength/personal training/yoga/Pilates/Zumba, PCOS-friendly + post-natal, physio & nutrition, morning/evening slots for working women & professionals, Sun closed, studio-tour CTA. No price/phone in description.
- **Stale Offer post DELETED:** "Free trial session this week" falsely said "first session is free" and "Sun 7 am-12 pm". Google would not revive the expired Offer (error "Cannot create an offer that has already passed"), so the misleading post was deleted permanently.
- **4 new GBP posts PUBLISHED** (all with **Call now** CTA -> `099818 45253`, keyword-hooked, ₹500 trial adjusted on joining, Sunday closed, no fabricated claims): (1) women only gym Indore / ₹500 trial; (2) personal training for women / professionals; (3) PCOS-friendly + post-natal return to fitness; (4) morning & evening batches / working women & professionals + 5.0★/89 reviews. All showed "Published" status.
- **8 GBP service descriptions SAVED** (no prices set), each with call/WhatsApp hook: Personal training, Yoga classes, Pilates classes, Zumba, Physiotherapy, Fitness programmes (PCOS/post-natal), Nutrition programmes, Weight-loss counselling. These appear under Gym / Wellness Centre categories.
- **Q&A:** not visible in the current GBP knowledge panel (Google hides Q&A on many profiles); the 6 Q&A pairs in `zeva-audit/fixes/06-gbp-calls-professionals.md` remain ready if Q&A appears.
- **Photos / UTM booking link:** still owner tasks - upload real, well-lit women-only studio photos with keyword filenames (plan in section 7 of `06-gbp...md`); set appointment link `free-trial.html?utm_source=google&utm_medium=organic&utm_campaign=gbp` if the Bookings widget is enabled.
- **Still blocked (owner):** Google Ads prepaid balance exhausted; lead-form asset disapproved; Magicpin claim; paused Search campaign 24403995816 stale surge.sh URL fix before re-enabling.
- **After 25 Dec 23:59 IST:** website Christmas strips auto-remove; disable Ads Christmas promotion and do not publish any Christmas GBP post.
