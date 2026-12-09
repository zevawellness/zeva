# Fix Kit — deployment checklist

Audit: 2026-12-09 · Site: https://zevawellness.github.io/zeva/ · Envelope: `../audit-data.json` (validator PASS)

## Already deployed 9 Dec 2026 (codebase)
Schema surgery (01–12 applied via script, not copy-paste), contact/pricing fact fixes,
GTM duplicate-loader removal (single gtag path), async fonts, hero reveal removal,
contrast/tablet/form CSS + JS phone validation, href canonicalization, read-times,
llms-full count, robots Claude-SearchBot lines. Commits pushed to `zevawellness/zeva` main.
Verify live after deploy: Rich Results Test (home/guide/contact), Ads conversions still recording,
Lighthouse mobile LCP re-run.

## Owner deployment checklist (remaining kit files)
- [ ] `03-robots-root.txt` → create user-site repo `zevawellness.github.io`, enable Pages, commit as `robots.txt` + `sitemap.xml` (see file delimiters). Verify: `curl -I https://zevawellness.github.io/robots.txt` = 200; GSC sitemap fetch = Success.
- [ ] `04-titles-and-descriptions.csv` → review 9 candidate rows; apply only approved rows to page `<head>` (title/meta/og/twitter together).
- [ ] `05-copy-and-offsite.md` → Ads paused-ad manual fix; Magicpin claim/fix; GitHub/IG profile links; GBP dashboard checklist; citation Tier 1–3 (track in `BACKLINK-KIT.md`).
- [ ] Top up Ads prepaid balance (live low-balance warning 9 Dec).

## TO CONFIRM (nothing here was invented into live schema/copy)
1. Named coach/physio bios + credentials + reviewer names for guide bylines (YMYL).
2. Publish fee anchors? (Cluster P0 pricing intent — owner policy currently message-for-details.)
3. "Short-term pass", "12-week track", "nutrition guidance" — real offers? Verify or remove from pricing/services copy.
4. Women-only photos (hero + studio + coaches, with consent) to replace male-trainee hero image.
5. GBP primary category/attributes/services/Q&A exact values in dashboard.
6. GTM container: ownership/purpose of stray `G-G1G6XRLR08`; keep GTM removed unless owner wants container mgmt.
7. Bing Webmaster real `msvalidate.01` token (site currently placeholder) when claiming Bing Places.
8. Batch clock-times per programme (site intentionally says "call for today's schedule" — publish fixed times only if stable).
