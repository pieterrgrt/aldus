/**
 * Rolodex: seventeen index cards on a drum between two side plates. The card
 * in front stands up with its face to the reader; the ones already read have
 * flopped over the gap, the rest wrap round the back. The pointer's x turns the
 * drum to a card. The slider is the width of the gap, in degrees.
 *
 * The pattern: one number, the turn of the drum, on the discrete clock. A
 * card's angle follows from its place in the round, so the paint order does too.
 * On the homepage js/molen.js drives `turn` itself and passes `hand: false`.
 */
const {
  Cam, clamp, facing, fillet, fit, hull, poly, prism, proj, put, rad, rings, seg,
  tdone, tset, tval, tween, disposer, mk, pointer, register, solid,
} = HL;

const W = 92, H0 = 72, R0 = 13, R1 = 60, TAB = 7, TW = 24, TABS = [5, 34, 63], TK = 1.1;
const FACE = 97, VIEW = 39.2; // the front card's angle, and the angle the camera looks along, both in the y-z plane
const X0 = -8, X1 = W + 8, PT = 4;

/** The outline of a card in its own plane: u along the drum, v out from the axis; two slots hold it on the rings. */
function outline(t0) {
  const a = 20, b = W - 20, s = 5, d = 7, v = R0 + 2;
  return fillet(
    [[2, v], [a - s, v], [a - s, v + d], [a + s, v + d], [a + s, v], [b - s, v], [b - s, v + d], [b + s, v + d], [b + s, v], [W - 2, v],
      [W, R1], [t0 + TW, R1], [t0 + TW - 2, R1 + TAB], [t0 + 2, R1 + TAB], [t0, R1], [0, R1]],
    [2, 1, 2, 2, 1, 1, 2, 2, 1, 2, 3, 1.5, 2.4, 2.4, 1.5, 3],
  );
}

/** A flat part standing across the drum at x, `t` thick: its far face's hull and its near face. */
function plate(P, shape, x, t) {
  const far = shape.map(([y, z]) => P(x, y, z)), near = shape.map(([y, z]) => P(x + t, y, z));
  return { sil: poly(hull(far.concat(near))), crease: poly(near) };
}

/** A round part on the axis, from x to x + t. */
function round(P, r, x, t) {
  return plate(P, Array.from({ length: 40 }, (_, k) => [r * Math.cos(rad(k * 9)), H0 + r * Math.sin(rad(k * 9))]), x, t);
}

