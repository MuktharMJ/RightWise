import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
const ink = 0x241733,
  white = 0xfffafa,
  yellow = 0xffb600,
  teal = 0x08ad94,
  blue = 0x537af6,
  mint = 0x3ec991,
  pink = 0xff819a,
  brown = 0xa44c28;
function group(p, x = 0, y = 0, z = 0) {
  let g = new T.Group();
  g.position.set(x, y, z);
  p.add(g);
  return g;
}
function obj(p, geo, c, x, y, z) {
  let m = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ color: c, roughness: 0.43 }),
  );
  m.position.set(x, y, z);
  p.add(m);
  return m;
}
function ball(p, c, x, y, z, a, b = a, d = a) {
  let m = obj(p, new T.SphereGeometry(1, 32, 20), c, x, y, z);
  m.scale.set(a, b, d);
  return m;
}
function box(p, c, x, y, z, a, b, d, r = 0.07) {
  return obj(p, new RoundedBoxGeometry(a, b, d, 3, r), c, x, y, z);
}
function tube(p, c, pts, r) {
  return obj(
    p,
    new T.TubeGeometry(
      new T.CatmullRomCurve3(pts.map((t) => new T.Vector3(...t))),
      24,
      r,
      12,
      false,
    ),
    c,
    0,
    0,
    0,
  );
}
function ring(p, c, x, y, z, r, w) {
  return obj(p, new T.TorusGeometry(r, w, 14, 56), c, x, y, z);
}
function cyl(p, c, x, y, z, r, h) {
  return obj(p, new T.CylinderGeometry(r, r, h, 40), c, x, y, z);
}
function star(p, c, x, y, z, r, n = 5) {
  const s = new T.Shape(),
    v = (i) => {
      let a = (i * Math.PI) / n,
        b = i % 2 ? r * (n === 4 ? 0.29 : 0.64) : r;
      return new T.Vector2(-Math.sin(a) * b, Math.cos(a) * b);
    };
  for (let i = 0; i < n * 2; i++) {
    let a = v(i),
      b = v(i + 1),
      mid = a.clone().lerp(b, n === 5 ? 0.68 : 0.5);
    if (!i) s.moveTo(mid.x, mid.y);
    else s.lineTo(mid.x, mid.y);
    let end = b.clone().lerp(v(i + 2), n === 5 ? 0.32 : 0.5);
    s.quadraticCurveTo(b.x, b.y, end.x, end.y);
  }
  return obj(
    p,
    new T.ExtrudeGeometry(s, {
      depth: r * 0.14,
      bevelSegments: 10,
      bevelThickness: r * 0.19,
      bevelSize: r * (n === 4 ? 0.055 : 0.113),
      curveSegments: 16,
    }),
    c,
    x,
    y,
    z,
  );
}
function shield(p) {
  let s = new T.Shape();
  s.moveTo(0, 0.91);
  s.lineTo(0.84, 0.59);
  s.bezierCurveTo(0.82, -0.09, 0.84, -0.48, 0, -0.96);
  s.bezierCurveTo(-0.84, -0.48, -0.82, -0.09, -0.84, 0.59);
  s.closePath();
  for (let i = 0; i < 2; i++) {
    let m = obj(
      p,
      new T.ExtrudeGeometry(s, {
        depth: 0.15,
        bevelSize: 0.07,
        bevelThickness: 0.08,
        bevelSegments: 6,
      }),
      i ? 0x5781ff : 0x3049b7,
      0,
      0,
      i * 0.2,
    );
    if (i) m.scale.setScalar(0.87);
  }
  check(p, 0, 0, 0.47, 0.84);
}
function check(p, x, y, z, s) {
  let pts = [
    [-0.38, 0],
    [-0.1, -0.26],
    [0.39, 0.28],
  ].map(([a, b]) => [a * s + x, b * s + y, z]);
  tube(p, white, pts, 0.11 * s);
  for (let i of [0, 2]) ball(p, white, ...pts[i], 0.11 * s);
}
function paper(p) {
  box(p, 0xfffaff, 0, 0, 0, 1.48, 1.91, 0.24, 0.12);
  box(p, teal, -0.29, 0.52, 0.14, 0.52, 0.12, 0.05);
  for (let i = 0; i < 3; i++)
    box(p, 0x7bc4ba, 0, 0.21 - i * 0.28, 0.14, 1, 0.09, 0.05);
  ball(p, mint, 0.55, -0.51, 0.21, 0.43, 0.43, 0.12);
  check(p, 0.55, -0.51, 0.35, 0.56);
}
function book(p) {
  box(p, 0x006d65, 0, 0, 0, 1.56, 1.86, 0.43, 0.105);
  box(p, 0xffefde, 0.06, 0, 0, 1.47, 1.75, 0.32);
  box(p, teal, 0, 0, 0.22, 1.56, 1.86, 0.13);
  box(p, 0x00847b, -0.63, 0, 0.24, 0.16, 1.8, 0.14);
  box(p, 0xff7187, 0.39, -0.85, 0.09, 0.18, 0.53, 0.04);
  let g = group(p, 0.06, 0.05, 0.31);
  g.scale.setScalar(0.53);
  box(g, white, 0, 0, 0, 0.105, 1.38, 0.1);
  box(g, white, 0, 0.45, 0, 1.88, 0.095, 0.09);
  box(g, white, 0, -0.67, 0, 1.1, 0.15, 0.09);
  ball(g, yellow, 0, 0.62, 0, 0.15);
  for (let j of [-1, 1]) {
    tube(
      g,
      white,
      [
        [j * 0.35, -0.17, 0],
        [j * 0.7, 0.42, 0],
        [j * 1.04, -0.17, 0],
      ],
      0.042,
    );
    let b = ball(g, yellow, j * 0.7, -0.18, 0, 0.43, 0.16, 0.15);
  }
}
function bag(p) {
  let m = ring(p, brown, 0, 0.55, 0, 0.4, 0.12);
  box(p, 0xff7547, 0, -0.17, 0, 1.9, 1.46, 0.65, 0.19);
  box(p, 0xff9365, 0, 0.12, 0.24, 1.91, 0.8, 0.32, 0.14);
  box(p, 0xffdd82, 0, -0.19, 0.42, 0.37, 0.42, 0.15);
}
function shop(p) {
  box(p, 0xff8944, 0, -0.17, 0, 1.64, 1.58, 0.81, 0.18);
  for (let z of [-0.27, 0.27]) {
    let g = group(p, 0, 0.57, z);
    obj(
      g,
      new T.TorusGeometry(0.41, 0.093, 12, 36, Math.PI),
      0xffebc7,
      0,
      0,
      0,
    );
  }
  ball(p, 0xfff1c9, 0, -0.19, 0.41, 0.43, 0.43, 0.07);
  let g = group(p, 0, -0.19, 0.51);
  g.scale.setScalar(0.29);
  star(g, 0xff743d, 0, 0, 0, 1);
}
function cap(p) {
  cyl(p, 0x11756b, 0, -0.21, 0, 0.72, 0.68);
  box(p, 0x0db8ac, 0, 0.19, 0, 1.95, 0.2, 1.95).rotation.y = Math.PI / 4;
  ball(p, yellow, 0, 0.32, 0, 0.13);
  tube(
    p,
    yellow,
    [
      [0, 0.35, 0],
      [0.8, 0.33, 0.49],
      [0.97, 0.19, 0.54],
      [1, -0.46, 0.55],
    ],
    0.048,
  );
  ball(p, 0xffb018, 1, -0.52, 0.55, 0.13, 0.25, 0.13);
}
function house(p) {
  box(p, 0xfff4d9, 0, -0.29, 0, 1.65, 1.36, 1.26, 0.15);
  for (let i of [-1, 1])
    box(p, 0xff657b, i * 0.47, 0.57, 0, 1.46, 0.32, 1.56, 0.1).rotation.z =
      -i * 0.68;
  box(p, 0xca7461, 0, -0.61, 0.65, 0.52, 0.78, 0.08);
  ball(p, yellow, 0.15, -0.63, 0.72, 0.06);
  ball(p, blue, 0, 0.18, 0.67, 0.21, 0.21, 0.05);
}
function car(p) {
  box(p, blue, 0, -0.19, 0, 2, 0.81, 1.53, 0.3);
  box(p, 0x4973fa, 0, 0.31, -0.11, 1.64, 0.9, 1.23, 0.32);
  box(p, 0xc2efff, 0, 0.43, 0.32, 1.35, 0.48, 0.44, 0.12);
  for (let i of [-1, 1]) {
    ball(p, 0xffefac, i * 0.62, -0.14, 0.76, 0.21, 0.16, 0.05);
    for (let j of [-1, 1]) {
      ball(p, ink, i * 0.87, -0.55, j * 0.46, 0.21, 0.35, 0.35);
      ball(p, 0xe1e7fa, i * 1.05, -0.55, j * 0.46, 0.04, 0.19, 0.19);
    }
  }
  box(p, ink, 0, -0.38, 0.77, 0.67, 0.14, 0.05);
}
function care(g) {
  bag(g);
  box(g, white, 0, -0.16, 0.55, 0.8, 0.24, 0.15);
  box(g, white, 0, -0.16, 0.55, 0.24, 0.8, 0.15);
}
function safety(g) {
  shield(g);
  g.children[0].material.color.setHex(0xcf4b67);
  g.children[1].material.color.setHex(0xff738f);
}
function bank(g) {
  box(g, 0x159375, 0, 0, 0, 2, 1.36, 0.24, 0.16);
  box(g, yellow, -0.52, 0.16, 0.14, 0.41, 0.33, 0.05);
  box(g, white, -0.3, -0.31, 0.14, 0.91, 0.09, 0.06);
  ball(g, 0xff7554, 0.55, 0.26, 0.15, 0.22, 0.22, 0.04);
  ball(g, yellow, 0.74, 0.26, 0.17, 0.22, 0.22, 0.04);
}
export function model(p, key) {
  const g = group(p);
  ({ shop, cap, car, house, bag, shield, care, safety, bank, paper, book })[
    key
  ](g);
  g.rotation.set(key === "cap" ? 0.38 : 0.23, -0.42, -0.1);
  return g;
}
function character(p) {
  let g = group(p, 0, 0.02, 0);
  for (let k of [-1, 1]) {
    tube(
      g,
      ink,
      [
        [k * 0.48, -0.68, 0],
        [k * 0.56, -1.27, 0],
        [k * 0.8, -1.57, 0.22],
      ],
      0.117,
    );
    let foot = group(g, k * 0.86, -1.63, 0.24);
    foot.rotation.z = k * 0.31;
    foot.rotation.y = k * 0.45;
    ball(foot, 0x009f90, 0, 0, 0, 0.41, 0.32, 0.54);
    ball(foot, white, 0, -0.13, 0.05, 0.43, 0.2, 0.57);
    for (let j = 0; j < 2; j++)
      box(foot, white, 0, 0.22 - j * 0.06, 0.27 + j * 0.11, 0.33, 0.072, 0.075);
  }
  star(g, 0xffbf15, 0, 0, -0.34, 1.82);
  let face = group(g, 0, 0, 0.37);
  for (let k of [-1, 1]) {
    ring(face, ink, k * 0.54, 0.18, 0, 0.475, 0.061);
    ball(face, ink, k * 0.49, 0.16, 0.038, 0.102, 0.162, 0.062);
    ball(face, white, k * 0.49 - 0.024, 0.218, 0.094, 0.032);
    ball(face, 0xff805a, k * 0.93, -0.29, -0.015, 0.166, 0.087, 0.035);
  }
  tube(
    face,
    ink,
    [
      [-0.1, 0.22, 0],
      [0, 0.26, 0],
      [0.1, 0.22, 0],
    ],
    0.056,
  );
  tube(
    face,
    ink,
    [
      [-0.21, -0.31, 0.035],
      [-0.125, -0.433, 0.035],
      [0, -0.475, 0.035],
      [0.125, -0.433, 0.035],
      [0.21, -0.31, 0.035],
    ],
    0.045,
  );
  tube(
    g,
    ink,
    [
      [1.37, 0.14, 0],
      [1.96, 0.01, 0.14],
      [2.14, 0.5, 0.17],
    ],
    0.115,
  );
  let glove = group(g, 2.21, 0.75, 0.25);
  glove.rotation.z = -0.23;
  ball(glove, white, 0, 0, 0, 0.29, 0.32, 0.19);
  for (let j = -1; j <= 1; j++) {
    let f = ball(
      glove,
      white,
      j * 0.21,
      0.25 - Math.abs(j) * 0.06,
      0,
      0.11,
      0.27,
      0.105,
    );
    f.rotation.z = -j * 0.23;
  }
  ball(glove, white, -0.29, 0, 0.03, 0.13, 0.22, 0.12).rotation.z = 0.65;
  box(glove, white, 0, -0.26, 0, 0.49, 0.16, 0.37);
  tube(
    g,
    ink,
    [
      [-1.28, 0.13, 0],
      [-1.8, -0.19, 0.19],
      [-1.59, -0.65, 0.71],
    ],
    0.135,
  );
  let b = group(g, -1.18, -0.75, 0.76);
  book(b);
  b.scale.setScalar(0.63);
  b.rotation.set(0.07, 0.34, 0.25);
  ball(g, white, -1.64, -0.77, 1, 0.23, 0.28, 0.19);
  return { g, glove };
}
export function scene(canvas, kind) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  const s = new T.Scene(),
    w = kind ? 1.48 : 3.48,
    h = kind ? w : 2.64;
  const cam = new T.OrthographicCamera(-w, w, h, -h, 0.1, 60);
  cam.position.z = 15;
  s.add(new T.HemisphereLight(0xfffaff, 0xffdcf7, 1.7));
  for (let [x, y, z, k] of [
    [-5, 8, 6, 2.35],
    [4, 4, -3, 2],
    [4, 0, 4, 0.52],
  ]) {
    let l = new T.DirectionalLight(0xffffff, k);
    l.position.set(x, y, z);
    s.add(l);
  }
  let hero,
    doc,
    badge,
    orbits = [];
  if (kind) model(s, kind);
  else {
    hero = character(s);
    for (let i = 0; i < 3; i++) {
      const g = group(s, 0, 0, -3.7);
      const o = ring(g, white, 0, 0, 0, 2.54 + i * 0.19, 0.012);
      o.material.transparent = true;
      o.material.opacity = 0.53;
      ball(
        g,
        [0xff9362, 0x0ab49a, 0xffdf49][i],
        2.54 + i * 0.19,
        0,
        0,
        0.09 + i * 0.017,
      );
      orbits.push(g);
    }
    doc = model(s, "paper");
    doc.position.set(-2.35, 1.27, -1);
    doc.scale.setScalar(0.54);
    doc.rotation.z = 0.33;
    badge = model(s, "shield");
    badge.position.set(2.35, -1.17, 0);
    badge.scale.setScalar(0.58);
    badge.rotation.z = -0.24;
    for (let [x, y, c, r] of [
      [-2.59, -0.55, 0xff9a21, 0.25],
      [1.27, 1.72, 0x00a28a, 0.31],
      [2.92, 0.02, white, 0.2],
      [-1.29, 1.85, white, 0.23],
      [-2, -1.73, 0xff789c, 0.14],
    ])
      star(s, c, x, y, 0, r, 4);
  }
  renderer.setSize(kind ? 320 : 1240, kind ? 320 : 940, false);
  return {
    draw(t = 0, x = 0, y = 0) {
      if (hero) {
        orbits.forEach((g, i) => {
          g.rotation.order = "ZXY";
          g.rotation.z = i * 1.06 + 0.19 * t + x * 0.22;
          g.rotation.x = 1 + 0.17 * Math.sin(t * 0.62 + i) + y * 0.18;
          g.rotation.y = 0.28 * Math.cos(t * 0.61 + i);
          g.children[1].position.set(
            (2.54 + i * 0.19) * Math.cos(t * 0.82 + i * 2),
            (2.54 + i * 0.19) * Math.sin(t * 0.82 + i * 2),
            0,
          );
        });
        hero.g.position.y = 0.09 * Math.sin(t * 1.8);
        hero.g.rotation.set(
          0.07 + y * 0.18,
          -0.13 + x * 0.3,
          0.065 + 0.035 * Math.sin(t),
        );
        hero.glove.rotation.z = -0.2 + Math.sin(t * 4) * 0.29;
        doc.position.y = 1.27 + 0.1 * Math.sin(t * 1.5);
        badge.rotation.y = -0.32 + 0.32 * Math.cos(t * 1.3);
      }
      renderer.render(s, cam);
    },
    destroy() {
      s.traverse((m) => {
        m.geometry?.dispose();
        m.material?.dispose();
      });
      renderer.dispose();
    },
  };
}
