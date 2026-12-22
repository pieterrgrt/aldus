// Zoekbalk op /zoeken/, met Pagefind. Staat in een eigen bestand (niet inline)
// omdat de Content-Security-Policy in docker/nginx.conf geen inline scripts toestaat.
window.addEventListener("DOMContentLoaded", () => {
  const plek = document.getElementById("zoeken");
  if (!plek) return;
  if (!window.PagefindUI) {
    const melding = document.createElement("p");
    melding.className = "meta";
    melding.textContent = plek.dataset.geenIndex;
    plek.replaceChildren(melding);
    return;
  }
  const ui = new PagefindUI({ element: "#zoeken", showSubResults: true, showImages: false, resetStyles: false });
  // Pagefind geeft het zoekveld alleen een title; schermlezers hebben een echt label nodig.
  const veld = plek.querySelector("input");
  if (veld) veld.setAttribute("aria-label", veld.title || veld.placeholder);
  const q = new URLSearchParams(location.search).get("q");
  if (q) ui.triggerSearch(q);
});
