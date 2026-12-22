/* Dermaga Harapan: two sets of things for the arrival (finale-scene.js), built in code like the rest of it.
   furnishCabin(): what a lived-in captain's cabin holds. mooredShips(): the ships that reached the pier before us.
   Both take the scene's own helpers and materials, and their own random numbers, so the rest of the world stays as it was. */
import * as THREE from 'three';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------------- the cabin: x -3 to 3, y CF (floor) to CC (ceiling), z CZ0 (stairs) to CZ1 (stern windows) ---------------- */
export function furnishCabin({ ship, add, box, cyl, M, KIT, mats, canvasTex, rnd, CF, CC, CZ0, CZ1, CW }) {
  const { midWood, darkWood, tableMat, brass, iron, glassMat, sailMat } = mats;
  const seen = {}, P = (c, o) => seen[c] || (seen[c] = M(c, o));   /* one material per colour: joined into one mesh later */
  const rope = P('#a58a5c', { roughness: 1 }), leather = P('#6b2f22'), paper = P('#e6d6b0'), glass = P('#2f5a48', { roughness: 0.15, metalness: 0.1 }), amber = P('#6e3f1c', { roughness: 0.15 }), red = P('#74261f', { roughness: 1 }), cream = P('#efe4cc');
  const lathe = (pts, mat, x, y, z, parent = ship, seg = 16) => add(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), seg), mat, x, y, z, parent);
  const at = (x, y, z, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; ship.add(g); return g; };
  const bottle = (x, y, z, mat, parent = ship, s = 1) => lathe([[0, 0], [0.045 * s, 0], [0.048 * s, 0.13 * s], [0.016 * s, 0.18 * s], [0.016 * s, 0.24 * s], [0, 0.24 * s]], mat, x, y, z, parent, 10);

  /* pictures: a chart of the islands, a ship under sail, a table of knots, a compass rose */
  const old = (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, h * 0.2, w / 2, h / 2, w * 0.65); g.addColorStop(0, '#ecdcb6'); g.addColorStop(1, '#c9ac78'); x.fillStyle = g; x.fillRect(0, 0, w, h); };
  const isles = canvasTex(512, 300, x => {
    old(x, 512, 300); x.strokeStyle = 'rgba(110,80,45,.35)'; x.lineWidth = 1;
    for (let i = 32; i < 512; i += 48) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 300); x.stroke(); } for (let i = 30; i < 300; i += 48) { x.beginPath(); x.moveTo(0, i); x.lineTo(512, i); x.stroke(); }
    x.fillStyle = '#8f7a48'; x.strokeStyle = '#4e3a20'; x.lineWidth = 2;
    const land = pts => { x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); x.stroke(); };
    land([[40, 70], [62, 78], [100, 118], [136, 158], [150, 190], [132, 188], [96, 150], [58, 104]]);                                    /* Sumatra */
    land([[150, 206], [190, 204], [226, 214], [258, 216], [256, 226], [214, 226], [168, 218]]);                                          /* Java */
    land([[176, 96], [204, 74], [240, 62], [262, 84], [252, 122], [236, 158], [204, 160], [180, 134]]);                                  /* Kalimantan */
    land([[288, 100], [326, 90], [330, 96], [300, 108], [304, 126], [330, 122], [308, 138], [322, 170], [310, 172], [298, 146], [292, 176], [282, 172], [286, 130]]);   /* Sulawesi */
    land([[404, 118], [424, 126], [448, 124], [494, 142], [494, 200], [466, 188], [440, 164], [420, 150], [408, 136]]);                  /* Papua */
    [[272, 224, 8, 4], [290, 228, 9, 4], [318, 228, 14, 4], [352, 236, 18, 6], [362, 130, 5, 12], [372, 160, 12, 4]].forEach(([a, b, r, s]) => { x.beginPath(); x.ellipse(a, b, r, s, 0, 0, 7); x.fill(); x.stroke(); });
    x.strokeStyle = 'rgba(160,50,30,.9)'; x.setLineDash([7, 6]); x.beginPath(); x.moveTo(170, 196); x.bezierCurveTo(230, 180, 260, 200, 300, 200); x.bezierCurveTo(350, 200, 370, 190, 414, 158); x.stroke(); x.setLineDash([]);
    x.save(); x.translate(80, 240); for (let i = 0; i < 8; i++) { x.rotate(Math.PI / 4); x.fillStyle = i % 2 ? '#7a5a32' : '#5a2a1c'; x.beginPath(); x.moveTo(0, -(i % 2 ? 20 : 34)); x.lineTo(5, 0); x.lineTo(-5, 0); x.fill(); } x.restore();
  });
  const seascape = canvasTex(300, 220, x => {
    const g = x.createLinearGradient(0, 0, 0, 220); g.addColorStop(0, '#5d7590'); g.addColorStop(0.55, '#e0b483'); g.addColorStop(0.62, '#2f5563'); g.addColorStop(1, '#17333f'); x.fillStyle = g; x.fillRect(0, 0, 300, 220);
    x.fillStyle = '#f6dca4'; x.beginPath(); x.arc(218, 112, 15, 0, 7); x.fill();
    x.fillStyle = '#2b1a10'; x.beginPath(); x.moveTo(78, 142); x.lineTo(190, 142); x.lineTo(206, 128); x.lineTo(178, 164); x.lineTo(94, 164); x.fill(); x.fillRect(111, 50, 4, 94); x.fillRect(151, 44, 4, 100);
    x.fillStyle = '#efe2c6'; for (const [a, b, w, h] of [[88, 100, 48, 32], [94, 68, 38, 28], [130, 98, 50, 34], [135, 62, 40, 32]]) { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + w / 2, b + 6, a + w, b); x.quadraticCurveTo(a + w + 7, b + h / 2, a + w, b + h); x.lineTo(a, b + h); x.quadraticCurveTo(a + 7, b + h / 2, a, b); x.fill(); }
    x.strokeStyle = 'rgba(240,225,200,.4)'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { const a = (i * 71) % 270, b = 168 + (i * 13) % 46; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + 14, b - 5, a + 28, b); x.stroke(); }
  });
  const knots = canvasTex(220, 280, x => { old(x, 220, 280); x.lineWidth = 7; x.lineCap = 'round'; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { x.save(); x.translate(60 + c * 100, 52 + r * 88); for (const [st, w] of [['#5a4022', 9], ['#b8945c', 5]]) { x.strokeStyle = st; x.lineWidth = w; x.beginPath(); x.moveTo(-36, 8 * (c ? 1 : -1)); if (r === 0) { x.bezierCurveTo(30, -40, 30, 40, -14, 14); x.bezierCurveTo(-30, -12, 10, -22, 36, 6); } else if (r === 1) { x.bezierCurveTo(-6, 34, 26, 16, 6, -4); x.bezierCurveTo(-12, -24, -20, 22, 36, 4); } else { x.bezierCurveTo(0, -34, 20, -8, 0, 10); x.bezierCurveTo(-18, 26, 8, 34, 36, -8); } x.stroke(); } x.restore(); } });
  const dial = (hand, marks) => canvasTex(128, 128, x => { x.fillStyle = '#f2e8d0'; x.fillRect(0, 0, 128, 128); x.translate(64, 64); x.strokeStyle = '#33261a'; for (let i = 0; i < marks; i++) { x.lineWidth = i % (marks / 12) ? 1.5 : 4; x.beginPath(); x.moveTo(0, -56); x.lineTo(0, i % (marks / 12) ? -51 : -46); x.stroke(); x.rotate(Math.PI * 2 / marks); } for (const [a, l, w] of hand) { x.save(); x.rotate(a); x.lineWidth = w; x.beginPath(); x.moveTo(0, 8); x.lineTo(0, -l); x.stroke(); x.restore(); } x.fillStyle = '#33261a'; x.beginPath(); x.arc(0, 0, 5, 0, 7); x.fill(); });
  const framed = (tex, w, h, x, y, z, ry, wood = midWood) => {
    const g = at(x, y, z, ry); add(new THREE.PlaneGeometry(w, h), M('#ffffff', { map: tex, roughness: 0.9 }), 0, 0, 0.016, g);
    for (const s of [-1, 1]) { add(new THREE.BoxGeometry(w + 0.1, 0.05, 0.04), wood, 0, s * (h / 2 + 0.02), 0.015, g); add(new THREE.BoxGeometry(0.05, h + 0.08, 0.04), wood, s * (w / 2 + 0.02), 0, 0.015, g); }
  };
  const gauge = (tex, x, y, z, ry, r = 0.13) => { const g = at(x, y, z, ry); add(new THREE.CylinderGeometry(r, r * 1.08, 0.06, 24).rotateX(Math.PI / 2), brass, 0, 0, 0.03, g); add(new THREE.CircleGeometry(r * 0.84, 24), M('#ffffff', { map: tex, roughness: 0.5 }), 0, 0, 0.062, g); add(new THREE.TorusGeometry(r * 0.88, 0.012, 6, 24), brass, 0, 0, 0.062, g); };

  /* the stern wall: a clock and a barometer between the windows, curtains tied back at the sides, a pelmet */
  const AFT = CZ1 - 0.15;
  gauge(dial([[2.2, 26, 5], [5.1, 40, 3]], 60), -0.875, -0.92, AFT, Math.PI); gauge(dial([[0.5, 42, 3]], 48), 0.875, -0.92, AFT, Math.PI);
  for (const s of [-1, 1]) {
    const n = 26, pos = [], idx = [], rows = 9;
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= n; i++) { const v = j / rows, u = i / n, tie = 1 - 0.55 * Math.exp(-Math.pow((v - 0.72) / 0.16, 2)); pos.push(s * (2.86 - u * 0.52 * tie), -0.42 - v * 1.5, AFT - 0.1 - Math.sin(u * Math.PI * 7) * 0.024 * tie); }
    for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; idx.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); add(g, P('#642620', { roughness: 1, side: THREE.DoubleSide }));
    add(new THREE.TorusGeometry(0.13, 0.016, 6, 16).rotateX(Math.PI / 2), brass, s * 2.72, -1.5, AFT - 0.09).scale.set(1, 1, 0.5);
  }
  cyl(V(-2.9, -0.42, AFT - 0.1), V(2.9, -0.42, AFT - 0.1), 0.018, 0.018, brass);
  /* on the window sill: a ship in a bottle, a shell, a small plant */
  {
    const sy = -1.83, sz = CZ1 - 0.32, b = at(-1.75, sy, sz);
    add(new THREE.CylinderGeometry(0.075, 0.075, 0.3, 14, 1, true).rotateZ(Math.PI / 2), M('#cfe6e0', { transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false }), 0, 0.1, 0, b, false);
    add(new THREE.CylinderGeometry(0.022, 0.03, 0.12, 10).rotateZ(-Math.PI / 2), P('#9cc4b8', { roughness: 0.1 }), 0.2, 0.1, 0, b); add(new THREE.CylinderGeometry(0.02, 0.02, 0.04, 8).rotateZ(Math.PI / 2), rope, 0.27, 0.1, 0, b);
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.03, 0.05, 0.16), midWood, s * 0.1, 0.02, 0, b);
    add(new THREE.BoxGeometry(0.17, 0.022, 0.03), leather, 0, 0.055, 0, b); for (const x of [-0.04, 0.03]) { add(new THREE.CylinderGeometry(0.003, 0.003, 0.1, 5), midWood, x, 0.11, 0, b); add(new THREE.BoxGeometry(0.05, 0.06, 0.004), cream, x, 0.115, 0, b); }
    lathe([[0, 0], [0.06, 0], [0.085, 0.12], [0.075, 0.12], [0, 0.1]], P('#a5522f'), 1.95, sy, sz);
    for (let i = 0; i < 11; i++) { const l = add(new THREE.SphereGeometry(0.5, 6, 5), P('#4d7a38', { roughness: 0.8 }), 1.95, sy + 0.12, sz); l.geometry.translate(0, 0.5, 0); l.scale.set(0.035, 0.13 + rnd() * 0.07, 0.012); l.rotation.set((rnd() - 0.5) * 0.4, i * 0.57, 0.3 + rnd() * 0.6); }
  }

  /* the desk: books in a pile, a sextant, an hourglass, a candle, a mug, a sealed letter, coins, a magnifying glass */
  const top = CF + 0.82, DZ = CZ1 - 0.95;
  [['#2d4a6a', 0.34, 0.05, 0.25, 0.1], ['#7a2f24', 0.3, 0.045, 0.22, -0.15], ['#4f6b3a', 0.26, 0.04, 0.2, 0.3]].reduce((y, [c, w, h, d, r]) => { const g = at(-1.22, y, DZ + 0.3, r); add(new THREE.BoxGeometry(w, h, d), P(c), 0, h / 2, 0, g); add(new THREE.BoxGeometry(w - 0.02, h - 0.016, 0.012), paper, 0.004, h / 2, -d / 2, g); return y + h; }, top);
  {
    const s = at(0.56, top, DZ + 0.38, Math.PI + 0.25);   /* the sextant, standing on its feet */
    add(new THREE.TorusGeometry(0.17, 0.011, 6, 24, Math.PI / 3), brass, 0, 0.2, 0, s).rotation.z = Math.PI * 4 / 3;
    for (const a of [-0.52, 0, 0.52]) cyl(V(0, 0.2, 0), V(Math.sin(a) * 0.17, 0.2 - Math.cos(a) * 0.17, 0), 0.007, 0.007, brass, s);
    cyl(V(-0.11, 0.13, 0.02), V(0.07, 0.13, 0.02), 0.016, 0.022, brass, s); add(new THREE.BoxGeometry(0.05, 0.05, 0.012), iron, 0, 0.21, 0.015, s); for (const x of [-0.08, 0.08]) add(new THREE.CylinderGeometry(0.01, 0.014, 0.05, 6), brass, x, 0.025, 0, s);
    const h = at(-0.32, top, DZ + 0.34); for (const y of [0.012, 0.2]) add(new THREE.CylinderGeometry(0.055, 0.055, 0.018, 14), midWood, 0, y, 0, h); for (let i = 0; i < 3; i++) add(new THREE.CylinderGeometry(0.006, 0.006, 0.18, 5), brass, Math.cos(i * 2.09) * 0.046, 0.105, Math.sin(i * 2.09) * 0.046, h);
    lathe([[0, 0], [0.034, 0.01], [0.034, 0.05], [0.005, 0.09], [0.034, 0.13], [0.034, 0.17], [0, 0.18]], P('#e8cf98', { roughness: 0.3 }), 0, 0.015, 0, h, 12);
    lathe([[0, 0], [0.07, 0], [0.075, 0.012], [0.02, 0.016], [0.018, 0.04], [0, 0.04]], brass, -1.38, top, DZ + 0.02); add(new THREE.CylinderGeometry(0.018, 0.02, 0.12, 10), cream, -1.38, top + 0.09, DZ + 0.02); { const f = add(new THREE.SphereGeometry(0.012, 8, 6), glassMat, -1.38, top + 0.175, DZ + 0.02, ship, false); f.scale.y = 2.2; }
    lathe([[0, 0], [0.045, 0], [0.042, 0.1], [0.037, 0.1], [0.037, 0.02], [0, 0.02]], iron, -0.36, top, DZ - 0.1); add(new THREE.TorusGeometry(0.03, 0.007, 6, 12), iron, -0.41, top + 0.05, DZ - 0.1);
    const l = at(-0.02, top + 0.006, DZ - 0.36, 0.35); add(new THREE.BoxGeometry(0.2, 0.006, 0.13), cream, 0, 0, 0, l); add(new THREE.CylinderGeometry(0.018, 0.02, 0.008, 12), P('#9a2a1e'), 0, 0.006, 0, l);
    for (let i = 0; i < 7; i++) add(new THREE.CylinderGeometry(0.018, 0.018, 0.005, 12), brass, 0.72 + (i > 3 ? (i - 4) * 0.045 : 0), top + 0.004 + (i > 3 ? 0 : i * 0.005), DZ - 0.42 + (i > 3 ? 0.04 : 0));
    const m = at(0.12, top + 0.012, DZ - 0.14, 0.9); add(new THREE.TorusGeometry(0.055, 0.008, 6, 20).rotateX(Math.PI / 2), brass, 0, 0, 0, m); cyl(V(0.06, 0, 0), V(0.17, 0, 0), 0.009, 0.012, darkWood, m);
  }
  /* the captain's chair, pushed aside, and a standing globe */
  {
    const c = at(-1.95, CF, 13.95, 0.95);
    add(new THREE.BoxGeometry(0.52, 0.06, 0.5), midWood, 0, 0.46, 0, c); add(new THREE.BoxGeometry(0.44, 0.05, 0.42), leather, 0, 0.51, 0, c);
    for (const x of [-1, 1]) for (const z of [-1, 1]) add(new THREE.CylinderGeometry(0.025, 0.02, 0.46, 8), midWood, x * 0.22, 0.23, z * 0.21, c);
    for (const x of [-1, 1]) { add(new THREE.CylinderGeometry(0.022, 0.026, 0.62, 8), midWood, x * 0.23, 0.78, -0.23, c); add(new THREE.BoxGeometry(0.05, 0.035, 0.44), midWood, x * 0.26, 0.72, -0.02, c); add(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 6), midWood, x * 0.26, 0.6, 0.17, c); }
    for (let i = 0; i < 5; i++) add(new THREE.CylinderGeometry(0.012, 0.012, 0.5, 6), midWood, (i - 2) * 0.085, 0.76, -0.23, c); add(new THREE.BoxGeometry(0.54, 0.1, 0.04), midWood, 0, 1.08, -0.23, c);
    const g = at(2.15, CF, 13.3, 0.4), earth = canvasTex(256, 128, x => { x.fillStyle = '#b9a878'; x.fillRect(0, 0, 256, 128); x.strokeStyle = 'rgba(80,60,35,.35)'; for (let i = 0; i < 256; i += 21.3) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 128); x.stroke(); } for (let i = 0; i < 128; i += 21.3) { x.beginPath(); x.moveTo(0, i); x.lineTo(256, i); x.stroke(); } x.fillStyle = '#7b5a34'; [[40, 40, 24, 18], [62, 84, 12, 24], [134, 66, 17, 26], [150, 34, 34, 14], [186, 42, 28, 18], [212, 88, 14, 9], [190, 68, 10, 5], [206, 72, 6, 4]].forEach(([a, b, r, s]) => { x.beginPath(); x.ellipse(a, b, r, s, 0.25, 0, 7); x.fill(); }); });
    add(new THREE.SphereGeometry(0.27, 28, 18), M('#ffffff', { map: earth, roughness: 0.55 }), 0, 0.82, 0, g).rotation.set(0.35, 1.2, 0);
    add(new THREE.TorusGeometry(0.31, 0.014, 6, 32), brass, 0, 0.82, 0, g); add(new THREE.TorusGeometry(0.33, 0.03, 6, 32).rotateX(Math.PI / 2), midWood, 0, 0.82, 0, g);
    for (let i = 0; i < 3; i++) { const a = i * 2.094; cyl(V(Math.cos(a) * 0.27, 0, Math.sin(a) * 0.27), V(Math.cos(a) * 0.33, 0.8, Math.sin(a) * 0.33), 0.022, 0.026, midWood, g); } add(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), midWood, 0, 0.22, 0, g);
  }

  /* the sides: rails that keep the books in, bottles and jars, a lower shelf with rolled charts, pictures, hooks */
  for (const s of [-1, 1]) {
    const X = s * (CW - 0.17), F = -s * Math.PI / 2;
    cyl(V(s * (CW - 0.34), -0.88, 11.12), V(s * (CW - 0.34), -0.88, 13.28), 0.01, 0.01, brass); for (const z of [11.12, 12.2, 13.28]) { add(new THREE.CylinderGeometry(0.01, 0.01, 0.12, 6), brass, s * (CW - 0.34), -0.93, z); box(0.26, 0.14, 0.04, darkWood, s * (CW - 0.14), -1.09, z); }
    [13.0, 13.12].forEach((z, i) => bottle(X, -0.98, z, i ? amber : glass)); lathe([[0, 0], [0.055, 0], [0.06, 0.1], [0.04, 0.13], [0.045, 0.15], [0, 0.15]], P('#b9a184'), X, -0.98, 11.17);
    box(0.3, 0.04, 1.5, darkWood, X, -1.72, 12.2); for (const z of [11.5, 12.9]) box(0.24, 0.16, 0.04, darkWood, s * (CW - 0.13), -1.81, z);
    for (let i = 0; i < 6; i++) { const y = -1.66 + (i > 3 ? 0.075 : 0), z = 11.75 + (i > 3 ? i - 3.5 : i) * 0.09; cyl(V(s * (CW - 0.3), y, z), V(s * (CW - 0.04), y, z), 0.04, 0.04, paper); }
    if (s < 0) { for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.2, 0.05, 0.26), P(['#5a3a5a', '#8a6a2a', '#2d4a6a', '#7a2f24'][i]), X, -1.675 + i * 0.051, 12.62).rotation.y = (rnd() - 0.5) * 0.3; }
    else { const b = at(X, -1.7, 12.6); add(new THREE.BoxGeometry(0.22, 0.16, 0.3), tableMat, 0, 0.08, 0, b); add(new THREE.BoxGeometry(0.23, 0.015, 0.31), brass, 0, 0.12, 0, b); }
    framed(s < 0 ? knots : seascape, s < 0 ? 0.42 : 0.62, s < 0 ? 0.54 : 0.46, s * (CW - 0.02), -0.74, 14.15, F, s < 0 ? darkWood : brass);
    framed(isles, 1.0, 0.58, s * (CW - 0.02), -0.95, 9.45, F, darkWood);
  }
  /* a barrel, a pile of rope, crates and a rolled sail in the corner to starboard; the chest gets bands, a lock and handles */
  {
    lathe([[0, 0], [0.24, 0], [0.31, 0.25], [0.32, 0.42], [0.31, 0.6], [0.24, 0.84], [0.22, 0.84], [0.22, 0.8], [0, 0.8]], KIT('table', '#b08a66', '#6b4a2e', {}, 0), 2.55, CF, 9.25); for (const [y, r] of [[0.1, 0.275], [0.27, 0.318], [0.57, 0.318], [0.74, 0.275]]) add(new THREE.TorusGeometry(r, 0.014, 5, 24).rotateX(Math.PI / 2), iron, 2.55, CF + y, 9.25);
    for (let k = 0; k < 4; k++) add(new THREE.TorusGeometry(0.27 - (k % 2) * 0.05, 0.035, 6, 22).rotateX(Math.PI / 2), rope, 1.85, CF + 0.04 + k * 0.06, 9.15);
    const cr = at(2.45, CF, 10.35, 0.15); add(new THREE.BoxGeometry(0.62, 0.5, 0.62), KIT('planks', '#c9a886', '#8a6440', {}, 1.0), 0, 0.25, 0, cr); for (const y of [0.05, 0.45]) add(new THREE.BoxGeometry(0.65, 0.07, 0.65), midWood, 0, y, 0, cr); for (let i = 0; i < 3; i++) bottle(-0.14 + i * 0.13, 0.5, 0.05 * (i % 2), i % 2 ? amber : glass, cr, 1.1);
    cyl(V(-2.78, CF, 8.85), V(-2.82, CF + 1.7, 8.78), 0.09, 0.08, sailMat); for (const y of [0.4, 1.0, 1.5]) add(new THREE.TorusGeometry(0.092, 0.012, 5, 14).rotateX(Math.PI / 2), rope, -2.79, CF + y, 8.83);
    for (const x of [-0.42, 0, 0.42]) { box(0.05, 0.57, 0.62, iron, -2.1 + x, CF + 0.28, 10.0); } box(0.12, 0.14, 0.03, brass, -2.1, CF + 0.42, 10.33); for (const s of [-1, 1]) add(new THREE.TorusGeometry(0.06, 0.012, 6, 14).rotateY(Math.PI / 2), brass, -2.1 + s * 0.58, CF + 0.3, 10.0);
    const bl = at(-2.1, CF + 0.54, 10.0, 0.08); for (let i = 0; i < 2; i++) add(new THREE.BoxGeometry(0.62 - i * 0.05, 0.06, 0.42 - i * 0.04), P(i ? '#c9b48c' : '#34506e', { roughness: 1 }), 0, 0.035 + i * 0.06, 0, bl);
  }
  /* the wall by the stairs, seen as we turn: knots, a painting, a lifebuoy, and hooks with a coat, a hat and a bag */
  {
    const z = CZ0 + 0.07; framed(knots, 0.42, 0.54, -1.3, -0.95, z, 0); framed(seascape, 0.5, 0.36, 1.15, -0.86, z, 0, darkWood);
    add(new THREE.TorusGeometry(0.19, 0.055, 10, 28), cream, 1.15, -1.42, z + 0.05); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; add(new THREE.TorusGeometry(0.06, 0.012, 6, 12), P('#b33a26'), 1.15 + Math.cos(a) * 0.19, -1.42 + Math.sin(a) * 0.19, z + 0.05).rotation.set(Math.PI / 2, a, 0, 'ZYX'); }
    box(1.0, 0.08, 0.03, darkWood, 2.2, -0.72, z + 0.01); for (let i = 0; i < 4; i++) cyl(V(1.8 + i * 0.27, -0.72, z), V(1.8 + i * 0.27, -0.69, z + 0.1), 0.012, 0.014, brass);
    const n = 14, pos = [], idx = []; for (let j = 0; j <= 8; j++) for (let i = 0; i <= n; i++) { const v = j / 8, a = (i / n) * Math.PI, w = 0.1 + 0.17 * Math.pow(v, 0.5); pos.push(2.07 - Math.cos(a) * w, -0.7 - v * 1.05, z + 0.03 + Math.sin(a) * (0.09 + 0.05 * v) + Math.sin(a * 7) * 0.02 * v); }
    for (let j = 0; j < 8; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i; idx.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); add(g, P('#25364f', { roughness: 1, side: THREE.DoubleSide })); for (let i = 0; i < 4; i++) add(new THREE.SphereGeometry(0.014, 8, 6), brass, 2.09, -0.95 - i * 0.15, z + 0.15);
    lathe([[0, 0.1], [0.07, 0.1], [0.085, 0], [0.17, -0.01], [0.17, 0.004], [0.09, 0.02]], P('#4a3524', { side: THREE.DoubleSide }), 2.6, -0.76, z + 0.1).rotation.x = 1.15;
  }
  /* overhead: an oil lamp and a coil of rope hung from the beams, a hammock of nets with rolled charts */
  {
    for (const [x, zz] of [[-1.75, 13.2], [1.75, 13.2]]) { const l = at(x, -0.47, zz); cyl(V(0, 0.02, 0), V(0, -0.14, 0), 0.006, 0.006, iron, l); add(new THREE.ConeGeometry(0.1, 0.07, 14), brass, 0, -0.16, 0, l); add(new THREE.CylinderGeometry(0.055, 0.055, 0.13, 12), glassMat, 0, -0.26, 0, l, false); for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.008, 0.15, 0.008), brass, Math.cos(i * 1.57) * 0.066, -0.26, Math.sin(i * 1.57) * 0.066, l); add(new THREE.CylinderGeometry(0.075, 0.08, 0.04, 14), brass, 0, -0.345, 0, l); }
    for (let k = 0; k < 4; k++) add(new THREE.TorusGeometry(0.15, 0.014, 5, 20), rope, CW - 0.05 - k * 0.012, -1.15, 10.72 + (k - 1.5) * 0.02).rotation.y = Math.PI / 2;
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) cyl(V(s * (0.95 + i * 0.1), CC - 0.17, 11.75), V(s * (0.95 + i * 0.1), CC - 0.17, 13.15), 0.036, 0.036, i === 1 ? paper : cream);
  }
  /* a woven rug over the plain one */
  const rug = canvasTex(320, 220, x => { x.fillStyle = '#6e231c'; x.fillRect(0, 0, 320, 220); x.strokeStyle = '#d8b878'; x.lineWidth = 5; x.strokeRect(14, 14, 292, 192); x.strokeStyle = '#2b3c55'; x.lineWidth = 10; x.strokeRect(28, 28, 264, 164); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { x.save(); x.translate(64 + i * 48, 62 + j * 48); x.rotate(Math.PI / 4); x.fillStyle = (i + j) % 2 ? '#d8b878' : '#2b3c55'; x.fillRect(-13, -13, 26, 26); x.fillStyle = '#8f3a2a'; x.fillRect(-6, -6, 12, 12); x.restore(); } });
  add(new THREE.PlaneGeometry(2.3, 1.5).rotateX(-Math.PI / 2), M('#ffffff', { map: rug, roughness: 1 }), 0, CF + 0.046, 12.6);
  for (const s of [-1, 1]) for (let i = 0; i < 24; i++) add(new THREE.BoxGeometry(0.07, 0.006, 0.012), cream, s * 1.18, CF + 0.044, 11.9 + i * 0.061);
}

