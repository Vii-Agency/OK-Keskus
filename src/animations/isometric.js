// Väike isomeetrilise projektsiooni abiteek SVG-graafika jaoks.
// Koordinaadid: x – paremale-alla, y – vasakule-alla, z – üles.

export const ISO = {
  scale: 31,
  originX: 236,
  originY: 128,
  width: 600,
  height: 450,
};

const C = Math.cos(Math.PI / 6); // 0.866
const S = Math.sin(Math.PI / 6); // 0.5

export function iso(x, y, z = 0) {
  return [
    ISO.originX + (x - y) * C * ISO.scale,
    ISO.originY + (x + y) * S * ISO.scale - z * ISO.scale,
  ];
}

export const pts = (list) => list.map((p) => iso(...p).map((n) => n.toFixed(1)).join(',')).join(' ');

/** Risttahukas: tagastab nähtavad tahud (pealmine, vasak-eesmine, parem-eesmine). */
export function box(x, y, z, w, d, h) {
  const top = pts([
    [x, y, z + h],
    [x + w, y, z + h],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ]);
  const left = pts([
    [x, y + d, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x, y + d, z + h],
  ]);
  const right = pts([
    [x + w, y, z],
    [x + w, y + d, z],
    [x + w, y + d, z + h],
    [x + w, y, z + h],
  ]);
  return { top, left, right };
}

/** Rööpkülik vasak-eesmisel tahul (y = konstant) – akende jaoks. */
export function faceLeft(y, x, z, w, h) {
  return pts([
    [x, y, z],
    [x + w, y, z],
    [x + w, y, z + h],
    [x, y, z + h],
  ]);
}

/** Rööpkülik parem-eesmisel tahul (x = konstant). */
export function faceRight(x, y, z, d, h) {
  return pts([
    [x, y, z],
    [x, y + d, z],
    [x, y + d, z + h],
    [x, y, z + h],
  ]);
}

/** Punkt protsentides graafika suhtes – HTML-kihi paigutamiseks. */
export function toPercent(x, y, z) {
  const [px, py] = iso(x, y, z);
  return { left: `${(px / ISO.width) * 100}%`, top: `${(py / ISO.height) * 100}%`, px, py };
}
