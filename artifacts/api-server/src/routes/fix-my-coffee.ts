import { Router } from "express";
import { buildPage, DOWNLOAD_BTNS, injectAppRating } from "../lib/page-template.js";
import { getAppRating } from "../lib/app-rating.js";
import { FIXES, FIX_METHODS, FIX_TASTES } from "../lib/taste-fixes.js";

const router = Router();

const pills = (name: string, items: ReadonlyArray<{ key: string; label: string }>) =>
  items
    .map(
      i =>
        `<label class="fx-pill"><input type="radio" name="${name}" value="${i.key}" /><span>${i.label}</span></label>`,
    )
    .join("\n");

const problems = FIX_TASTES.filter(t => t.key !== "good");
const table = `
<table class="grind-table fx-table">
  <thead><tr><th scope="col">Brewer</th>${problems.map(t => `<th scope="col">${t.label}</th>`).join("")}</tr></thead>
  <tbody>
    ${FIX_METHODS.map(
      m =>
        `<tr><th scope="row"><a href="${m.guide}">${m.label}</a></th>${problems
          .map(t => `<td data-taste="${t.label}">${FIXES[m.key][t.key].change}</td>`)
          .join("")}</tr>`,
    ).join("\n")}
  </tbody>
</table>`;

// "<" escaped so the JSON can never close the script tag.
const data = JSON.stringify({
  fixes: FIXES,
  guides: Object.fromEntries(FIX_METHODS.map(m => [m.key, { label: m.label, href: m.guide }])),
}).replace(/</g, "\\u003c");

