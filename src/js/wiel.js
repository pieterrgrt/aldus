// Homepage-kop: "Aldus" staat stil, rechts draait een wiel (zoals de wekker op de iPhone).
// Bij het laden draait het één keer langs alle woorden en valt stil op het laatste
// ("de tekst"); daarna schuift het elke paar seconden één woord door.
// Zonder JavaScript of met "minder beweging" staat er gewoon "Aldus de tekst."
(() => {
  const wiel = document.querySelector(".aldus .wiel");
  if (!wiel) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let woorden;
  try { woorden = JSON.parse(wiel.dataset.woorden); } catch { return; }
  if (!Array.isArray(woorden) || woorden.length < 2) return;

  const n = woorden.length;
  const woord = (i) => woorden[((Math.round(i) % n) + n) % n] + ".";
  const BEREIK = 1; // zichtbaar boven en onder het midden

  // Schermlezers krijgen een vaste kop; het wiel zelf is decoratie.
  const kop = wiel.closest("h1");
  kop.setAttribute("aria-label", kop.textContent.replace(/\s+/g, " ").trim());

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

  let p = 0;            // huidige positie (in woorden, mag een breuk zijn)
  let breedteVan = null;

  function teken() {
    const basis = Math.floor(p);
    regels.forEach((r, k) => {
      const i = basis - BEREIK + k;
      const d = i - p; // afstand tot het midden
      const a = Math.abs(d);
      r.textContent = woord(i);
      r.style.transform = `translateY(${d * 0.92}lh) rotateX(${-d * 32}deg)`;
      r.style.opacity = Math.max(0, 1 - a * 0.65);
    });
    const midden = Math.round(p);
    if (midden !== breedteVan) {
      breedteVan = midden;
      maat.textContent = woord(midden);
      wiel.style.width = maat.offsetWidth + "px";
    }
  }

  // Beweeg van p naar doel in duur ms, met een uitloop als een wiel dat afremt.
  function naar(doel, duur) {
    return new Promise((klaar) => {
      const van = p, start = performance.now();
      const uit = (t) => 1 - Math.pow(1 - t, 4);
      function stap(nu) {
        const t = Math.min(1, (nu - start) / duur);
        p = van + (doel - van) * uit(t);
        teken();
        if (t < 1) requestAnimationFrame(stap); else klaar();
      }
      requestAnimationFrame(stap);
    });
  }

  const wacht = (ms) => new Promise((r) => setTimeout(r, ms));

  async function loop() {
    teken();
    await wacht(350);
    await naar(n - 1 + n, 2600); // één keer rond, stil op het laatste woord
    for (;;) {
      await wacht(3200);
      if (document.hidden) continue;
      await naar(p + 1, 750);
    }
  }
  loop();
})();
