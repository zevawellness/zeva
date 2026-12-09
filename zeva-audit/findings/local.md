# ZEVA Women's Fitness & Wellness Studio — Local SEO Audit

**Business:** ZEVA Women's Fitness & Wellness Studio, Indore (women-only gym)
**Site audited:** https://zevawellness.github.io/zeva/ (13 pages, crawl corpus `zeva-audit/raw/crawl-summary.json` + live fetch 9 Dec 2026, homepage `Last-Modified: Wed, 09 Dec 2026 16:22:46 GMT`)
**Verified ground truth (brief, live-checked 9 Dec 2026):** Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014; above Zepto store; +91 99818 45253; Mon–Sat 06:00–21:00, Sun 07:00–12:00; geo 22.6953898, 75.8598368; GBP rating 5.0 / 89 reviews; GBP Offer (free trial, 9–16 Dec) + Update (tour) posts just published; owner replied to latest review.
**Method:** site corpus + local HTML source + live homepage/contact fetch + live Magicpin citation fetch. No DataForSEO data was supplied and none was called (see Limitations). GBP internal fields (primary category, attributes, services, Q&A) could not be directly inspected — no GBP API/business.google.com session access in this audit; findings on those items are explicitly marked unverified rather than assumed.

## Score: 62 / 100

| Dimension | Weight | Score | Verdict |
|---|---:|---:|---|
| GBP Signals | 25% | 14 | Fresh posts + perfect rating; category/attributes/services/Q&A unverified, checklist pending since 20 Nov |
| Reviews & Reputation | 20% | 17 | 5.0★/89, steady recent velocity, owner replying; no on-site review content/widget |
| Local On-Page SEO | 20% | 12 | Strong homepage; contact/location page is thin and factually wrong on Sunday hours |
| NAP Consistency & Citations | 15% | 8 | Site internally clean; Magicpin has wrong WhatsApp number + scrambled address; Tier-1 India citations not observable |
| Local Schema Markup | 10% | 7 | Homepage ExerciseGym is near-complete; contact/about/services/pricing have no LocalBusiness schema at all |
| Local Link & Authority Signals | 10% | 4 | sameAs = Instagram only; no earned local link evidence in corpus |

**Business type detected: Brick-and-mortar** (visible street address, Maps embed with coordinates, "Get directions" links, first-floor-above-Zepto landmark, walk-in language). Not an SAB: the "Serving Khatiwala Tank, Scheme No. 44, MG Road…" footer and homepage areas list supplement — they do not replace — a real storefront address. Note: an internal playbook once suggested setting a GBP service area ("Indore + 5 km radius", MARKETING-SEO-PLAYBOOK.md L48); for a storefront gym the GBP location type must remain **Storefront**, not service-area.

**Industry vertical detected: Health & fitness — women-only gym / fitness studio** (strength, yoga/mobility, Zumba, physiotherapy/rehab, personal training, weight-loss coaching; PCOS/post-natal positioning). Correct schema subtype is `ExerciseGym` (present on homepage — see Schema section). Magicpin miscategorises the business under Healthcare (see Citations).

