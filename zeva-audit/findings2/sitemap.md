# Sitemap Architecture Audit — DELTA Round 2 — zevawellness.github.io

- **Targets:** `https://zevawellness.github.io/sitemap.xml` (root index), `https://zevawellness.github.io/robots.txt` (root), `https://zevawellness.github.io/zeva/sitemap.xml` (urlset)
- **Audit date:** 2026-12-10
- **Baseline:** Round 1, 2026-12-09 (`findings/sitemap.md`): `/zeva/sitemap.xml` PASS at 12 URLs, but host-root `/sitemap.xml` + `/robots.txt` were **404**, `sitemap_discovery.py --expand` returned `found: []`, `expanded.files: []`, totals 0.
- **Method:** `claude-seo.ps1 run sitemap_discovery.py https://zevawellness.github.io --expand --json` (origin root, per task), then direct fetch of root robots/sitemap + `/zeva/sitemap.xml`, then live status/final-URL/canonical/robots-meta check of every URL in the child's `expanded.files[].sample_urls` (exact URLs, query strings kept — none present).

## Verdict — delta summary

| Round-1 item | Round-2 evidence | Status |
|---|---|---|
| Host-root discovery broken: `/sitemap.xml` 404, `found: []` | Root `/sitemap.xml` **200**, valid `sitemapindex` → `/zeva/sitemap.xml`; discovery `found` ×2, `warnings: []` | **FIXED** |
| Sitemap directive only in `/zeva/robots.txt` (ignored by Google/Bing) | Root `/robots.txt` **200** with `Sitemap: https://zevawellness.github.io/zeva/sitemap.xml` | **FIXED** |
| `/zeva/sitemap.xml` 12 URLs | Now **16 URLs** (4 added: free-trial, khatiwala-tank, pcos-programme, post-natal-programme; `lastmod 2026-12-09`) | **PASS, expanded** |
| All URLs 200 / canonical | Re-checked live: **16/16 HTTP 200, final URL == loc, canonical == loc, indexable** | **PASS** |
| identical lastmod (share 1.0, Low) | Share now 0.75 (12×`2026-12-05` + 4×`2026-12-09`); still boilerplate for the old 12 | **PARTIALLY IMPROVED (Low persists)** |
| `priority`/`changefreq` on 12/12 (Info) | Now on **16/16** | **PERSISTS (Info)** |
| hero.webp missing from image sitemap (Low) | Still only hero.jpg declared (title wording changed) | **PERSISTS (Low)** |

## Discovery re-run from origin root (evidence)

Command: `claude-seo.ps1 run sitemap_discovery.py https://zevawellness.github.io --expand --json`

```json
{"target":"https://zevawellness.github.io",
 "declared":[{"url":"https://zevawellness.github.io/zeva/sitemap.xml","source":"robots.txt"}],
 "found":[
  {"url":"https://zevawellness.github.io/zeva/sitemap.xml","source":"robots.txt","status_code":200,"kind":"urlset","valid":true,"error":null},
  {"url":"https://zevawellness.github.io/sitemap.xml","source":"common_path","status_code":200,"kind":"sitemapindex","valid":true,"error":null}],
 "warnings":[],"error":null,
 "expanded":{"totals":{"sitemap_files":2,"total_urls":16,"unique_urls":16,
   "duplicates_within_files":0,"duplicates_across_files":0,"invalid_locs":0},
  "truncated":false,"children":{"limit":50,"listed":0,"fetched":0,"skipped":0}}}
```

`expanded.files` facts (taken as-is, not hand-counted):

