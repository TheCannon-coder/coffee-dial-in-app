import { Router } from "express";
import { APP_SCHEMA, COMMON_CSS, DOWNLOAD_BTNS, FAVICON_LINKS, ORG_SCHEMA, WAITLIST_MODAL, injectAppRating, renderFooter, renderNav } from "../lib/page-template.js";
import { getAppRating } from "../lib/app-rating.js";

const router = Router();

const BREW_GUIDES = [
  { href: "/espresso", label: "How to make espresso at home" },
  { href: "/how-to-dial-in-espresso", label: "How to dial in espresso at home" },
  { href: "/espresso-pulling-too-fast", label: "Espresso pulling too fast — how to fix it" },
  { href: "/v60", label: "How to brew V60 coffee" },
  { href: "/aeropress", label: "AeroPress brewing guide" },
  { href: "/aeropress-too-weak", label: "AeroPress coffee too weak — fix it" },
  { href: "/french-press", label: "French press brewing guide" },
  { href: "/chemex", label: "How to brew Chemex coffee" },
  { href: "/kalita-wave", label: "Kalita Wave brewing guide" },
  { href: "/moka-pot", label: "Moka pot coffee too bitter — fix it" },
  { href: "/cold-brew", label: "Cold brew coffee ratio guide" },
  { href: "/drip-machine", label: "Drip coffee maker tips" },
  { href: "/coffee-grind-size-guide", label: "Coffee grind size guide" },
  { href: "/why-does-my-coffee-taste-bitter", label: "Why does my coffee taste bitter?" },
];

const guideCards = BREW_GUIDES.map(
  g =>
    `<a class="guide-card" href="${g.href}">
      <span class="guide-card-label">${g.label}</span>
      <svg class="guide-card-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
    </a>`,
).join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <title>Coffee Brew Coach — Coaching for Home Brewers</title>
  <meta name="description" content="Describe how your coffee tastes and get one specific fix per brew. Free coaching for espresso, V60, AeroPress, French press and more." />
  <meta name="keywords" content="coffee coaching app, coffee brew coach, espresso dialling in, pour over guide, coffee taste fix, coffee brewing app, espresso pull, V60 guide" />
  <link rel="canonical" href="https://www.coffeebrew.coach/" />
  <meta name="robots" content="index, follow" />
  <meta name="apple-itunes-app" content="app-id=6777418888" />
