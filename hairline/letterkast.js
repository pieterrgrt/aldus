/**
 * Letterkast: a compositor's type case, three rows of compartments of uneven
 * width, each holding a few sorts. The sorts near the pointer rise out of their
 * compartments, the nearer the higher; the read-out names the compartment's
 * letter. At rest the sorts of the e, the widest compartment, stand stepped,
 * and the tallest is the bright mark. The slider is the reach, in world units.
 */
const {
  Cam, clamp, facing, fit, hull, open, poly, proj, unproj, ringAt, rrect, run, seg, rings, prism, solid, put,
  spring, stepS, disposer, mk, pointer, register,
} = HL;

const ROWS = [
  { w: [20, 20, 28, 20, 20, 24], l: ["b", "c", "d", "i", "s", "f"] },
  { w: [24, 40, 24, 22, 22], l: ["l", "e", "n", "o", "t"] },
  { w: [22, 22, 30, 22, 36], l: ["u", "r", "a", "h", "spatie"] },
];
const XL = 132, RD = 28, YL = ROWS.length * RD, WT = 3, WR = 4, WH = 10, DT = 1.6;
const SX = 4.6, SY = 5.6, SH = 17, PITCH = 6.6, LIFT = 22;

const LR = (pts) => (pts[0][0] <= pts[pts.length - 1][0] ? pts : pts.slice().reverse());

/** Every compartment with its letter and box, and the sorts standing in it, in a line along x. */
function layout() {
  const vakken = [], sorts = [];
  ROWS.forEach((row, r) => {
    let x = 0;
    row.w.forEach((w, c) => {
      const v = { r, l: row.l[c], x0: x, x1: x + w, y0: r * RD, y1: (r + 1) * RD, sorts: [] };
      const n = Math.max(1, Math.floor(w / 8)), mid = x + w / 2, ym = v.y0 + RD / 2;
      for (let k = 0; k < n; k++) {
        const cx = mid + (k - (n - 1) / 2) * PITCH;
        const s = { v, cx, cy: ym + ((k % 2) - 0.5) * 2.2, k, n };
        v.sorts.push(s); sorts.push(s);
      }
      vakken.push(v); x += w;
    });
  });
  return { vakken, sorts };
}

