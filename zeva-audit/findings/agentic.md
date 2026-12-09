# Agent-readiness findings — ZEVA (https://zevawellness.github.io/zeva/)

Checked: 2026-12-09. Lighthouse 13.5.0. Vendor/standards facts checked 2026-09-23 (`references/vendor-matrix.md`, source-graded there).
Scope note: static GitHub Pages project site under `/zeva/` on the `zevawellness.github.io` user-site origin. Several standard discovery locations are defined at the origin root, not under `/zeva/` — this location gap is the central finding.

## Summary

- **Lighthouse Agentic Browsing: 2/2 (mobile, local run) and 2/2 (desktop, local run)** — Lighthouse 13.5.0, 2026-12-09. Denominator N=2 is the checks actually counted in these runs (see below), not an assumed maximum. Never a percentage.
- PSI runs (`--strategy both`) failed with HTTP 429 quota ("Queries per day" exhausted for the anonymous PSI consumer). Local fallback (`--local`, pinned lighthouse@13.5.0) was used instead, per skill error handling. Rerun PSI once a Google API key is configured (`/seo google setup`).
- **Agent-UX heuristic: 100/100, status complete** — reported separately from the Lighthouse fraction. 988 tree nodes, 45 interactive, 0 unnamed interactive; 31 semantic landmarks in HTML findings; 0 div-onclick widgets; 0 inputs without label/aria.
- P0 failures measured: **1** (robots.txt not reachable at the canonical origin-root location). The page itself passes the other P0s: server-rendered content, CLS, accessibility tree.
- What most limits agents today: the AI-access and discovery files (robots.txt, llms.txt) exist and are well-formed under `/zeva/`, but crawlers and Lighthouse look for them at `https://zevawellness.github.io/robots.txt` and `/llms.txt`, where they 404 — so the deliberate policy is not discoverable where standards/tools look for it.

## Lighthouse Agentic Browsing (13.5.0, local, 2026-12-09)

| Audit | Mobile | Desktop | Counted |
|---|---|---|---|
| `agent-accessibility-tree` | pass (score 1, "All audits passed", 0 of 33 axe rules failed) | pass | yes |
| `cumulative-layout-shift` | pass (display 0) | pass (display 0.063, score 0.97) | yes |
| `webmcp-form-coverage` | not-applicable | not-applicable | no |
| `webmcp-registered-tools` | not-applicable (no tools; local HeadlessChrome 158 without WebMCP) | not-applicable | no (always informative) |
| `webmcp-schema-validity` | not-applicable | not-applicable | no |
| `llms-txt` | not-applicable (origin-root `/llms.txt` 404) | not-applicable | no |
| `ard-schema` | not-applicable (no catalog signalled, `/.well-known/ai-catalog.json` 404) | not-applicable | no |

Fraction = **2/2** on both form factors (2 counted, both pass, 0 informative).

Paths that would add a counted audit (options, not goals):
- Publish a valid **origin-root** `/llms.txt` (H1 + Markdown link + 50+ chars) → `llms-txt` becomes counted. The existing `/zeva/llms.txt` already meets the content rules; it is simply not at the probed location.
- Publish a valid `/.well-known/ai-catalog.json` (ARD) **only if** there are real agent resources to list → `ard-schema` becomes counted; an invalid catalog adds a counted failure.
- Register imperative WebMCP tools → `webmcp-schema-validity` becomes counted; annotate every form (`toolname`/`tooldescription`) → `webmcp-form-coverage` becomes counted. Neither is recommended without a real, safe agent action behind it.

## Findings by priority

### P0

