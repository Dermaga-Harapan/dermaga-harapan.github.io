/* Dermaga Harapan: six university rectorates round the bay of the closing scene, as places a student can reach.
   Each is a simplified low-poly retelling of the building's massing and two or three features, from public photographs,
   with no logo, emblem, lettering or flag (see reports/Gedung rektorat untuk adegan penutup.md):
   UI (Depok), UGM (Yogyakarta), Universitas Brawijaya (Malang), Universitas Padjadjaran (Jatinangor),
   Universitas Negeri Makassar (Menara Pinisi) and IPB University (Bogor).
   Sizes are in metres, roughly true to the buildings, with UGM's long front shortened so it does not swamp the others.
   Every model stands on its own plinth with its front (+z) towards the camera's hill. */
import * as THREE from 'three';

export const SITES = [
  { id: 'ub', x: 112, z: -236, r: 26, pad: 5, short: 'UB', city: 'Malang', top: 44 },
  { id: 'ugm', x: -72, z: -334, r: 52, pad: 4, short: 'UGM', city: 'Yogyakarta', top: 22 },
  { id: 'ui', x: 2, z: -324, r: 32, pad: 4.5, short: 'UI', city: 'Depok', top: 54 },
  { id: 'ipb', x: 122, z: -340, r: 44, pad: 5, short: 'IPB', city: 'Bogor', top: 30 },
  { id: 'unpad', x: 70, z: -150, r: 22, pad: 4, short: 'Unpad', city: 'Jatinangor', top: 15, k: 0.72 },
  { id: 'unm', x: 54, z: -304, r: 34, pad: 4, short: 'UNM', city: 'Makassar', top: 78 }
];
/* the ground is levelled into a low terrace under each campus; the scene's height function calls this */
export function levelGround(x, z, h) {
  for (const s of SITES) { const w = Math.exp(-((Math.hypot(x - s.x, z - s.z) / (s.r * 1.2)) ** 6)); if (w > 0.001) h = h * (1 - w) + s.pad * w; }
  return h;
}
export const nearSite = (x, z, pad = 0) => SITES.some(s => (x - s.x) ** 2 + (z - s.z) ** 2 < (s.r + pad) ** 2);

