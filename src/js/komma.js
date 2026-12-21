// Merk in de kop: komma van komma's. Komt de muis erop, dan vliegen de komma's
// van de cursor weg door het scherm, groeien onderweg en komen daarna terug. Alleen met een muis
// (op een telefoon is het merk gewoon de link naar home) en niet bij "minder beweging".
(() => {
  const merk = document.querySelector(".kop .merk");
  const svg = merk && merk.querySelector(".komma-logo");
  if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const komma = [...svg.querySelectorAll("use")];
  const vb = svg.viewBox.baseVal;
  let bezig = false;

  merk.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse" || bezig) return;
    bezig = true;
    const r = svg.getBoundingClientRect();
    const u = vb.width / r.width;                       // schermpixels -> svg-eenheden
    const px = vb.x + (e.clientX - r.left) * u, py = vb.y + (e.clientY - r.top) * u;
    const ver = Math.hypot(innerWidth, innerHeight) * u;
    let klaar = 0;
    for (const k of komma) {
      const x = k.x.baseVal.value, y = k.y.baseVal.value;
      let dx = x - px, dy = y - py;
      const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const a = (Math.random() - 0.5) * 0.9;
      const vx = dx * Math.cos(a) - dy * Math.sin(a), vy = dx * Math.sin(a) + dy * Math.cos(a);
      const s = ver * (0.7 + Math.random() * 0.6), rot = (Math.random() - 0.5) * 720;
      const groei = 14 + Math.random() * 20;            // in de kop zijn ze klein: groeien tijdens de vlucht
      const uit = k.animate(
        [{ transform: "none" }, { transform: `translate(${vx * s}px, ${vy * s}px) rotate(${rot}deg) scale(${groei})` }],
        { duration: 900 + Math.random() * 400, delay: d * 2.2, easing: "cubic-bezier(.5,0,.9,.4)", fill: "forwards" });
      uit.finished
        .then(() => k.animate(
          [{ transform: `translate(${-vx * s * 0.6}px, ${-vy * s * 0.6}px) rotate(${-rot / 2}deg) scale(${groei / 2})` }, { transform: "none" }],
          { duration: 700, delay: 200 + Math.random() * 300, easing: "cubic-bezier(.1,.6,.2,1)", fill: "backwards" }).finished)
        .catch(() => {})
        .then(() => { uit.cancel(); if (++klaar === komma.length) bezig = false; });
    }
  });
})();