1. **robots.txt unreachable at the canonical location (`robots-reachable` = warn).**
   - Evidence: `agentic_check.py` probed `https://zevawellness.github.io/robots.txt` → HTTP 404, zero groups parsed. Direct re-check confirms 404 at root, 200 at `/zeva/robots.txt`.
   - Impact: RFC 9309 crawlers fetch robots.txt from the origin root only. The deliberate AI allowlist at `/zeva/robots.txt` (GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot(-Extended), Bingbot, OAI-SearchBot, Google-InspectionTool — all `Allow: /`, plus Sitemap and non-standard `LLMs-Txt:`/`AI-Summary:` hints) is therefore not read by conforming crawlers. With no root robots.txt, the effective policy is "allow all, declare nothing" — currently harmless (nothing here is disallowed) but not deliberate, and it cannot protect or signal anything.
   - Fix: publish robots.txt at the **user-site origin root** (`zevawellness.github.io/robots.txt`, i.e. in the user-pages repo, not the `/zeva/` project repo). GitHub Pages project sites have no custom-header or root-file control from within `/zeva/`; this needs the user-site repo or a custom domain. Keep the `/zeva/` copy as documentation if desired, but label it non-canonical. Confirm: rerun `agentic_check.py` until `robots-reachable` passes and groups parse.
   - Note the non-standard `LLMs-Txt:` / `AI-Summary:` lines: ignore-by-default for crawlers; keep or drop, they do no harm, but don't rely on them.

2. **Passes (no action): primary content without JavaScript (`server-rendered` = pass).** 1,512 words in raw HTML, no JS-shell marker. Agents that don't run JS still get the full page.

3. **Passes (no action): CLS ≤ 0.1 (P0).** Mobile 0, desktop 0.063 — both pass.

4. **Passes (no action): accessibility tree for agents (`agent-accessibility-tree` pass; Agent-UX 100, complete).** Evidence: 0 unnamed interactive nodes (45 interactive of 988 nodes); corpus HTML shows `<header>`, `<nav aria-label="Primary">` with an aria-labelled menu toggle (`aria-expanded`/`aria-controls`), `<main id="main">`, `<footer>`; single `<h1>` followed by ordered `<h2>`/`<h3>` (no skips in the homepage outline); the lead form's inputs carry `aria-label`, `autocomplete="name"/"tel"`, `required`, and the submit is a real `<button>`. Colour contrast / heading order / landmarks are not in Lighthouse's 33-rule axe set, so the Agent-UX check and corpus review are the evidence for those — both clean.
   - **WAF (P0): not tested.** No `--ua-matrix` was run (no authorization stated for agent-UA testing, and GitHub Pages has no site-controlled WAF to test). Reported as "not tested", not blocking.

### P1

5. **No Content-Signal anywhere (`content-signal` not emitted — no groups parsed at root).** The `/zeva/robots.txt` copy also contains no `Content-Signal:` lines, so even the subpath policy declares no training/search/input preferences. Absence is information, not a defect, but the training choice has not actually been declared. Content-Signal is a **draft/proposal** (Cloudflare CC0 policy; IETF individual draft expired 2026-04-04; no Google statement — checked 2026-09-23): it does not affect Google Search. Fix only after the owner decides the training policy (allow vs. disallow training use); `agentic_fix.py robots` can draft it without changing Allow/Disallow. GitHub Pages constraint: any Content-Signal must live in the root robots.txt (header delivery is not available on Pages).

6. **llms.txt present and well-formed, but at the wrong location (`llms-txt` = info, Lighthouse N/A).**
   - Evidence: `/zeva/llms.txt` → 200 `text/plain`, H1 `# ZEVA Women's Fitness & Wellness Studio`, `>` summary paragraph, Key facts/Services/Who-it-is-for/FAQ sections, and 12 Markdown page links — it meets the Lighthouse content rules (H1, Markdown link, 50+ chars). Origin-root `/llms.txt` → 404, which is why Lighthouse marks the audit N/A and excludes it from N. `llms-full.txt` → 200 at `/zeva/llms-full.txt`; `ai.txt` → 200 at `/zeva/ai.txt`. These are community-proposal files (llmstxt.org v2, not a ratified standard; Google ignores llms.txt — no ranking/citation effect).
   - Fix (opportunity, not defect): mirror or move llms.txt to origin-root `/llms.txt` if/when the user-site repo is editable; until then it remains a useful human/agent-readable file at a non-standard location. Rerun `lighthouse_agentic.py` to confirm the audit becomes counted-and-passing.

