// Shared by every demo, loaded in <head>: language (?lang=it|en, otherwise the browser's) and the "concept demo" notice.
// Pages are written in Italian; data-en holds the English text, data-en-<attr> the English attribute.
window.EN = (new URLSearchParams(location.search).get("lang") || (/^it/i.test(navigator.language) ? "it" : "en")) !== "it";
window.T = function (it, en) { return EN ? en : it; };
window.CALM = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.lang = EN ? "en" : "it";
document.addEventListener("DOMContentLoaded", function () {
  if (EN) {
    document.querySelectorAll("[data-en]").forEach(function (e) { e.innerHTML = e.dataset.en; });
    ["aria-label", "placeholder", "alt"].forEach(function (a) {
      document.querySelectorAll("[data-en-" + a + "]").forEach(function (e) { e.setAttribute(a, e.getAttribute("data-en-" + a)); });
    });
  }
  if (/[?&]shot=1/.test(location.search)) return document.documentElement.style.setProperty("--bar", "0px");
  var b = document.createElement("div");
  b.className = "lv-bar";
  b.setAttribute("role", "note");
  b.innerHTML = '<span>' + T("Demo di danton digital", "Demo by danton digital") + '<span class="long">. ' + T("Azienda e dati sono inventati.", "Company and data are fictional.") + '</span></span><a href="../../' + T("it", "en") + '/portfolio/" target="_top">' + T("Torna al portfolio", "Back to the portfolio") + "</a>";
  document.body.prepend(b);
});
