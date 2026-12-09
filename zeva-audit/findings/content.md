# ZEVA — Content Quality Audit (Google QRG, 11 Sep 2025)

- **Site:** https://zevawellness.github.io/zeva/ — ZEVA women's gym, Indore (12 canonical pages; crawl also found `/index.html` duplicate of home)
- **Pages:** home, about, services, pricing, contact, guides hub, guide-first-gym, guide-pcos-training, guide-postnatal, guide-women-only-gym, privacy, terms
- **Method:** Reused `raw/crawl-summary.json` + `raw/homepage.json`; fetched the 11 uncached pages with bundled `render_page.py --mode auto --json` (all static, `is_spa: false`, no sandbox flag in results). Ran `content_quality.py` on each page's `extracted_text` and `metadata_template.py` on all 12 title/description pairs from the crawl. Cross-checked every visible page (incl. nav/footer/JSON-LD) against the verified fact set supplied by the orchestrator (women-only above Zepto, Khatiwala Tank Scheme 44 Indore 452014; Mon–Sat 6–21, Sun 7–12; +91 99818 45253; 5.0★ / 89 Google reviews; free trial; tiers 1/3/6/12 months, no published prices; **no freeze/transfer/refund/cancellation**).
- **Corpus note:** `extracted_text` (trafilatura-style) strips nav/footer; word counts below therefore give **extracted / crawl-summary** (crawl counts include template chrome). E-E-A-T and `content_quality.py` are scored on extracted text per contract.

## Scores

