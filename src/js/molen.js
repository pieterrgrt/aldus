// Rolodex op de homepage: één kaart per stuk, de nieuwste vooraan. Slepen draait de trommel
// mee met de hand en klikt bij loslaten vast op een kaart; een tik geeft de volgende kaart.
// De kop wisselt mee naar het stuk van de kaart vooraan. De tekening staat in rolodex.js, op de
// engine van Hairline (hairline.js); die laat bij "minder beweging" meteen het eindbeeld zien.
// Zonder JavaScript staat het nieuwste stuk er gewoon, zonder tekening.
window.hairline = (figuur) => {
  const molen = document.querySelector(".molen");
  if (!molen) return;
  const toneel = molen.querySelector(".molen-toneel");
  const kop = molen.querySelector(".molen-stuk");
  const dag = molen.querySelector(".molen-dag");
  const link = molen.querySelector(".molen-titel a");
  const tijd = molen.querySelector("time");
  const stukken = [...molen.querySelectorAll(".molen-kaarten a")];
  const n = stukken.length;
  const PER_KAART = 48; // px slepen per kaart

  const trommel = figuur.mount({ stage: toneel, svg: toneel.querySelector("svg"), read: {} }, figuur.range[1], { n, hand: false });
  let stand = 0; // aantal kaarten verder dan de nieuwste; loopt rond
  let getoond = 0;

  function toon(p) {
    const i = ((Math.round(p) % n) + n) % n;
    if (i === getoond) return;
    getoond = i;
    const a = stukken[i];
    dag.textContent = a.dataset.dag;
    link.textContent = a.textContent;
    link.href = a.getAttribute("href");
    tijd.textContent = a.dataset.datum;
    tijd.dateTime = a.dataset.iso;
  }
  function draai(p) {
    stand = p;
    trommel.turn(p);
    toon(p);
    kop.ariaBusy = "false";
  }

  for (const knop of molen.querySelectorAll("[data-stap]")) {
    knop.addEventListener("click", () => draai(stand + Number(knop.dataset.stap)));
  }
  molen.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return; // terug en vooruit blijven van de browser
    const stap = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!stap) return;
    e.preventDefault();
    draai(stand + stap);
  });

  // Naar links slepen is naar oudere stukken, zoals bladeren. Omhoog en omlaag blijft scrollen.
  let greep = null;
  toneel.addEventListener("pointerdown", (e) => {
    if (greep || e.button) return;
    greep = { id: e.pointerId, x: e.clientX, van: stand, gesleept: false };
    toneel.setPointerCapture(e.pointerId);
  });
  toneel.addEventListener("pointermove", (e) => {
    if (e.pointerId !== greep?.id) return;
    const dx = e.clientX - greep.x;
    if (!greep.gesleept && Math.abs(dx) < 6) return;
    greep.gesleept = true;
    kop.ariaBusy = "true"; // een schermlezer noemt pas de kaart waarop de trommel stilstaat
    stand = greep.van - dx / PER_KAART;
    trommel.turn(stand, true);
    toon(stand);
  });
  toneel.addEventListener("pointerup", (e) => {
    if (e.pointerId !== greep?.id) return;
    const { gesleept, van } = greep;
    greep = null;
    draai(gesleept ? Math.round(stand) : van + 1);
  });
  toneel.addEventListener("pointercancel", (e) => {
    if (e.pointerId !== greep?.id) return;
    greep = null;
    draai(Math.round(stand));
  });
};
