# Off-site fixes & copy (owner to apply) — from Claude SEO audit 2026-12-09

## 1. Paused Search ad — manual fix (campaign "ZEVA Women's Gym Indore - Search", ID 24403995816)
Ads automation could not persist edits (editor render issue); campaign is paused (₹0 spend, safe).
In Google Ads: Ads → click pencil (Edit this Ad) → set:
- **Final URL:** `https://zevawellness.github.io/zeva/?utm_source=google&utm_medium=cpc&utm_campaign=zeva_indore_2026`
- **Description 1** (replace Pilates/nutrition version): `Women-only studio in Indore. Strength, yoga, Zumba and physio.`
- **Description 2** (replace gynae version): `Female coaches. Beginner-friendly. Free trial session.`
- Description 3 keep: `Call now to book a free trial. Women-only studio in Khatiwala Tank, Indore.`
→ Save ad. Verify list row shows `zevawellness.github.io/zeva/` and no Pilates/gynae text. Only then consider enabling.

## 2. Magicpin listing — claim and fix (Local C2/High)
- Category: Healthcare → Gym / Fitness centre (women-focused if available)
- Name/address exact: `ZEVA Women's Fitness & Wellness Studio, Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014`
- Hours: Mon–Sat 06:00–21:00, Sun 07:00–12:00
- **WhatsApp/Enquire number: +91 99818 45253** (currently leaks `918796576868` — fix/remove "Enquire now" if number can't be changed)
- Remove/rename "Studio Walkthrough" product copy overselling nutrition guidance; sync rating/reviews (89) after claim.

## 3. GitHub profile (@zevawellness)
- Website: `https://zevawellness.github.io/zeva/`
- Bio: `ZEVA — women-only gym & wellness studio in Khatiwala Tank, Indore. Strength, yoga, Zumba & physio. Free trial: +91 99818 45253`
- Pinned repo description for `zeva` repo similarly.

## 4. Instagram @zeva.in._
- Bio link → `https://zevawellness.github.io/zeva/` (canonical, not surge.sh, not /index.html)
- Bio location line: add full address short form `Plot 796, Khatiwala Tank, Scheme 44, Indore`

## 5. GBP dashboard checklist (Local C3)
- [ ] Primary category: Women's gym (or Gym) — confirm exact
- [ ] Attributes: women-only/female-led, appointment, wheelchair? (only true ones)
- [ ] Services listed with descriptions (strength, yoga, Zumba, physio, PT, cardio, weight-loss)
- [ ] Q&A seeded (free trial? ladies-only hours? parking?) with owner answers
- [ ] Website field: `https://zevawellness.github.io/zeva/?utm_source=google&utm_medium=gbp`
- [ ] Booking/WhatsApp link set to `https://wa.me/919981845253?text=Hi%20ZEVA!%20I%27d%20like%20to%20book%20a%20free%20trial.`
- [ ] Photos: women-only training/studio shots (replace male-trainee hero usage)

## 6. Citation build-out (per BACKLINK-KIT.md tracker — all still unchecked)
Exact NAP everywhere: `ZEVA Women's Fitness & Wellness Studio | Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 | +91 99818 45253 | https://zevawellness.github.io/zeva/`
Order: Justdial → Sulekha → IndiaMART → Bing Places → Apple Business Connect → Facebook → FITPASS/LyfSkills claim → UltraFit360 claim (add prices/facilities).
Bing note: site `msvalidate.01` token is placeholder `ZEVA-BING-VERIFY` — replace with real Bing verification token from Bing Webmaster Tools when claiming.

## 7. GTM stray property (verify before any GTM re-enable)
9 Dec audit found GTM firing `G-G1G6XRLR08` collects. GTM loader removed from site 9 Dec (direct gtag retained). Owner: open tagmanager.google.com → container GTM-T8Z89NZL → identify G-G1G6XRLR08 tag (owner test? remove) before re-adding GTM.