const body = `
<style>
  .fx { background: #2C1A0E; padding: 40px 20px 52px; }
  .fx-inner { max-width: 640px; margin: 0 auto; }
  .fx h1 { font-family: 'Fraunces', Georgia, serif; font-weight: 500; font-size: clamp(30px, 6vw, 46px); line-height: 1.12; color: #FAF7F2; margin-bottom: 12px; }
  .fx .lead { font-size: 17px; color: #C9B5A3; margin-bottom: 30px; }
  .fx fieldset { border: 0; margin: 0 0 26px; min-width: 0; }
  .fx legend { font-size: 16px; font-weight: 600; color: #FAF7F2; margin-bottom: 12px; padding: 0; }
  .fx-pills { display: flex; flex-wrap: wrap; gap: 9px; }
  .fx-pill { position: relative; cursor: pointer; }
  .fx-pill input { position: absolute; inset: 0; opacity: 0; cursor: pointer; }
  .fx-pill span { display: block; padding: 11px 17px; border-radius: 100px; border: 1.5px solid #6B4A35; color: #F0E4D8; font-size: 15px; font-weight: 500; }
  .fx-pill:hover span { border-color: #D4B99A; }
  .fx-pill input:checked + span { background: #FAF7F2; border-color: #FAF7F2; color: #2C1A0E; }
  .fx-pill input:focus-visible + span { outline: 3px solid #E0A35C; outline-offset: 2px; }
  .fx-result { background: #FAF7F2; border-radius: 18px; padding: 28px 24px; margin-top: 6px; scroll-margin-top: 70px; }
  .fx-result[hidden] { display: none; }
  .fx-result .for { font-size: 14px; color: #6B4226; margin-bottom: 6px; }
  .fx-result h2 { font-family: 'Fraunces', Georgia, serif; font-weight: 500; font-size: clamp(27px, 6vw, 36px); line-height: 1.15; color: #2C1A0E; margin-bottom: 12px; }
  .fx-result p { font-size: 16px; line-height: 1.65; color: #3D2010; }
  .fx-next { border-top: 1px solid #E0D5C8; margin-top: 20px; padding-top: 20px; }
  .fx-next .download-btns { justify-content: flex-start; margin: 16px 0 14px; }
  .fx-next a.guide { color: #6B4226; font-size: 15px; text-underline-offset: 3px; }
  .fx-table th a { color: #2C1A0E; }
  @media (min-width: 700px) { .fx-table { display: table; } .fx-table th, .fx-table td { white-space: normal; } }
  /* Phones: one block per brewer, so no fix is hidden off the side. */
  @media (max-width: 699px) {
    .fx-table, .fx-table tbody, .fx-table tr, .fx-table th, .fx-table td { display: block; white-space: normal; }
    .fx-table thead { display: none; }
    .fx-table tr { border: 1px solid #E0D5C8; border-radius: 12px; overflow: hidden; margin-bottom: 14px; }
    .fx-table td { display: grid; grid-template-columns: 8.5em 1fr; gap: 12px; }
    .fx-table td::before { content: attr(data-taste); color: #6B4226; }
    .fx-table tr:last-child td:not(:last-child) { border-bottom: 1px solid #E0D5C8; }
    .fx-table td:last-child { border-bottom: none; }
  }
  noscript p { color: #F0E4D8; }
</style>
<section class="fx">
  <div class="fx-inner">
    <h1>What's wrong with your coffee?</h1>
    <p class="lead">Two taps, one change to make on your next cup. No download, no email.</p>
    <form id="fx-form">
      <fieldset><legend>How did you brew it?</legend><div class="fx-pills">${pills("method", FIX_METHODS)}</div></fieldset>
      <fieldset><legend>How did it taste?</legend><div class="fx-pills">${pills("taste", FIX_TASTES)}</div></fieldset>
    </form>
    <noscript><p>The table below has every answer.</p></noscript>
    <div class="fx-result" id="fx-result" role="status" hidden>
      <p class="for" id="fx-for"></p>
      <h2 id="fx-change"></h2>
      <p id="fx-why"></p>
      <div class="fx-next">
        <p>Change only that, then taste again. The free app remembers what you changed on each coffee and works out the next step from there.</p>
        ${DOWNLOAD_BTNS}
        <a class="guide" id="fx-guide" href="/"></a>
      </div>
    </div>
  </div>
</section>
<div class="content-body">
  <h2>Every fix on one page</h2>
  <p>I own a caf&eacute; in Hamilton and dial in espresso every morning. This is where I'd start with each of these cups. Make one change at a time, or you won't know which one worked.</p>
  ${table}
  <h2>When the cup is two things at once</h2>
  <p>Sour and thin? Fix the sour first. Once that's gone, the cup often feels fuller without adding any coffee. Same with bitter and weak: sort the bitterness, then see if it still needs more coffee.</p>
</div>
<script type="application/json" id="fx-data">${data}</script>
<script>
(function () {
  var d = JSON.parse(document.getElementById("fx-data").textContent);
  var form = document.getElementById("fx-form");
  var box = document.getElementById("fx-result");
  function $(id) { return document.getElementById(id); }
  function track(name, p) { if (typeof gtag === "function") gtag("event", name, p); }
  function picked(n) { var el = form.querySelector('input[name="' + n + '"]:checked'); return el ? el.value : ""; }
  function render(byUser) {
    var m = picked("method"), t = picked("taste");
    if (!m || !t) return;
    var fix = d.fixes[m][t], g = d.guides[m];
    var tasteLabel = form.querySelector('input[name="taste"]:checked').nextElementSibling.textContent;
    $("fx-for").textContent = g.label + ", " + tasteLabel.toLowerCase();
    $("fx-change").textContent = fix.change;
    $("fx-why").textContent = fix.why;
    $("fx-guide").textContent = "Read the " + g.label + " guide";
    $("fx-guide").href = g.href;
    box.hidden = false;
    if (byUser) {
      var q = new URLSearchParams(location.search);
      q.set("method", m); q.set("taste", t);
      history.replaceState(null, "", "?" + q.toString());
      var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "nearest" });
    }
    track("fix_shown", { method: m, taste: t });
  }
  form.addEventListener("change", function () { render(true); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  box.querySelector(".store-btn-ios").addEventListener("click", function () {
    track("fix_app_store_click", { method: picked("method"), taste: picked("taste") });
  });
  // Posts and guides can link straight to an answer: ?method=espresso&taste=sour
  var q = new URLSearchParams(location.search);
  ["method", "taste"].forEach(function (n) {
    form.querySelectorAll('input[name="' + n + '"]').forEach(function (el) {
      if (el.value === q.get(n)) el.checked = true;
    });
  });
  render(false);
})();
</script>`;

export const fixMyCoffeeHtml = buildPage({
  title: "Coffee Tastes Bitter, Sour or Weak? Get One Fix",
  description:
    "Pick your brewer and how the cup tasted, and get the one thing to change next time. Espresso, V60, AeroPress, French press and more. Free, no download.",
  canonical: "https://www.coffeebrew.coach/fix-my-coffee",
  bodyHtml: body,
});

router.get("/fix-my-coffee", (_req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
  res.send(injectAppRating(fixMyCoffeeHtml, getAppRating()));
});

export default router;
