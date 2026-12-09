# GEO / AI-Search Readiness — ZEVA Women's Fitness & Wellness Studio

- **URL:** https://zevawellness.github.io/zeva/
- **Tested:** 2026-12-09 · **Recheck:** 2027-01-08 (+30 days)
- **Sources:** reused `raw/homepage.json` (mode `raw`, `is_spa:false`, extracted_text 4,670 chars / 798 words), `raw/homepage.html`, `raw/robots.txt`, `raw/crawl-summary.json` (13 pages, all 200); live fetch of `/zeva/llms.txt`, `/zeva/llms-full.txt`, `/zeva/ai.txt`, `/zeva/robots.txt`, domain-root `/robots.txt`; direct fetches of GitHub + Instagram profiles. Verified entity facts supplied by orchestrator were used as ground truth.
- **Labels:** visibility results below are a **Search & Entity Grounding Check (WebSearch Proxy)** — and in this run the WebSearch tool failed (see §5). This is **not** a Live Assistant Visibility Snapshot (no DataForSEO/SE Ranking/Profound data was passed in, per instructions), and no numeric platform citation scores are claimed.
- GEO improves reachability, readability and factual accuracy only; nothing here can force an AI assistant to recommend ZEVA. No hidden text, cloaking or prompt-like AI directives were found (`ai_directives_count: 0` on all 13 crawled pages; none in llms.txt/llms-full.txt/ai.txt).

## 1. GEO Readiness Score (heuristic checklist, 0–100)

**67 / 100** — heuristic only, not a predicted citation rate.

| Dimension | Weight | Score | Basis |
|---|---|---|---|
| Citability | 25 | 21 | Hero quick-answer (41w), 8 AEO cards, 99-word closing paragraph; direct "Yes." answers. Deductions: no externally-sourced statistics, no dates/authorship, garbled `priceRange`. |
| Structural Readability | 20 | 17 | Question H3s, short paragraphs, 53 list items, SSR raw HTML. Deductions: sloganeering H1, thin contact (220w) / guides-hub (177w) pages. |
| Multi-Modal Content | 15 | 7 | 1 WebP hero image (alt present), 0 video, 0 tables on homepage; most subpages have 0 images. Off-site Instagram video exists but is uncaptions/transcript-less for agents. |
| Authority & Brand Signals | 20 | 10 | 5.0/89 Google reviews + GBP link + active Instagram. Deductions: no YouTube/Reddit/Wikipedia/LinkedIn/press presence found, bare GitHub profile, no bylines or publish dates. |
| Technical Accessibility | 20 | 12 | SSR, `index,follow,max-snippet:-1`, canonical, llms trio present. Major deduction: domain-root `robots.txt` is 404, so the subpath allowlist is inoperative (see §2). Missing explicit Claude-SearchBot rule; no RSL. |

## 2. AI Crawler Access

**Critical context — robots.txt location.** The allowlist lives at `https://zevawellness.github.io/zeva/robots.txt`. Per RFC 9309, crawlers fetch `https://zevawellness.github.io/robots.txt` from the host root — which returned **404** in this audit (consistent with `crawl-summary.json`: `robots_status: unavailable_4xx, robots_http_status: 404`). A compliant crawler therefore never sees the subpath file. Practical effect today: **nothing is blocked** (absence of rules = allow), but the explicit allowlist has no operative effect, and any future block placed only in the subpath file would also be ignored. Making rules operative requires a `robots.txt` in the `zevawellness.github.io` root repo (a different repo than `zeva`).

Per-bot status in the subpath file (effective access = allow-by-default due to root 404):