| File | kind | valid | bytes | url_count | child_count | lastmod_count / invalid | lastmod range | identical_share | cross-host | redacted | findings |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/zeva/sitemap.xml` (robots-declared) | urlset | true, 200 | 2,954 | 16 | 0 | 16 / 0 | 2026-12-05 → 2026-12-09 (most common 2026-12-05) | 0.75 | 0 | 0 | `[]` |
| `/sitemap.xml` (common_path) | sitemapindex | true, 200 | 210 | 0 | 1 | 0 / 0 | — | — | 0 | 0 | `[]` |

No `over_50000_urls`, `over_50mib_uncompressed`, or `nested_sitemap_index` findings. Totals count 16 unique URLs once — the index pointing at the same child does not double-count. **Discovery from the origin root is fixed**: both the robots `Sitemap:` directive and the standard `/sitemap.xml` common path now resolve to the live urlset. (Round 1: `declared: []`, `found: []`, checked root paths all 404, `warnings: ["robots.txt returned HTTP 404"]`.)

## Root files (direct fetch)

| URL | Status | Content-Type | Bytes | Last-Modified (header) | Evidence |
|---|---|---|---|---|---|
| `https://zevawellness.github.io/robots.txt` | **200** (was 404) | text/plain | 543 | Wed, 09 Dec 2026 17:30:53 GMT | `User-agent: *` → `Allow: /zeva/`; named bots (GPTBot, ChatGPT-User, OAI-SearchBot, Claude-SearchBot, Claude-User, ClaudeBot, PerplexityBot, Google-Extended, Applebot, Applebot-Extended, Bingbot) → `Allow: /`; final line `Sitemap: https://zevawellness.github.io/zeva/sitemap.xml` |
| `https://zevawellness.github.io/sitemap.xml` | **200** (was 404) | application/xml | 210 | Wed, 09 Dec 2026 17:30:53 GMT | Valid `sitemapindex` (sitemap 0.9 ns), single child `<loc>https://zevawellness.github.io/zeva/sitemap.xml</loc>`, no child lastmod |
| `https://zevawellness.github.io/zeva/robots.txt` | 200 | text/plain | 663 | Thu, 10 Dec 2026 14:42:29 GMT | Unchanged role: still declares the same `Sitemap:` line; now redundant but harmless |

Note: the `*` rule in root robots explicitly allows `/zeva/`; there is no `Disallow`, so nothing else is blocked by default. The site lives entirely under `/zeva/`, so this is sufficient.

## /zeva/sitemap.xml (direct fetch + parse)

| Field | Evidence |
|---|---|
| Status / type | HTTP 200, `application/xml`, 2,954 bytes (was 2,306 at 12 URLs) |
| Last-Modified header | `Thu, 10 Dec 2026 14:42:30 GMT` |
| XML root | `urlset`, xmlns sitemap 0.9 + `xmlns:image` |
| URL count | **16**, all unique, all absolute https on `zevawellness.github.io/zeva/` (expanded: `duplicate_count: 0`, `invalid_loc_count: 0`, `cross_host_url_count: 0`) |
| Limits | 16 ≪ 50,000/file; 2,954 B ≪ 50 MiB — PASS. Not gzipped (`gzip: false`; `decompressed_bytes: null` = plain, so bytes are uncompressed) |
| Index structure | Urlset; root index above points to it (single-level, correct — no nested index) |
| News/video | None — N/A (no `<news:news>` to count against 1,000/file) |

### Added URLs (new in round 2)

| loc | lastmod | changefreq | priority | live status | canonical == loc |
|---|---|---|---|---|---|
| `https://zevawellness.github.io/zeva/free-trial.html` | 2026-12-09 | monthly | 0.9 | 200 | ✅ self |
| `https://zevawellness.github.io/zeva/khatiwala-tank.html` | 2026-12-09 | monthly | 0.9 | 200 | ✅ self |
| `https://zevawellness.github.io/zeva/pcos-programme.html` | 2026-12-09 | monthly | 0.8 | 200 | ✅ self |
| `https://zevawellness.github.io/zeva/post-natal-programme.html` | 2026-12-09 | monthly | 0.8 | 200 | ✅ self |

### Prior 12 URLs (unchanged locs/lastmods, re-verified live this run)

`/zeva/`, `services.html`, `pricing.html`, `contact.html`, `guides.html`, `guide-first-gym.html`, `guide-pcos-training.html`, `guide-postnatal.html`, `guide-women-only-gym.html`, `about.html`, `privacy.html`, `terms.html` — all `lastmod 2026-12-05`, all re-checked **200, final == loc, canonical == loc**, robots meta `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` (same as round 1).

## Validation report (pass/fail per check)

