// Homepage-kop: "Aldus" + een wiel dat draait zoals de wekker op de iPhone.
// Elk .wiel in de kop draait bij het laden één keer langs al zijn woorden en valt stil
// op het laatste. Een wiel met data-eenmaal="ja" blijft daarna staan (het linkerwiel, als
// site.wielLinks is ingevuld); de andere schuiven elke paar seconden één woord door.
// Zonder JavaScript of met "minder beweging" staat er gewoon de eindtekst ("Aldus de tekst.").
(() => {
  const wielen = document.querySelectorAll(".aldus .wiel");
  if (!wielen.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Schermlezers krijgen een vaste kop; de wielen zelf zijn decoratie.
  const kop = wielen[0].closest("h1");
  kop.setAttribute("aria-label", kop.textContent.replace(/\s+/g, " ").trim());

  const wacht = (ms) => new Promise((r) => setTimeout(r, ms));

  function maakWiel(wiel, { vertraging, duur }) {
    let woorden;
    try { woorden = JSON.parse(wiel.dataset.woorden); } catch { return; }
    if (!Array.isArray(woorden) || woorden.length < 2) return;
    const n = woorden.length;
    const punt = wiel.dataset.punt === "nee" ? "" : ".";
    const woord = (i) => woorden[((Math.round(i) % n) + n) % n] + punt;
    const BEREIK = 1; // zichtbaar boven en onder het midden

    wiel.textContent = "";
    wiel.classList.add("draait");
    const rol = document.createElement("span");
    rol.className = "rol";
    rol.setAttribute("aria-hidden", "true");
    const regels = [];
    for (let d = -BEREIK; d <= BEREIK + 1; d++) {
      const r = document.createElement("span");
      r.className = "regel";
      rol.append(r);
      regels.push(r);
    }
    const maat = document.createElement("span");
    maat.className = "maat";
    maat.setAttribute("aria-hidden", "true");
    wiel.append(rol, maat);

    let p = 0; // huidige positie (in woorden, mag een breuk zijn)
    let breedteVan = null;

    function teken() {
      const basis = Math.floor(p);
      regels.forEach((r, k) => {
        const i = basis - BEREIK + k;
        const d = i - p; // afstand tot het midden
        r.textContent = woord(i);
        r.style.transform = `translateY(${d * 0.92}lh) rotateX(${-d * 32}deg)`;
        r.style.opacity = Math.max(0, 1 - Math.abs(d) * 0.65);
        r.classList.toggle("midden", Math.abs(d) < 0.5);
      });
      const midden = Math.round(p);
      if (midden !== breedteVan) {
        breedteVan = midden;
        maat.textContent = woord(midden);
        wiel.style.width = maat.offsetWidth + "px";
      }
    }

    // Van p naar doel in duur ms, met een uitloop als een wiel dat afremt.
    function naar(doel, ms) {
      return new Promise((klaar) => {
        const van = p, start = performance.now();
        const uit = (t) => 1 - Math.pow(1 - t, 4);
        function stap(nu) {
          const t = Math.min(1, (nu - start) / ms);
          p = van + (doel - van) * uit(t);
          teken();
          if (t < 1) requestAnimationFrame(stap); else klaar();
        }
        requestAnimationFrame(stap);
      });
    }

    (async () => {
      teken();
      await wacht(vertraging);
      await naar(n - 1 + n, duur); // één keer rond, stil op het laatste woord
      if (wiel.dataset.eenmaal === "ja") { wiel.classList.add("stil"); return; }
      for (;;) {
        await wacht(3200);
        if (document.hidden) continue;
        await naar(p + 1, 750);
      }
    })();
  }

  // Een linkerwiel valt eerst stil, het rechter kort daarna.
  wielen.forEach((wiel, k) => maakWiel(wiel, { vertraging: 350 + k * 250, duur: 2300 + k * 400 }));
})();
