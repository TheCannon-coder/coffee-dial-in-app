# /fix-my-coffee: the app's idea, without the download

**Scope:** new page /fix-my-coffee, plus one link under the homepage download
buttons and one in the nav and footer. No guide page titles or openings changed.

**Why:** every post, guide and creator note asked people to install an app before
it had helped them. This gives the help first, and it works on Android and laptops.

**What it does:** pick a brewer, pick a taste, get one change. The answers are a
fixed table in `artifacts/api-server/src/lib/taste-fixes.ts` that follows the
coach's own rules. No AI call and no stored data.

**For posts and creator notes:** link straight to an answer, for example
`coffeebrew.coach/fix-my-coffee?method=espresso&taste=sour`.

**Metric:** GA4 events `fix_shown` and `fix_app_store_click`.
**Worked looks like:** at least 1 in 10 people who see a fix tap the App Store button.
**Read date:** 21 days after merge.

**Needs Chris:** check the table of fixes. It speaks in his voice.