/* ---------------- ships already made fast along the pier; the caller bobs them ---------------- */
export function mooredShips({ harbour, add, cyl, M, KIT, mats, canvasTex, rnd, PIER }) {
  const { midWood, darkWood, deckMat, sailMat, ropeMat, glassMat, iron, brass } = mats, out = [];
  const seen = {}, P = (c, o) => seen[c] || (seen[c] = M(c, o));
  const cabinTex = canvasTex(256, 96, x => { x.fillStyle = '#f1e9d8'; x.fillRect(0, 0, 256, 96); x.fillStyle = '#c9bda4'; for (let i = 0; i < 256; i += 16) x.fillRect(i, 0, 1, 96); x.fillStyle = '#8a5a34'; x.fillRect(0, 84, 256, 12); for (let i = 0; i < 4; i++) { x.fillStyle = '#8a5a34'; x.fillRect(16 + i * 62, 22, 38, 36); x.fillStyle = i % 2 ? '#ffcf86' : '#33424e'; x.fillRect(20 + i * 62, 26, 30, 28); } });
  const cabinMat = M('#ffffff', { map: cabinTex, roughness: 0.8 });
  const RAILY = PIER.y;
  /* L length, B half beam, hull and stripe colours, masts [z, height], side of the pier, z along it, which way the bow points */
  const build = ({ L, B, free, hull, band, masts, side, z, dir, house, sails = true }) => {
    const g = new THREE.Group(), n = 36, S = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, zz = (t - 0.5) * L;                                       /* t 0 stern, 1 bow (+z before turning) */
      const w = B * (t < 0.3 ? 0.74 + 0.26 * Math.sin(t / 0.3 * Math.PI / 2) : Math.pow(Math.max(0, 1 - Math.pow((t - 0.3) / 0.7, 2.6)), 0.75));
      S.push({ z: zz + Math.pow(Math.max(0, t - 0.8) / 0.2, 2) * L * 0.03, zk: zz * 0.88, w, y: free * (1 + 0.55 * Math.pow(t, 3) + 0.22 * Math.pow(1 - t, 3)) });
    }
    const strip = (fa, fb, mat) => {
      const pos = [], uv = [], idx = []; S.forEach((s, i) => { const a = fa(s), b = fb(s); pos.push(...a, ...b); uv.push(a[2] / 2.4, a[1] / 2.4 + a[0] / 2.4, b[2] / 2.4, b[1] / 2.4 + b[0] / 2.4); if (i) { const k = (i - 1) * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } });
      const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(idx); q.computeVertexNormals(); add(q, mat, 0, 0, 0, g, false);
    };
    const paint = KIT('planks', hull, hull, { side: THREE.DoubleSide }, 2.4), wale = P(band, { side: THREE.DoubleSide }), D = 0.7;
    for (const s of [-1, 1]) {
      strip(o => [s * o.w * 0.55, -1.2, o.zk], o => [s * o.w * 0.93, o.y * 0.45, o.zk + (o.z - o.zk) * 0.6], paint);
      strip(o => [s * o.w * 0.93, o.y * 0.45, o.zk + (o.z - o.zk) * 0.6], o => [s * o.w, o.y - 0.42, o.z], paint);
      strip(o => [s * o.w * 1.004, o.y - 0.42, o.z], o => [s * o.w * 1.012, o.y, o.z], wale);
      strip(o => [s * o.w * 0.95, o.y - D, o.z], o => [s * o.w * 0.97, o.y, o.z], paint);
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(S.filter((_, i) => i % 2 === 0).map(o => V(s * o.w, o.y + 0.03, o.z))), 60, 0.07, 5), midWood, 0, 0, 0, g, false);
    }
    strip(o => [o.w * 0.95, o.y - D, o.z], o => [-o.w * 0.95, o.y - D, o.z], Object.assign(deckMat.clone(), { side: THREE.DoubleSide, userData: {} }));
    { const o = S[0]; add(new THREE.BoxGeometry(o.w * 1.9, o.y + 1.2, 0.12), paint, 0, (o.y - 1.2) / 2, o.z, g, false); }
    const yAt = zz => { const t = Math.min(1, Math.max(0, zz / L + 0.5)); return S[Math.round(t * n)].y - D; };
    if (house) { const [hz, hl, hw, hh] = house, y = yAt(hz); add(new THREE.BoxGeometry(hw, hh, hl), cabinMat, 0, y + hh / 2, hz, g, false); add(new THREE.BoxGeometry(hw + 0.5, 0.12, hl + 0.6), P(band === '#f3ecdc' ? '#8c3b2a' : band), 0, y + hh + 0.06, hz, g, false); add(new THREE.BoxGeometry(0.26, 0.32, 0.26), glassMat, 0, y + hh - 0.25, hz + hl / 2 + 0.2, g, false); }
    const seg = [], tops = [];
    masts.forEach(([mz, h], i) => {
      const y = yAt(mz), top = V(0, y + h, mz); tops.push(top); cyl(V(0, y, mz), top, 0.17, 0.08, midWood, g);
      if (sails) {   /* sails furled along the boom and the gaff, tied with rope */
        const len = Math.min(h * 0.5, L * 0.3), a = V(0, y + 2.1, mz - 0.3), b = V(0, y + 2.4, mz - len); cyl(a, b, 0.08, 0.06, midWood, g);
        const roll = cyl(a.clone().add(V(0, 0.24, 0)), b.clone().add(V(0, 0.2, 0.3)), 0.26, 0.15, sailMat, g); void roll;
        for (let k = 1; k < 6; k++) { const p = a.clone().lerp(b, k / 6).add(V(0, 0.2, 0)); add(new THREE.TorusGeometry(0.25 - k * 0.012, 0.02, 4, 12), P('#7a6440'), p.x, p.y, p.z, g, false); }
        const gf = V(0, y + h * 0.62, mz), gt = V(0, y + h * 0.86, mz - len * 0.7); cyl(gf, gt, 0.06, 0.04, midWood, g); seg.push(...gt.toArray(), ...top.toArray(), ...gt.toArray(), ...b.toArray());
      }
      const o = S[Math.round((mz / L + 0.5) * n)]; for (const s of [-1, 1]) for (const k of [-0.9, 0, 0.9]) seg.push(0, y + h * 0.88, mz, s * o.w, o.y, mz + k);
      add(new THREE.SphereGeometry(0.1, 8, 6), glassMat, 0, y + h * 0.9, mz + 0.16, g, false);
    });
    const bow = S[n], tip = V(0, bow.y + 1.1, bow.z + L * 0.13);
    if (sails) { cyl(V(0, bow.y - 0.4, bow.z - 1.2), tip, 0.13, 0.06, midWood, g); seg.push(...tip.toArray(), ...tops[tops.length - 1].toArray()); if (tops.length > 1) seg.push(...tops[0].toArray(), ...tops[1].toArray()); }
    seg.push(...tops[0].toArray(), 0, S[0].y, S[0].z);
    { const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3)); g.add(new THREE.LineSegments(q, ropeMat)); }
    /* cargo and rope on deck, old tyres hung between hull and stone */
    for (let i = 0; i < 4; i++) { const zz = L * (0.06 + i * 0.055), s = 0.55 + rnd() * 0.25; add(new THREE.BoxGeometry(s, s, s), KIT('planks', '#c9a886', '#8a6440', {}, 1.0), (rnd() - 0.5) * B * 0.9, yAt(zz) + s / 2, zz, g, false).rotation.y = rnd(); }
    const lee = -side * dir;   /* the hull side that faces the pier, in the ship's own frame */
    for (const t of [0.3, 0.48, 0.64]) { const o = S[Math.round(t * n)]; add(new THREE.TorusGeometry(0.3, 0.12, 6, 14).rotateY(Math.PI / 2), P('#1d1d1f', { roughness: 0.95 }), lee * (o.w + 0.13), o.y - 0.85, o.z, g, false); }
    const x = PIER.x + side * (PIER.w / 2 + B + 0.55); g.position.set(x, 0, z); g.rotation.y = dir > 0 ? 0 : Math.PI; harbour.add(g);
    /* mooring lines to the bollards, slack, still while the ship moves a little */
    for (const t of [0.04, 0.9]) {
      const o = S[Math.round(t * n)], a = V(x - side * o.w * 0.9, o.y, z + dir * o.z), bz = PIER.z1 + 3 - 9 * Math.round((PIER.z1 + 3 - (a.z + Math.sign(o.z) * dir * 3)) / 9), b = V(PIER.x + side * (PIER.w / 2 - 0.5), PIER.y + 0.5, bz), m = a.clone().lerp(b, 0.5); m.y -= 0.45;
      add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, m, b), 12, 0.045, 5), P('#a58a5c', { roughness: 1 }), 0, 0, 0, harbour, false);
    }
    if (house) {   /* a gangplank from rail to pier */
      const o = S[Math.round(0.4 * n)], a = V(x - side * o.w, o.y + 0.05, z + dir * o.z), b = V(PIER.x + side * (PIER.w / 2 - 0.9), RAILY + 0.05, z + dir * o.z), len = a.distanceTo(b), p = add(new THREE.BoxGeometry(len, 0.07, 0.8), midWood, (a.x + b.x) / 2, (a.y + b.y) / 2, a.z, harbour, false); p.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
    }
    out.push({ g, y: 0, ph: rnd() * 6, big: L > 15 });
  };
  build({ L: 27, B: 3.3, free: 3.0, hull: '#5b3d2b', band: '#f3ecdc', masts: [[-3.5, 14], [5.5, 17]], side: -1, z: -62, dir: 1, house: [-9, 5.5, 3.8, 2.1] });
  build({ L: 21, B: 2.7, free: 2.5, hull: '#2f6f74', band: '#f3ecdc', masts: [[2.5, 13]], side: -1, z: -97, dir: -1, house: [-5.5, 4.4, 3.0, 1.9] });
  build({ L: 23, B: 2.9, free: 2.7, hull: '#7c3527', band: '#e9c46a', masts: [[-3, 12], [4.5, 14.5]], side: 1, z: -104, dir: 1, house: [-7.6, 4.6, 3.3, 1.9] });
  build({ L: 10, B: 1.45, free: 1.35, hull: '#e9e2d2', band: '#2f6fb3', masts: [[0.8, 5]], side: 1, z: -66, dir: 1, sails: false });
  build({ L: 9, B: 1.35, free: 1.25, hull: '#e2b24a', band: '#a8442e', masts: [[0.6, 4.6]], side: 1, z: -79, dir: 1, sails: false });
  void darkWood; void iron; void brass;
  return out;
}