/** The resting lift: the e's sorts stand stepped, highest in the middle; every other sort sits down. */
const restLift = (s) => (s.v.l === "e" ? [4, 9, 15, 9, 4][s.k] || 0 : 0);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let R = value;

  const C = Cam(45, 0.5, 1.68);
  fit(C, [[-WT, -WT, 0], [XL + WT, YL + WT, 0], [XL + WT, -WT, 0], [-WT, YL + WT, 0], [0, 0, SH + LIFT], [XL, 0, SH + LIFT]], 200, 170);
  const P = proj(C), front = facing(C);
  const outer = rrect(-WT, -WT, XL + WT, YL + WT, WR, 5), inner = rrect(0, 0, XL, YL, WR - WT + 1, 5);
  const { vakken, sorts } = layout();

  const g = mk("g", {}, svg);
  // the case, far half: body, rim and the floor seam along the far walls
  mk("path", { d: poly(hull(ringAt(P, outer, 0).concat(ringAt(P, outer, WH)))), class: "sil" }, g);
  mk("path", { d: poly(ringAt(P, inner, WH)), class: "nf" }, g);
  mk("path", { d: open(ringAt(P, run(inner, (q) => !front(q)), 1.5)), class: "nf lo" }, g);

  const plate = (x0, y0, x1, y1, z1) => { const [ring, cr] = rings(x0, y0, x1, y1, 0.7, 0.35); return prism(P, front, ring, cr, 0, z1); };

  // row by row from the back: its short dividers and sorts by x, then the long divider in front of it
  ROWS.forEach((row, r) => {
    const items = [];
    let x = 0;
    row.w.slice(0, -1).forEach((w) => { x += w; items.push({ key: x, div: plate(x - DT / 2, r * RD, x + DT / 2, (r + 1) * RD, WH - 1) }); });
    for (const s of sorts) if (s.v.r === r) items.push({ key: s.cx - SX / 2, s });
    items.sort((a, b) => a.key - b.key);
    for (const it of items) {
      const el = solid(g);
      if (it.div) { put(el, it.div); continue; }
      const s = it.s;
      s.el = el;
      s.face = mk("path", { class: "nf lo" }, el.g);
      s.nick = mk("path", { class: "nf lo" }, el.g);
      s.z = spring(restLift(s));
      s.drawn = null;
    }
    if (r < ROWS.length - 1) put(solid(g), plate(0, (r + 1) * RD - DT / 2, XL, (r + 1) * RD + DT / 2, WH - 1));
  });

  // the case, near half: one opaque piece in front of everything
  const iF = LR(ringAt(P, run(inner, front), WH)), oT = LR(ringAt(P, run(outer, front), WH)), oB = LR(ringAt(P, run(outer, front), 0));
  mk("path", { d: poly([...iF, oT[oT.length - 1], ...oB.slice().reverse(), oT[0]]), class: "fo" }, g);
  mk("path", { d: open(oT), class: "nf lo" }, g);
  mk("path", { d: open(iF), class: "nf" }, g);
  mk("path", { d: open([oT[0], ...oB, oT[oT.length - 1]]), class: "nf sil" }, g);

  const [sRing, sIn] = rings(-SX / 2, -SY / 2, SX / 2, SY / 2, 0.8, 0.5);
  const at = (ring, dx, dy) => ring.map((q) => ({ ...q, u: q.u + dx, v: q.v + dy }));
  function draw(s, z) {
    if (s.drawn !== null && Math.abs(s.drawn - z) < 0.01) return;
    s.drawn = z;
    const z0 = Math.max(0, z), z1 = z0 + SH;
    put(s.el, prism(P, front, at(sRing, s.cx, s.cy), at(sIn, s.cx, s.cy), z0, z1));
    s.face.setAttribute("d", poly(ringAt(P, rrect(s.cx - 1.3, s.cy - 1.7, s.cx + 1.3, s.cy + 1.7, 0.5, 3), z1)));
    // the nick: a groove across the sort's front face, low down
    s.nick.setAttribute("d", seg(P(s.cx - SX / 2, s.cy + SY / 2, z0 + 3.2), P(s.cx + SX / 2, s.cy + SY / 2, z0 + 3.2)));
  }

  const B = register(stage, (dt) => {
    let moving = false;
    for (const s of sorts) { if (stepS(s.z, dt)) moving = true; draw(s, s.z.x); }
    return moving;
  });
  bag.add(B.unregister);

  const restMark = sorts.find((s) => s.v.l === "e" && s.k === 2);
  let lit;
  function light(v) {
    if (v === lit) return;
    lit = v;
    for (const s of sorts) s.el.sil.classList.toggle("hi", v ? s.v === v : s === restMark);
    read.textContent = v ? v.l : "rest";
  }
  light(null);

  /** The pointer on the ground plane, which never moves: sorts rise with nearness, clamped, and the compartment under it is named. */
  function move([sx, sy]) {
    const [x, y] = unproj(C, sx, sy, 0);
    for (const s of sorts) {
      const d = Math.hypot(s.cx - x, s.cy - y) / R;
      const f = d < 1 ? 0.12 + 0.88 * (1 - d) * (1 - d) : 0.04;
      s.z.t = clamp(f * LIFT, 0, LIFT);
    }
    light(vakken.find((v) => x >= v.x0 && x < v.x1 && y >= v.y0 && y < v.y1) || null);
    B.wake();
  }
  function leave() { for (const s of sorts) s.z.t = restLift(s); light(null); B.wake(); }

  bag.add(pointer(stage, { move, leave }));
  bag.add(() => svg.replaceChildren());
  return { set: (v) => { R = v; }, destroy: bag.dispose };
}

hairline({
  name: "letterkast",
  means: "A compositor's type case: the sorts near the pointer rise out of their compartments, and the read-out names the letter.",
  rules: [1, 3, 5, 9],
  range: [16, 30, 48],
  tour: [[170, 180], [220, 165], [225, 240], null],
  mount,
});