*Proximity note (not scored — outside the business's control):* proximity accounts for a large share of local ranking variance (Search Atlas ML study cited in the Local SEO rubric, ~55%). Khatiwala Tank / MG Road / Scheme 44 supply is what it is; everything below is about relevance and prominence within that radius.

---

## Critical findings (fix first)

### C1. Contact page contradicts verified Sunday hours — LIVE
The canonical visit/contact page says Sunday is appointment-only, while the homepage, schema, llms.txt and verified GBP hours all say Sun 07:00–12:00 open.

- `https://zevawellness.github.io/zeva/contact.html` (live fetch, 9 Dec 2026):
  > "Studio hours — Monday – Saturday: Morning & evening batches / Sunday: By appointment / Exact batch times vary by programme and season — call to confirm the slot you want."
- Contrast `https://zevawellness.github.io/zeva/` schema: `"dayOfWeek": "Sunday", "opens": "07:00", "closes": "12:00"` and visible hours list "Sunday 7:00 am – 12:00 pm".

Impact: the highest-intent local page ("gym near me / directions / contact") understates Sunday availability and gives **no clock times at all** for any day. A searcher or AI assistant grounding on /contact.html gets a factually wrong picture of a business whose verified hours are a ranking/conversion asset. Fix: publish "Mon–Sat 6:00 am–9:00 pm · Sun 7:00 am–12:00 pm" verbatim on contact.html.

### C2. Magicpin citation sends WhatsApp enquiries to a different number
- `https://magicpin.in/Indore/Khatiwala-Tank/Healthcare/Zeva-Womens-Fitness-and-Wellness-Studio-Indore-(Madhya-Pradesh)/store/325b36b` (live fetch):
  - Call button: `tel:+919981845253` ✅ matches canonical
  - "Enquire now" WhatsApp buttons: `https://wa.me/918796576868?text=Hi%2C%20I%20checked%20out%20ZEVA…(MID%3A15390581)…` ❌ **8796576868 ≠ 9981845253**

Impact: every WhatsApp enquiry from Magicpin (a "Partnered with magicpin" merchant listing with 40 photos) routes away from the tracked canonical number. If 8796576868 is a Magicpin relay/aggregator number, leads may be delayed, attributed to the aggregator, or lost; if it is simply wrong, they are lost. Fix in Magicpin merchant dashboard: replace with `wa.me/919981845253`, or document why the relay exists and confirm deliverySLA.

### C3. GBP primary category / attributes / services unverified — the #1 local factor is unconfirmed
Whitespark 2026 (rubric): primary GBP category is the #1 ranking factor and a wrong category is the #1 negative factor. This audit **cannot confirm** the primary category is "Women's gym" (or "Gym"), because there is no GBP API access and the public Maps fetch returned no readable listing content.

What is known:
- Verified positive signals (brief + ZEVA-REPORT.md 9 Dec): Offer post "Free trial session this week" 9–16 Dec 2026 and Update (studio tour) post published; owner replied to latest review (Nilofar Multani 5★, "11h ago" at time of report).
- The last full GBP checklist (MARKETING-LOCAL-SEO-PACK.md §7, status 20 Nov 2026): "Status: not yet executed in the live GBP (needs Google login / UI session)" — with primary category, secondary categories (Yoga studio, Fitness center, Weight-loss service, Physiotherapist), attributes (women-led, restroom, parking, Wi-Fi, cards/UPI, wheelchair only-if-true), Services tab (10 items), Products, Q&A seeding, and 12–15 photos **all unchecked**. The 9 Dec report evidences posts + review replies only; it does not evidence completing §7.1–7.8.

Required owner check (business.google.com → Info): primary = Women's gym (fallback Gym); secondaries as above only if offered on-site; attributes enabled **only where true** (in particular: do not enable "wheelchair accessible" for a first-floor-above-Zepto studio unless step-free access genuinely exists; parking attribute only if street parking on the lane is reliable — homepage copy claims it, see Locations); Services tab populated with the 8 programmes + free trial; booking/message link = canonical WhatsApp deep link.

### C4. Hero photo reportedly shows a male trainee — contradicts the core positioning
- `ZEVA-REPORT.md` L28 (owner's own note, 9 Dec 2026): "current hero photo also shows a male trainee; a women-training shot will match the positioning better."
- Site alt text presents it as women-only evidence: `index.html` — `alt="Women strength training together at ZEVA women-only studio in Indore"` (`assets/img/hero.jpg`, also `og:image`).

This audit did not visually inspect the image, so the male-trainee claim is owner-reported, not independently verified here. If true, the primary GBP/site photo undermines the single most important trust signal for a women-only gym (and a mismatch between alt/OG claims and pixels). Fix: replace hero + GBP lead photos with consented women-training photography; keep alt text truthful.

---

## High findings

### H1. Contact page fails as the location hub (thin, schema-less, inconsistent map)
Corpus (`crawl-summary.json`): contact.html = 220 words (flagged thin, <300w), `schema_types: []`. Specifically:
- No `ExerciseGym`/`LocalBusiness` JSON-LD (homepage has the full block; about/services/pricing also have none — guides carry only a minimal `about` stub with name/address/telephone, no geo/hours).
- No clock hours (see C1); no parking/directions prose (homepage Visit section has it; contact has only cards).
- Map inconsistency: homepage embeds coordinates (`maps?q=22.6953898,75.8598368&hl=en&z=16&output=embed`); contact embeds a **name query** (`maps?q=ZEVA Women's Fitness & Wellness Studio, Khatiwala Tank, Indore&output=embed`) — if Google resolves that query to a different pin than the verified geo, the two pages point users to different places. Standardise both embeds + all directions links on the geo coordinates (and prefer the `cid=4506405204382723486` listing link where a listing click is intended — directions links currently use raw `destination=22.6953898,75.8598368`, which drops a pin but carries no place identity).

### H2. Magicpin citation quality: wrong category, scrambled address, stale count, no hours
Live fetch of the Magicpin URL above:
| Field | Magicpin shows | Canonical | Match? |
|---|---|---|---|
| Category | **Healthcare** (breadcrumb: Indore › Khatiwala Tank › Healthcare) | Gym / Women's gym | ❌ Miscategorised — competes in the wrong vertical |
| Name | "ZEVA Women's Fitness & Wellness Studio \- Indore (Madhya Pradesh)" | ZEVA Women's Fitness & Wellness Studio | ⚠️ Suffixed |
| Address | "scheme no 44, 796, Khatiwala Tank, Indore, Madhya Pradesh 452014, Khatiwala Tank, Indore" | Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 | ❌ Word order inverted, "Plot No." dropped, locality duplicated |
| Phone (call) | +919981845253 | +91 99818 45253 | ✅ |
| Phone (WhatsApp) | wa.me/918796576868 | wa.me/919981845253 | ❌ See C2 |
| Hours | *none displayed* | Mon–Sat 06:00–21:00, Sun 07:00–12:00 | ❌ Missing |
| Rating | 5.0 (50) "Online Ratings" | 5.0 / 89 (GBP) | ⚠️ Stale subset count |
| Photos | 40 photos | — | ✅ Strong photo evidence (likely GBP-synced) |
| Product | "Free No-Obligation Studio Walkthrough" | Free trial session (assessment + coached workout) | ⚠️ Weaker/different offer naming |
| Description | "…physiotherapy support and **nutrition guidance**…" | Site offers "practical nutrition guidance" inside weight-loss track (services.html) but PCOS guide directs to a qualified dietitian; internal pack explicitly flags "Pilates & nutrition" ad copy as not offered | ⚠️ Oversell risk — align Magicpin copy to site truth |

Fix priority inside Magicpin: category → Fitness/Gym, address → canonical string, WhatsApp → canonical number, add hours, regenerate offer name to match the free-trial OFFER post.

### H3. Tier-1 India citations not observable — do not assume they exist
Internal plans list these as **unchecked** (MARKETING-LOCAL-SEO-PACK.md §4/§7, BACKLINK-KIT.md, LEAD-GEN-ACTION-PLAN.md — all ☐): Justdial, Sulekha, IndiaMART, Bing Places, Apple Maps, Facebook Page. Live checks this audit:
- Justdial: direct fetch `403 GET https://www.justdial.com/Indore/Ladies-Gym-in-Khatiwala-Tank` — blocked, presence **not observable**.
- IndiaMART: search URL returned only the site shell/footer (©1996-2026 IndiaMART.com), no ZEVA result extractable — **not observable**.
- Sulekha: guessed locality URL returned 404 — **not observable** (URL may simply be wrong).
- WebSearch tool: failed HTTP 402 on all queries; DuckDuckGo HTML hit bot challenge after one successful query (which surfaced the Magicpin listing + aggregator scrapers justfinds.in / academyfind.com); Bing HTML/RSS returned locale-garbage results unrelated to the query.

Conclusion (fail-closed): **confirmed citation = Magicpin only** (with defects). Justdial/Sulekha/IndiaMART/Bing/Apple/Facebook presence, NAP accuracy, and review counts are **unknown**, not "missing" and not "present". Owner must verify each in-dashboard and correct to the identical NAP string: `ZEVA Women's Fitness & Wellness Studio · Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 · +91 99818 45253` (with hours + geo pin on exact building). Note Justdial was observed in Google Ads auction data as a competitor (MARKETING-LOCAL-SEO-PACK.md L2: "JustDial.com appeared as new competitor on impressions") — that evidences the category, not a ZEVA listing.

### H4. Membership freeze contradiction between pricing page and Terms
- `pricing.html` L245–246: "Can I pause my membership? … memberships include a freeze option for travel, illness or life getting in the way."
- `terms.html` L138–147 (§4): "No cancellation, no freeze, no transfer, no refund … membership time cannot be paused, suspended or frozen."

One of these is wrong. Beyond trust/complaint risk, contradictory policies are exactly what AI assistants and reviewers quote back. Decide the true policy, align both pages (and any GBP service/product copy), and re-check the GBP Q&A draft "Is physio included…" set for similar drift.

### H5. Entity linking is one-deep: `sameAs` = Instagram only
Homepage schema `sameAs: ["https://www.instagram.com/zeva.in._/"]` — no GBP (`cid=4506405204382723486` is in `hasMap` only), no Magicpin URL, no Facebook/Justdial profiles (BACKLINK-KIT.md L123 itself recommends adding each profile URL to `sameAs` once created). Until the profiles in H3 are confirmed/created, Google's entity graph for ZEVA rests on the website + Instagram alone. Instagram evidence (DDG snippet, 9 Dec): `@zeva.in._` — 598 followers, 116 posts — real but modest authority.

### H6. Retired offer leakage: "2+1 @ ₹6,000" persists in marketing/ads artefacts
`GBP-POSTS.md` L12 rule: "no '2+1' (retired)"; the live pricing page offers no price (rates via WhatsApp) and the live GBP Offer post is the free trial. But `MARKETING-LOCAL-SEO-PACK.md` (headlines, descriptions, Post A, Products §7.4) and `MARKETING-SEO-PLAYBOOK.md` still push "2+1 months @ ₹6,000 (limited to 20 members)", and the live Google Ads UTM campaign is still `zeva_2plus1_2026` (index.html GTM/Ads config + pack L13). If the offer is retired, scrub it from ad assets/GBP Products drafts before reuse; if it is live, the pricing page + GBP-POSTS rule are wrong. Either way, one source of truth is needed (see also H4).

---

## NAP consistency audit

Canonical NAP: **ZEVA Women's Fitness & Wellness Studio · Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014 (above Zepto, first floor) · +91 99818 45253 · Mon–Sat 06:00–21:00, Sun 07:00–12:00 · 22.6953898, 75.8598368**

| Source | Name | Street address | Phone | Hours | Geo |
|---|---|---|---|---|---|
| Homepage visible + footer | ✅ Full canonical | ✅ Plot No. 796… Scheme No. 44, Indore 452014 | ✅ +91 99818 45253 (tel:+919981845253) | ✅ Mon–Sat 6–9, Sun 7–12 (Visit list + AEO card) | ✅ directions destination=geo |
| Homepage JSON-LD ExerciseGym | ✅ + alternateName "ZEVA Ladies Gym Indore" | ✅ identical streetAddress | ⚠️ `+91-99818-45253` (dashed variant — same number, different string) | ✅ 06:00–21:00 / Sun 07:00–12:00 | ✅ 7dp lat/lng |
| Meta geo tags (all pages) | — | — | — | — | ✅ `geo.position 22.6953898;75.8598368` on every page in corpus |
| contact.html visible | ✅ | ✅ (card + footer) | ✅ | ❌ "Morning & evening batches" / Sunday "By appointment" | ⚠️ embed is name-query, not geo |
| contact.html meta description | ⚠️ "Plot 796… Scheme 44" (No. dropped twice) | ⚠️ abbreviated | ✅ | — | — |
| about/services/pricing/guides footers | ✅ | ✅ Plot No. 796… 452014 | ✅ | *(no hours block)* | ✅ meta only |
| terms.html / privacy.html | ✅ full legal name | ✅ Plot No. 796… Madhya Pradesh 452014, India | ✅ | — | ✅ meta only |
| llms.txt / ai.txt | ✅ | ✅ full canonical | ✅ | ✅ 06:00–21:00 / Sun 07:00–12:00 | — |
| Magicpin (live) | ⚠️ "- Indore (Madhya Pradesh)" suffix | ❌ scrambled (H2) | ⚠️ call ✅ / WhatsApp ❌ 8796576868 | ❌ none | ✅ maps?q=22.6953898,75.8598368 |
| GBP (verified brief) | ✅ ZEVA Women's Fitness & Wellness Studio | ✅ Plot No. 796… 452014, above Zepto | ✅ +91 99818 45253 | ✅ Mon–Sat 06:00–21:00, Sun 07:00–12:00 | ✅ 22.6953898, 75.8598368 |
| Justdial / Sulekha / IndiaMART / Bing / Apple / Facebook | **Not observable** (403 / shell / 404 / bot-challenge; internal plans unchecked) — status unknown, not scored as present or absent | | | | |

Minor string variants to normalise opportunistically (not standalone defects): schema telephone dashes vs spaced display; meta description "Rated 5.0★ by 89+ women" vs exact 89 elsewhere; contact meta "Plot 796 / Scheme 44".

## GBP signals — detected vs missing

| Signal | Status | Evidence |
|---|---|---|
| Rating / review count | ✅ 5.0★ / 89 | Brief (live-checked 9 Dec 2026); site schema `aggregateRating 5.0/89` matches |
| Posts cadence | ⚠️ Restarted 9 Dec (Offer 9–16 Dec + Update/tour); prior cadence unknown. Plan exists: 2–3×/week, 4-week rotation (GBP-POSTS.md L132–141) | ZEVA-REPORT.md L15–19; sustain the cadence — a single burst followed by silence reads as abandoned |
| Primary category | ❓ **Unverified** (see C3) | No GBP access; checklist pending since 20 Nov |
| Secondary categories | ❓ Unverified | Plan: Yoga studio, Fitness center, Weight-loss service, Physiotherapist (only if true on-site) |
| Attributes | ❓ Unverified | Plan lists women-led, restroom, parking-if-any, Wi-Fi/AC/cards/UPI, wheelchair only-if-true — none evidenced |
| Services tab | ❓ Unverified | 10-item plan drafted, execution not evidenced |
| Products | ❓ Unverified; draft still contains retired 2+1 (H6) | MARKETING-LOCAL-SEO-PACK.md §7.4 |
| Q&A | ❓ Unverified | 5 seeded Q&As drafted §7.6 (women-only, trial, parking, physio, morning batches) — publication not evidenced |
| Photos | ⚠️ Indirect positive: Magicpin shows 40 photos (likely GBP-synced); site has 1 hero image total (corpus). GBP photo count/categories **unverified**; hero-content risk C4 | Magicpin live fetch; crawl-summary images_total=1 on homepage, 0 on all other pages |
| Website link | ⚠️ Site canonical has no GBP UTM on-page; plan requires `?utm_source=google&utm_medium=gbp` | GBP-POSTS.md L9 — owner to confirm GBP website field uses it |
| Booking / message | ❓ Unverified | Plan: WhatsApp deep link as booking link; confirm enabled |
| Owner review responses | ✅ Latest replied (brief); 7 replies posted 20 Nov (pack L7); template + ≤48h routine exists (GBP-POSTS.md L160–165) | Response *rate* across all 89 not computable from accessible data |

## Review health snapshot

- **Rating/count:** 5.0 / 89 (GBP, verified). A perfect 5.0 at n=89 is exceptional for a gym; it is Google's live figure, reproduced accurately in schema/meta/llms.txt (recently corrected 68→89, ZEVA-REPORT.md L22). Protect it: never gate/incentivise reviews; keep ask→reply routine.
- **Velocity (visible sample):** Magicpin syndicates Google reviews verbatim ("What customers say on Google"). Most-recent six shown: **12 hours ago, 1 day ago, 1 week ago, 2 weeks ago ×2, 4 weeks ago** (Fatema Shabbir; Munira Dewaswala; Arwa Dahodwala; Tasneem Sandalwala; Tasneem Seth; Munira Stationwala) — i.e. fresh reviews inside the last 24h and a steady multi-review month. No long silent gap is visible in this sample. (These six are the syndicated showcase order, not a full export; treat velocity as "healthy recent cadence", not an exact reviews/week rate.)
- **Themes (visible reviews):** women-only safety/comfort ("complete LADIES GYM", "no male gaze" positioning echoed back), named trainers (Saloni, Shalini, Zainab, Sneha), owner praised ("Zeba di"), clean/maintained equipment, beginner-friendly form coaching, Zumba/yoga variety. One review mentions Pilates, an on-site gynaecologist/physiotherapist and coffee (Munira Dewaswala) — third-party claims ZEVA does not make on its own site (no Pilates/gynaecology in schema or services); do not amplify unverified services in replies, and consider a gentle correction-in-reply template so the record stays accurate.
- **Response behaviour:** owner replied to the latest review (brief) and cleared a 7-review backlog on 20 Nov (pack). Site-side: rating claim + `maps?cid=4506405204382723486` "Read reviews" link on homepage hero — positive. No review widget, no individual `Review` schema, and no reviews at all on non-homepage pages; contact page (the conversion page) carries no social proof beyond the enquiry form.
- **Risk note:** 5.0-flat with zero visible negatives means the first critical review will stand out. A same-week, non-defensive reply playbook already exists in the owner's docs — keep using it.

## Local schema validation

Homepage `ExerciseGym` (`@id …/#gym`) vs Google requirements for LocalBusiness subtypes:

| Property | Requirement | Homepage | Notes |
|---|---|---|---|
| `@type` | Correct subtype | ✅ `ExerciseGym` (not generic `LocalBusiness`) | Correct for a gym; `HealthClub` would also be defensible, ExerciseGym is the tighter match |
| `name` | Required, = GBP name | ✅ exact | Plus `alternateName` "ZEVA Ladies Gym Indore" — acceptable alias, keep canonical primary everywhere else |
| `address` | Required | ✅ full PostalAddress incl. region/postalCode/country | Matches canonical string |
| `geo` | Recommended, ≥5dp | ✅ 22.6953898 / 75.8598368 (7dp) | Exact brief values |
| `openingHoursSpecification` | Recommended | ✅ Mon–Sat 06:00–21:00, Sun 07:00–12:00 | Matches verified hours; contact page must be brought into line (C1) |
| `telephone` | Recommended, = GBP | ⚠️ `+91-99818-45253` | Right number, dashed format; standardise to `+91 99818 45253` or E.164 `+919981845253` consistently |
| `url` | Recommended | ✅ canonical homepage | — |
| `aggregateRating` | Recommended | ✅ 5.0 / 89 / best 5 | Matches GBP exactly (as of 9 Dec; update whenever GBP count moves — stale counts are a credibility risk, cf. Magicpin's 50) |
| `hasMap` | — | ✅ `maps?cid=4506405204382723486` | Good listing linkage; reuse this cid in "Read reviews"/directions CTAs (already done in hero proof) |
| `areaServed` | SAB-oriented | ⚠️ bare string `"Indore"` | For a storefront this is supplementary; enrich to the named catchments actually served (Khatiwala Tank, Scheme No. 44, MG Road, Nipania, Tilak Nagar, Bhanwarkua, Vijay Nagar, Palasia) as `Place`/`City` entries if schema is touched — do not present the studio as a service-area business |
| `priceRange` / `paymentAccepted` / `currenciesAccepted` | Recommended | ✅ ₹₹ / Cash, UPI, cards / INR | Plausible; confirm UPI/cards acceptance is still true before republishing |
| `image` / `logo` | Recommended | ⚠️ hero.jpg / favicon.svg | Subject to C4 photo fix; favicon as logo is weak — use a real logo file when available |
| `sameAs` | Entity linking | ⚠️ Instagram only | Add GBP listing URL + Magicpin URL (+ Facebook/Justdial/Bing/Apple once confirmed, H3/H5) |
| `hasOfferCatalog` | — | ✅ 6 services incl. Free trial | Good; align names/copy with GBP Services tab once that is confirmed (C3) |

**Coverage gap (High):** the full block exists **only on the homepage** (and `/index.html` duplicate). contact.html, about.html, services.html, pricing.html have **zero** JSON-LD. Guides carry a minimal `about: ExerciseGym` stub (name/address/telephone only). Recommendation: reuse the homepage block by `@id` reference (`{"@id": "https://zevawellness.github.io/zeva/#gym"}`) on contact/services/pricing so every money page is entity-linked, rather than copy-pasting values that will drift (the C1 Sunday-hours drift is precisely how copy-paste divergence happens).

## Location page quality

Single-location business — multi-location/doorway-page tests do not apply. Assessed as: "does the site have one canonical, complete local landing page?"

- **Homepage Visit section: strong.** Full address in `<address>`, hours list, above-Zepto + first-floor landmark, street-parking-on-lane note, geo directions buttons ×3, coordinate map embed, FAQ entry with full address, entity paragraph repeating NAP+hours+rating, areas-served list.
- **Areas served:** homepage lists **9** catchments (Khatiwala Tank, Scheme No. 44, MG Road, Nipania, Tilak Nagar, Bhanwarkua, East Indore, Vijay Nagar "(10 min)", Palasia "(12 min)") — good proximity vocabulary with two drive-time qualifiers. But it is a bare `<li>` list: no per-area copy, links, or travel detail (swap-test N/A for one site; the risk is thinness, not doorway abuse — dedicated service pages are the higher-value local-organic lever per the rubric, and services.html exists). **Footer mismatch:** footer blurb on every page lists only **6** areas in different phrasing ("Serving Khatiwala Tank, Scheme No. 44, MG Road, Nipania, Tilak Nagar and East Indore") — missing Bhanwarkua/Vijay Nagar/Palasia. Pick one canonical catchment list and use it in footer, areas section, schema `areaServed`, and GBP service-area/description copy (uniformity over completeness).
- **Contact page: fails as location hub** (H1/C1): 220 words, no clock hours, wrong Sunday status, no parking/landmark/travel prose, name-query embed, no schema, no reviews proof. In local terms this page should be the `#gym` landing page linked from GBP "website" (with UTM), from the homepage FAQ "Get directions" (it is), and from every citation. Rebuild it to homepage-Visit parity: canonical NAP block, real hours, above-Zepto/first-floor/parking directions prose, geo embed, schema `@id` reuse, rating/review link.
- **Directions/parking info:** parking ("street parking on the lane") appears **only** on the homepage (×2). Contact page — where a driver actually lands — says nothing about parking, floor ("first floor above Zepto" appears in homepage AEO/FAQ but not contact hero beyond "above the Zepto store"), or entry. GBP parking attribute is unverified (C3). Add to contact: first-floor access note (stairs? lift? — state truthfully; this also settles the wheelchair-attribute question), street-parking-on-lane guidance, and "2 minutes from Khatiwala Tank main road / 5 min from MG Road" orientation already proven on the homepage.

## Top 10 prioritised actions

**Critical**
1. Fix contact.html hours to Mon–Sat 06:00–21:00, Sun 07:00–12:00 (C1); add the same clock times to its meta/OG if touched. Verify live after deploy.
2. Confirm/correct GBP Info in business.google.com: primary category = Women's gym (fallback Gym), Storefront type, exact pin, canonical phone/website-with-UTM/hours, WhatsApp booking link (C3). Screenshot/record values into the owner pack so this audit item can close.
3. Fix Magicpin: WhatsApp number → wa.me/919981845253, category Healthcare → Fitness/Gym, address → canonical, add hours, rename product to the free-trial offer (C2/H2).
4. Replace hero/lead photo if it shows a male trainee; audit GBP lead photos likewise; keep alt text truthful (C4).

**High**
5. Complete GBP attributes/services/Products/Q&A per the §7 checklist — only-where-true attributes (resolve parking + step-free access honestly), 8 programme services + free trial, seeded Q&As (women-only, trial, parking, physio, batches). Retire the 2+1 product draft unless the offer is genuinely live (H6).
6. Rebuild contact.html as the location hub (H1): canonical NAP, parking/floor/access prose, geo embed (match homepage), schema `@id` reuse, review proof link. Add `@id` schema references to services/pricing/about.
7. Resolve freeze-policy contradiction (pricing vs Terms) to one truthful policy everywhere (H4).
8. Verify-or-create Tier-1 citations (Justdial, Sulekha, IndiaMART, Bing Places, Apple Maps, Facebook) with identical NAP + hours + pin; then extend schema `sameAs` with each confirmed URL (H3/H5). Do not list unconfirmed profiles.

**Medium**
9. Unify catchment list (one canonical set across footer/areas/schema/GBP) and standardise telephone format in schema (`+91 99818 45253`); refresh `aggregateRating` whenever the GBP count moves.
10. Sustain GBP posts 2–3×/week per GBP-POSTS.md rotation (Offer 1 monthly) with real women-only photos; reply to every review ≤48h; scrub "2+1 @ ₹6,000" from ad assets/UTM naming if retired, and align Magicpin "nutrition guidance" copy to site truth (no Pilates/gynaecology claims).

## Limitations — what could not be assessed

- **No DataForSEO data was supplied** (no `business_data_business_listings_search`, SERP, or maps pack/grid data in the brief) and, as a subagent without MCP access, none was called. Live GBP category/attributes/services/Q&A/photo-count, geo-grid/map-pack rankings, competitor radius, and review velocity *rates* (vs the visible recent sample) therefore could not be measured — GBP items above are marked unverified, not failed.
- GBP public listing fetch (`google.com/maps?cid=…`) returned no readable content; all GBP facts used here come from the brief's verified snapshot, the owner's 9 Dec report, and syndicated copies (Magicpin).
- Citation checks for Justdial (403), IndiaMART (shell only), Sulekha (404 on guessed URL), Bing/Apple/Facebook (bot challenge / tool 402) were **not observable**; absence of evidence is reported as unknown. Aggregator scrapers (justfinds.in, academyfind.com) surfaced in search snippets were not treated as authoritative citations.
- Hero-photo content (C4) is owner-reported in ZEVA-REPORT.md; pixels were not inspected in this audit.
- Review analysis is limited to the six Google reviews syndicated on Magicpin plus brief/report statements; no full GBP review export was available, so response rate and exact velocity cannot be computed.
- Scores for GBP Signals (25%) and NAP/Citations (15%) will move materially once C3/H3 are evidenced — in either direction. The 62/100 is a floor based on observable evidence, not a claim that unverified GBP fields are wrong.
