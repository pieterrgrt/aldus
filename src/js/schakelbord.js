// Schakelbord op de homepage: tik een stekkergat aan, de kabel springt over en de kop
// wisselt in één keer naar het stuk dat erbij hoort. Zonder JavaScript zijn de vijf rijen
// gewone links naar de stukken. Met "minder beweging" staat meteen het eindbeeld er.
(() => {
  const bord = document.querySelector(".bord");
  if (!bord) return;
  const stil = matchMedia("(prefers-reduced-motion: reduce)");
  const woord = bord.querySelector(".bord-woord");
  const link = bord.querySelector(".bord-titel a");
  const tijd = bord.querySelector(".bord-stuk time");

  const knoppen = [...bord.querySelectorAll(".bord-rijen a")].map((a) => {
    const knop = document.createElement("button");
    knop.type = "button";
    Object.assign(knop.dataset, a.dataset, { url: a.getAttribute("href") });
    knop.append(...a.querySelectorAll(".stekker, .verborgen, i"));
    a.replaceWith(knop);
    knop.addEventListener("click", () => kies(knop));
    return knop;
  });
  if (!knoppen.length) return;

  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "bord-kabel");
  svg.setAttribute("aria-hidden", "true");
  const paden = ["rand", "draad"].map((naam) => {
    const pad = document.createElementNS(ns, "path");
    pad.setAttribute("class", naam);
    svg.append(pad);
    return pad;
  });
  bord.append(svg);

  // De kop van de kabel (x, y) veert naar het midden van het gekozen gat.
  let x = 0, y = 0, vx = 0, vy = 0, doel = [0, 0], frame = 0, rekken = 0;

  function teken() {
    const b = bord.clientWidth, h = bord.clientHeight;
    const zwaai = Math.min(26, Math.abs(vy) * 1.4), r = b - 20 + zwaai;
    const d = `M${x} ${y}C${x + 34} ${y} ${r} ${y + 8} ${r} ${y + 52}S${b - 30 - zwaai} ${(y + h) / 2 + 40} ${b - 26} ${h + 30}`;
    for (const pad of paden) pad.setAttribute("d", d);
  }
  function eindbeeld() {
    cancelAnimationFrame(frame);
    clearInterval(rekken);
    frame = 0;
    [x, y] = doel;
    vx = vy = 0;
    woord.style.fontStretch = "";
    teken();
  }
  function stap() {
    vx = (vx + (doel[0] - x) * 0.16) * 0.72;
    vy = (vy + (doel[1] - y) * 0.16) * 0.72;
    x += vx;
    y += vy;
    if (Math.abs(vx) + Math.abs(vy) + Math.abs(doel[0] - x) + Math.abs(doel[1] - y) < 0.3) return eindbeeld();
    teken();
    frame = requestAnimationFrame(stap);
  }
  function richt() {
    const gat = bord.querySelector('[aria-pressed="true"] i').getBoundingClientRect();
    const vlak = bord.getBoundingClientRect();
    doel = [gat.left - vlak.left + gat.width / 2, gat.top - vlak.top + gat.height / 2];
  }

  function kies(knop) {
    if (knop.getAttribute("aria-pressed") === "true") return;
    for (const k of knoppen) k.setAttribute("aria-pressed", String(k === knop));
    const { woord: w, titel, datum, iso, url } = knop.dataset;
    woord.textContent = w;
    woord.classList.toggle("lang", w.length > 6);
    link.textContent = titel;
    link.href = url;
    tijd.textContent = datum;
    tijd.dateTime = iso;
    richt();
    if (stil.matches) return eindbeeld();
    x += 30;
    vy = -6;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(stap);
    // Het woord klapt in drie harde stappen op zijn breedte.
    const breedtes = ["62%", "125%", ""];
    clearInterval(rekken);
    const rek = () => {
      woord.style.fontStretch = breedtes.shift();
      if (!breedtes.length) clearInterval(rekken);
    };
    rek();
    rekken = setInterval(rek, 70);
  }

  knoppen.forEach((k, i) => k.setAttribute("aria-pressed", String(i === 0)));
  new ResizeObserver(() => { richt(); eindbeeld(); }).observe(bord);
  new IntersectionObserver(([item]) => { if (!item.isIntersecting && frame) eindbeeld(); }).observe(bord);
})();