export function buildCampuses(H) {
  const group = new THREE.Group();
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, flatShading: true, ...o });
  /* the windows: dark glass by day, warm light at dusk and night (the scene sets emissiveIntensity) */
  const win = new THREE.MeshStandardMaterial({ color: '#2c333c', emissive: new THREE.Color('#ffbf73'), emissiveIntensity: 0, roughness: 0.35 });
  const glows = [win];
  const plinthM = M('#d6cdb4');
  const R2 = Math.SQRT2;

  const add = (g, geo, mat, x = 0, y = 0, z = 0, ry = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; g.add(m); return m; };
  /* a box whose base sits at y */
  const box = (g, w, h, d, mat, x = 0, y = 0, z = 0, ry = 0) => add(g, new THREE.BoxGeometry(w, h, d), mat, x, y + h / 2, z, ry);
  /* a square pyramid (or a hip when scaled) of side w x d and height h, base at y */
  const pyramid = (g, w, d, h, mat, x = 0, y = 0, z = 0) => { const m = add(g, new THREE.ConeGeometry(1, 1, 4, 1).rotateY(Math.PI / 4), mat, x, y + h / 2, z); m.scale.set(w / R2, h, d / R2); return m; };
  /* a flared roof skirt: a square frustum from side a (top) to side b (bottom), h tall, base at y */
  const skirt = (g, a, b, h, mat, x = 0, y = 0, z = 0) => add(g, new THREE.CylinderGeometry(a / R2, b / R2, h, 4, 1).rotateY(Math.PI / 4), mat, x, y + h / 2, z);

  const builders = {
    /* UI: a square core of stacked storeys, a red skirt roof at every floor, a steep pyramid cap, two lower flanking towers, a pendopo at its foot */
    ui(g) {
      const wall = M('#ede6d6'), roof = M('#a0523d'), rok = M('#7e3328');
      const tower = (x, z, w, floors, cap) => {
        let y = 0;
        for (let i = 0; i < floors; i++) {
          box(g, w, 3.4, w, wall, x, y, z);
          box(g, w + 0.25, 1.2, w + 0.25, win, x, y + 1.3, z);
          skirt(g, w + 0.2, w + 2.6, 0.9, i === floors - 1 ? roof : rok, x, y + 3.4, z);
          y += 4.3;
        }
        box(g, w * 0.82, 2.6, w * 0.82, wall, x, y, z);
        pyramid(g, w * 0.95, w * 0.95, cap, roof, x, y + 2.6, z);
      };
      tower(-14, -3, 12, 6, 9); tower(14, -3, 12, 6, 9);
      tower(0, 0, 18, 9, 14);
      box(g, 12, 3, 10, M('#d9cfba'), 0, 0, 18); pyramid(g, 15, 13, 5, roof, 0, 3, 18);
    },
    /* UGM: a long three-storey slab, cream walls between columned balconies, a dark stone base with arches,
       a projecting centre with eight tall round columns, a low red-brown hip roof; an oval lawn in front */
    ugm(g) {
      const wall = M('#efe6c8'), col = M('#f7f4ea'), stone = M('#5a5a58'), roof = M('#8b4a3a');
      const L = 96, D = 14;
      box(g, L, 4, D, stone, 0, 0, 0);
      box(g, L, 11, D, wall, 0, 4, 0);
      for (const y of [5.4, 9.4]) box(g, L - 0.5, 1.6, 0.4, win, 0, y, D / 2 + 0.05);
      for (const y of [8.4, 12.4]) box(g, L, 0.5, 2.6, col, 0, y, D / 2 + 1.2);
      for (let x = -L / 2 + 2; x <= L / 2 - 2; x += 4.4) if (Math.abs(x) > 13) box(g, 0.7, 11, 0.7, col, x, 4, D / 2 + 2.2);
      pyramid(g, L + 3, D + 4, 4.5, roof, 0, 15, 0);
      /* the centre */
      box(g, 24, 4, 8, stone, 0, 0, D / 2 + 3);
      for (let i = 0; i < 7; i++) box(g, 2, 2.8, 0.4, M('#2b2b2b'), -9 + i * 3, 0, D / 2 + 7.05);
      box(g, 24, 12, 7, wall, 0, 4, D / 2 + 1.5);
      for (let i = 0; i < 8; i++) add(g, new THREE.CylinderGeometry(0.7, 0.7, 12, 10), col, -10.5 + i * 3, 4 + 6, D / 2 + 6.5);
      box(g, 25, 1.2, 9, col, 0, 15.6, D / 2 + 3);
      pyramid(g, 26, 10, 5, roof, 0, 16.8, D / 2 + 3);
      box(g, 0.25, 18, 0.25, col, 0, 0, D / 2 + 30);
      const lawn = add(g, new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), M('#6f9e3c'), 0, 0.12, D / 2 + 30); lawn.scale.set(34, 1, 14);
    },
    /* UB: a square white shaft with tall dark window strips, three receding dark-brown roof skirts each over a set-back storey,
       a small hip roof crowned by a steel tripod and mast; a low porch in front */
    ub(g) {
      const wall = M('#f2efe6'), roof = M('#3b2a20'), steel = M('#8a8a8a', { metalness: 0.4 });
      const W = 22;
      box(g, W, 24, W, wall, 0, 0, 0);
      for (let i = 0; i < 4; i++) {
        const o = -W / 2 + 3.5 + i * 5;
        box(g, 1.6, 19, 0.3, win, o, 3, W / 2 + 0.05); box(g, 1.6, 19, 0.3, win, o, 3, -W / 2 - 0.05);
        box(g, 0.3, 19, 1.6, win, W / 2 + 0.05, 3, o); box(g, 0.3, 19, 1.6, win, -W / 2 - 0.05, 3, o);
      }
      let y = 24;
      for (const [w, b] of [[W, W + 9], [W * 0.72, W * 0.72 + 7], [W * 0.48, W * 0.48 + 6]]) {
        skirt(g, w * 0.6, b, 3, roof, 0, y, 0); y += 3;
        box(g, w * 0.66, 3.4, w * 0.66, wall, 0, y, 0); box(g, w * 0.66 + 0.2, 1, w * 0.66 + 0.2, win, 0, y + 1.3, 0); y += 3.4;
      }
      pyramid(g, W * 0.5, W * 0.5, 3.4, roof, 0, y, 0); y += 3.4;
      for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3, m = add(g, new THREE.CylinderGeometry(0.15, 0.15, 6, 5), steel, Math.cos(a) * 1.6, y + 2.6, Math.sin(a) * 1.6); m.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); }
      add(g, new THREE.CylinderGeometry(0.1, 0.1, 6, 5), steel, 0, y + 6, 0);
      box(g, 12, 4, 6, wall, 0, 0, W / 2 + 4); pyramid(g, 14, 8, 2.6, roof, 0, 4, W / 2 + 4);
    },
    /* Unpad: a squat open ring of alternating gold and cream vertical panels round a garden courtyard,
       with a giant dark-glass triangular gable at the front */
    unpad(g) {
      const gold = M('#c9a85c', { metalness: 0.25, roughness: 0.55 }), cream = M('#ede3c8'), glass = M('#2f3b45', { roughness: 0.25, metalness: 0.3 }), frame = M('#ffffff'), cap = M('#4a4036');
      const R = 19, r = 12, Hh = 15, N = 56;
      for (let i = 0; i < N; i++) {
        const a = (i + 0.5) / N * Math.PI * 2, w = 2 * Math.PI * R / N * 1.04;
        if (Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) < 0.3) continue;
        add(g, new THREE.BoxGeometry(w, Hh - 2, 1), i % 2 ? gold : cream, Math.cos(a) * R, 2 + (Hh - 2) / 2, Math.sin(a) * R, -a + Math.PI / 2);
        add(g, new THREE.BoxGeometry(2 * Math.PI * r / N * 1.04, Hh - 2, 0.8), cream, Math.cos(a) * r, 2 + (Hh - 2) / 2, Math.sin(a) * r, -a + Math.PI / 2);
      }
      add(g, new THREE.RingGeometry(r, R + 0.5, 56, 1).rotateX(-Math.PI / 2), cap, 0, Hh + 0.05, 0);
      add(g, new THREE.RingGeometry(r, R + 0.5, 56, 1).rotateX(-Math.PI / 2), M('#5a5246'), 0, 2, 0);
      add(g, new THREE.CylinderGeometry(R + 0.6, R + 0.6, 2, 56, 1, true), M('#6b6256'), 0, 1, 0);
      add(g, new THREE.CircleGeometry(r, 40).rotateX(-Math.PI / 2), M('#6f9e3c'), 0, 0.15, 0);
      const tri = (s, mat, z) => { const sh = new THREE.Shape(); sh.moveTo(-s / 2, 0); sh.lineTo(s / 2, 0); sh.lineTo(0, s * 0.62); sh.closePath(); return add(g, new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false }), mat, 0, 1.5, z); };
      tri(17, glass, R - 1.5); tri(12.5, frame, R - 0.9); tri(10.5, glass, R - 0.7);
    },
    /* Menara Pinisi (UNM): a sail of a tower, lens-shaped in plan, a grey louvred face, a red band, a white face that rises to a peak,
       a lattice mast on top, on a wide podium */
    unm(g) {
      const L = 40, Wd = 17, Ht = 60;
      const sh = new THREE.Shape();
      sh.moveTo(-L / 2, 0); sh.quadraticCurveTo(0, Wd, L / 2, 0); sh.quadraticCurveTo(0, -Wd, -L / 2, 0);
      const geo = new THREE.ExtrudeGeometry(sh, { depth: Ht, bevelEnabled: false, curveSegments: 18, steps: 12 }).rotateX(-Math.PI / 2).toNonIndexed();
      const p = geo.attributes.position, uv = geo.attributes.uv;
      for (let i = 0; i < p.count; i += 3) {
        const back = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) < 0;
        for (let j = i; j < i + 3; j++) {
          const x = p.getX(j), y = p.getY(j), z = p.getZ(j), u = (x + L / 2) / L;
          /* the sail: the top rises from the grey (back) edge to a peak over the white leading edge, and the leading edge leans out */
          const top = Ht - 14 + 18 * Math.pow(u, 1.6), yy = y / Ht * top;
          p.setXYZ(j, x + Math.pow(yy / top, 2) * 4 * u, yy, z);
          uv.setXY(j, (back ? 0.5 : 0) + 0.002 + u * 0.496, yy / 64);
        }
      }
      geo.computeVertexNormals();
      /* the face is painted, not built: the red band and the window rows follow the curve of the sail (left half front, right half back) */
      const paint = glow => {
        const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d');
        const px = (col, u0, u1, y0, y1, o = 0) => { x.fillStyle = col; x.fillRect((o + u0) * 1024, (1 - y1 / 64) * 1024, (u1 - u0) * 1024, (y1 - y0) / 64 * 1024); };
        px(glow ? '#000' : '#e4e0d8', 0, 1, 0, 64); px(glow ? '#000' : '#8c9196', 0, 1, 0, 64, 1);
        if (!glow) { px('#f1ece0', 0.72, 1, 0, 64); px('#b5462e', 0.6, 0.72, 0, 64); px('#b5462e', 0.85, 1, 0, 64, 1); }
        for (let k = 1; k < 15; k++) {
          const y = k * 4.2, topAt = u => Ht - 14 + 18 * Math.pow(u, 1.6);
          for (let i = 0; i < 24; i++) {
            const u0 = 0.05 + i * 0.0222, u1 = u0 + 0.0192; if (y + 2.4 > topAt(u0)) continue;
            px(glow ? '#fff' : '#2c333c', u0, u1, y, y + 1.3); px(glow ? '#fff' : '#3a4048', u0, u1, y, y + 1.3, 1);
          }
          if (!glow && y + 2.4 < topAt(0.6)) px('#7e2c1c', 0.6, 0.72, y, y + 0.35);
        }
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
      };
      const face = new THREE.MeshStandardMaterial({ map: paint(false), roughness: 0.6, emissive: new THREE.Color('#ffbf73'), emissiveMap: paint(true), emissiveIntensity: 0 });
      glows.push(face);
      add(g, geo, face, 0, 12, 0);
      const steel = M('#9aa0a6', { metalness: 0.5 });
      for (let i = 0; i < 3; i++) { const m = add(g, new THREE.CylinderGeometry(0.15, 0.3, 24, 5), steel, L / 2 - 1.5 + (i - 1) * 1.2, 12 + Ht - 4 + 12, (i - 1) * 0.6); m.rotation.z = (i - 1) * 0.08; }
      box(g, 66, 12, 32, M('#ede3c8'), 0, 0, 2);
      for (let k = 0; k < 2; k++) box(g, 66.4, 1.4, 32.4, win, 0, 3 + k * 4.5, 2);
      box(g, 66.6, 1.2, 32.6, M('#c8553a'), 0, 10.4, 2);
    },
    /* IPB: long white wings with dark window bands, a big dark-red pyramid roof over the centre with small gables at its foot,
       a brick-red tower in front with two round clocks */
    ipb(g) {
      const wall = M('#f4f3ee'), roof = M('#8a2a2a'), brick = M('#9c4a3a'), blue = M('#2f5da8'), white = M('#ffffff');
      for (const s of [-1, 1]) {
        box(g, 30, 19, 14, wall, s * 26, 0, 0);
        for (let k = 0; k < 5; k++) box(g, 30.2, 1.3, 14.2, win, s * 26, 2 + k * 3.4, 0);
        box(g, 30.6, 0.8, 14.6, wall, s * 26, 19, 0);
      }
      box(g, 24, 21, 20, wall, 0, 0, 0);
      for (let k = 0; k < 5; k++) box(g, 24.2, 1.3, 20.2, win, 0, 2 + k * 3.4, 0);
      pyramid(g, 30, 26, 15, roof, 0, 21, 0);
      for (const [x, z, ry] of [[0, 13, 0], [-15, 0, Math.PI / 2], [15, 0, Math.PI / 2]]) {
        const m = add(g, new THREE.CylinderGeometry(0, 4.2, 3.6, 3, 1).rotateY(Math.PI / 6), roof, x, 22.8, z, ry); m.scale.set(1, 1, 0.5);
      }
      box(g, 8, 27, 6, brick, 0, 0, 13);
      box(g, 1.2, 14, 0.3, win, 0, 6, 16.05);
      for (const s of [-1, 1]) { add(g, new THREE.CylinderGeometry(1.6, 1.6, 0.3, 24).rotateX(Math.PI / 2), blue, s * 1.95, 23, 16.1); add(g, new THREE.CylinderGeometry(1.25, 1.25, 0.35, 24).rotateX(Math.PI / 2), white, s * 1.95, 23, 16.15); }
      pyramid(g, 8.8, 6.8, 3, brick, 0, 27, 13);
      const lawn = add(g, new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), M('#6f9e3c'), 0, 0.12, 34); lawn.scale.set(40, 1, 16);
    }
  };

  const labels = [];
  for (const s of SITES) {
    const g = new THREE.Group();
    builders[s.id](g);
    /* stand on the highest ground under the footprint, on a plinth that reaches down into the slope */
    const y = s.pad;
    if (s.k) g.scale.setScalar(s.k);
    const pl = new THREE.Mesh(new THREE.CylinderGeometry(s.r * 0.8 / (s.k || 1), s.r * 0.86 / (s.k || 1), 3, 32), plinthM); pl.position.y = -1.4; pl.receiveShadow = true; g.add(pl);
    g.position.set(s.x, y, s.z);
    g.rotation.y = Math.atan2(14 - s.x, 70 - s.z);
    group.add(g);
    labels.push({ ...s, at: new THREE.Vector3(s.x, y + s.top * (s.k || 1) + 5, s.z), foot: new THREE.Vector3(s.x + Math.sin(g.rotation.y) * s.r * 0.7, y, s.z + Math.cos(g.rotation.y) * s.r * 0.7) });
  }
  return { group, win, glows, labels };
}
