# Marketing log

Append-only. Every agent run, send, publish, and decision goes here, newest at the
bottom. Format: `YYYY-MM-DD · agent · what happened · link/ref`. Decisions from the
Monday session are recorded by the Scorecard agent as `decision:` lines.

---

2026-10-14 · setup · Brief written (marketing/BRIEF.md). Baseline: 140 signups,
51 ever brewed, 3 weekly active brewers, 0 paying Pro. North star = weekly active
brewers. Build order: Scorecard → Lifecycle → Content/SEO → Social → Creator outreach.
2026-10-14 · setup · decision: 90-day target = 20 weekly active brewers by 2027-01-15.
2026-10-14 · setup · Read-only Postgres role `marketing_ro` created on Neon for the
agents (SELECT only; verified writes are refused). Connection string lives in the
local .env and the Claude cloud environment as MARKETING_DATABASE_URL — never in the repo.
2026-10-14 · setup · App Store Connect API refused: FORBIDDEN.REQUIRED_AGREEMENTS_MISSING_OR_EXPIRED.
Chris to check ASC → Agreements, Tax, and Banking. ASC metrics join the scorecard once cleared.
2026-10-14 · setup · Scorecard agent instructions + funnel script added
(marketing/agents/scorecard.md, marketing/scripts/funnel.mjs).
2026-10-14 · scorecard · memo written · marketing/memos/2026-10-14.md
2026-10-14 · setup · decision: build the never-brewed nudge server-side; Chris approves copy before the first send.
2026-10-14 · lifecycle · Sender built and shipped DARK (LIFECYCLE_EMAILS unset): never_brewed template
(variants recent/older), lifecycle_sends table, email_opt_out + /email/unsubscribe, /open hand-off page,
admin preview/send-test/run. Draft copy: marketing/email/never-brewed-nudge.md. Awaiting: copy approval,
EMAIL_POSTAL_ADDRESS, then LIFECYCLE_EMAILS=true on Railway.
2026-10-14 · lifecycle · decision: never-brewed nudge copy APPROVED by Chris (subject "Still got a cup you
don't love?"). [TEST] send to Chris's inbox. Still waiting on EMAIL_POSTAL_ADDRESS before go-live.
2026-10-14 · lifecycle · decision: footer address = café street address without the café name (Chris).
2026-10-14 · lifecycle · LIVE. EMAIL_POSTAL_ADDRESS + LIFECYCLE_EMAILS=true set on Railway 15:33 UTC.
First tick 15:38 UTC: never_brewed/recent sent to 6 (all accepted by Resend, 0 failed). 0 recent
recipients remain. Variant older (82 people) stays OFF until the 2026-10-19 scorecard is read.
Measure: brews within 7 days of send vs. the recent never-brewed baseline; unsubscribes.
2026-10-15 · setup · Chris signed the pending App Store Connect agreements; ASC API unblocked.
Store facts confirmed: $4.99/mo, $49.99/yr (US+CA), no intro offer, no lifetime SKU. Brief §2 fixed
(had $44.99 from the paywall fallback; fallback corrected in app for the next build).
2026-10-15 · setup · Monday snapshot workflow (.github/workflows/marketing-funnel.yml) is on GitHub —
pushed by a one-off cloud session under the Claude GitHub App (the local token can't push workflow
files). Repo secret MARKETING_DATABASE_URL is set. Scorecard routine now syncs to origin/main first.
2026-10-19 · scorecard · memo written · marketing/memos/2026-10-19.md
2026-10-19 · setup · The snapshot Action's first scheduled run fired 16:43 UTC — 6h43m late (GitHub
cron slip on a new workflow) — so the 11:07 memo used the Oct 14 snapshot. Fix: Action moved to
Sunday 23:17 UTC. Fresh 10-19 snapshot: WAB 4 (was 3), MAB 12 (was 8), brews/7d 6, signups 138.
2026-10-19 · lifecycle · Nudge read at day 5: 6 sent, 0 brewed within window so far, 0 unsubscribed,
0 failed. Window closes 2026-10-21. Variant older (86 people now) decision pending with Chris.
2026-10-19 · lifecycle · decision (Chris): send variant older to all 82 emailable recipients now.
LIFECYCLE_NEVER_BREWED_OLDER=true on Railway; 25 per hourly tick inside the 13–22 UTC window, so
all 82 go out by ~22:00 UTC today. Next Monday's memo reads the whole group at once.
2026-10-19 · lifecycle · Variant older COMPLETE: 82 sent 18:59–21:54 UTC (25/tick), 0 failed, 0 eligible
remain. Total nudged to date: 88 (6 recent on 10-14, 82 older on 10-19). Read on 2026-10-26 memo:
brews within 7 days per variant, unsubscribes.
2026-10-20 · setup · Search Console API wired: service account search-console-reader (Restricted on the
coffeebrew.coach Domain property) → marketing/scripts/gsc.mjs → marketing/data/gsc/<date>-{queries,pages}.csv
+ -summary.json, run by the Sunday Action once the GSC_SERVICE_ACCOUNT_JSON secret is in GitHub.
First pull (Sep 20 – Oct 17): see marketing/data/gsc/2026-10-20-summary.json. /moka-pot still has the
biggest CTR gap (784 impressions, 0.5% CTR at position 6.9); /v60 climbed from ~49 to ~21.
2026-10-20 · setup · Sunday workflow tested end-to-end by a manual run (13:22 UTC): funnel snapshot +
Search Console pull both succeeded with the GitHub secrets; the Action committed fa26c98 on its own.
Monday 2026-10-26 memo will have same-week funnel numbers and 28 days of search data.
2026-10-20 · social · 5 drafts · marketing/social/2026-10-20/
2026-10-20 · content · /espresso-pulling-too-fast · title, meta, answer-first lead, +1 FAQ (702 imp, 0.14% CTR, pos 8.3) · branch content/2026-10-20-espresso-too-fast (awaiting review)
2026-10-20 · decision (Chris) · Content change to /espresso-pulling-too-fast reviewed and MERGED (ddbc315);
Chris has few opinions on the website and welcomes experiments → Content/SEO now publishes direct to main.
2026-10-20 · decision (Chris) · Social "honest numbers" must be shares/percentages, never raw counts.
Post 3 of 2026-10-20 rewritten accordingly. First Social and Content runs otherwise approved as-is.
2026-10-20 · decision (Chris) · Social skips the 2026-10-21 run; next drafts 2026-10-28 (gate at the top of
marketing/agents/social.md, self-removing).
2026-10-20 · decision (Chris) · Website design latitude: "feel free to mess around with colours / design.
Take some serious liberties to help engagement and reach." Content/SEO may change COMMON_CSS and the
homepage layout — one measurable change a week, with a stated hypothesis and measurement.
2026-10-20 · content · /espresso-pulling-too-fast change confirmed live (new title in production).
2026-10-20 · decision (Chris) · The website may change bigger and faster than one change a week, "as long
as we can rest assured that we're not mixing up causation." Rule: every change belongs to an experiment
with a scope, one metric, and a read date; scopes don't overlap while open (marketing/content/EXPERIMENTS.md).
Content/SEO now runs Tuesday + Friday.
2026-10-20 · outreach · First run produced nothing — correctly: the cloud sandbox can search but can't open
pages, so it refused to invent follower counts or contacts. outreach.md now works from search snippets,
defaults contact to a platform DM, and flags what Chris should verify before sending.
2026-10-20 · outreach · 5 drafts · marketing/outreach/2026-10-20.md
2026-10-23 · content · /moka-pot · shorter meta, new title, action-first lead · marketing/content/2026-10-23-moka-pot-snippet.md
2026-10-23 · content · /v60 · how-to title, recipe meta, +2 FAQs · marketing/content/2026-10-23-v60-snippet-faq.md
2026-10-26 · scorecard · memo written · marketing/memos/2026-10-26.md
2026-10-27 · content · /cold-brew · ratio-first title, meta, lead, +4 FAQs · marketing/content/2026-10-27-cold-brew-ratio.md
2026-10-28 · social · 5 drafts · marketing/social/2026-10-28/
2026-10-30 · content · /aeropress · recipe-first title/meta/lead, tips section, +3 FAQs · marketing/content/2026-10-30-aeropress-tips.md
2026-11-02 · scorecard · memo written · marketing/memos/2026-11-02.md
2026-11-03 · content · none · no qualifying work (all measurable pages in open experiments) · marketing/content/2026-11-03-no-qualifying-work.md
2026-11-04 · social · 5 drafts · marketing/social/2026-11-04/
2026-11-05 · outreach · 3 drafts · marketing/outreach/2026-11-05.md
2026-11-06 · content · none · no qualifying work (no read dates passed, no new GSC data) · marketing/content/2026-11-06-no-qualifying-work.md
2026-11-09 · scorecard · memo written · marketing/memos/2026-11-09.md
2026-11-10 · content · /espresso-pulling-too-fast · result read: no CTR lift (0.14% → 0.10%, 1 click); no new work qualifies · marketing/content/2026-11-10-no-new-work.md
2026-11-11 · social · 5 drafts · marketing/social/2026-11-11/
2026-11-13 · content · /moka-pot, /v60 · results read: neither hit its bar; no new work qualifies · marketing/content/2026-11-13-results-no-new-work.md
2026-11-16 · scorecard · memo written · marketing/memos/2026-11-16.md
2026-11-17 · content · /cold-brew · result read: 4 clicks (bar met), position 23.8 (bar missed); no new work qualifies · marketing/content/2026-11-17-results-no-new-work.md
2026-11-18 · social · 5 drafts · marketing/social/2026-11-18/
2026-11-19 · outreach · 3 drafts · marketing/outreach/2026-11-19.md
2026-11-20 · content · /aeropress · result read: position 39.4 → 27.9 (bar met), 0 clicks; no new work qualifies · marketing/content/2026-11-20-results-no-new-work.md
2026-11-20 · email · brewed-once follow-up built and shipped DARK (needs LIFECYCLE_BREWED_ONCE=true + Chris's copy approval) · marketing/email/brewed-once.md · includes one-tap feedback section → email_feedback table + coffeebrew.coach/feedback (comments relay to Chris's inbox). 19 eligible.
2026-11-20 · finding · coffeebrew.coach has NO MX records — replies to support@coffeebrew.coach (the reply-to on every lifecycle email) bounce. Any replies to the Oct never-brewed nudge were lost. Fix: Cloudflare Email Routing (Chris).
2026-11-23 · scorecard · memo written · marketing/memos/2026-11-23.md
2026-11-24 · content · no new work qualifies (all experiments read; Nov 23 pull shows no new signal) · marketing/content/2026-11-24-no-new-work.md
2026-11-25 · social · 5 drafts · marketing/social/2026-11-25/
2026-11-27 · content · no new work qualifies (no new GSC pull, no read dates due) · marketing/content/2026-11-27-no-new-work.md
2026-11-30 · scorecard · memo written · marketing/memos/2026-11-30.md
2026-12-01 · content · no new work qualifies (all experiments read, Nov 30 pull shows no new signal) · marketing/content/2026-12-01-no-new-work.md
2026-12-02 · social · 5 drafts · marketing/social/2026-12-02/
2026-12-03 · outreach · 3 drafts · marketing/outreach/2026-12-03.md
2026-12-04 · content · no new work qualifies (no new GSC pull since Nov 30, no read dates due) · marketing/content/2026-12-04-no-new-work.md
2026-12-07 · scorecard · memo written · marketing/memos/2026-12-07.md
2026-12-08 · content · no new work qualifies (Dec 7 pull: cold-brew and aeropress still climbing, clusters already covered) · marketing/content/2026-12-08-no-new-work.md
2026-12-09 · social · 5 drafts · marketing/social/2026-12-09/
2026-12-11 · content · no new work qualifies (no new GSC pull since Dec 7, no read dates due) · marketing/content/2026-12-11-no-new-work.md
2026-12-14 · scorecard · memo written · marketing/memos/2026-12-14.md
2026-12-15 · content · no new work qualifies (Dec 14 pull: page-1 pages already reworked, climbing pages left alone, no read dates due) · marketing/content/2026-12-15-no-new-work.md
2026-12-16 · social · 5 drafts · marketing/social/2026-12-16/
2026-12-17 · outreach · 1 draft (search surfaced only 1 usable creator) · marketing/outreach/2026-12-17.md
2026-12-18 · content · no new work qualifies (no new GSC pull since Dec 14, no read dates due) · marketing/content/2026-12-18-no-new-work.md
2026-12-21 · scorecard · memo written · marketing/memos/2026-12-21.md
2026-12-22 · content · no new work qualifies (Dec 21 pull: same scattered long tail on page-1 pages, already reworked; no read dates due) · marketing/content/2026-12-22-no-new-work.md
2026-12-23 · social · 5 drafts · marketing/social/2026-12-23/
2026-12-25 · content · none · no new GSC pull, no open read dates, no change · marketing/content/2026-12-25-no-new-work.md
2026-12-28 · scorecard · memo written · marketing/memos/2026-12-28.md
2026-12-29 · content · /why-does-my-coffee-taste-bitter · answer-first title, meta, lead (0 clicks at pos 9.9) · marketing/content/2026-12-29-bitter-snippet.md
2026-12-30 · social · 5 drafts · marketing/social/2026-12-30/
2026-12-31 · outreach · 3 drafts · marketing/outreach/2026-12-31.md
2027-01-01 · content · none · no new GSC pull, no open read dates, no change · marketing/content/2027-01-01-no-new-work.md