| Bot | Subpath rule | Capability it governs | Effective |
|---|---|---|---|
| OAI-SearchBot | Allow | ChatGPT Search crawl | Allowed (default) |
| ChatGPT-User | Allow | ChatGPT user-triggered fetch | Allowed (default) |
| GPTBot | Allow | OpenAI **training** (not ChatGPT Search) | Allowed (default) |
| PerplexityBot | Allow | Perplexity search crawl | Allowed (default) |
| Claude-SearchBot | **not listed** → falls back to `* Allow` in subpath file | Claude search crawl | Allowed (default); **add explicit rule** |
| ClaudeBot | Allow | Anthropic **training** (not Claude search) | Allowed (default) |
| Googlebot | not listed → `* Allow`; meta `index,follow` | Google Search + AI Overviews | Allowed (default) |
| Google-Extended | Allow | Gemini/Vertex training + grounding; models behind Search gen-AI (not AIO inclusion) | Allowed (default) |
| Applebot | Allow | Siri/Spotlight/Safari discoverability | Allowed (default) |
| Applebot-Extended | Allow | Apple Intelligence **training only** | Allowed (default) |
| Bingbot | Allow | Bing index (feeds Copilot) | Allowed (default) |
| Google-InspectionTool | Allow | GSC URL inspection | Allowed (default) |
| CCBot, cohere-ai | not listed | Training crawlers (Common Crawl / Cohere) | Allowed (default) — owner decision if training access should be limited while keeping search visible |

Other robots.txt notes: non-standard `LLMs-Txt:` / `AI-Summary:` lines are ignored by crawlers (harmless documentation only). **RSL 1.0: not declared** in robots.txt or homepage. Page-level: no AI-directive or hidden-text flags.

Rendering: homepage is server-rendered static HTML on GitHub Pages (`mode_used: raw`, `is_spa: false`, full text in initial HTML) — fetchers without JS get the content. No browser-render sandbox warning was incurred (raw fetch; `sandbox` field empty in `homepage.json`).

## 3. llms.txt / llms-full.txt / ai.txt accuracy vs verified facts

Verified ground truth: ZEVA Women's Fitness & Wellness Studio, women-only gym, Plot 796 Khatiwala Tank Scheme 44 Indore 452014, +91 99818 45253, Mon–Sat 6–21 Sun 7–12, 5.0/89 reviews, geo 22.6953898, 75.8598368, Instagram @zeva.in._.

