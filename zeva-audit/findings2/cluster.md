# ZEVA — Keyword / Cluster Delta Re-Audit (Round 2, Audit Mode)

Site: https://zevawellness.github.io/zeva/ (women-only gym, Khatiwala Tank, Indore)
Round 1 baseline: `findings/cluster.md|.json` (20 keyword opportunities, 9 gaps G1–G9).
Mode: Audit Mode, bounded delta. Zero-paid-tool fallback. All numeric search metrics are `null` unless a named measured tool supplied them — none did.

## 0. Method, sources, and limits (read first)

- **Local corpus (primary, round 2):** working-tree HTML audited directly — `index, about, services, pricing, contact, guides, free-trial, khatiwala-tank, pcos-programme, post-natal-programme, guide-first-gym, guide-pcos-training, guide-postnatal, guide-women-only-gym, sitemap.xml`. `findings2/raw/` exists but is partial (7 pages, no `crawl-summary.json`), so it was **not** treated as the corpus; local files are authoritative for what was built.
  - Word counts below are recomputed locally from `<main>` only (scripts/styles/header/footer stripped). They differ slightly from round-1 crawl counts by counting method; direction is what matters.
  - Inlink counts below classify links by region (main-content vs header/nav vs footer) — boilerplate links are reported separately from in-content links, because the ≥3 in-content-inlink floor from round 1 was about contextual links.
- **Searches this round: 7 attempts, 0 usable SERPs.** 1 WebSearch call failed HTTP 402 (same as round 1). 6 DuckDuckGo-Lite SERP fetches (core, fees/trial, PCOS, post-natal, Khatiwala, Zumba/strength) all returned a bot-challenge page. **No new SERP evidence this round.** SERP-feature and difficulty/opportunity judgements below are explicitly **carried forward from round 1** and labelled as such — they were not re-verified. No live Google PAA boxes observed; all questions remain question-mining fallback (`source_type: inferred_question`).
- **Competitor spot-check (fetches, not searches):** Radhe Fitness pricing page and Tathhastu Fitness homepage re-fetched live this round; their published prices below are theirs at fetch time. PowerUp was not re-fetched (round-1 data, labelled).
- **Numeric metrics:** `search_volume`, `difficulty_score`, `current_position`, `current_ranking` are `null` for every keyword. Nothing was measured by GSC/DataForSEO/Ahrefs this round.

## 1. Delta scoreboard vs the 20 round-1 opportunities

Status key: **Closed (landing)** = a dedicated page now exists for the intent (ranking unmeasured, not claimed) · **Partial** = improvement but material gap remains · **Open** = essentially unchanged.

