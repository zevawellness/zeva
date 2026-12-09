# ZEVA — Schema / Structured Data Audit (FINAL)

Site: https://zevawellness.github.io/zeva/ — 12 unique pages (13 crawled URLs incl. `/index.html` duplicate of `/`, same 5 blocks, canonical `/`)
Method: reused `raw/` corpus (`homepage.json`, `schema-*.json` + `schema-*.jsonld.json` for all 12 pages via `render_page.py --mode never`, `crawl-summary.json`). All 19 detected blocks parse as valid JSON. No browser-sandbox warning (raw mode).

## Detection inventory
| Page | Blocks | Types |
|---|---|---|
| `/` home | 5 | ExerciseGym `#gym`, FAQPage (6Q, visible), QAPage, WebSite+SearchAction, BreadcrumbList (4, no visible trail) |
| `about.html` | 0 | — none |
| `contact.html` | 0 | — none |
| `services.html` | 0 | — none (8 service sections, anchors #strength #yoga #zumba #physio #personal #weightloss #functional #cardio all present) |
| `pricing.html` | 0 | — none (visible FAQ ×5, no schema) |
| `guides.html` | 2 | Article (hub mis-typed), BreadcrumbList (2, matches visible) |
| `guide-first-gym.html` | 3 | Article, BreadcrumbList ✓ visible, FAQPage (4Q, **not visible**) |
| `guide-pcos-training.html` | 3 | Article, BreadcrumbList ✓ visible, FAQPage (4Q, **not visible**) |
| `guide-postnatal.html` | 3 | Article, BreadcrumbList ✓ visible, FAQPage (4Q, **not visible**; 1 answer-start coincidentally in text) |
| `guide-women-only-gym.html` | 3 | Article, BreadcrumbList ✓ visible, FAQPage (3Q, **not visible**) |
| `privacy.html` | 0 | — none |
| `terms.html` | 0 | — none |

## 🔴 Critical
None that break parsing. (All blocks are valid JSON with `https://schema.org`; no deprecated HowTo/SpecialAnnouncement/CourseInfo types present.)

## 🟠 High
1. **Guide FAQPages invisible on all 4 guides** — Every Question/Answer in the 4 guide FAQPage blocks is absent from visible page text (verified against stripped HTML). Structured data must match visible content; this risks manual-action/spam-policy discounting. Google also retired FAQ rich results for all sites 2026-05-07, so there is no SERP upside. **Fix: delete the FAQPage block from all 4 guides** (fixes 03–06 exclude it). Only re-add if a visible FAQ section is published with verbatim Q&A — and even then expect no Google SERP feature (Info).
2. **Homepage BreadcrumbList is fictitious** — Home > Programmes > Membership > Contact, with **no visible breadcrumb** on `/` and no hierarchical relationship to the homepage (sibling nav pages). Google requires breadcrumbs to reflect visible page hierarchy. **Fix: remove from homepage** (01-homepage-graph drops it).
3. **Broken @id graph on all 5 Article pages** — `guides.html` + 4 guides each embed duplicate `Organization` author/publisher and a duplicate `ExerciseGym` `about` node **without `@id`**, disconnected from the canonical `https://zevawellness.github.io/zeva/#gym`. Five orphan gym/author entities fragment the knowledge graph. **Fix: replace with `{"@id": ".../#gym"}`** everywhere (fixes 02–06); same for QAPage answer author on home (removed with QAPage).
4. **Homepage QAPage is self-promotional and invisible** — "What is the best women-only gym in Indore?" / acceptedAnswer naming ZEVA is not visible verbatim on the page and is not a genuine user Q&A. QAPage is for real Q&A pages; this should be an FAQ/AEO card (already present visibly), not QAPage. **Fix: remove QAPage block** (01).
5. **WebSite SearchAction has no search backend** — `target: …/?q={search_term_string}` on a static GitHub Pages site with no search handler (the only form is the WhatsApp lead form). False Sitelinks Searchbox signal. **Fix: remove `potentialAction`** (01 keeps WebSite with only publisher `#gym`, now with explicit `#website` @id).

## 🟡 Medium
6. **Guides hub mis-typed as Article** — `guides.html` is a listing/collection page, not an article. **Fix: CollectionPage + ItemList of the 4 guides** (02). The 4 individual guides correctly have Article (fix: align `headline` to visible H1 — schema headlines currently use OG-title phrasing ≠ H1; set `dateModified` to visible "Last updated 5 Dec 2026" = `2026-12-05`, currently `2026-12-03`; add `inLanguage: en-IN`, `isPartOf #website`).
7. **Missing schema on 6 pages (opportunity)** — about/contact/services/pricing/privacy/terms have **zero** blocks. No WebPage, no link to `#gym`, no Service catalog on services, no ContactPage on contact. Fixes 07–12 add WebPage/AboutPage/ContactPage + `about/publisher/mainEntity → #gym`. ⚠️ Their BreadcrumbLists require adding a **visible** `<nav class="crumbs">` first (see Deployment) — do not paste those blocks until visible crumbs exist (guides pages already have them and pass).
8. **OfferCatalog incomplete & price-less** — Homepage catalog lists 6 offers; site visibly offers 8 programmes (weight loss, functional, cardio omitted) and none carry `price`/`priceCurrency`/`availability`/`url`. Price-less Service offers are structurally tolerable but ineligible for Product rich results; do **not** invent prices (pricing page deliberately hides rates). **Fix (01/07):** 8 offers with verified `services.html#…` anchor URLs + `provider → #gym`, still price-less pending TO CONFIRM prices.
9. **Person author validity — none exists, correctly so** — No `Person` anywhere; authors are `Organization`. That is valid but weak E-E-A-T for PCOS/post-natal YMYL guides whose byline says "ZEVA coaching & physio team". Do **not** invent a named coach/credentials — see TO CONFIRM. Fixes reference `#gym` as author/publisher until a verified named Person (with `jobTitle`, sameAs) is supplied.
10. **Speakable on wrong node** — Selectors all **exist** (`.hero-answer`, `.aeo-card h3`, `.aeo-card p` — verified in HTML ✓) but `SpeakableSpecification` sits on ExerciseGym. **Fix (01):** move to the new WebPage `#webpage` node.

## ℹ️ Info / Passes
- **ExerciseGym core PASSES** Google LocalBusiness requirements: name, address, geo 22.6953898,75.8598368, telephone, openingHours Mon–Sat 06:00–21:00 + Sun 07:00–12:00, `hasMap` cid 4506405204382723486, `aggregateRating` 5.0/89 (matches visible "Rated 5.0 · 89 reviews"), `sameAs` Instagram. Retained verbatim in 01.
- **Homepage FAQPage PASSES visibility** (all 6 Q&A visible in `<details>`), one minor text drift (Q5 schema adds "near MG Road. Call…" vs visible shorter text/link). Retained in 01 as **Info**: no Google SERP benefit since 2026-05-07; any AI/GEO benefit unconfirmed.
- **Guide BreadcrumbLists PASS** — schema names/order/URLs match visible `Home / Guides / …` trails exactly on hub + 4 guides. Retained in 02–06.
- **priceRange `₹₹` encoding — NOT a bug on the wire.** Byte check of `raw/homepage.html`: `22 70 72 69 63 65 52 61 6E 67 65 … 22 E2 82 B9 E2 82 B9 22` = correct UTF-8 `₹₹` (U+20B9 ×2); page declares `<meta charset=utf-8>`. `homepage.json` shows `\u20b9\u20b9` (fetcher JSON escaping). The complaint is cp1252 mojibake in downstream tooling (e.g. PowerShell `Get-Content` without `-Encoding utf8`), not the served file. **However `priceRange` (and `paymentAccepted`, `currenciesAccepted`) are omitted from fix 01** because they are outside the orchestrator-verified fact set and pricing is hidden on pricing.html — treat as TO CONFIRM, re-add only if business confirms.

## TO CONFIRM (omitted from all .jsonld fixes — re-add only with verified data)
- `priceRange ₹₹`, `paymentAccepted`, `currenciesAccepted` (live on homepage, not in verified set)
- Membership/programme **prices, priceCurrency, availability** for any priced Offer (pricing page: "Ask for current rates on WhatsApp")
- Named **Person** author(s)/coaches/physio with real `name`, `jobTitle`, credentials, sameAs (for PCOS/post-natal E-E-A-T)
- Proper **publisher logo** (current: `favicon.svg` used as logo — small icon; confirm a ≥112×112 raster logo URL + dimensions before claiming ImageObject logo)
- `founder`, `employee`, `contactPoint` beyond verified phone, `email`
- Whether FAQPage is kept purely for unconfirmed AI-answer benefit (no Google SERP feature)

## Fix files (all parse valid JSON; verified facts only)
| File | Page(s) | Action |
|---|---|---|
| `fixes/01-homepage-graph.jsonld` | `/` | **Replace all 5 homepage blocks** with one `@graph`: ExerciseGym `#gym` (verified core + 8-offer catalog w/ URLs), WebSite `#website` (no SearchAction), WebPage `#webpage` (speakable moved here), FAQPage `#faq` (Info-keep). Drops QAPage, BreadcrumbList, SearchAction, priceRange/payment. |
| `fixes/02-guides-hub-collectionpage.jsonld` | `guides.html` | Replace Article with CollectionPage + ItemList(4); keep matching BreadcrumbList. |
| `fixes/03…06-guide-*-article.jsonld` | 4 guides | Replace Article+FAQPage with Article (`@id #article`, H1 headline, `dateModified 2026-12-05`, author/publisher/about → `#gym`) + BreadcrumbList. **Delete FAQPage.** |
| `fixes/07-services-webpage-services.jsonld` | `services.html` | Add WebPage + ItemList of 8 Services (`provider → #gym`, anchor URLs) + BreadcrumbList*. |
| `fixes/08-pricing-webpage-offers.jsonld` | `pricing.html` | Add WebPage + price-less OfferCatalog (free trial, personal training, 1/3/6/12-mo membership) + BreadcrumbList*. No invented prices; no FAQ schema. |
| `fixes/09-contact-contactpage.jsonld` | `contact.html` | Add ContactPage + ContactPoint (verified phone only) + BreadcrumbList*. |
| `fixes/10-about-webpage.jsonld` | `about.html` | Add AboutPage (`mainEntity → #gym`) + BreadcrumbList*. |
| `fixes/11-privacy-webpage.jsonld` | `privacy.html` | Add WebPage + BreadcrumbList*. |
| `fixes/12-terms-webpage.jsonld` | `terms.html` | Add WebPage + BreadcrumbList*. |

\* **Deployment order for 07–12:** first add a *visible* breadcrumb matching the schema, e.g. `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="services.html" aria-current="page">Programmes</a></nav>` (adapt labels per page), then paste the JSON-LD. Without visible crumbs, omit the BreadcrumbList node only.
Also: paste `01` as the *sole* homepage JSON-LD (remove the old 5 blocks) to avoid duplicate/conflicting entities; likewise replace (don't append) on guides pages.