7. **Accuracy inconsistency across the AI files (content hygiene, P1).**
   - Evidence: `llms.txt` and `ai.txt` state "5.0 out of 5 from 89 Google reviews"; `llms-full.txt` states "rated 5.0 out of 5 from more than 68 Google reviews". One of these is stale. Agents quote whichever they read.
   - Fix: reconcile the review count (and re-check phone/hours/pricing wording) across `llms.txt`, `ai.txt`, `llms-full.txt` in one edit; these are static text files, fully editable on Pages.

8. **Markdown delivery absent (`markdown-delivery` = info).** `Accept: text/markdown` returns HTML with no `Vary: Accept` and no `X-Markdown-Tokens`; no `rel="alternate" type="text/markdown"`; `/zeva.md` and `/zeva/index.md` → 404. Opportunity only — no consumer agent is confirmed to request Markdown (checked 2026-09-23). On GitHub Pages there is no content negotiation; the only available route is a static `.md` sibling or alternate link. Note `/zeva/llms-full.txt` already functions as a full Markdown-text reference for agents that look for it.

9. **404 handling correct (`http-404` = pass).** Unknown-URL probe → real 404, no catch-all 200. This protects the `llms-txt`/`ard-schema` audits from soft-404 false positives (P1 when it fails — here it passes).

Passes / manual-only: stable visible confirmation states and hover-only menus are **P1 manual-review items with no script evidence** — not instrumented by these checks. Corpus review shows a real `<button>` nav toggle and visible form note ("We'll open WhatsApp…"), no hover-only menu found in homepage.html; treat as "no issue observed in corpus, not formally tested".

### P2

10. **WebMCP absent (`webmcp-tools` = info, `webmcp-entry-point` = na).** Static scan: 0 `registerTool` call sites, 0 `navigator/document.modelContext`; Lighthouse registered-tools N/A (local browser lacks WebMCP; static scan agrees nothing is registered in source). One form exists (the WhatsApp free-trial lead form) with 0/1 annotated. WebMCP is a **W3C Community Group draft, not a standard** (WebKit opposes, Mozilla neutral; only ChatGPT desktop calls tools by default — checked 2026-09-23). Absence is an opportunity, not a defect. If ever added, the trial form is consequential (opens WhatsApp with personal details): it would need imperative tools bound to the existing handler, explicit confirmation, and no tool description that tells agents to skip confirmation. Do not annotate declaratively unless the form is meant for agent submission.
11. **Discovery documents absent (all 404 at origin root and under `/zeva/`):** `security.txt` (RFC 9116 — the one document here with a real standard behind it; an opportunity: a static `/.well-known/security.txt` could be published from the user-site repo, and `/zeva/.well-known/security.txt` is publishable today but is not the canonical probe location), `api-catalog` (RFC 9727), `oauth-protected-resource` (RFC 9728), `oauth-authorization-server` (RFC 8414), `agent-card.json` (A2A), `ucp`, `mcp/server-card.json` (MCP Server Card, SEP-2127 — **draft/proposal, open and unmerged**, checked 2026-09-23). Except security.txt, these are "only if you operate the matching service" — ZEVA operates none of them, so absence is expected, not a defect. `ai-catalog.json` — **ARD 1.0 proposal** (checked 2026-09-23): not signalled in robots/DOM/Link headers, `/.well-known/ai-catalog.json` 404 at both root and `/zeva/`; publish only with real agent resources to list (check id `ard-catalog` = na).

### P3

