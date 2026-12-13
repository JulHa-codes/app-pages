// Spracherkennung: deutsche Seiten leiten Besucher mit anderer Browsersprache nach en/ weiter.
(() => {
  const enUrl = document.currentScript.dataset.en; // nur auf deutschen Seiten gesetzt

  // Manuelle Wahl über den Umschalter merken.
  addEventListener("click", e => {
    const a = e.target.closest("a[data-lang]");
    if (a) try { localStorage.setItem("lang", a.dataset.lang); } catch {}
  });

  // Suchmaschinen nicht weiterleiten, sonst werden die deutschen Seiten evtl. nicht indexiert.
  if (!enUrl || /bot|crawl|spider|slurp|lighthouse|inspectiontool/i.test(navigator.userAgent)) return;

  let saved;
  try { saved = localStorage.getItem("lang"); } catch {}
  const lang = saved || navigator.languages?.[0] || navigator.language || "de";
  if (!lang.toLowerCase().startsWith("de")) location.replace(enUrl + location.search + location.hash);
})();