| Metric | Score | Basis |
|---|---|---|
| **Overall content quality (QRG human judgement)** | **62 / 100** | Clean, readable, non-stuffed prose dragged down by a trust-critical contradiction, thin services/guides, and weak named-expert evidence. |
| `content_quality.py` mean (advisory only, **not** an AI-detector verdict) | 76.6 / 100 | No filler or AI-pattern hits on any page; low-density/thin flags on services, pricing, guides. |
| `metadata_template.py` site risk | **low** | 0/12 templated, `templated_ratio 0.0`, no shared CTAs; 3 low-severity brand-suffix flags. |
| **E-E-A-T composite (this skill's internal weights)** | **45 / 100** | Experience 36 · Expertise 47 · Authoritativeness 41 · Trustworthiness 54 (see §3). |
| **AI-citation readiness** | **57 / 100** | Home is genuinely strong; most other pages lack self-contained citable fact blocks, and guide FAQ answers exist only in schema. |

---

## 1. Critical / High findings

### CRITICAL — Pricing page promises a membership freeze that Terms explicitly refuse
- **pricing.html FAQ:** *"Can I pause my membership? Yes — memberships include a freeze option for travel, illness or life getting in the way. Tell us in advance and we'll adjust the end date."*
- **terms.html §4:** *"No cancellation, no freeze, no transfer, no refund … No freeze: membership time cannot be paused, suspended or frozen."*
- Verified reality: **no freeze**. This is a pre-purchase misstatement on the page whose job is to explain membership terms, and it directly contradicts the legal page a dissatisfied member would be pointed to. Highest-priority fix on the site: replace the FAQ answer with the §4 position (no freeze/transfer/refund/cancellation), or remove the question. Also review harm already done if this answer has been quoted to enquirers.

### HIGH — Contact page states the wrong Sunday hours
- **contact.html "Studio hours":** *"Monday – Saturday: Morning & evening batches · Sunday: By appointment"* — no clock times anywhere on the page.
- **Verified / home (4 statements + schema):** Mon–Sat 6:00 am–9:00 pm, **Sun 7:00 am–12:00 pm**.
- A visitor relying on the contact page (the "visit us" page) cannot tell when the studio is open on Sunday and may wrongly assume appointment-only. Fix to the verified hours.

### HIGH — All four guides carry FAQPage schema whose Q&As are invisible on the page
- guide-first-gym (4 Q&As), guide-pcos-training (4), guide-postnatal (4), guide-women-only-gym (3) = **15 FAQ answers present only in JSON-LD**, absent from visible body text (verified: question strings not in rendered visible text).
- Content consequences: (a) readers/users can't see answers Google/AI systems may quote; (b) hidden efficacy claims sit in schema only, e.g. *"Most women notice better energy and sleep within two to three weeks, and visible changes in body composition over eight to twelve weeks"* (first-gym FAQ); (c) schema/content mismatch risk. Publish the FAQs visibly in the body (also fixes the thin-guide problem, §5) or drop the FAQPage markup.

### HIGH — Services page is far below topical-coverage floor
- services.html: **262 extracted words** (376 crawl) vs 800-word service-page floor. Eight programmes get ~25–30 words each; no batch times, no per-programme "who it's for / what to expect / what to bring", no FAQ, no hours/rating entity facts. Thin-content risk on the site's core commercial page.

### HIGH — Guides are far below blog floor and rest on unnamed authorship for YMYL topics
- 303–411 extracted words vs 1,500-word blog floor (crawl 378–482). Topics (PCOS, post-natal/pelvic floor) are health-sensitive; the only byline is *"Written by the ZEVA coaching & physio team"* — no named author, credential, registration, reviewer, or source/citation anywhere. The in-body disclaimers are good (§3), but expertise evidence is anonymous-team level.

---

## 2. Deterministic checks

### `content_quality.py` (on `extracted_text`; advisory — flags filler/density/repetition, never an AI-authorship verdict)
| Page | Overall | Filler | AI-pattern | Info density | Repetition | Flags |
|---|---|---|---|---|---|---|
| home | 94 | 0 | 0 | 0.955 | 15 | — |
| about | 70 | 0 | 0 | 0.084 | 3 | low-density |
| services | 69 | 0 | 0 | 0.079 | 2 | low-density, thin-content |
| pricing | 71 | 0 | 0 | 0.178 | 4 | low-density, thin-content |
| contact | 89 | 0 | 0 | 0.923 | 2 | thin-content |
| guides | 70 | 0 | 0 | 0.192 | 6 | low-density, thin-content |
| guide-first-gym | 69 | 0 | 0 | 0.024 | 7 | low-density |
| guide-pcos-training | 72 | 0 | 0 | 0.179 | 5 | low-density |
| guide-postnatal | 68 | 0 | 0 | 0.034 | 6 | low-density, thin-content |
| guide-women-only-gym | 76 | 0 | 0 | 0.318 | 4 | — |
| privacy | 86 | 0 | 0 | 0.643 | 13 | — |
| terms | 85 | 0 | 0 | 0.634 | 11 | — |

Manual QRG read aligns with the machine: **no filler phrases, no generic AI-typical patterning detected**. The writing is specific and locally grounded. The real defects are factual/evidential (contradictions, anonymity, thinness), not stylistic. Home's repetition (15) and privacy/terms (13/11) reflect deliberate fact-restatement blocks (AEO cards + FAQ + entity paragraph on home) and legal boilerplate — see duplicate-content note in §6.

### `metadata_template.py` (12 pairs from crawl)
- `site_risk: low`, `templated_count: 0`, `templated_ratio: 0.0`, `shared_cta_phrases: {}`, `site_flags: []`.
- Low flags only: `brand_suffix_in_description` on guide-pcos-training and guide-postnatal (description ends "…from ZEVA, Indore" / "Guidance from ZEVA, Indore" — spends SERP characters restating the title suffix) and services (false-positive-ish: "Explore **ZEVA's** women-only programmes…", possessive not suffix concat; still worth trimming the 8-service enumeration).
- Conclusion: **no bulk-templated metadata problem**. Remaining meta issues are length/truncation and wasted characters (§7), not templating.

---

## 3. E-E-A-T (scored on `extracted_text`)

| Factor (internal weight) | Score | Evidence for | Evidence against |
|---|---|---|---|
| **Experience (20%)** | **36** | First-visit/assessment narrative woven through; concrete studio details (above Zepto, first floor, street parking, mats provided); guide-first-gym walks week-by-week. | No named member stories or testimonials anywhere on-site (only aggregate "5.0 · 89 reviews · Read reviews" link on home); no coach/member photos or names; **only 1 image site-wide** (home hero) — about/contact/services have zero photos despite "come see the space"; no case journeys/results. |
| **Expertise (25%)** | **47** | Guides are competent and safe: progressive overload, soreness-vs-pain, cycle-aware scaling, pelvic-floor/diastasis checks, "stop and get checked" red flags; clear *"Educational, not medical advice — speak to your doctor/gynaecologist"* disclaimers on PCOS/postnatal; assessment-first model repeated consistently. | Authorship is an unnamed team ("coaching & physio team"); **no credentials, qualifications, registrations, years of experience, named physio/coach, medical reviewer, or external sources/citations** for health claims (e.g. insulin-sensitivity mechanism). Physio-led claims are asserted, never evidenced. |
| **Authoritativeness (25%)** | **41** | Real external signal: 5.0★/89 Google reviews linked + `cid` in schema; Instagram `@zeva.in._` linked site-wide; GBP-linked directions. | No press, associations, certifications, awards, or third-party citations mentioned; no named experts to be recognised; guides cite nothing. Authority rests on one aggregate rating. |
| **Trustworthiness (30%)** | **54** | Full street address, phone/WhatsApp, and email (privacy/terms) on legal pages; dated, thorough Privacy Policy (6 Nov 2026, data rights, retention, 30-day response) and Terms (1 Dec 2026); "prices quoted in writing, no hidden joining fee"; honest no-prices-online rationale. | **Freeze contradiction (pricing vs terms)** and **Sunday-hours contradiction (contact vs home)**; schema priceRange `₹₹` while site insists no prices are published; hidden FAQ schema content; no email on contact page body. One contradiction of this kind caps trust. |

Google's own framing (trust most important) is why §1 outranks every other fix.

---

## 4. Cross-page fact consistency

Verified baseline: women-only, above Zepto, Plot 796 Khatiwala Tank Scheme 44 Indore 452014 · Mon–Sat 6–21, Sun 7–12 · +91 99818 45253 · 5.0★/89 reviews · free trial · tiers 1/3/6/12 mo, no published prices · no freeze/transfer/refund/cancellation.

| Fact | Home | About | Services | Pricing | Contact | Guides ×4 + hub | Privacy | Terms | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| Phone +91 99818 45253 | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | **PASS** — single number, text + `tel:` identical on all 12 |
| Address Plot 796…452014 | ✓ | ✓ (footer) | ✓ (footer) | ✓ (footer) | ✓ | ✓ (footer) | ✓ | ✓ | **PASS** — trivial variants only ("Scheme 44" vs "Scheme No. 44"; "above Zepto" omitted on some pages) |
| Hours Mon–Sat 6–9, Sun 7–12 | ✓ ×4 + schema | — (absent) | — | — | ✗ "Sun: By appointment", no clock times | — | — | — | **FAIL** — correct only on home; contradicted on contact; omitted on 10 pages |
| Rating 5.0★ / 89 | ✓ (meta "89+", body/schema "89") | — | — | — | — | — | — | — | **PARTIAL** — count consistent except meta "89+"; absent (not contradicted) elsewhere |
| Free trial | ✓ | ✓ | ✓ CTA | ✓ | ✓ | ✓ CTAs | — | ✓ "one session + assessment" | **PASS** — offer described consistently |
| Tiers 1/3/6/12 mo, no prices | ✓ AEO | — | — | ✓ cards+FAQ (no ₹ amounts) | — | ✓ (women-only FAQ schema) | — | ✓ "quoted directly, do not list fixed online prices" | **PASS** on tiers/prices; see "short-term pass" + "Right now…" notes §5 |
| No freeze/transfer/refund/cancel | — | — | — | **✗ FAQ promises freeze** | — | (checklist advises checking terms — generic) | — | ✓ §4 explicit | **FAIL — Critical** (§1) |
| Service list | 8 incl. functional+cardio | 4 core named | 8 numbered | 5 in footer links | form lists 8 | physio/strength focus | — | §1 names only 5 (omits weight-loss, functional, cardio as named services) | **UNEVEN** — taxonomy drifts; Terms §1 may not cover weight-loss coaching as sold on services.html |

### `fact_contradictions` (summary — machine-readable in content.json)
1. **Freeze:** pricing FAQ "memberships include a freeze option… we'll adjust the end date" vs Terms §4 "No freeze…" vs verified no-freeze. Severity: **critical**.
2. **Sunday hours:** contact "Sunday: By appointment" (no times) vs home/schema/verified Sun 7:00–12:00. Severity: **high**.
3. **Review count form:** meta description "89+ women" vs body/schema/entity "89 reviews". Severity: low (drift/rounding; also asserts reviewer gender).
4. **Guide freshness:** visible byline "Last updated 5 Dec 2026" vs Article schema `dateModified 2026-12-03` on all 4 guides. Severity: low.
5. **Service taxonomy:** Terms §1 (5 named services) vs services.html/home/contact form (8 programmes incl. weight loss, functional, cardio). Severity: medium.
6. **Pricing availability ambiguity:** pricing.html line *"Right now: the free trial and one-to-one personal training"* sits directly above the 1/3/6/12-month cards that all say "Enquire" — reads as if membership blocks are unavailable. Severity: medium (clarity).

---

## 5. False / unverified claims check

**Explicitly checked and CLEAR:**
- **Pilates: absent site-wide** — 0 hits in raw HTML (incl. JSON-LD/comments) on all 12 pages, and 0 in visible text. Also absent: CrossFit, sauna/steam, spinning, aqua/swimming, childcare/crèche, massage, salon, tanning, cryotherapy, nutritionist-as-staff. The dietitian mention (pcos guide: *"work with a qualified dietitian"*) is a referral **out**, not a claimed in-house service — correctly handled.

**Flagged (false, or beyond the verified service list):**
- Freeze promise — false vs Terms + verified facts (§1, critical).
- Sunday "by appointment" — contradicts verified Sun 7–12, high.
- **Functional training as a distinct 7th programme** (home marquee/cards, services #7 "kettlebells, sleds, carries…", contact form) — not in the verified offered list (strength, yoga, Zumba, physio, personal training, cardio/weight-loss coaching). If it's delivered inside strength sessions, say so; as a standalone programme it is currently an unverified claim. Verify or demote.
- **"Short-term pass"** (pricing FAQ: *"If you're in Indore only briefly, ask about a short-term pass"*) — no such tier in verified 1/3/6/12 set. Verify or delete.

**Unverified operational claims (not proven false — verify in-house or soften/remove):**
- "12-week track / weight loss & transformation" structure and transformation implication (home/services/contact) — weight-loss coaching itself is verified; the fixed 12-week programme shape is not in the verified set.
- "Practical nutrition guidance" inside the weight-loss track (services) — acceptable only if scope = general guidance by coaches; must not drift into dietitian/nutritionist claims (guide correctly refers out — keep that boundary explicit on services too).
- "Studio is cleaned daily", "batches are small", "5 minutes from MG Road", Vijay Nagar "(10 min)", Palasia "(12 min)", "street parking on the lane" — plausible, specific, and entirely unevidenced on-site. Either evidence them (photos/timings) or qualify.
- Home QAPage JSON-LD self-answer to *"What is the best women-only gym in Indore?"* authored by ZEVA itself — self-serving superlative with no source. Weak claim; consider retiring the QAPage or reframing to a factual entity answer (the entity paragraph below it already does this well).
- Schema `priceRange: ₹₹` (home) asserts a known price band while pricing/terms say prices are quoted, never published. Remove or align (schema detail for technical pass; content claim flagged here).

**Read-time honesty (low):** guides display "6 min read" / "7 min read" for 302–411 extracted words (≈1.5–2 min at typical reading speed) — inflated ~2–3×. Recalculate from body word count.

---

## 6. Depth, thin & duplicate content

| Page | Type / floor | Extracted words | Crawl words | Verdict |
|---|---|---|---|---|
| home | Homepage / 500 | 814 | 1,442 | Pass on depth; repetition problem instead (below) |
| about | About / ~500 ref | 367 | 447 | **Thin** — values + space blurbs; no founder/team/history/credentials/photos |
| services | Service / 800 | 262 | 376 | **Fail — thin** (§1) |
| pricing | Service-ish / 800 ref | 231 | 570 | **Thin in extracted** (card-heavy; visible text richer: inclusions, 4 tiers, 5 FAQs) — but the freeze FAQ defect lives here |
| contact | Contact/location / 500–600 ref | 136 | 220 | Thin but expected for contact; unacceptable only because hours are wrong/vague (§1) |
| guides | Hub / — | 159 | 177 | Thin hub (cards + CTA only); acceptable structure, could carry a short intro + hours/entity facts for citation |
| guide-first-gym | Blog / 1,500 | 411 | 482 | **Thin** (\~27% of floor) |
| guide-pcos-training | Blog (YMYL) / 1,500 | 345 | 422 | **Thin** (\~23%) |
| guide-postnatal | Blog (YMYL) / 1,500 | 303 | 378 | **Thin** (\~20%) |
| guide-women-only-gym | Blog / 1,500 | 327 | 396 | **Thin** (\~22%) |
| privacy | Legal / — | 766 | 788 | Pass — thorough, specific, dated |
| terms | Legal / — | 561 | 582 | Pass — thorough, dated (contradicted by pricing, not thin itself) |

Notes: floors are topical-coverage guides, not targets; word count itself is not a ranking factor. The point is competitive coverage: a 300-word PCOS guide with no sources cannot credibly cover the topic against 1,500+ word clinic/physio pages. Publishing the 15 schema-only FAQ answers visibly is the cheapest depth win (+~400–500 words across guides, better citation passages).

**Duplication:**
- No cross-page duplicate body sentences of substance (sentence-level scan across extracted text: only the privacy/terms contact block repeats). Nav/footer boilerplate is template, expected.
- **Intra-home triplication (moderate):** home restates the same facts 3× — hero quick-answer → 8 AEO cards → 6-item FAQ (+ schema) → entity paragraph. `content_quality.py` repetition 15 (site high). AEO intent is legitimate, but FAQ answers near-verbatim repeat AEO cards; trim one layer or differentiate (FAQ = objection handling, AEO = entity facts).
- **Home ↔ services near-duplication (low–moderate):** programme card copy on home is tightened rewording of services.html blurbs. Not identical text, but services.html adds so little (≈30 words/programme) that it risks reading as the long version of the homepage cards rather than a destination page.
- Duplicate URL: `/` and `/index.html` share title/description/H1 (canonical points to `/`) — technical handling deferred to technical audit; content note only.

---

## 7. Readability & keyword use

Flesch Reading Ease / FK grade on extracted text (computed locally): home 69/6.9 · about 67/8.0 · services 67/7.3 · pricing 79/4.9 · contact 75/5.5 · guides 72/7.2 · first-gym 83/4.8 · pcos 61/7.9 · postnatal 58/8.4 · women-only 77/4.9 · privacy 54/9.8 · terms 51/10.3. Average sentence 10–17 words. **Verdict: plain, accessible English throughout**; only legal pages sit at grade 10+ (normal for legal text, and privacy is well-structured). Local British-Indian spelling ("programme") is consistent and appropriate for en-IN.

Keyword optimisation is natural: "women-only gym Indore / Khatiwala Tank" appears in titles, H1-area copy and entity blocks without stuffing; no keyword-list dumping except (a) services meta description enumerating all 8 programmes, and (b) home schema `keywords` field (machine-only). Home repetition comes from fact-restatement design, not keyword stuffing.

---

## 8. AI-citation readiness (57/100 overall)

| Page | Score | Why |
|---|---|---|
| home | 82 | Exemplary entity paragraph + "Quick answer" block + visible FAQ + speakable selectors: name, type, address, hours, services, rating, trial, phone in quotable form. Docked for 89+ drift and QAPage superlative. |
| about | 45 | Values prose; no self-contained entity/fact block; address/phone only in stripped footer (invisible to main-content extractors). |
| services | 55 | Clean declarative programme headings/blurb pairs are extractable, but no hours/rating/address/pricing facts on-page to cite. |
| pricing | 50 | Tier cards + inclusions are citeable — but the freeze FAQ is a false citable passage; AI systems quoting it propagate the error. |
| contact | 40 | NAP present, but hours vague/wrong — the single most-cited fact type for local queries. |
| guides hub | 35 | Four card blurbs only; nothing quotable beyond listings. |
| guide-first-gym | 62 | Clear headings, direct myth-busting sentences, byline/date. FAQ answers schema-only; read-time wrong. |
| guide-pcos-training | 60 | Direct opening claims + disclaimer + dated byline; no sources; FAQ schema-only. |
| guide-postnatal | 60 | Same strengths/gaps as PCOS guide. |
| guide-women-only-gym | 65 | Checklist format is highly citable; self-comparison tail is promotional; cost FAQ answer schema-only. |
| privacy | 70 | Thorough/dated/contactable — highly citable for trust questions, low search demand. |
| terms | 65 | §4 is a model citable passage ("No freeze: …") — Ironically the page AI should quote against pricing.html. |

To raise this: put the verified fact block (hours incl. Sunday, rating, tiers, no-freeze terms) on services/pricing/contact/guides hub; publish guide FAQs visibly; keep home's entity block but fix "89+".

---

## 9. Title / meta quality per page

From crawl lengths (title/desc chars): home 61/164 · about 37/169 · services 68/171 · pricing 52/164 · contact 52/147 · guides 40/140 · first-gym 46/146 · pcos 52/149 · postnatal 49/153 · women-only 47/144 · privacy 63/170 · terms 67/182. No missing titles/descriptions; no duplicates except `/` vs `/index.html`.

Issues: (1) descriptions >160 chars will truncate — home, about, services, pricing, privacy, terms; (2) services title (68) + all-programme meta enumeration wastes the snippet; (3) pcos/postnatal metas end with brand-suffix filler (detector flag); (4) only home meta carries rating, none carries Sunday hours — contact meta is the place to fix the hours error in SERP too; (5) OG titles diverge from `<title>` on about/services/pricing/contact (social variants; harmless but brand forms drift: "ZEVA Women's Studio" / "ZEVA Indore").

Candidate rewrites are in **`fixes/04-titles-and-descriptions.csv`** (9 rows: home, about, services, pricing, contact, pcos, postnatal, privacy, terms). All proposals use verified facts only — no invented prices, hours, ratings, or services. Notable: contact proposal embeds the correct Sunday hours; pricing proposal states the 1/3/6/12 tiers and "no prices online" explicitly; pcos/postnatal proposals replace brand-suffix tails with the educational-not-medical-advice value point.

---

## 10. Prioritised recommendations

**Fix this week (trust/legal):**
1. pricing.html: delete/rewrite the freeze FAQ to match Terms §4 (no freeze/transfer/refund/cancellation). Audit any WhatsApp/ad copy repeating the freeze promise.
2. contact.html: replace "Sunday: By appointment" with "Sunday 7:00 am – 12:00 pm" and add Mon–Sat clock times. Mirror on Google Business Profile if it carries the same error (out of scope, check).
3. Decide functional training + short-term pass + 12-week track: verify they're real offers, then document; otherwise remove/merge into strength/weight-loss descriptions. Align Terms §1 service list with services.html.
4. Publish the 15 guide FAQ Q&As in visible body text (or remove FAQPage schema); soften/evidence the "results in 2–3 weeks" schema claim if kept.

**Next (depth + E-E-A-T evidence):**
5. services.html → 800+ words: per-programme who/what-to-expect/batch/format, 2–3 FAQs each, studio photos, entity fact block (hours/rating/address).
6. Expand each guide toward genuine topical coverage; add named author + credentials + reviewer (esp. physio for postnatal, qualified reviewer for PCOS), sources/citations, and correct read-times. Add coach/team page or bios — biggest single E-E-A-T lever after the freeze fix.
7. about.html: add founder/team story, named coaches with credentials, real studio photos (currently zero images off-home), and a citable entity paragraph like home's.
8. Normalise "89+ women" (meta) to "89 Google reviews" everywhere; add rating/hours trust lines to services/pricing/contact metas per CSV.

**Editorial hygiene:**
9. Home: de-duplicate one of AEO/FAQ/entity layers; retire or reframe the self-authored QAPage "best gym" claim.
10. Verify-or-qualify operational claims (cleaned daily, small batches, drive times, parking); remove schema `priceRange ₹₹` or align with quoted-pricing policy (with technical pass); align guide Article `dateModified` with byline dates; apply the 9 metadata rows in the Fix Kit CSV.

---

## Appendix — key evidence quotes
- Pricing freeze: *"Can I pause my membership? Yes — memberships include a freeze option for travel, illness or life getting in the way. Tell us in advance and we'll adjust the end date."* (pricing.html FAQ)
- Terms §4: *"we do not offer membership freezes, membership transfers, refunds, or cancellations… No freeze: membership time cannot be paused, suspended or frozen."* (terms.html)
- Contact hours: *"Monday – Saturday: Morning & evening batches · Sunday: By appointment"* (contact.html) vs home *"Sunday 7:00 am – 12:00 pm"* ×4 + openingHoursSpecification 07:00–12:00.
- Home entity block (positive example): *"ZEVA Women's Fitness & Wellness Studio is a 100% women-only gym in Indore, located on the first floor above the Zepto store at Plot No. 796, Khatiwala Tank, Scheme No. 44, Indore 452014… Open Monday–Saturday 6 am–9 pm and Sunday 7 am–12 pm… rated 5.0 out of 5 from 89 Google reviews…"*
- Guide bylines: *"Written by the ZEVA coaching & physio team, Indore · Last updated 5 Dec 2026"* (all 4 guides; no named author).
- Pilates sweep: 0 occurrences in raw HTML of all 12 pages.
