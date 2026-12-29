# 2026-12-29 — /why-does-my-coffee-taste-bitter snippet

**Scope:** /why-does-my-coffee-taste-bitter only. No other experiment is open (all five were read by 2026-11-20).

**Data (Dec 28 pull, Nov 28–Dec 25):** 186 impressions, 0 clicks, position 9.9. It's a page-1 page with real impressions and a 0% CTR, and it has never been touched since July. It's the one qualifying page that hasn't had a snippet attempt.

**Change:** title "Why Does My Coffee Taste Bitter? Grind Coarser First" (51 chars before the suffix); meta now states the answer (over-extraction: grind too fine, water too hot, steeping too long; grind coarser first), 150 chars; the lead opens with "Grind coarser first" and the main causes, then says to change one thing per brew. Body unchanged. Sitemap lastmod bumped.

**Metric:** page CTR and clicks (GSC pages.csv), position stays ≤ 10.
**Baseline:** 186 imp, 0 clicks, 0.00%, pos 9.9.
**Read date:** 2027-01-19 (use the pull covering about Dec 22–Jan 18).
**Worked looks like:** 2 or more clicks and CTR above 0.5% with position still ≤ 10. The earlier espresso and moka snippet rewrites didn't move CTR, so a flat result is plausible; counts are small.

Not touched: /espresso-pulling-too-fast and /moka-pot (page-1, but reworked before with no lift and still only scattered long-tail queries; no new rationale for a second guess).

**Checks:** pnpm install, tsc -b, api-server tsc and vitest (65 tests) all pass.