12. **Declarative WebMCP form annotations absent (`webmcp-form-annotations` = info; Chrome-only draft).** 1 form, unannotated. Annotating only partially would turn `webmcp-form-coverage` informative→counted and could make `webmcp-schema-validity` a counted failure (0.5) if any parameter lacks a description — annotate fully or not at all. Recommendation: not at all, for this WhatsApp-handoff form.

## Access policy (by purpose — never merged)

Effective policy today is set by **absence** of root robots.txt (all allowed, nothing declared); the `/zeva/robots.txt` allowlist below is the *intended* policy but is not the canonical file crawlers read:

- **Training:** intended allow (GPTBot, Google-Extended, Applebot-Extended, ClaudeBot `Allow: /` in `/zeva/robots.txt`); effective: allow-by-default (no root robots.txt, no Content-Signal anywhere). No training preference is formally declared at a location agents read.
- **Search / answer engines:** intended allow (OAI-SearchBot, PerplexityBot, Bingbot, Google-InspectionTool `Allow: /`); effective: allow-by-default. Google-Extended does not affect Google Search.
- **User-triggered agents:** intended allow (ChatGPT-User `Allow: /`); per vendor matrix (checked 2026-09-23), user-triggered agents such as Google-Agent and Perplexity-User generally ignore robots.txt anyway, and Claude-User/ChatGPT-User honour it — robots.txt is not a security boundary for them. No private paths exist on this site to protect; auth, not robots.txt, is the control if any are added.

## Standards status (all checked 2026-09-23 unless noted)

- **WebMCP:** W3C Community Group *draft*, not a standard. WebKit opposes, Mozilla neutral; Chrome origin trial M149–M156, no ship milestone. Only ChatGPT desktop calls tools by default.
- **Content-Signal:** Cloudflare CC0 policy; IETF individual draft expired 2026-04-04. No Google statement; not in Google's robots.txt spec. Does not affect Google Search.
- **ai-catalog.json / ARD:** Agentic Resource Discovery spec 1.0, community proposal; Lighthouse 13.5 `ard-schema` validates it.
- **llms.txt:** community proposal (llmstxt.org v2), not ratified; ignored by Google Search.
- **MCP Server Card:** SEP-2127 open/unmerged *proposal*.
- **Web Bot Auth:** `draft-ietf-webbotauth-httpsig-protocol-00` (2026-09-01) *draft*; relevant to the WAF check that was not run.
- **RFC 9309 (robots.txt), RFC 9116 (security.txt), RFC 9727/9728/8414 (API/OAuth discovery):** ratified standards — the location rules above (origin-root `/robots.txt`, `/.well-known/security.txt`) come from these.
- Vendor facts above are >60 days from the 2026-09-23 check date relative to today (2026-12-09) — treat WebMCP/Content-Signal vendor-adoption details as stale-prone and re-verify before quoting (`/seo agentic refresh`).

## Recommendations (in order)

1. Publish `robots.txt` at the origin root from the user-site repo (P0, `robots-reachable`/`robots-ai-groups`). Confirm: `agentic_check.py` parses groups.
2. Decide the training policy and, if declaring it, add Content-Signal to the root robots.txt groups (P1, `content-signal`) — draft/proposal status noted above.
3. Mirror `llms.txt` to origin-root `/llms.txt` if the user-site repo is editable (P1 opportunity, `llms-txt`); reconcile the 89-vs-68 review count across `llms.txt`/`ai.txt`/`llms-full.txt` now (P1 accuracy).
4. Optionally publish origin-root `/.well-known/security.txt` (RFC 9116) from the user-site repo (P2).
5. Re-run PSI (`lighthouse_agentic.py --strategy both`) with a Google API key to replace the local fallback; expect the same 2 counted audits unless root llms.txt is published.
6. Skip WebMCP/ai-catalog/A2A/UCP unless real agent resources or a safe agent-submittable form exist (P2/P3 opportunities, not defects).

No ranking, citation, or traffic effect is promised for any item above.