${FAVICON_LINKS}

  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://www.coffeebrew.coach/" />
  <meta property="og:title" content="Coffee Brew Coach — Coffee Coaching App" />
  <meta property="og:description" content="Describe your brew. Get one specific fix. Better coffee on the next cup. Free on iPhone." />
  <meta property="og:image" content="https://www.coffeebrew.coach/screenshots/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:site_name" content="Coffee Brew Coach" />
  <meta property="og:locale" content="en_US" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Coffee Brew Coach — Coffee Coaching App" />
  <meta name="twitter:description" content="Describe your brew. Get one specific fix. Better coffee on the next cup." />
  <meta name="twitter:image" content="https://www.coffeebrew.coach/screenshots/og.png" />

  <script type="application/ld+json">${JSON.stringify(APP_SCHEMA)}</script>
  <script type="application/ld+json">${JSON.stringify(ORG_SCHEMA)}</script>

  <script async src="https://www.googletagmanager.com/gtag/js?id=G-TJQQ53PBTE"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-TJQQ53PBTE');
  </script>

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;1,9..144,300;1,9..144,500&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet" />

  <style>
    ${COMMON_CSS}

    /* ── Hero ─── */
    .hero {
      background: #2C1A0E;
      padding: 48px 24px 56px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .hero-eyebrow {
      font-family: 'Fraunces', Georgia, serif;
      font-style: italic;
      font-weight: 300;
      font-size: 13px;
      color: #A89080;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 14px;
    }
    .hero h1 {
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 500;
      font-size: clamp(30px, 7vw, 56px);
      line-height: 1.1;
      color: #FAF7F2;
      max-width: 700px;
      margin-bottom: 18px;
    }
    .hero-sub {
      font-size: 18px;
      line-height: 1.65;
      color: #A89080;
      max-width: 420px;
      margin-bottom: 36px;
    }
    .hero-fine {
      font-size: 13px;
      color: #6B5040;
      margin-top: 14px;
    }
    .hero-try { color: #FAF7F2; font-size: 16px; font-weight: 600; margin-top: 20px; text-underline-offset: 4px; }
    .hero-rating {
      font-size: 14px;
      color: #D4B99A;
      margin-top: 20px;
      letter-spacing: 0.02em;
    }
    .hero-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 44px;
      max-width: 1000px;
      margin: 0 auto;
      width: 100%;
    }
    .hero-copy { display: flex; flex-direction: column; align-items: center; text-align: center; }
    .hero-phone {
      flex: 0 0 auto;
      width: 210px;
      max-height: 330px;
      overflow: hidden;
      border-radius: 32px 32px 0 0;
      border: 1.5px solid #3D2410;
      border-bottom: none;
      background: #0E0806;
      box-shadow: 0 24px 64px rgba(0,0,0,0.55);
      margin-bottom: -56px;
    }
    .hero-phone img { display: block; width: 100%; height: auto; }
    @media (min-width: 880px) {
      .hero { padding: 64px 24px 72px; }
      .hero-inner { flex-direction: row; justify-content: center; gap: 72px; }
      .hero-copy { align-items: flex-start; text-align: left; }
      .hero-copy .download-btns { justify-content: flex-start; }
      .hero h1 { max-width: 560px; }
      .hero-phone { width: 270px; max-height: none; border-radius: 40px; border-bottom: 1.5px solid #3D2410; margin-bottom: 0; }
    }

    /* ── How it works ─── */
    .hiw {
      background: #FAF7F2;
      padding: 72px 24px;
    }
    .hiw-inner { max-width: 860px; margin: 0 auto; }
    .section-label {
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: #A89080;
      text-align: center;
      margin-bottom: 48px;
    }
    .steps {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 40px;
    }
    .step-num {
      font-family: 'Fraunces', Georgia, serif;
      font-size: 40px;
      font-weight: 500;
      color: #E0D5C8;
      line-height: 1;
      margin-bottom: 12px;
    }
    .step h3 {
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 500;
      font-size: 22px;
      color: #2C1A0E;
      margin-bottom: 10px;
      line-height: 1.2;
    }
    .step p { font-size: 15px; line-height: 1.75; color: #6B4226; }

    /* ── Screenshots ─── */
    .shots {
      background: #1A100A;
      padding: 72px 24px 64px;
    }
    .shots-inner { max-width: 900px; margin: 0 auto; }
    .shots .section-label { color: #6B5040; text-align: center; margin-bottom: 48px; }
    .shots-row {
      display: flex;
      justify-content: center;
      gap: 24px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      padding-bottom: 8px;
      scrollbar-width: none;
    }
    .shots-row::-webkit-scrollbar { display: none; }
    .shots-row { justify-content: flex-start; padding-left: 8px; padding-right: 8px; }
    @media (min-width: 960px) { .shots-row { justify-content: center; } }
    .phone-frame {
      flex: 0 0 200px;
      scroll-snap-align: center;
      margin: 0;
      text-align: center;
    }
    .phone-frame img {
      display: block;
      width: 100%;
      height: auto;
      border-radius: 30px;
      border: 1.5px solid #3D2410;
      box-shadow: 0 24px 64px rgba(0,0,0,0.55);
      background: #0E0806;
    }
    .phone-frame figcaption { margin-top: 16px; font-size: 13px; color: #A89080; font-weight: 500; line-height: 1.4; }
    .phone-frame figcaption strong { color: #D4B99A; font-weight: 600; }

    /* ── Brew methods ─── */
    .methods {
      background: #1A100A;
      padding: 64px 24px;
      text-align: center;
    }
    .methods .section-label { color: #6B5040; }
    .methods-list {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      max-width: 680px;
      margin: 0 auto;
    }
    .method-pill {
      background: #2C1A0E;
      border: 1px solid #3D2410;
      border-radius: 100px;
      padding: 8px 18px;
      font-size: 14px;
      color: #D4B99A;
      font-weight: 500;
      text-decoration: none;
      transition: background 0.15s, border-color 0.15s;
    }
    a.method-pill:hover { background: #3A2214; border-color: #5A3820; }

    /* ── Free tier ─── */
    .free-tier {
      background: #FAF7F2;
      padding: 72px 24px;
    }
    .free-tier-inner { max-width: 680px; margin: 0 auto; text-align: center; }
    .free-tier h2 {
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 500;
      font-size: clamp(28px, 5vw, 42px);
      line-height: 1.15;
      color: #2C1A0E;
      margin-bottom: 16px;
    }
    .free-tier p { font-size: 17px; line-height: 1.7; color: #6B4226; max-width: 480px; margin: 0 auto 20px; }
    .free-tier-perks {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 10px;
      margin-top: 28px;
    }
    .perk-chip {
      background: #F0EBE3;
      border: 1px solid #E0D5C8;
      border-radius: 100px;
      padding: 8px 16px;
      font-size: 14px;
      color: #6B4226;
      font-weight: 500;
    }

    /* ── Share / earn ─── */
    .share { background: #2C1A0E; padding: 72px 24px; border-bottom: 1px solid #3D2410; }
    .share-inner { max-width: 860px; margin: 0 auto; }
    .share .section-label { color: #6B5040; }
    .share-heading {
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 500;
      font-size: clamp(26px, 4vw, 36px);
      color: #FAF7F2;
      text-align: center;
      line-height: 1.2;
      margin: -24px auto 36px;
      max-width: 560px;
    }
    .share-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .share-card {
      background: #1A100A;
      border: 1px solid #3D2410;
      border-radius: 18px;
      padding: 28px 26px 24px;
      display: flex;
      flex-direction: column;
    }
    .share-card .eyebrow { font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #C07A30; margin-bottom: 10px; }
    .share-card h3 { font-family: 'Fraunces', Georgia, serif; font-weight: 500; font-size: 24px; color: #FAF7F2; line-height: 1.2; margin-bottom: 10px; }
    .share-card p { font-size: 15px; line-height: 1.65; color: #A89080; margin-bottom: 18px; flex: 1; }
    .share-card p strong { color: #D4B99A; font-weight: 600; }
    .share-card a { align-self: flex-start; font-size: 14px; font-weight: 600; color: #FAF7F2; text-decoration: none; border-bottom: 1px solid #5A3820; padding-bottom: 2px; }
    .share-card a:hover { border-color: #FAF7F2; }

    /* ── Brew guides grid ─── */
    .guides {
      background: #2C1A0E;
      padding: 72px 24px;
    }
    .guides-inner { max-width: 860px; margin: 0 auto; }
    .guides .section-label { color: #6B5040; text-align: left; margin-bottom: 28px; }
    .guides-heading {
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 500;
      font-size: clamp(26px, 4vw, 36px);
      color: #FAF7F2;
      margin-bottom: 32px;
      line-height: 1.2;
    }
    .guide-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1px;
      background: #3D2410;
      border: 1px solid #3D2410;
      border-radius: 12px;
      overflow: hidden;
    }
    .guide-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 18px 20px;
      background: #2C1A0E;
      text-decoration: none;
      transition: background 0.15s;
    }
    .guide-card:hover { background: #3A2214; }
    .guide-card-label { font-size: 14px; color: #D4B99A; font-weight: 500; line-height: 1.4; }
    .guide-card-arrow { color: #6B5040; flex-shrink: 0; }

    /* ── Bottom CTA ─── */
    .bottom-cta {
      background: #FAF7F2;
      padding: 80px 24px;
      text-align: center;
    }
    .bottom-cta h2 {
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 500;
      font-size: clamp(28px, 5vw, 44px);
      color: #2C1A0E;
      line-height: 1.15;
      margin-bottom: 14px;
    }
    .bottom-cta p { font-size: 17px; color: #6B4226; max-width: 380px; margin: 0 auto 32px; }
  </style>
</head>
<body>

${renderNav()}

<!-- Hero -->
<section class="hero">
  <div class="hero-inner">
    <div class="hero-copy">
      <p class="hero-eyebrow">Coffee Brew Coach</p>
      <h1>Coaching that tells you exactly why your coffee tastes wrong — and how to fix it.</h1>
      <p class="hero-sub">Describe your brew. Get one specific fix. Better coffee on the next cup.</p>
      ${DOWNLOAD_BTNS}
      <a class="hero-try" href="/fix-my-coffee">Or fix today's cup right here, no download</a>
      <!--APP_RATING-->
      <p class="hero-fine">Free · iOS · Android coming soon · No credit card required</p>
    </div>
    <div class="hero-phone">
      <img src="/img/home.webp" width="600" height="1298" fetchpriority="high" alt="Coffee Brew Coach home screen: today's plan says grind a touch coarser, with your recent coffees and their next tweak listed below" />
    </div>
  </div>
</section>

<!-- How it works -->
<section class="hiw" aria-labelledby="hiw-label">
  <div class="hiw-inner">
    <p class="section-label" id="hiw-label">How it works</p>
    <div class="steps">
      <div class="step">
        <p class="step-num">1</p>
        <h3>Describe your taste.</h3>
        <p>Too bitter, sour, weak, or flat — just pick what you noticed. No technical knowledge required. Plain language only.</p>
      </div>
      <div class="step">
        <p class="step-num">2</p>
        <h3>Coach diagnoses your brew.</h3>
        <p>Coffee Brew Coach cross-references your tasting notes against your brew method, dose, grind, and extraction time to pinpoint the problem.</p>
      </div>
      <div class="step">
        <p class="step-num">3</p>
        <h3>Get one specific fix.</h3>
        <p>Not a list of possibilities — one targeted change to make on your next brew. Grind finer. Drop the dose 0.5 g. Shorten your steep by 15 seconds.</p>
      </div>
    </div>
  </div>
</section>

<!-- Screenshots -->
<section class="shots" aria-labelledby="shots-label">
  <div class="shots-inner">
    <p class="section-label" id="shots-label">See it in action</p>
    <div class="shots-row">
      <figure class="phone-frame">
        <img src="/img/taste.webp" width="600" height="1298" loading="lazy" alt="Coffee Brew Coach tasting screen — tap what you noticed: bright, thick, tart, bitter, weak, and more" />
        <figcaption><strong>1 · Describe the taste.</strong><br/>Plain words, no jargon.</figcaption>
      </figure>
      <figure class="phone-frame">
        <img src="/img/result.webp" width="600" height="1298" loading="lazy" alt="Coffee Brew Coach result screen with one brew tip: try a little less coffee next time" />
        <figcaption><strong>2 · Get one fix.</strong><br/>Saved to that coffee.</figcaption>
      </figure>
      <figure class="phone-frame">
        <img src="/img/coffees.webp" width="600" height="1298" loading="lazy" alt="Coffee Brew Coach home screen listing your coffees, each with its next tweak: grind coarser, leave as-is, grind finer" />
        <figcaption><strong>3 · Every coffee remembered.</strong><br/>Your next tweak, ready to go.</figcaption>
      </figure>
      <figure class="phone-frame">
        <img src="/img/brewalong.webp" width="600" height="1298" loading="lazy" alt="Coffee Brew Coach brew-along timer counting down a 90-second bloom, step 3 of 7" />
        <figcaption><strong>Bonus · Brew along.</strong><br/>Timed steps for every method.</figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- Brew methods -->
<section class="methods" aria-label="Supported brew methods">
  <div>
    <p class="section-label">Works with every brew method</p>
    <div class="methods-list" role="list">
      <a class="method-pill" href="/how-to-dial-in-espresso" role="listitem">Espresso</a>
      <a class="method-pill" href="/coffee-grind-size-guide" role="listitem">V60</a>
      <a class="method-pill" href="/aeropress-too-weak" role="listitem">AeroPress</a>
      <a class="method-pill" href="/french-press" role="listitem">French Press</a>
      <a class="method-pill" href="/chemex" role="listitem">Chemex</a>
      <a class="method-pill" href="/kalita-wave" role="listitem">Kalita Wave</a>
      <a class="method-pill" href="/moka-pot" role="listitem">Moka Pot</a>
      <a class="method-pill" href="/cold-brew" role="listitem">Cold Brew</a>
      <a class="method-pill" href="/drip-machine" role="listitem">Drip Machine</a>
    </div>
  </div>
</section>

<!-- Free tier -->
<section class="free-tier" aria-labelledby="free-heading">
  <div class="free-tier-inner">
    <h2 id="free-heading">Start free.<br/>No credit card needed.</h2>
    <p>Every account gets 10 free coached brews per month — enough to dial in a new coffee or fix a persistent problem. Upgrade to Pro for unlimited sessions.</p>
    <p>Coffee Brew Coach was built by the team at <a href="https://thecannon.coffee" target="_blank" rel="noopener" style="color:#6B4226;text-underline-offset:3px;">The Cannon</a>, a caf&eacute; in Hamilton, Ontario, where we dial in our espresso every morning.</p>
    <div class="free-tier-perks">
      <span class="perk-chip">10 free coaching sessions/month</span>
      <span class="perk-chip">All brew methods included</span>
      <span class="perk-chip">No credit card required</span>
      <span class="perk-chip">iOS &middot; Android coming soon</span>
    </div>
  </div>
</section>

<!-- Share / earn -->
<section class="share" aria-labelledby="share-heading">
  <div class="share-inner">
    <p class="section-label">Share it</p>
    <h2 class="share-heading" id="share-heading">Know someone whose coffee is bad? Get paid — or get Pro — for fixing it.</h2>
    <div class="share-grid">
      <div class="share-card">
        <p class="eyebrow">Friends</p>
        <h3>Give a month, get a month.</h3>
        <p>Every account has a referral code. Your friend gets <strong>a month of Pro free</strong>; once they've logged three brews, so do you. Ten friends who stick with it and you're <strong>Pro for life</strong>. Your code is on the Home screen in the app.</p>
        <a href="https://apps.apple.com/app/id6777418888" target="_blank" rel="noopener">Get the app and find your code →</a>
      </div>
      <div class="share-card">
        <p class="eyebrow">Creators</p>
        <h3>Cash, every month they stay.</h3>
        <p>Make coffee content? Earn <strong>$0.75–$2 a month per subscriber</strong> you refer, for as long as they stay — or <strong>$5–$15 per annual subscriber</strong>. Your audience gets a free month. Join in the app in a minute — no waitlist.</p>
        <a href="/affiliate/become">See the rates and how to join →</a>
      </div>
    </div>
  </div>
</section>

<!-- Brew guides -->
<section class="guides" aria-labelledby="guides-heading">
  <div class="guides-inner">
    <p class="section-label">Brewing guides</p>
    <h2 class="guides-heading" id="guides-heading">Learn the fundamentals.</h2>
    <div class="guide-grid">
      ${guideCards}
    </div>
  </div>
</section>

<!-- Bottom CTA -->
<section class="bottom-cta">
  <h2>Better coffee starts<br/>on the next cup.</h2>
  <p>Free to download. Works with espresso, pour over, AeroPress, and more.</p>
  ${DOWNLOAD_BTNS}
</section>

${WAITLIST_MODAL}
${renderFooter()}

</body>
</html>`;

// Referral banner — injected when ?ref=CODE is present
function referralBanner(code: string): string {
  const safe = code.replace(/[^A-Z0-9-]/gi, "").toUpperCase().slice(0, 30);
  if (!safe) return "";
  const deepLink = `dial-in://ref?code=${encodeURIComponent(safe)}`;
  return `
<div id="ref-banner" style="background:#2C1A0E;color:#FAF7F2;text-align:center;padding:20px 20px 18px;font-family:'DM Sans',sans-serif;font-size:15px;line-height:1.5;">
  <div style="max-width:480px;margin:0 auto;">
    <p style="margin:0 0 4px;font-size:13px;opacity:0.7;text-transform:uppercase;letter-spacing:1px;">Your friend sent you</p>
    <p style="margin:0 0 10px;font-size:20px;font-weight:600;">One free month of Coffee Brew Coach Pro ☕️</p>
    <strong style="display:inline-block;background:rgba(255,255,255,0.12);border-radius:8px;padding:8px 20px;font-size:22px;letter-spacing:3px;margin-bottom:14px;">${safe}</strong>
    <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:6px;">
      <a href="${deepLink}"
         style="display:inline-block;background:#FAF7F2;color:#2C1A0E;text-decoration:none;border-radius:100px;padding:11px 22px;font-size:15px;font-weight:600;">
        Open in Coffee Brew Coach →
      </a>
    </div>
    <p style="margin:8px 0 0;font-size:12px;opacity:0.6;">Already have the app? Tap above. Otherwise download below, then enter this code at sign-in.</p>
  </div>
</div>`;
}

router.get("/", (req, res) => {
  const ref = typeof req.query.ref === "string" ? req.query.ref : "";
  const banner = referralBanner(ref);

  if (ref) {
    // Referral visit: dynamic page — no long-lived cache, referral-specific OG tags
    const safe = ref.replace(/[^A-Z0-9-]/gi, "").toUpperCase().slice(0, 30);
    const refHtml = html
      .replace(
        '<meta property="og:title" content="Coffee Brew Coach — Coffee Coaching App" />',
        `<meta property="og:title" content="Your friend is sharing Coffee Brew Coach with you 🎁" />`
      )
      .replace(
        '<meta property="og:description" content="Describe your brew. Get one specific fix. Better coffee on the next cup. Free on iPhone." />',
        `<meta property="og:description" content="Use code ${safe} at sign-in to get your first month of Pro free. AI coffee coaching for espresso, pour over, and more." />`
      )
      .replace(
        '<meta name="twitter:title" content="Coffee Brew Coach — Coffee Coaching App" />',
        `<meta name="twitter:title" content="Your friend is sharing Coffee Brew Coach with you 🎁" />`
      )
      .replace(
        '<meta name="twitter:description" content="Describe your brew. Get one specific fix. Better coffee on the next cup." />',
        `<meta name="twitter:description" content="Use code ${safe} at sign-in to get your first month of Pro free." />`
      )
      // Smart App Banner: include app-argument so iOS opens the app at the right URL
      .replace(
        '<meta name="apple-itunes-app" content="app-id=6777418888" />',
        `<meta name="apple-itunes-app" content="app-id=6777418888, app-argument=dial-in://ref?code=${encodeURIComponent(safe)}" />`
      )
      .replace("<body>", `<body>${banner}`);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.send(injectAppRating(refHtml, getAppRating()));
    return;
  }

  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
  res.send(injectAppRating(html, getAppRating()));
});

export default router;
