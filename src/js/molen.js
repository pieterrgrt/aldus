// Rolodex op de homepage: één kaart per datum waarop een regel gaat gelden, op volgorde van tijd.
// Hij opent bij de regel die het laatst is ingegaan. Slepen draait de trommel mee met de hand en
// klikt bij loslaten vast op een kaart; een tik geeft de volgende. Aan het begin en het eind stopt hij.
// De tekening staat in rolodex.js, op de engine van Hairline (hairline.js); die laat bij "minder
// beweging" meteen het eindbeeld zien. Zonder JavaScript staat er één kaart, zonder tekening.
window.hairline = (figuur) => {
  const molen = document.querySelector(".molen");
  if (!molen) return;
  const vind = (naam) => molen.querySelector(naam);
  const toneel = vind(".molen-toneel");
  const kaart = vind(".molen-kaart");
  const link = vind(".molen-titel a");
  const tijd = vind("time");
  const termijnen = [...molen.querySelectorAll(".molen-kaarten a")];
  const laatste = termijnen.length - 1;
  const PER_KAART = 48; // px slepen per kaart
  const DAG = 864e5;

  const nu = new Date();
  const vandaag = Date.UTC(nu.getFullYear(), nu.getMonth(), nu.getDate());
  const dagenTot = (a) => Math.round((Date.parse(a.dataset.iso) - vandaag) / DAG);
  const trommel = figuur.mount({ stage: toneel, svg: toneel.querySelector("svg"), read: {} }, figuur.range[1], { n: termijnen.length * 2, hand: false });
  let stand = 0; // aantal kaarten na de eerste
  let getoond = -1;

  /** Hele kalendermaanden tussen vandaag en een datum, vooruit of terug. */
  function maandenTot(iso) {
    const [a, b] = [new Date(vandaag), new Date(iso)].sort((x, y) => x - y);
    const maanden = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
    return b.getUTCDate() < a.getUTCDate() ? maanden - 1 : maanden;
  }
  /** „Geldt sinds 20 dagen”, „Over 11 maanden”: dagen tot twee maanden, maanden tot twee jaar, dan jaren. */
  function hoeLang(a) {
    const dagen = dagenTot(a);
    if (dagen === 0) return "Geldt vanaf vandaag";
    const d = Math.abs(dagen);
    const maanden = maandenTot(a.dataset.iso);
    const duur = d === 1 ? "1 dag" : maanden < 2 ? `${d} dagen` : maanden < 24 ? `${maanden} maanden` : `${Math.floor(maanden / 12)} jaar`;
    return dagen < 0 ? `Geldt sinds ${duur}` : `Over ${duur}`;
  }

  function toon(p) {
    const i = Math.min(laatste, Math.max(0, Math.round(p)));
    if (i === getoond) return;
    getoond = i;
    const a = termijnen[i];
    const { iso, datum, dag, jaar, regel } = a.dataset;
    tijd.dateTime = iso;
    tijd.firstElementChild.textContent = datum;
    vind(".molen-dag").textContent = dag;
    vind(".molen-jaar").textContent = jaar;
    vind(".molen-stand").textContent = hoeLang(a);
    vind(".molen-regel span").textContent = regel;
    link.textContent = a.textContent;
    link.href = a.getAttribute("href");
    for (const knop of molen.querySelectorAll("[data-stap]")) {
      knop.ariaDisabled = String(i === (knop.dataset.stap > 0 ? laatste : 0));
    }
  }
  function draai(p, meteen) {
    stand = Math.min(laatste, Math.max(0, p));
    trommel.turn(stand, meteen);
    toon(stand);
    kaart.ariaBusy = "false";
  }
  draai(termijnen.findLastIndex((a) => dagenTot(a) <= 0), true);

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

  // Naar links slepen is naar latere datums, zoals bladeren. Omhoog en omlaag blijft scrollen.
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
    kaart.ariaBusy = "true"; // een schermlezer noemt pas de kaart waarop de trommel stilstaat
    stand = Math.min(laatste + 0.4, Math.max(-0.4, greep.van - dx / PER_KAART)); // geeft aan de randen iets mee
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