| Check | Severity if fail | Verdict | Evidence |
|---|---|---|---|
| Valid XML, reachable — root index | Critical | **PASS** | 200, parses as `sitemapindex`, child_count 1 |
| Valid XML, reachable — `/zeva/sitemap.xml` | Critical | **PASS** | 200, `application/xml`, root `urlset`; expanded `valid: true`, `findings: []` |
| ≤50,000 URLs / ≤50 MB per file | Critical | **PASS** | 16 URLs / 2,954 B; index 1 child / 210 B |
| Index structure | — | **PASS** | Single-level: root index → one urlset; no `nested_sitemap_index` |
| Non-200 URLs | High | **PASS** | 16/16 live-checked 200 (all `sample_urls` from expanded child) |
| Noindexed URLs | High | **PASS** | 16/16 carry `index, follow, …` robots meta; 0 noindex |
| Redirected URLs | Medium | **PASS** | 0 redirects; `final_url == loc` ×16 |
| Canonical alignment | — | **PASS** | 16/16 sitemap loc == page canonical (incl. all 4 new pages) |
| Cross-host / duplicate / invalid / token URLs | — | **PASS** | All counts 0 in expanded (cross-host 0, duplicate 0, invalid 0, redacted 0); totals unique 16 |
| Root `robots.txt` + `Sitemap:` directive | Medium | **PASS (was FAIL)** | Root robots 200, directive = exact `/zeva/sitemap.xml` URL; also picked up as `declared` (`source: robots.txt`) |
| Host-root sitemap discovery | Medium | **PASS (was FAIL)** | `/sitemap.xml` 200 index + discovery `found` ×2, `warnings: []` |
| Deprecated `priority`/`changefreq` | Info | **FAIL (info, persists)** | Present on 16/16 URLs (incl. all 4 new); ignored by Google |
| lastmod present & valid | Low | **PASS (form)** | 16/16 present, 0 invalid (W3C date form) |
| lastmod accuracy / variation | Low | **PARTIAL** | Two real values now: 12×2026-12-05, 4×2026-12-09 (share 0.75, down from 1.0). The 4 new pages' 2026-12-09 matches their creation. The old 12 still share one identical build date; live HTTP `Last-Modified` for all 16 pages is the 10 Dec 2026 14:42 GMT deploy — sitemap dates still don't track per-page significant changes |
| Image sitemap | Info/Low | **PARTIAL (persists)** | 1 entry (hero.jpg, homepage only); title now "Female coach at ZEVA women-only gym in Indore"; hero.webp still undeclared |
| News ≤1,000/file | — | **N/A** | No news sitemap |
| Run truncation | — | **PASS** | `truncated: false`, `children.skipped: 0` (limit 50 not approached) |

## Missing / extra pages

- **Missing (live/canonical, not in sitemap): NONE in scope.** The 4 round-2 pages are now listed; the prior 12 remain listed. No other canonical pages were identified in this delta scope.
- **Extra (in sitemap but 404/redirect/noindex/non-canonical): NONE.** 16/16 are 200, unredirected, indexable, self-canonical.
- **Correctly excluded (re-verified):** `https://zevawellness.github.io/zeva/index.html` returns 200 with canonical `https://zevawellness.github.io/zeva/` (which is in the sitemap) and is itself absent from the sitemap — correct, unchanged from round 1.

## Quality gates

- Location pages: **1** (`khatiwala-tank.html`, a single locality page) — far below the 30-page warning / 50-page hard-stop thresholds for programmatic doorway risk. **PASS / N/A.** No other programmatic location pattern; pcos-programme/post-natal-programme are service pages, not locations.
- Safe/risky scale check: additions are real pages (free-trial booking flow, locality, two programme pages per owner report), each 200 + self-canonical + sitemap-listed — not thin city-swap templates evidenced here.

## Findings (delta)

### RESOLVED — F1/F2 (Medium): origin-root discovery now works
Root `robots.txt` (200, Sitemap directive) + root `sitemap.xml` index (200 → `/zeva/sitemap.xml`) created via the user-site repo. `sitemap_discovery.py` from the origin root now finds both files with no warnings. No further action; keep the root index's single child in sync if the urlset is ever renamed (it has not been).

### PERSISTS — F3 (Low): lastmod still boilerplate for the original 12
Identical share improved 1.0 → 0.75 only because 4 genuinely new pages carry a newer date. The 12 originals still all read `2026-12-05` despite a 10 Dec redeploy (HTTP Last-Modified 14:42 GMT on every page). Fix opportunistically: bump lastmod only on significant per-page change, or drop it where unknown.

### PERSISTS — F4 (Info): `priority` + `changefreq` on 16/16
Both ignored by Google; harmless bloat. Remove when the file is next edited (the 4 new entries copied the pattern).

### PERSISTS — F5 (Low/Info): image sitemap still hero.jpg only
Homepage `<image:image>` unchanged in coverage (title reworded to "Female coach at ZEVA women-only gym in Indore"). hero.webp remains undeclared; impact stays negligible since Google discovers page images directly.

### No new sitemap findings
No duplicates, invalid locs, cross-host URLs, token/session URLs, non-200/redirected/noindexed entries, limit breaches, nested indexes, or truncation in the round-2 run.