function mount({ stage, svg, read }, value, { n = 17, hand = true } = {}) {
  const bag = disposer();
  let gap = value;

  const C = Cam(45, 0.5, 1.56), R = R1 + TAB;
  fit(C, [[X0 - 9, -34, 0], [X1 + 14, 34, 0], [X1, -34, 0], [X0, 34, 0], [0, 0, H0 + R], [W, 0, H0 + R], [0, R, H0], [W, R, H0]], 200, 164);
  const P = proj(C), front = facing(C);

  const part = (paths, parent) => { const s = solid(parent); put(s, paths); return s; };
  const g = mk("g", {}, svg);
  const [ring, inner] = rings(X0 - 5, -34, X1 + 5, 34, 7, 1.6);
  part(prism(P, front, ring, inner, 0, 5), g);

  // a side plate: broad on the foot, round at the axle
  const side = fillet([[-22, 5], [22, 5], [9, H0 + 9], [-9, H0 + 9]], [1, 1, 8, 8], 8);
  part(round(P, 9, X0 - PT - 7, 7), g);
  part(plate(P, side, X0 - PT, PT), g);

  const drum = mk("g", {}, g), hub = part(round(P, R0, 1, W - 2), drum);
  for (const x of [14, W - 26]) mk("path", { d: round(P, R0 + 1.5, x, 12).sil }, hub.g);

  const cards = Array.from({ length: n }, (_, i) => {
    const grp = mk("g", {}, drum);
    return {
      shape: outline(TABS[i % 3]), grp, near: null, deg: null,
      back: mk("path", { class: "lo" }, grp), face: mk("path", { class: "sil" }, grp),
      head: mk("path", { class: "nf" }, grp), rules: mk("path", { class: "nf lo" }, grp),
    };
  });

  part(plate(P, side, X1, PT), g);
  part(round(P, 9, X1 + PT, 8), g);
  mk("path", { d: round(P, 4, X1 + PT, 8).crease, class: "lo" }, g);

  /** Where card i stands when the drum has turned p cards on: the pack wraps round the back, the last step crosses the gap. */
  function angle(i, p) {
    const o = (((i - p) % n) + n) % n, pack = 360 - gap;
    return FACE + (o <= n - 1 ? (pack * o) / Math.max(1, n - 1) : pack + gap * (o - n + 1));
  }

  function draw(cd, deg) {
    if (cd.deg === deg) return;
    cd.deg = deg;
    const c = Math.cos(rad(deg)), s = Math.sin(rad(deg));
    const w = (u, v, off = 0) => P(u, v * c - off * s, H0 + v * s + off * c);
    const seen = Math.sin(rad(deg - VIEW)) > 0; // the written side turns to the reader
    cd.back.setAttribute("d", poly(cd.shape.map(([u, v]) => w(u, v, seen ? TK : 0))));
    cd.face.setAttribute("d", poly(cd.shape.map(([u, v]) => w(u, v, seen ? 0 : TK))));
    cd.head.setAttribute("d", seen ? seg(w(8, R1 - 9), w(W - 26, R1 - 9)) : "");
    cd.rules.setAttribute("d", seen ? [17, 24, 31].map((d) => seg(w(8, R1 - d), w(W - 8, R1 - d))).join("") : "");
    cd.near = 180 - Math.abs((((deg - VIEW) % 360) + 360) % 360 - 180);
  }

  let order = "", lit = null;
  function show(p) {
    cards.forEach((cd, i) => draw(cd, angle(i, p)));
    // the nearer a card's plane is to the line of sight, the later it is painted; the hub parts the two halves
    const list = cards.map((cd, i) => [cd.near, cd.grp, i]).concat([[90, hub.g, "h"]]).sort((a, b) => b[0] - a[0]);
    const key = list.map((q) => q[2]).join();
    if (key !== order) { drum.append(...list.map((q) => q[1])); order = key; }
    const on = cards[((Math.round(p) % n) + n) % n];
    if (on === lit) return;
    for (const cd of [lit, on]) if (cd) for (const el of [cd.face, cd.head]) el.classList.toggle("hi", cd === on);
    lit = on;
  }

  const at = tween(0);
  const B = register(stage, (_dt, now) => { show(tval(at, now)); return !tdone(at, now); });
  bag.add(B.unregister);

  /** Turns the drum to p cards on; `held` follows the hand with no clock between. */
  function turn(p, held) {
    if (held) { at.from = at.to = p; at.t0 = -1e9; show(p); }
    tset(at, p, performance.now(), 0);
    B.wake();
  }

  if (hand) {
    // the pointer's x picks the card: static columns across the stage
    const pick = ([x]) => clamp(Math.floor(((x - 60) / 280) * n), 0, n - 1);
    bag.add(pointer(stage, {
      move: (q) => { const i = pick(q); turn(i); read.textContent = `card ${String(i + 1).padStart(2, "0")}`; },
      leave: () => { turn(0); read.textContent = "rest"; },
    }));
  }
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { gap = v; B.wake(); }, destroy: bag.dispose, turn };
}

hairline({
  name: "rolodex",
  means: "Index cards on a drum: turn it and the next card stands up while the last one flops forward.",
  rules: [1, 5, 6, 9],
  range: [60, 92, 120],
  tour: [[120, 170], [210, 150], [290, 150], null],
  mount,
});