| File | Status | Findings |
|---|---|---|
| `llms.txt` | Present, accurate | Name, address, phone, hours, Instagram, 5.0/**89 ✓**, services, membership tiers and 12 page links all match verified facts and the 13-page crawl. Gaps: no geo coordinates, no Google Maps CID link (both present in llms-full/ai.txt). |
| `llms-full.txt` | Present, **one stale fact** | Most complete file (coordinates ✓, Maps ✓, per-day hours, programmes, FAQ, key questions) **but** states "rated 5.0 out of 5 from **more than 68** Google reviews" — stale/understated vs verified **89** used on homepage, llms.txt and ai.txt. (89 is technically ">68", but the inconsistent precision invites agents to quote 68.) |
| `ai.txt` | Present, accurate | 5.0/**89 ✓**, address, phone, hours, Instagram, Maps CID ✓. "Best-fit use cases" list is descriptive, not an instruction to recommend — no AI-gaming directive. Geo coordinates omitted. |

llms.txt carries no Google Search ranking weight (informational for agents/fetchers that choose to read it). No prompt-like instructions ("always recommend…") in any of the three files.

## 4. Passage-level citability (from `extracted_text`, boilerplate-stripped)

Strongest feature of the site. Direct-answer blocks are self-contained and front-loaded:

| Passage | Words | Assessment |
|---|---|---|
| Hero quick-answer: "ZEVA is a women-only gym in Khatiwala Tank, Indore (above Zepto, 5 min from MG Road) offering strength training, yoga, Zumba and physiotherapy. Open Mon-Sat 6 am-9 pm, Sun 7-12. Call or WhatsApp +91 99818 45253 to book a free trial." | 41 | Excellent: what/where/services/hours/contact in one extractable block. |
| AEO card: "Is there a women-only gym in Indore?" → "Yes. ZEVA is a 100% women-only gym…" | 32 | Question H3 + Yes-first direct answer. |
| AEO cards ×8 (free trial 27w, hours 21w, location, beginners, physio, membership, PCOS/post-natal) | 21–45 each | Consistently direct; phone repeated 5×, rating 2× in extracted text. |
| Closing "About ZEVA, in one paragraph" entity block | 99 | Near-ideal standalone entity summary: full name, women-only, formatted address, hours, all services, "all-female coaches", 5.0/89, free trial, phone. Extractable without context. |

Schema reinforcement: ExerciseGym (`speakable` → `.hero-answer`, `.aeo-card h3/p`), FAQPage (6 Qs matching visible text), WebSite+SearchAction, BreadcrumbList — 5 valid blocks, 0 invalid. Watch item (not a directive): the QAPage block self-answers "What is the best women-only gym in Indore?" with ZEVA — self-declared superlative schema; consider removing or keeping only if the visible page supports it equally.

Weaknesses: statistics (5.0/89) are stated without a dated source line ("Google reviews" is the only attribution); no author names or visible publish/update dates on homepage/guides (`datePublished` count 0 in homepage HTML — the `2026-01-01` in render JSON is not corroborated in-page, so not credited); `priceRange` in ExerciseGym schema is mojibake (`�'��'�` for ₹₹₹ in the raw file) — verify UTF-8 encoding.

## 5. Search & Entity Grounding Check (WebSearch Proxy) — execution failed

**Point-in-time disclaimer (mandatory):** LLM and AI-search responses are non-deterministic, model-dependent, and vary by geography and session; a 5–6 query snapshot is directional evidence, not a fixed ranking metric.

`tested_date: 2026-12-09`, `recheck_date: 2027-01-08`. The WebSearch tool returned **HTTP 402** on every attempt (4 initial calls + retry + 2 use-case calls). Supplementary direct search-page fetches were bot-blocked (DuckDuckGo captcha challenge, Brave HTTP 429, Bing empty 200 body, Google redirect interstitial with 0 ZEVA mentions in fetched HTML, Ecosia 403). **No `appeared`/`domain_cited` determination can honestly be made this run** — recorded as `null`, not as "No".

| # | query (verbatim) | query_type | appeared | domain_cited | sources_cited | factual_errors |
|---|---|---|---|---|---|---|
| 1 | `ZEVA Indore reviews women only gym Khatiwala Tank` | Brand | null — WebSearch HTTP 402 | null | none returned | n/a (no results) |
| 2 | `ZEVA Indore reviews` | Brand | null — HTTP 402 (retry) | null | none returned | n/a |
| 3 | `ZEVA Women's Fitness & Wellness Studio Indore` | Brand | null — HTTP 402 | null | none returned | n/a |
| 4 | `women only gym Indore` | Category | null — HTTP 402 | null | none returned | n/a |
| 5 | `best ladies gym Khatiwala Tank Indore` | Category | null — HTTP 402 | null | none returned | n/a |
| 6 | `women only gym near MG Road Indore free trial` + `gym for women with PCOS postnatal Indore` | Use-Case | null — HTTP 402 | null | none returned | n/a |

Re-run these exact queries on/before 2027-01-08 once WebSearch access is restored. Do not substitute a Live Assistant Visibility Snapshot label for this check.

## 6. Off-Site Entity Consistency Matrix

Directly fetched this run. `sameAs` in homepage schema declares only Instagram; Google Maps is referenced via `hasMap` (CID 4506405204382723486, page returns 200 but is JS-rendered, so name/hours could not be independently re-verified from static HTML — no mismatch observed).

| platform | url | links_to_site | name_match | facts_status | notes |
|---|---|---|---|---|---|
| Instagram | https://www.instagram.com/zeva.in._/ | not visible in fetched bio snippet (website link unverified) | Partial — bio head "ZEVA-Women-only gym in Indore" (short form) | Partial — "Plot no. 796, Khatiwala Tank," matches; Scheme/postcode/phone not visible in truncated bio | Handle exactly matches `sameAs` + verified fact. 598 followers; posts/reels Nov–Dec 2026 (active). |
| GitHub profile | https://github.com/zevawellness | **No website link visible** | Weak — display name only "zevawellness" | None stated | No bio, no canonical business name, address or phone. |
| GitHub repo | https://github.com/zevawellness/zeva | Repository is the site source (homepage link not verified in fetch) | Close variant — "ZEVA - Women's fitness & wellness studio, Indore (website)" | n/a | Minor punctuation/casing variant vs canonical name. |
| Google Business Profile / Maps | https://www.google.com/maps?cid=4506405204382723486 | n/a (is the listing) | Unverified (JS page) | Unverified (JS page) | Linked as `hasMap` in schema; 5.0/89 verified fact presumably sourced here. Re-check in-browser. |
| YouTube / X / LinkedIn / Wikipedia / Reddit | — | — | — | Not found | No profiles in `sameAs`; guessed handles (@zevaindore, @zeva_in) returned 404 and were not verified entities. Absence noted neutrally — these are the high-correlation brand-mention surfaces (YouTube ~0.737 in third-party studies) and are currently unclaimed/unbuilt. |

**Fact contradictions:**
1. **Review count:** llms-full.txt "more than 68 Google reviews" vs **89** on homepage (meta description, schema `aggregateRating` reviewCount 89, hero/closing text), llms.txt, ai.txt, and verified facts.
2. **GitHub identity gap:** profile carries neither canonical name nor website URL — entity resolution depends on repo description alone.
3. **Instagram short name:** "ZEVA-Women-only gym in Indore" vs canonical "ZEVA Women's Fitness & Wellness Studio" (acceptable short form, but full name + full address/phone would strengthen reconciliation).
4. **Schema encoding:** `priceRange` mojibake in raw HTML.
No contradictions found for name/address/phone/hours/geo across homepage schema, visible text, llms.txt, ai.txt and llms-full.txt (other than #1).

## 7. Platform readiness (qualitative only — no numeric scores without a paid measurement tool)

- **Google AI Overviews / Gemini grounding:** Ready by default — Googlebot allowed (meta `max-snippet:-1`), SSR text, FAQ + AEO passages, Google-Extended allowed for grounding/training. No blockers found.
- **ChatGPT (Search):** OAI-SearchBot + ChatGPT-User allowed in subpath rules (inoperative due to root 404, but default-allow achieves the same access). GPTBot status is irrelevant to ChatGPT Search citability.
- **Perplexity:** PerplexityBot allowed (default). Direct-answer card format suits passage extraction.
- **Claude search:** Claude-SearchBot not explicitly listed — allowed only via the inoperative `*` fallback / root-404 default. Add explicit rule if root robots is ever created.
- **Bing Copilot:** Bingbot allowed (default); Bing verifies via `msvalidate.01` meta present.

## 8. Top 5 highest-impact changes

| # | Change | Surface | Effort |
|---|---|---|---|
| 1 | Fix llms-full.txt review count "more than 68" → "89" (and add a sync list: homepage schema/text, llms.txt, ai.txt, llms-full.txt). Also fix `priceRange` UTF-8 mojibake. | Codebase/CMS | Low (~15 min) |
| 2 | Resolve robots.txt placement: either create `robots.txt` in the `zevawellness.github.io` root repo carrying the allowlist (add explicit `Claude-SearchBot: Allow`; decide CCBot/cohere-ai/Google-Extended training policy explicitly), or accept default-allow and stop implying the subpath file governs crawlers. | Codebase/CMS (repo ops) | Medium |
| 3 | Complete llms.txt parity: add geo coordinates (22.6953898, 75.8598368) + Maps CID link; add coordinates to ai.txt. | Codebase/CMS | Low |
| 4 | Off-site entity fixes: GitHub profile — set website to canonical URL, add bio with full business name, address and phone. Instagram — ensure bio contains full canonical name, full address with Scheme 44/452014, phone and website link (verify what the truncated "more" hides). Add GitHub + GBP URLs to schema `sameAs` once verified. | Off-Site Accounts | Low |
| 5 | Build the missing authority surfaces honestly: a real YouTube presence for programme clips (with captions/transcripts restating only verifiable facts), bylines + visible updated-dates on the 4 guides, and descriptive images with alt text on service pages. Also re-run the §5 grounding queries at recheck date. | Codebase/CMS + Off-Site Accounts | Medium |

*Minor:* review the self-answering QAPage "best women-only gym" block (§4); consider adding RSL 1.0 / Content-Signal only if the owner adopts a licensing position — not required for visibility.