| # | Keyword (round 1) | Round-2 status | What changed / what remains |
|---|---|---|---|
| 1 | women-only gym in Indore | Partial | Home remains sole category pillar (title now “…\| ₹500 Trial · Khatiwala Tank”). Cluster support added around it (Khatiwala + trial pages), but no re-measured SERP evidence. Keep Home as the one pillar; do not let the new pages bid for this head term. |
| 2 | ladies gym Indore | Open (monitor) | Unchanged synonym handling on Home. No new page (correct — creating one would cannibalise #1). |
| 3 | ladies gym near me / gym for women near me | **Closed (landing)** | `khatiwala-tank.html` is now the hyperlocal landing (address, parking, “above Zepto, 5 min MG Road”, areas + drive times). Caveat: `contact.html` main content still does not link to it (footer only). |
| 4 | women-only gym Khatiwala Tank | **Closed (landing)** | Dedicated page with exact title/H1, map, parking, FAQ schema. Defect on the page itself: hours table says “Sunday 7:00 am – 12:00 pm” while its own FAQ/schema say “Sunday closed” (see §4). Fix before promoting. |
| 5 | ladies gym fees / membership cost Indore | **Open — still P0** | **No membership or PT prices published.** Owner’s chosen messaging is now consistent around the ₹500 trial (see §5), and Pricing transparently states term structure (1/3/6/12 months, no freeze/transfer/refund, no joining fee, “nothing here is priced until we quote you” + an FAQ explaining why). That closes the *terms* transparency gap, **not** the *price* gap: fee intent is still answered by Radhe (Basic ₹1,500/mo re-verified), Tathhastu (₹3,000/mo re-verified) and fee-guide pages. OfferCatalog schema correctly carries no prices — do not invent any. |
| 6 | free trial women gym Indore | **Closed (landing), funnel Partial** | `free-trial.html` built: slot picker (date + Morning 6–10 / Midday 10–12 / Evening 4–7 / Late 7–9), WhatsApp booking form, trial FAQ schema, nav CTA on every page, footer link. Two defects: (a) residual “free” copy contradicts the ₹500 price (pricing card literally shows “Free”; free-trial FAQ asks “Is the trial really free?” and answers “Yes… ₹500”; step 3 headed “Come train, free”; guides say “free assessment/first session”; PCOS CTA “— free”) — §5; (b) most in-content trial CTAs still point to `contact.html`, not `free-trial.html` (pricing cards/band, services band, guides band, every guide’s prose + band CTAs). Also one empty `<option>` in the slot `<select>`. |
| 7 | Zumba classes for women Indore | Open | Still a Services anchor (`#zumba`, ~45-min copy). No spoke, no batch/fees answer. |
| 8 | strength training for women Indore | Open | Still anchor `#strength`. New PCOS programme covers strength-for-PCOS niche only; the generic beginner-strength spoke round 1 recommended does not exist. |
| 9 | personal training for women Indore | Open | Still `#personal` + Pricing “On request” with no price logic and no named coaches. |
| 10 | yoga classes for women Indore | Open (correctly held) | Anchor only. No timetable/instructor proof added. |
| 11 | physiotherapy for women Indore | Partial | No dedicated physio spoke, but the two new programme pages are physio-adjacent commercial landings (post-natal physio-led; PCOS “physio on the same floor”) linked from Services `#physio`. Still no physio landing with named clinician, credentials, conditions treated. |
| 12 | how to choose a women-only gym (checklist) | Open (depth/links) | Guide still thin: 441w main (round 1: 396w), now labelled “3 min read”. Still exactly **1 in-content inlink** (guides hub). |
| 13 | first month at the gym for women | Open (depth/links) | 519w main (was 482w), “4 min read” label added. Still **1 in-content inlink** (hub only); Home beginners content does not link to it in-content. |
| 14 | PCOS workout / strength training with PCOS | **Closed (landing), linkage Partial** | Now a deliberate split: informational guide (460w, “3 min read”, disclaimer, week template) + NEW commercial `pcos-programme.html` (303w main, assessment→strength→weeks 1–4, disclaimer, trial CTA). Local-variant targeting is correct; national head term still not chased. Linkage defect: programme → guide yes (×2), **guide → programme no** (guide CTAs go to contact/free-assessment); programme has only **1 inlink total** (Services `#physio` row; not in footer/nav/Home). |
| 15 | postnatal exercise / return after pregnancy | **Closed (landing), linkage Partial** | Same split: guide (408w, thinnest, “3 min read”) + NEW `post-natal-programme.html` (313w main, doctor-clearance + physio assessment framing, red-flag note). Same linkage defect as #14: guide does not link to programme; programme has only **1 inlink total** (Services). Programme → guide and → `free-trial.html` in-content: yes. |
| 16 | best women-only gym in Indore | Partial | Unchanged Home QAPage strategy; trial/Khatiwala pages now carry the “5.0 · 89 reviews” proof line with a reviews link. Still self-claim-dependent; needs real review quotes (§3, G8 carried). |
| 17 | gym near Nipania / Tilak Nagar / Bhanwarkua / MG Road | **Closed (as sections)** | Correct shape retained and improved: the single Khatiwala page enumerates Nipania, Tilak Nagar, Bhanwarkua, East Indore, Vijay Nagar (~10 min), Palasia (~12 min). No per-area doorway pages created — keep it that way; revisit only with GSC query data. |
| 18 | ladies gym timings Indore | Partial — new defect | Trial slot picker now publishes batch windows (Mon–Sat), which helps. But hours are now **contradictory site-wide**: Home + Khatiwala hours *tables* say Sunday 7:00 am–12:00 pm, while Home/Khatiwala/free-trial FAQ+schema say “Sunday closed” (Khatiwala lede even says “Sunday mornings”). One true Sunday must be chosen everywhere before this query can be answered cleanly. |
| 19 | weight loss programme for women Indore | Open | Still Services anchor `#weightloss` (12-week track copy). No expansion, no results proof added. |
| 20 | ZEVA Indore (brand) | Open (protect) | Navigational; excluded from clustering. Unchanged. |

**Tally:** Closed-as-landing 3 (#3/17 counted as one locality build, #4, #6) + 2 split landings (#14, #15) · Partial 4 (#1, #11, #16, #18) · Open 11 (#2, #5, #7, #8, #9, #10, #12-depth, #13-depth, #19, #20 + terms-only progress on #5).

## 2. Keyword Opportunity Table (round 2 — 20 rows, delta-annotated)

Numeric fields are `null` throughout (no measured tool). `serp_features` = **round-1 DDG-Lite observation, not re-verified this round** (all round-2 SERP attempts failed, §0).

| # | Keyword | Cluster | Intent | Target URL (round 2) | Est. difficulty | Opportunity | Vol / Diff-score / Position | Delta status | Recommended action |
|---|---|---|---|---|---|---|---|---|---|
| 1 | women-only gym in Indore | A Core | Commercial | Home `/` | Medium-High* | High | null / null / null | Partial | Keep Home sole pillar for head term; let Khatiwala/trial pages support, not bid |
| 2 | ladies gym Indore | A Core | Commercial | Home `/` | Medium-High* | High | null / null / null | Open | Synonym on Home only; no second page |
| 3 | ladies gym near me (Indore) | D Local | Transactional | `khatiwala-tank.html` (new) | Medium-High* | High | null / null / null | **Closed (landing)** | Add in-content link from Contact main → Khatiwala page |
| 4 | women-only gym Khatiwala Tank | A Core | Commercial (hyperlocal) | `khatiwala-tank.html` (new) | Low-Medium* | High | null / null / null | **Closed (landing)** | Fix Sunday-hours contradiction on the page itself |
| 5 | ladies gym fees / membership cost Indore | A Core | Transactional | `pricing.html` | Medium* | High | null / null / null | **Open P0** | Owner decision needed: publish starting-at membership/PT amounts (real numbers only), or accept fee-intent loss. ₹500-trial-adjustable + terms transparency is not a substitute |
| 6 | free trial women gym Indore | A Core | Transactional | `free-trial.html` (new) | Low-Medium* | High | null / null / null | **Closed (landing)** | Purge “free” wording (§5); point in-content trial CTAs to `free-trial.html` not `contact.html`; remove empty slot `<option>` |
| 7 | Zumba classes for women Indore | B Programmes | Commercial | `services.html#zumba` | Medium* | Medium-High | null / null / null | Open | Spoke with batch days/times + beginner notes, or accept anchor ceiling |
| 8 | strength training for women Indore | B Programmes | Commercial | `services.html#strength` | Medium* | Medium-High | null / null / null | Open | Beginner-strength spoke linked ↔ first-gym guide (still unbuilt) |
| 9 | personal training for women Indore | B Programmes | Commercial | `services.html#personal` + `pricing.html` | Medium* | Medium | null / null / null | Open | Publish PT format/price logic; name coaches |
| 10 | yoga classes for women Indore | B Programmes | Commercial | `services.html#yoga` | Medium-High* | Medium | null / null / null | Open | Hold anchor until timetable + instructor proof exist |
| 11 | physiotherapy for women Indore | B Programmes | Commercial/Informational | `services.html#physio` → programme pages | Medium* | High | null / null / null | Partial | Dedicated physio landing still missing; new programme pages cover post-natal/PCOS physio only |
| 12 | how to choose a women-only gym Indore | C Guides | Informational→Commercial | `guide-women-only-gym.html` | Low-Medium* | High | null / null / null | Open | Expand depth; ≥3 in-content inlinks (now 1); link → trial/pricing |
| 13 | first month at the gym for women | C Guides | Informational | `guide-first-gym.html` | Medium* | Medium-High | null / null / null | Open | Expand depth; ≥3 inlinks (now 1); Home beginners section should link in-content |
| 14 | PCOS workout (Indore local variant) | C Guides + B Programme | Informational (guide) / Commercial (programme) | `guide-pcos-training.html` + `pcos-programme.html` (new) | Medium-High national* / Low-Medium local* | Medium | null / null / null | **Closed (landings)** | Add guide → programme CTA link (currently missing); give programme footer/Home inlinks; keep national head term out of scope |
| 15 | postnatal exercise return (Indore local variant) | C Guides + B Programme | Informational (guide) / Commercial (programme) | `guide-postnatal.html` + `post-natal-programme.html` (new) | Medium-High national* / Low-Medium local* | Medium | null / null / null | **Closed (landings)** | Same reciprocal-link fix as #14 |
| 16 | best women-only gym in Indore | A Core | Commercial investigation | Home `/` + choosing guide | Low-Medium* | High | null / null / null | Partial | Criteria-based QAPage (exists) + real review quotes on-page |
| 17 | gym for women near Nipania/Tilak Nagar/Bhanwarkua/MG Road | D Local | Commercial (hyperlocal) | `khatiwala-tank.html` areas section | Low* | Medium | null / null / null | **Closed (sections)** | Keep sections; no doorway pages; GBP service areas |
| 18 | ladies gym timings Indore | D Local | Informational→Transactional | Home / Contact / `free-trial.html` slots | Low-Medium* | Medium | null / null / null | Partial | Reconcile Sunday (closed vs 7–12 table) to one truth site-wide; slot windows already published |
| 19 | weight loss programme for women Indore | B Programmes | Commercial | `services.html#weightloss` | Medium* | Medium | null / null / null | Open | Expand anchor honestly; results need permission + disclaimers |
| 20 | ZEVA Indore (brand) | E Brand | Navigational | Home `/` | Low* | Protect | null / null / null | Open | Monitor only; excluded from clustering |

\* Carried-forward qualitative judgement from round-1 SERP composition. Not re-measured (round-2 searches failed, §0).

## 3. Hub ↔ spoke inlinks now (the round-1 ≥3-in-content-inlink floor)

Measured from local HTML by region. “Main” = `<main>` content links; nav/footer boilerplate listed separately.

**Guides cluster (unchanged problem):**
- Hub `guides.html`: 168w main (was 177w), 4 cards, still no audience-path/FAQ depth. Hub-spoke contact is bidirectional via cards + breadcrumbs.
- In-content inlinks per spoke: `guide-first-gym` **1** (hub), `guide-women-only-gym` **1** (hub), `guide-pcos-training` **2** (hub + pcos-programme), `guide-postnatal` **2** (hub + post-natal-programme). **Floor of ≥3 not met by any spoke.** Home main content links to **none** of the four guides (Home main outlinks = contact, khatiwala-tank, services only).
- Spoke outlinks (main): Home, Guides hub, Contact CTA only. **No spoke links in-content to Services anchors, Pricing, `free-trial.html`, or its programme page** — the round-1 mandatory matrix is still unimplemented in the guide template. Guide prose CTAs say “Book a free assessment / free first session” → `contact.html`.

**New programme spokes (Services hub):**
- `pcos-programme.html` (303w) and `post-natal-programme.html` (313w): **1 inlink each, both from the Services `#physio` row** (the “Post-natal programme · PCOS-friendly training” line). Not in footer Programmes column, not in nav, not linked from Home main, not linked from their guides. Functionally 1-inlink pages — the same orphan risk round 1 flagged for guides.
- Programme → guide: yes, ×2 each (hero ghost button + body link). Programme → Services: breadcrumb yes. Programme → trial: post-natal links `free-trial.html` in-content; PCOS programme has **no** main-content link to `free-trial.html` (WhatsApp CTA + nav boilerplate only).
- Sitemap: all 4 new pages included (priority 0.8–0.9, lastmod 2026-12-09) — a genuine round-2 hygiene improvement over round 1 (no sitemap).

**Trial / locality pages:**
- `free-trial.html` (491w): nav CTA “Book a ₹500 trial” on **every** page + footer Explore link on most pages + in-content links from only 2 pages (`khatiwala-tank`, `post-natal-programme`). Strong boilerplate distribution, weak contextual distribution.
- `khatiwala-tank.html` (470w): footer Explore site-wide + **1 in-content inlink** (Home). Contact main does not link to it. Page itself links out well: → `free-trial.html`, → Services `#strength/#zumba/#physio`.
- **Split-funnel defect:** “Book a trial” CTAs resolve to two different URLs — nav/footer → `free-trial.html`; most in-content buttons (Pricing cards + band, Services band, Guides band, all 4 guide bands/prose CTAs) → `contact.html`. One intent, two targets: standardise in-content CTAs → `free-trial.html`.

**Depth (main-content words, recomputed):** guides hub 168 · spokes 408–519 (postnatal 408, women-only 441, PCOS 460, first-gym 519) with 3–4 min read labels now on spokes · services 377 · pricing 565 · new pages: pcos-programme 303, post-natal 313, khatiwala 470, free-trial 491 · home 1,436. Everything except Home remains far below the 1,200–1,800w topical-coverage floor (floor = coverage guidance, not a ranking formula). Guides are improved cosmetically (read labels, TOCs, bylines, disclaimers) but not substantively.

## 4. PAA / Question queries (question-mining fallback — no live PAA observed either round)

`data_source` for every row: round-1 question-mining fallback (DDG-Lite SERP titles + `keyword_discover.py` + on-site FAQ), carried forward; round-2 SERPs all failed (§0), so `answered_on_site` was re-judged against current local copy only. `source_type: inferred_question` throughout.

| Question | Intent | Funnel | Answered? (R2) | Target URL | Delta note |
|---|---|---|---|---|---|
| Is there a women-only gym in Indore? | Informational | Awareness | Yes | Home | Unchanged |
| What is the best women-only gym in Indore? | Commercial investigation | Consideration | Partial | Home + choosing guide | Review proof line added on new pages; still no on-page review quotes |
| How much does a ladies gym membership cost in Indore? | Transactional | Decision | **No (membership amount)** | Pricing | Terms/no-fee/₹500-trial now transparent; amount still WhatsApp-only — P0 remains |
| Is the trial free or ₹500? Is it adjusted if I join? | Transactional | Decision | **Partial — conflicting copy** | `free-trial.html` | New dominant form of the trial question; site currently answers both “free” and “₹500” (§5) |
| Does a women gym in Indore offer a trial? | Transactional | Decision | Yes | `free-trial.html` | Dedicated landing + slot picker now exists |
| Is ZEVA really women-only? | Informational | Awareness | Yes | Home/About | Unchanged |
| What are the ladies gym timings? Sunday open? | Informational | Consideration | **Partial — contradictory** | Contact/Home | Slot windows published; Sunday closed vs Sun 7–12 table conflict must be resolved |
| Where exactly is the gym near Khatiwala Tank? Parking? | Navigational/Transactional | Decision | **Yes (improved)** | `khatiwala-tank.html` | Dedicated page: Plot 796 above Zepto, street parking, map, MG Road 5 min |
| Can women with PCOS do strength training? | Informational (health) | Awareness | Partial | PCOS guide + programme | Guide+programme split; still thin, no named clinician |
| When can I exercise after delivery/C-section? | Informational (health) | Awareness | Partial | Post-natal guide + programme | Programme adds physio-assessment pathway; guide still thinnest spoke |
| What should I expect in my first month? | Informational | Awareness | Partial | First-gym guide | 519w + 4-min label; still 1 inlink |
| Is physiotherapy available at the gym? | Commercial/Informational | Consideration | Partial (improved) | Programme pages / Services `#physio` | Physio-led programme pages exist; no standalone physio landing |
| How much is personal training? | Transactional | Decision | No | Pricing | “On request” only |
| Zumba timings & fees for women? | Commercial | Consideration | No | `services.html#zumba` | Unchanged |
| I’m a beginner — will I feel out of place? | Informational | Awareness | Yes | Home/guide | Unchanged |

## 5. Fees & trial messaging — direct answer to the brief

- **Membership prices published? No.** Pricing lists 1/3/6/12-month terms with inclusions and states “nothing here is priced until we quote you”, plus an FAQ (“Why aren’t prices listed?”) and no-freeze/no-joining-fee terms. The only number anywhere on the site is the **₹500 trial (adjusted against membership if you join)** — the owner-chosen anchor, now consistent in titles/nav/buttons.
- **But “free” copy was not purged:** Pricing trial card shows “Free” as the price; Pricing meta description says “a free first trial”; its FAQ “Is the trial really free? — Yes”; `free-trial.html` FAQ asks the same and answers “Yes. Your first session is a ₹500 trial…”; step 3 is headed “Come train, free”; guides CTA “Book a free assessment / your free first session”; PCOS programme CTA band “Talk it through first — free.” A searcher (or a PAA answer) currently gets two prices for the same session. Fix is copy-only, low effort, and should precede any fees-page work — otherwise the ₹500 anchor leaks.
- Competitor context (re-verified this round): Radhe publishes Basic ₹1,500/mo, PT ₹5,000, Premium ₹8,000 + women special hours 10am–12pm; Tathhastu publishes ₹3,000/mo, ₹7,200/3mo, ₹14,000/6mo, ₹21,000/yr, PT ₹6,000–8,000/mo with timetable, named trainers and quantified results. ZEVA’s always-women-only + physio-led positioning remains the differentiator; price silence remains its largest transactional disadvantage.

## 6. Competitor snapshot (delta)

Selection method unchanged from round 1 (businesses in DDG-Lite category top results, verified live). Round-2 re-verification: Radhe + Tathhastu re-fetched; PowerUp carried from round 1 (not re-fetched).

| Dimension | ZEVA (R2) | Radhe Fitness | Tathhastu Fitness | PowerUp (R1 data) |
|---|---|---|---|---|
| Women positioning | 100% women-only, all hours (unchanged, strongest) | Mixed + women special hours 10am–12pm | Women-owned mixed, ladies hours, female yoga/Zumba instructors | Mixed; no women-only positioning |
| Pricing clarity | **Only ₹500 trial published; membership/PT amounts withheld** (terms transparent) | Published ₹1,500–8,000 (re-verified R2) | Published ₹3,000/mo…₹21,000/yr, PT ₹6–8k/mo (re-verified R2) | Pricing page exists; guides defer fees |
| Content depth | Wider cluster (4 new landings, sitemap) but every page 168–565w main except Home | Thin pages | Deep single page: timetable, results, reviews, gallery | Blog-led long-form (local benchmark) |
| Proof/E-E-A-T | Generic “coaching & physio team” bylines; 5.0★/89 claim; **still no named coaches/physio** | Certifications claimed | Named certified trainers, member results, 4.8★/44 | Trainer/gallery pages |
| Local discovery | Khatiwala landing + footer/nav distribution added; ranking unmeasured | Directory-listed | Own site ranks for PT/women-owned intent | Blog ranks Zumba/fees intent |

## 7. Content Gap Matrix (round 2, prioritised)

| # | Topic | Gap type | Funnel | Why it matters | Recommended format | Priority | Effort |
|---|---|---|---|---|---|---|---|
| G1 | Membership & PT amounts still unpublished (owner chose ₹500-trial messaging only) | Transactional information | Decision | Fee intent still fully answered by Radhe/Tathhastu/fee-guides; terms transparency does not answer “how much” | Publish starting-at amounts with real numbers, or explicitly accept the loss; keep OfferCatalog price-free until then | **P0** | Low (once decided) |
| G2 | “Free” vs “₹500 trial” contradiction site-wide (§5) | Messaging consistency | Decision | Two prices for one session undermines the chosen ₹500-adjustable anchor and any trial-query answer | Sweep: pricing card/meta/FAQ, free-trial FAQ+step 3, guide CTAs, PCOS CTA band → single “₹500, adjusted if you join” wording | **P0** | Low |
| G3 | Programme pages have 1 inlink each; guides→programme links missing; guide spokes still ≤2 inlinks | Internal linking | Awareness→Decision | New landings are functionally orphaned; guide readers never reach the commercial programme page; round-1 ≥3 floor unmet everywhere | Add guide→programme CTAs, programme links in footer Programmes column + Home main cards, sibling-spoke links; target ≥3 in-content inlinks/spoke | **P0** | Low-Medium |
| G4 | Split trial funnel: in-content CTAs → `contact.html`, nav/footer → `free-trial.html` | Funnel architecture | Decision | One intent, two URLs; slot-picker landing bypassed by most contextual CTAs | Standardise trial CTAs → `free-trial.html` (keep contact for general/pricing enquiries); remove empty slot `<option>` | P1 | Low |
| G5 | Sunday hours contradiction (closed vs Sun 7am–12pm tables on Home + Khatiwala) | Information accuracy | Consideration | Timings query (#18) and local trust; schema/FAQ/table disagree on same pages | Pick one Sunday truth; update tables, FAQs, schema, slot copy together | P1 | Low |
| G6 | Depth: hub 168w, guides 408–519w, services 377w, programmes 303–313w | Depth | Awareness→Consideration | Read labels/TOCs added but substantive coverage still ~⅓ of floor; competitor benchmarks publish timetables/results | Expand spokes toward 1,200–1,800w coverage floor (coverage, not ranking guarantee); hub into true audience-path hub | P1 | Medium |
| G7 | No Zumba/strength/physio standalone spokes (anchors only); PT/yoga/weight-loss unchanged | Architecture | Consideration | Programme intent still captured by competitor spokes (PowerUp Zumba, Tathhastu timetable) | Phase order: physio landing → Zumba (batch table) → beginner strength; Services becomes programme hub | P1 | Medium |
| G8 | No named coach/physio proof (generic team bylines only) | E-E-A-T/YMYL | Consideration→Decision | PCOS/post-natal/physio pages compete with Mayo/ACOG/Healthline on trust; Tathhastu/Radhe show named trainers | Named physio/coach bios with credentials+photos (permission); author blocks on health pages | P1 | Low-Medium |
| G9 | Review quotes/results still absent beyond 5.0★/89 claim | Proof | Consideration | “Best gym” (#16) intent needs corroboration, not self-claim | Permissioned review quotes + link to Google reviews (link now present on new pages) | P2 | Low |

**Closed since round 1 (removed from gap list):** locality landing (#3/#4/#17), free-trial landing (#6, subject to G2/G4 fixes), PCOS + post-natal commercial landings (#14/#15, subject to G3), sitemap existence/coverage, Services→programme links, nav/footer distribution for trial+Khatiwala, guide read-time labels/TOCs/bylines/disclaimers.

**Cannibalisation check (round 2):** (a) PCOS guide vs PCOS programme and post-natal guide vs programme — titles/intents correctly differentiated (learn vs book, “Guide” vs “in Indore”), programme→guide links exist; risk becomes real only if guide→programme reciprocal links are added with identical anchors — use commercial anchors from guide, informational anchors from programme. (b) Home vs Khatiwala vs free-trial titles all carry “women-only gym + Indore” — differentiated by intent (category / hyperlocal / booking); monitor query→page in GSC. (c) Trial CTA split contact vs free-trial (G4) is funnel cannibalisation, fix by standardisation. (d) Round-1 `/` vs `/index.html` duplicate: sitemap lists only `/`, canonical already pointed there; not re-verified live this round — keep as monitor item.

## 8. What would change these findings

Connect GSC and/or a measured keyword tool (every `null` here becomes measured volume/difficulty/position), re-run SERP checks when WebSearch quota/DDG access works, then: confirm whether the Khatiwala/free-trial/programme pages actually capture their local-variant queries, resolve G1 (publish amounts or accept), and only then consider Zumba/strength/physio spokes beyond the two programme pages already built.
