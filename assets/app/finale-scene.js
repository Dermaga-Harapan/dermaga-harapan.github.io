/* Dermaga Harapan: the closing scene. One world under a sky that changes its hour.
   Night: we are crouched in dry grass on a hilltop, one lantern on a crooked pole lights the rocks and a rolled
   map on the ground, fireflies drift round it. reveal(): the lantern's light opens into dawn, the camera pulls
   back and up, and the day shows a big tree on the hill, a path with small people walking down to a bay of
   sailboats, a white town on the slope, fields, forest and snowy mountains. pan(): the sun goes down fast,
   the camera turns left, faster and faster, and at the fastest point of the turn the frame becomes the home
   page's harbour (harbour-scene.js), still turning, until it settles on the home page's opening frame. It
   resolves with the harbour's clock so the home page carries on from the same moment. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildHarbour, heroFrame, heroCamPos, HERO_T0 } from './harbour-scene.js';
import { buildCampuses, nearSite, levelGround } from './finale-campus.js';

export async function start(canvas, { reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(new THREE.Color('#06080d'), 0.004);
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 3200);
  const rnd = mulberry(23);
  const UP = new THREE.Vector3(0, 1, 0);

  /* the hour: wN night, wD day, wK dusk; they always add up to one */
  const W = { N: 1, D: 0, K: 0 };
  const SUN_N = new THREE.Vector3(-0.25, -0.3, -1).normalize();
  const SUN_D = new THREE.Vector3(-0.3, 0.62, -1).normalize();
  const SUN_K = new THREE.Vector3(-0.1, 0.03, -1).normalize();
  const SUN = SUN_N.clone();
  const U = { uSun: { value: SUN }, wN: { value: 1 }, wD: { value: 0 }, wK: { value: 0 }, uT: { value: 0 } };

  /* ---------------- sky ---------------- */
  const SKY_GLSL = `
    uniform vec3 uSun; uniform float wN, wD, wK;
    vec3 skyCol(vec3 d){
      float e = clamp(d.y, -0.2, 1.0);
      float s = max(dot(normalize(d), uSun), 0.0);
      float az = max(dot(normalize(d.xz + 1e-5), normalize(uSun.xz + 1e-5)), 0.0);
      vec3 n = mix(vec3(0.05, 0.045, 0.06), vec3(0.008, 0.012, 0.03), smoothstep(0.0, 0.35, e));
      vec3 dz = vec3(0.13, 0.34, 0.74), dh = vec3(0.72, 0.84, 0.94);
      vec3 dc = mix(dh, dz, pow(smoothstep(0.0, 0.62, e), 0.7));
      dc += vec3(1.0, 0.95, 0.85) * pow(s, 18.0) * 0.2 + vec3(1.2, 1.15, 1.0) * pow(s, 260.0) * 1.6 + vec3(1.6, 1.5, 1.3) * smoothstep(0.9992, 0.9996, s) * 3.0;
      vec3 zen = vec3(0.028, 0.055, 0.12), mid = vec3(0.52, 0.25, 0.17);
      vec3 hz = mix(vec3(0.78, 0.40, 0.26), vec3(1.0, 0.56, 0.24), pow(az, 6.0));
      vec3 k = mix(hz, mid, smoothstep(0.0, 0.07, e)); k = mix(k, zen, smoothstep(0.05, 0.30, e));
      k = mix(k, k * vec3(0.45, 0.55, 0.85), smoothstep(-0.25, 0.6, -d.x) * smoothstep(0.0, 0.2, e) * 0.85);
      k += vec3(1.0, 0.5, 0.2) * pow(s, 22.0) * 0.5 * (1.0 - smoothstep(0.02, 0.28, e)) + vec3(1.0, 0.68, 0.38) * pow(s, 140.0) * 0.6 + vec3(1.3, 1.0, 0.7) * smoothstep(0.99955, 0.9998, s) * 1.6;
      vec3 c = n * wN + dc * wD + k * wK;
      float dawn = 4.0 * wN * wD;
      c += vec3(1.0, 0.52, 0.28) * pow(az, 3.0) * (1.0 - smoothstep(0.0, 0.3, e)) * dawn * 0.8;
      return c;
    }`;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2600, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: U,
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: SKY_GLSL + `varying vec3 vD; void main(){ gl_FragColor = vec4(skyCol(normalize(vD)), 1.0); }`
  }));
  sky.renderOrder = -10; scene.add(sky);
  let stars;
  {
    const n = 420, pos = [], ph = [];
    for (let i = 0; i < n; i++) {
      const az = rnd() * Math.PI * 2, el = 0.08 + Math.pow(rnd(), 0.7) * 1.3;
      pos.push(Math.cos(az) * Math.cos(el) * 2300, Math.sin(el) * 2300, Math.sin(az) * Math.cos(el) * 2300); ph.push(rnd() * 6.28);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aP', new THREE.Float32BufferAttribute(ph, 1));
    stars = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, uniforms: { uT: U.uT, uA: { value: 1 } },
      vertexShader: `attribute float aP; uniform float uT; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vA = (0.45 + 0.55 * sin(uT * 1.3 + aP * 7.0)) * smoothstep(80.0, 600.0, position.y); gl_PointSize = 1.5 + 1.4 * fract(aP * 3.1); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uA; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.0, 0.94, 0.86), vA * uA * smoothstep(0.5, 0.1, d)); }`
    }));
    stars.renderOrder = -9; scene.add(stars);
  }

  /* ---------------- the land: our hill, a bay, slopes with fields and a town, mountains behind ---------------- */
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hillK = (x, z) => Math.exp(-((x / 62) ** 2 + ((z - 40) / 48) ** 2));
  function H(x, z) {
    const k = hillK(x, z);
    let h = -7 + 22 * k;
    h += 82 * sm(-70, -330, x) * (0.72 + 0.28 * Math.sin(z * 0.012 + 1));
    h += 76 * sm(85, 330, x) * (0.75 + 0.25 * Math.sin(z * 0.01));
    h += 130 * sm(-250, -580, z) * (0.8 + 0.2 * Math.sin(x * 0.008));
    h += 14 * Math.exp(-(((x - 70) / 24) ** 2 + ((z + 150) / 20) ** 2));
    h += 34 * sm(95, 210, z);
    h += (3 * Math.sin(x * 0.031 + z * 0.017) + 2 * Math.sin(x * 0.07 - z * 0.05) + 1.1 * Math.sin(x * 0.17 + z * 0.13)) * (1 - k * 0.75);
    return levelGround(x, z, h);
  }
  {
    const NX = 260, NZ = 220, pos = [], col = [], idx = [];
    const gx = u => 430 * Math.sign(u) * Math.pow(Math.abs(u), 1.8);
    const gz = v => 40 + (v < 0 ? 620 : 170) * Math.sign(v) * Math.pow(Math.abs(v), 1.8);
    const sand = new THREE.Color('#d8c59a'), g1 = new THREE.Color('#4f8a2e'), g2 = new THREE.Color('#86ae44'), rockC = new THREE.Color('#8d8b86'), snow = new THREE.Color('#f1f4f7'), dryC = new THREE.Color('#6a6030');
    const fields = ['#b4b84e', '#9884b6', '#d0b04c', '#6c9a3a', '#c79a5a'].map(c => new THREE.Color(c));
    const c = new THREE.Color();
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
      const x = gx(i / NX * 2 - 1), z = gz(j / NZ * 2 - 1), h = H(x, z);
      pos.push(x, h, z);
      const n = Math.sin(x * 0.11) * Math.sin(z * 0.13) * 0.5 + 0.5;
      c.copy(g1).lerp(g2, n * 0.8 + (rnd() - 0.5) * 0.15);
      const dl = Math.hypot(x - 6, z - 55); if (dl < 34) c.lerp(dryC, 0.6 * (1 - sm(14, 34, dl)));
      if (x < -80 && h > 5 && h < 48) { const b = ((Math.floor((z + x * 0.35) / 13) % 5) + 5) % 5; c.lerp(fields[b], 0.7); }
      if (h < 1.6) c.copy(sand).lerp(g1, sm(0.4, 1.6, h) * 0.6);
      if (h < -0.5) c.copy(sand).multiplyScalar(0.6);
      c.lerp(rockC, sm(70, 92, h)); c.lerp(snow, sm(100, 118, h));
      col.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i; idx.push(a, a + NX + 1, a + 1, a + 1, a + NX + 1, a + NX + 2); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const land = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    land.receiveShadow = true; scene.add(land);
  }

  /* far ranges behind the bay, snow on top by day */
  const ridgeMats = [];
  for (const r of [{ z: -1150, h: 230, seed: 5, x: 1900 }, { z: -880, h: 170, seed: 13, x: 1500 }]) {
    const n = 260, pos = [], hv = [], idx = [], R = mulberry(r.seed);
    const oct = Array.from({ length: 5 }, (_, i) => ({ f: 0.0022 * Math.pow(2.1, i), p: R() * 100, a: Math.pow(0.5, i) }));
    for (let i = 0; i <= n; i++) {
      const x = -r.x + 2 * r.x * i / n;
      let y = 0; oct.forEach(o => y += Math.sin(x * o.f + o.p) * o.a + Math.abs(Math.sin(x * o.f * 1.7 + o.p * 2.3)) * o.a * 0.6);
      y = r.h * (0.55 + y * 0.32);
      pos.push(x, -20, r.z, x, y, r.z); hv.push(0, 1);
      if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aH', new THREE.Float32BufferAttribute(hv, 1)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      fog: false, uniforms: { uCol: { value: new THREE.Color() }, uHaze: { value: new THREE.Color() }, uSnow: { value: 0 }, uFar: { value: 0 } },
      vertexShader: `attribute float aH; varying float vH; varying float vY; void main(){ vH = aH; vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uCol; uniform vec3 uHaze; uniform float uSnow; uniform float uFar; varying float vH; varying float vY;
        void main(){ vec3 c = uCol * (0.75 + 0.35 * vH); c = mix(c, vec3(0.95, 0.97, 1.0), uSnow * smoothstep(0.82, 0.95, vH) * smoothstep(90.0, 160.0, vY)); c = mix(c, uHaze, uFar + (1.0 - vH) * 0.25); gl_FragColor = vec4(c, 1.0); }`
    });
    m.userData.far = r.z < -1000 ? 0.55 : 0.35; ridgeMats.push(m); scene.add(new THREE.Mesh(g, m));
  }

  /* ---------------- the bay ---------------- */
  const waterCol = new THREE.Color();
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(5200, 5200, 1, 1), new THREE.ShaderMaterial({
    fog: false,
    uniforms: Object.assign({ uWater: { value: waterCol }, uHaze: { value: new THREE.Color() }, uLamp: { value: new THREE.Vector3() }, uLampI: { value: 1 } }, U),
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: SKY_GLSL + `
      uniform float uT; uniform vec3 uWater; uniform vec3 uHaze; uniform vec3 uLamp; uniform float uLampI; varying vec3 vW;
      vec2 wave(vec2 p, vec2 dir, float f, float a, float sp){ float ph = dot(p, dir) * f + uT * sp; return dir * cos(ph) * a * f; }
      void main(){
        vec3 V = normalize(cameraPosition - vW); float dist = length(cameraPosition - vW);
        float fade = clamp(1.0 - dist / 700.0, 0.0, 1.0);
        vec2 p = vW.xz, g = vec2(0.0);
        g += wave(p, normalize(vec2(0.3, 1.0)), 0.19, 0.30, 0.9);
        g += wave(p, normalize(vec2(-0.7, 0.6)), 0.37, 0.16, 1.3);
        g += wave(p, normalize(vec2(0.9, 0.2)), 0.83, 0.08 * fade, 1.9);
        g += wave(p, normalize(vec2(-0.2, -1.0)), 1.71, 0.04 * fade * fade, 2.6);
        vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 refl = skyCol(R);
        float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 c = mix(uWater, refl * mix(vec3(1.0), vec3(0.7, 0.92, 1.0), wD), clamp(fres * 1.1, 0.0, 1.0) * mix(0.85, 0.28, wD));
        c += vec3(1.0, 0.85, 0.6) * (pow(max(dot(R, uSun), 0.0), 900.0) * 3.0 + pow(max(dot(R, uSun), 0.0), 60.0) * 0.12) * step(0.0, uSun.y);
        c += vec3(1.0, 1.0, 1.0) * smoothstep(0.55, 0.9, g.y * 3.0 + g.x) * 0.1 * wD;
        vec3 L = uLamp - vW; float dl = length(L);
        c += vec3(1.0, 0.75, 0.4) * pow(max(dot(R, L / dl), 0.0), 220.0) * 1.4 * uLampI;
        c = mix(c, uHaze, (1.0 - exp(-pow(dist * 0.0016, 2.0))) * 0.75);
        gl_FragColor = vec4(c, 1.0);
      }`
  }));
  sea.rotation.x = -Math.PI / 2; sea.position.y = 0; scene.add(sea);

  /* ---------------- places ---------------- */
  const TREE = new THREE.Vector3(1, 0, 46); TREE.y = H(TREE.x, TREE.z);
  const LANT = new THREE.Vector3(6, 0, 55); LANT.y = H(LANT.x, LANT.z);
  const pathXZ = [[8, 50], [14, 42], [6, 32], [14, 22], [28, 13], [38, 8], [48, 6]];
  const path = new THREE.CatmullRomCurve3(pathXZ.map(([x, z]) => new THREE.Vector3(x, H(x, z), z)));
  const nearPath = (x, z, d) => { for (let i = 0; i <= 60; i++) { const p = path.getPointAt(i / 60); if ((p.x - x) ** 2 + (p.z - z) ** 2 < d * d) return true; } return false; };
  const N_P = new THREE.Vector3(1.6, LANT.y + 1.15, 61.5), N_T = new THREE.Vector3(6.4, LANT.y + 1.95, 52.5);
  const D_P = new THREE.Vector3(14, 0, 70), D_T = new THREE.Vector3(-16, -10, -200);
  D_P.y = H(D_P.x, D_P.z) + 15;

  /* ---------------- the path, with people walking down to the bay ---------------- */
  {
    const S = 160, pos = [], col = [], idx = [], c = new THREE.Color('#cfc3a2');
    const p = new THREE.Vector3(), tg = new THREE.Vector3();
    for (let i = 0; i <= S; i++) {
      const u = i / S; path.getPointAt(u, p); path.getTangentAt(u, tg);
      const sx = -tg.z, sz = tg.x, l = Math.hypot(sx, sz) || 1, w = 0.85 + Math.sin(u * 19) * 0.12;
      for (const s of [-1, 1]) { const x = p.x + sx / l * w * s, z = p.z + sz / l * w * s; pos.push(x, H(x, z) + 0.07, z); const k = 0.9 + rnd() * 0.12; col.push(c.r * k, c.g * k, c.b * k); }
      if (i < S) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    m.receiveShadow = true; scene.add(m);
  }
  const PEOPLE = 34;
  const clothes = ['#e0533a', '#2f6fb3', '#f2c230', '#f4f1ea', '#1f9a8a', '#e27ba0', '#f08a4b', '#6b4fa0', '#3a8a3e'].map(c => new THREE.Color(c));
  const bodyI = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.27, 0.95, 8).translate(0, 0.48, 0), new THREE.MeshStandardMaterial({ roughness: 0.8 }), PEOPLE);
  const headI = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 10, 8).translate(0, 1.14, 0), new THREE.MeshStandardMaterial({ color: '#c98d62', roughness: 0.7 }), PEOPLE);
  const walkers = [];
  for (let i = 0; i < PEOPLE; i++) {
    const still = i < 6;
    walkers.push({ u: still ? 0 : rnd(), v: still ? 0.004 + rnd() * 0.006 : (0.006 + rnd() * 0.008) * (rnd() < 0.3 ? -1 : 1), side: (rnd() - 0.5) * 1.1, ph: rnd() * 6.28, still,
      at: still ? new THREE.Vector3(TREE.x + (rnd() - 0.5) * 9, 0, TREE.z + 2 + rnd() * 6) : null });
    bodyI.setColorAt(i, clothes[i % clothes.length]);
  }
  bodyI.castShadow = headI.castShadow = true;
  scene.add(bodyI, headI);
  const dummy = new THREE.Object3D();
  function placePeople(dt, t) {
    const p = new THREE.Vector3(), tg = new THREE.Vector3();
    walkers.forEach((w, i) => {
      if (w.still) { p.copy(w.at); p.y = H(p.x, p.z); dummy.position.copy(p); dummy.rotation.set(0, w.ph, 0); }
      else {
        w.u = (w.u + w.v * dt + 1) % 1; path.getPointAt(w.u, p); path.getTangentAt(w.u, tg);
        const sx = -tg.z, sz = tg.x, l = Math.hypot(sx, sz) || 1;
        p.x += sx / l * w.side; p.z += sz / l * w.side; p.y = H(p.x, p.z) + Math.abs(Math.sin(t * 7 + w.ph)) * 0.05;
        dummy.position.copy(p); dummy.rotation.set(0, Math.atan2(tg.x * Math.sign(w.v), tg.z * Math.sign(w.v)), Math.sin(t * 7 + w.ph) * 0.04);
      }
      dummy.scale.setScalar(0.72); dummy.updateMatrix(); bodyI.setMatrixAt(i, dummy.matrix); headI.setMatrixAt(i, dummy.matrix);
    });
    bodyI.instanceMatrix.needsUpdate = true; headI.instanceMatrix.needsUpdate = true;
  }

  /* ---------------- the big tree on the hill ---------------- */
  const leafGroup = new THREE.Group();
  {
    const tree = new THREE.Group(); tree.position.copy(TREE); tree.position.y -= 0.2; scene.add(tree);
    const bark = new THREE.MeshStandardMaterial({ color: '#6a4a33', roughness: 0.95, flatShading: true });
    const tips = [];
    const limb = (from, dir, len, r0, depth) => {
      const pts = [], to = from.clone().addScaledVector(dir, len);
      for (let i = 0; i <= 5; i++) { const u = i / 5; pts.push(from.clone().lerp(to, u).add(new THREE.Vector3(Math.sin(u * 3 + depth) * 0.25 * len * 0.1, Math.sin(u * 3.1) * len * 0.05, Math.cos(u * 2.6 + depth) * 0.2 * len * 0.1))); }
      const curve = new THREE.CatmullRomCurve3(pts), S = 10, Rr = 7;
      const tube = new THREE.TubeGeometry(curve, S, 1, Rr), a = tube.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
      for (let i = 0; i <= S; i++) { const u = i / S; curve.getPointAt(u, c); const r = r0 * (1 - u * 0.62); for (let j = 0; j <= Rr; j++) { const k = i * (Rr + 1) + j; v.fromBufferAttribute(a, k).sub(c).multiplyScalar(r).add(c); a.setXYZ(k, v.x, v.y, v.z); } }
      tube.computeVertexNormals(); const m = new THREE.Mesh(tube, bark); m.castShadow = true; tree.add(m);
      if (depth >= 3) { tips.push(to); return; }
      const kids = depth === 0 ? 6 : 3;
      for (let k = 0; k < kids; k++) {
        const at = depth === 0 ? 0.62 + rnd() * 0.3 : 0.5 + rnd() * 0.5;
        const p0 = curve.getPointAt(at), a2 = (k / kids) * Math.PI * 2 + rnd() * 0.8;
        const nd = new THREE.Vector3(Math.cos(a2), depth === 0 ? 0.55 + rnd() * 0.5 : 0.25 + rnd() * 0.6, Math.sin(a2)).add(dir.clone().multiplyScalar(0.5)).normalize();
        limb(p0, nd, len * (depth === 0 ? 0.62 : 0.6) * (0.8 + rnd() * 0.4), r0 * (depth === 0 ? 0.5 : 0.55), depth + 1);
      }
    };
    limb(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.08, 1, 0.04).normalize(), 6.2, 0.75, 0);
    /* leaves: small clusters at every twig, lighter where the sun reaches */
    const LEAVES = 5200, leaf = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ roughness: 0.75, flatShading: true }), LEAVES);
    const lc = [new THREE.Color('#3e6b22'), new THREE.Color('#5d8f2c'), new THREE.Color('#86b23e'), new THREE.Color('#a7c44f')];
    const d = new THREE.Object3D(), col = new THREE.Color();
    for (let i = 0; i < LEAVES; i++) {
      const tp = tips[i % tips.length], r = 0.6 + rnd() * 1.9, a = rnd() * 6.28, e = (rnd() - 0.35) * 1.4;
      d.position.set(tp.x + Math.cos(a) * Math.cos(e) * r, tp.y + Math.sin(e) * r * 0.75 + 0.3, tp.z + Math.sin(a) * Math.cos(e) * r);
      const s = 0.11 + rnd() * 0.12; d.scale.set(s * 1.5, s * 0.45, s); d.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); d.updateMatrix();
      leaf.setMatrixAt(i, d.matrix);
      const top = Math.min(1, Math.max(0, (d.position.y - 5) / 7)); col.copy(lc[Math.floor(rnd() * 2)]).lerp(lc[2 + Math.floor(rnd() * 2)], top * 0.8 + rnd() * 0.2); leaf.setColorAt(i, col);
    }
    leaf.castShadow = true; leafGroup.add(leaf); tree.add(leafGroup);
  }

  /* ---------------- forest on the slopes, the town on the right, farmhouses on the left ---------------- */
  {
    const N = 1500, tops = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness: 0.9, flatShading: true }), N);
    const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.25, 1, 5).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: '#5a4030', roughness: 0.9 }), N);
    const tc = ['#3c6e2c', '#4b7d30', '#5f8f36', '#7c9c3c', '#b87a32', '#8fa244'].map(c => new THREE.Color(c));
    const d = new THREE.Object3D(); let k = 0;
    for (let tries = 0; tries < 20000 && k < N; tries++) {
      const x = (rnd() * 2 - 1) * 360, z = -460 + rnd() * 560, h = H(x, z);
      if (h < 1.8 || h > 78) continue;
      if ((x - D_P.x) ** 2 + (z - D_P.z) ** 2 < 30 * 30) continue;
      if ((x - TREE.x) ** 2 + (z - TREE.z) ** 2 < 22 * 22) continue;
      if (x > 92 && x < 200 && z > -170 && z < -15) continue;
      if (hillK(x, z) > 0.3 || nearPath(x, z, 8) || nearSite(x, z, 4)) continue;
      if (x < -80 && h < 48 && rnd() < 0.75) continue;
      const s = 2.2 + rnd() * 2.6 + h * 0.01;
      d.position.set(x, h + s * 0.9, z); d.scale.set(s, s * (1.1 + rnd() * 0.5), s); d.rotation.set(0, rnd() * 3, 0); d.updateMatrix(); tops.setMatrixAt(k, d.matrix);
      tops.setColorAt(k, tc[Math.floor(rnd() * (rnd() < 0.12 ? 6 : 4))]);
      d.position.set(x, h - 0.2, z); d.scale.set(1, s * 0.6, 1); d.rotation.set(0, 0, 0); d.updateMatrix(); trunks.setMatrixAt(k, d.matrix);
      k++;
    }
    tops.count = trunks.count = k; scene.add(tops, trunks);
  }
  const windows = [];
  {
    const N = 420, houses = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ roughness: 0.85 }), N);
    const hc = ['#f4efe4', '#ede3d0', '#f7e6d2', '#e7ddd0', '#fbf7ef'].map(c => new THREE.Color(c));
    const d = new THREE.Object3D(); let k = 0;
    for (let tries = 0; tries < 6000 && k < N; tries++) {
      const town = k < 360, x = town ? 96 + rnd() * 100 : -110 - rnd() * 160, z = town ? -165 + rnd() * 150 : -60 - rnd() * 260, h = H(x, z);
      if (h < 2.5 || h > (town ? 62 : 46) || nearSite(x, z, 4)) continue;
      if (town && rnd() > 0.35 + 0.65 * (1 - (x - 96) / 100)) continue;
      const w = 2.6 + rnd() * 2.4, hh = 3 + rnd() * 5.5;
      d.position.set(x, h - 0.6, z); d.scale.set(w, hh, w * (0.8 + rnd() * 0.5)); d.rotation.set(0, (town ? -0.6 : 0.4) + (rnd() - 0.5) * 0.4, 0); d.updateMatrix(); houses.setMatrixAt(k, d.matrix);
      houses.setColorAt(k, hc[Math.floor(rnd() * hc.length)]);
      const n = town ? 1 + Math.floor(rnd() * 2) : 1;
      for (let j = 0; j < n; j++) windows.push(x + (rnd() - 0.5) * w * 0.6, h - 0.6 + hh * (0.35 + rnd() * 0.4), z + w * 0.45);
      k++;
    }
    houses.count = k; houses.castShadow = true; houses.receiveShadow = true; scene.add(houses);
  }
  const winMat = new THREE.PointsMaterial({ size: 0.9, color: new THREE.Color(2.4, 1.6, 0.7), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(windows, 3)); scene.add(new THREE.Points(g, winMat)); }

  /* ---------------- six university rectorates round the bay (finale-campus.js), and their name tags ---------------- */
  const campus = buildCampuses(H); scene.add(campus.group);
  const tags = campus.labels.map(l => {
    const e = document.createElement('div'); e.className = 'finale__tag'; e.setAttribute('aria-hidden', 'true');
    e.innerHTML = `<b>${l.short}</b><span>${l.city}</span>`; canvas.parentElement.appendChild(e); return { e, at: l.at, foot: l.foot };
  });
  const tp = new THREE.Vector3();

  /* ---------------- sailboats in the bay ---------------- */
  const boats = [], sailMats = [];
  {
    const sails = ['#f6f1e6', '#f6f1e6', '#f3c3a1', '#9fd0cf', '#f2d27a', '#f6f1e6', '#e8a0a0'].map(c => new THREE.Color(c));
    const hullM = new THREE.MeshStandardMaterial({ color: '#f2efe8', roughness: 0.6 }), woodM = new THREE.MeshStandardMaterial({ color: '#6a4a33', roughness: 0.8 });
    const hullG = new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    const sailG = (w, h) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.3, 0, 0, h, 0, w, 0.3, 0], 3)); g.computeVertexNormals(); return g; };
    const make = (big) => {
      const b = new THREE.Group();
      const hull = new THREE.Mesh(hullG, big ? woodM : hullM); hull.scale.set(big ? 7 : 2.2, big ? 1.6 : 0.6, big ? 2 : 0.75); hull.rotation.y = Math.PI / 2; b.add(hull);
      const masts = big ? [-3, 0, 3] : [0];
      masts.forEach(mz => {
        const mh = big ? 11 : 4.2;
        const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, mh, 5), woodM); mast.position.set(0, mh / 2, mz); b.add(mast);
        const sc = big ? sails[0] : sails[Math.floor(rnd() * sails.length)];
        const sail = new THREE.Mesh(sailG(big ? 3.2 : 1.9, mh * 0.95), new THREE.MeshStandardMaterial({ color: sc, emissive: sc, emissiveIntensity: 0.35, side: THREE.DoubleSide, roughness: 0.7 })); sailMats.push(sail.material);
        sail.position.z = mz; sail.rotation.y = Math.PI / 2 + 0.2; b.add(sail);
        if (big) { const s2 = sail.clone(); s2.scale.set(1.1, 0.55, 1); s2.position.y = 0.2; s2.rotation.y = -Math.PI / 2 - 0.2; b.add(s2); }
      });
      b.traverse(o => { if (o.isMesh) o.castShadow = true; });
      return b;
    };
    const big = make(true); big.position.set(-92, 0.2, -70); big.rotation.y = 0.5; scene.add(big); boats.push({ g: big, x: -92, z: -70, r: 6, sp: 0.02, ph: 0 });
    for (let i = 0, tries = 0; i < 16 && tries < 400; tries++) {
      const x = -80 + rnd() * 190, z = -280 + rnd() * 250;
      if (H(x, z) > -2.5 || (x - 70) ** 2 + (z + 150) ** 2 < 40 * 40) continue;
      const b = make(false); const s = 1 + rnd() * 0.6; b.scale.setScalar(s); scene.add(b);
      boats.push({ g: b, x, z, r: 4 + rnd() * 10, sp: (0.02 + rnd() * 0.03) * (rnd() < 0.5 ? -1 : 1), ph: rnd() * 6.28 }); i++;
    }
  }

  /* ---------------- clouds and kites ---------------- */
  const cloudTex = cloudTexture(), clouds = [];
  for (let i = 0; i < 14; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, depthWrite: false, opacity: 0, fog: false }));
    const x = -900 + rnd() * 1800, z = -700 - rnd() * 600; sp.position.set(x, 150 + rnd() * 140, z); const s = 160 + rnd() * 220; sp.scale.set(s * 1.8, s * 0.7, 1);
    sp.userData.x = x; sp.userData.v = 1.5 + rnd() * 2; scene.add(sp); clouds.push(sp);
  }
  const kites = [];
  {
    const kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.9, 0, -0.55, 0, 0, 0, -0.9, 0, 0, 0.9, 0, 0, -0.9, 0, 0.55, 0, 0], 3)); kg.computeVertexNormals();
    [[-2, 40, '#f08a4b'], [18, 22, '#e27ba0']].forEach(([x, z, c], i) => {
      const k = new THREE.Mesh(kg, new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide, roughness: 0.6 })); scene.add(k);
      const from = new THREE.Vector3(x, H(x, z) + 1, z);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([from, from]), new THREE.LineBasicMaterial({ color: '#f4efe4', transparent: true, opacity: 0.6 })); scene.add(line);
      kites.push({ k, from, line, ph: i * 2.1 });
    });
  }

  /* ---------------- the lantern on its crooked pole, the rocks, the map, the grass ---------------- */
  const lanternGlass = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.6, 0.8) });
  const lampPos = new THREE.Vector3();
  {
    const g = new THREE.Group(); g.position.copy(LANT); g.position.y -= 0.05; g.rotation.y = -0.25; scene.add(g);
    const brass = new THREE.MeshStandardMaterial({ color: '#7a5a32', roughness: 0.45, metalness: 0.65 });
    const pole = new THREE.CatmullRomCurve3([[0, 0, 0], [0, 1.6, 0], [0.02, 3.0, 0], [0.12, 3.45, 0], [0.45, 3.7, 0], [0.78, 3.55, 0], [0.86, 3.25, 0]].map(p => new THREE.Vector3(...p)));
    const pm = new THREE.Mesh(new THREE.TubeGeometry(pole, 60, 0.035, 6), brass); pm.castShadow = true; g.add(pm);
    const L = new THREE.Group(); L.position.set(0.86, 2.85, 0); g.add(L);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 14), brass); ring.position.y = 0.36; L.add(ring);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.18, 8), brass); roof.position.y = 0.24; L.add(roof);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 8), brass); cap.position.y = 0.14; L.add(cap);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.3, 8), lanternGlass); glass.position.y = -0.03; L.add(glass);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, bar = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.3, 0.018), brass); bar.position.set(Math.cos(a) * 0.145, -0.03, Math.sin(a) * 0.145); L.add(bar); }
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.13, 0.06, 8), brass); base.position.y = -0.21; L.add(base);
    L.updateMatrixWorld(true); L.getWorldPosition(lampPos);
  }
  const lampLight = new THREE.PointLight('#ffb560', 22, 34, 1.5); lampLight.position.copy(lampPos); lampLight.castShadow = !reduced; lampLight.shadow.mapSize.set(512, 512); lampLight.shadow.bias = -0.002; scene.add(lampLight);
  sea.material.uniforms.uLamp.value.copy(lampPos);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial(), color: new THREE.Color(1.0, 0.78, 0.45), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  glow.position.copy(lampPos); glow.scale.setScalar(2.6); scene.add(glow);
  /* the rolled-out map on the ground, catching the light */
  {
    const c = document.createElement('canvas'); c.width = 256; c.height = 160; const x = c.getContext('2d');
    x.fillStyle = '#f3e3bf'; x.fillRect(0, 0, 256, 160);
    x.strokeStyle = 'rgba(140,96,52,.55)'; x.lineWidth = 2; x.setLineDash([6, 6]); x.beginPath(); x.moveTo(20, 130); x.bezierCurveTo(80, 60, 150, 140, 230, 40); x.stroke();
    x.setLineDash([]); x.fillStyle = 'rgba(140,96,52,.5)'; [[40, 110], [120, 98], [200, 60]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 7, 0, 7); x.fill(); });
    x.strokeStyle = 'rgba(180,82,28,.8)'; x.lineWidth = 4; x.beginPath(); x.moveTo(222, 32); x.lineTo(238, 48); x.moveTo(238, 32); x.lineTo(222, 48); x.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const g = new THREE.PlaneGeometry(1.5, 0.95, 12, 4), a = g.attributes.position;
    for (let i = 0; i < a.count; i++) { const u = a.getX(i); a.setZ(i, Math.max(0, Math.abs(u) - 0.55) * 0.6); }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, emissive: new THREE.Color('#ffcf8a'), emissiveIntensity: 0.18, side: THREE.DoubleSide }));
    const mp = new THREE.Vector3(LANT.x - 2.3, 0, LANT.z + 3.1); mp.y = H(mp.x, mp.z) + 0.03;
    m.position.copy(mp); m.rotation.set(-Math.PI / 2, 0, 0.35); m.receiveShadow = true; scene.add(m);
  }
  {
    const rockMat = new THREE.MeshStandardMaterial({ color: '#8f8068', roughness: 0.92 });
    [[-2.4, 0.6, 0.8, 0.6], [2.6, -1.4, 0.65, 0.75], [-1.2, -2.6, 0.7, 0.6], [3.2, 2.2, 0.85, 0.55], [-5.4, 2.4, 0.55, 0.7], [-4.8, -1.6, 1.0, 0.5], [5.5, -3.5, 1.0, 0.6]].forEach(([dx, dz, s, sy]) => {
      const g = new THREE.SphereGeometry(1, 22, 14), a = g.attributes.position, ph = rnd() * 6;
      for (let i = 0; i < a.count; i++) { const k = 0.9 + Math.sin(a.getX(i) * 3 + ph) * Math.cos(a.getZ(i) * 2.5 + ph) * 0.08 + rnd() * 0.03; a.setXYZ(i, a.getX(i) * k, a.getY(i) * k, a.getZ(i) * k); }
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, rockMat), x = LANT.x + dx, z = LANT.z + dz; m.position.set(x, H(x, z) + s * sy * 0.35, z); m.scale.set(s, s * sy, s * 1.1); m.rotation.y = rnd() * 3;
      m.castShadow = m.receiveShadow = true; scene.add(m);
    });
  }
  /* dry grass round the lantern, thinning out down the hill */
  {
    const pos = [], col = [], base = new THREE.Color('#4a5226'), tip = new THREE.Color('#d6b86a');
    for (let k = 0; k < 1100; k++) {
      const r = Math.pow(rnd(), 0.65) * 26, a = rnd() * 6.28, x = LANT.x + Math.cos(a) * r, z = LANT.z + Math.sin(a) * r;
      if (nearPath(x, z, 1.4) || Math.hypot(x - (LANT.x - 2.3), z - (LANT.z + 3.1)) < 1.1 || Math.hypot(x - N_P.x, z - N_P.z) < 3.2) continue;
      const y = H(x, z), n = 5 + Math.floor(rnd() * 5);
      for (let b = 0; b < n; b++) {
        const ba = rnd() * 6.28, h = 0.3 + rnd() * 0.7, lean = 0.1 + rnd() * 0.3, w = 0.01 + rnd() * 0.012;
        const bx = x + (rnd() - 0.5) * 0.3, bz = z + (rnd() - 0.5) * 0.3, cx = Math.cos(ba), cz = Math.sin(ba);
        pos.push(bx - cz * w, y, bz + cx * w, bx + cz * w, y, bz - cx * w, bx + cx * lean * h, y + h, bz + cz * lean * h);
        col.push(base.r, base.g, base.b, base.r, base.g, base.b, tip.r, tip.g, tip.b);
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    const grass = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }));
    grass.receiveShadow = true; scene.add(grass);
  }
  /* fireflies round the lantern */
  const FF = 70, ffPos = [], ffPh = [];
  for (let k = 0; k < FF; k++) { const r = 0.8 + rnd() * 7, a = rnd() * 6.28, x = LANT.x + Math.cos(a) * r, z = LANT.z + Math.sin(a) * r; ffPos.push(x, H(x, z) + 0.4 + rnd() * 3.2, z); ffPh.push(rnd() * 6.28); }
  const ffGeo = new THREE.BufferGeometry(); ffGeo.setAttribute('position', new THREE.Float32BufferAttribute(ffPos, 3)); ffGeo.setAttribute('aP', new THREE.Float32BufferAttribute(ffPh, 1));
  const ffMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { uT: U.uT, uA: { value: 1 }, uRise: { value: 0 } },
    vertexShader: `attribute float aP; uniform float uT; uniform float uRise; varying float vA; void main(){ vec3 p = position + vec3(sin(uT*0.4+aP*3.0)*0.6, sin(uT*0.7+aP)*0.3 + uRise * (6.0 + fract(aP) * 18.0), cos(uT*0.33+aP*2.0)*0.6); vec4 mv = modelViewMatrix * vec4(p,1.0); vA = pow(0.5 + 0.5 * sin(uT * 1.7 + aP * 5.0), 2.0); gl_PointSize = 26.0 / -mv.z * 3.0; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uA; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = vA * uA * smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(1.7, 1.3, 0.5) * a, a); }`
  });
  scene.add(new THREE.Points(ffGeo, ffMat));

  /* ---------------- light ---------------- */
  const hemi = new THREE.HemisphereLight('#1a2440', '#2a2418', 0.25); scene.add(hemi);
  const sunL = new THREE.DirectionalLight('#fff2d8', 0); scene.add(sunL, sunL.target);
  sunL.castShadow = !reduced; sunL.shadow.mapSize.set(2048, 2048); sunL.shadow.bias = -0.0006; sunL.shadow.normalBias = 0.04;
  Object.assign(sunL.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 900 });
  sunL.target.position.copy(TREE);
  const moon = new THREE.DirectionalLight('#5d73a8', 0.35); moon.position.set(-120, 160, -260); scene.add(moon);

  /* ---------------- post ---------------- */
  const composer = new EffectComposer(renderer);
  const pass = new RenderPass(scene, camera); composer.addPass(pass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.9, 0.45, 0.8); composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* ---------------- the hour, applied ---------------- */
  const C = (s) => new THREE.Color(s);
  const PAL = {
    hemiSky: [C('#1c2744'), C('#cfe3ff'), C('#ffc493')], hemiGnd: [C('#1a160f'), C('#5d6b3c'), C('#3a2a28')],
    hemiI: [0.22, 1.5, 0.85], sunC: [C('#000000'), C('#fff1d6'), C('#ffad6a')], sunI: [0, 2.7, 2.3],
    fog: [C('#06080d'), C('#97bde4'), C('#9a5f48')], fogD: [0.0045, 0.0008, 0.0024],
    water: [C('#02040a'), C('#1592ab'), C('#09101a')], ridge: [C('#0b0e16'), C('#8ea5bb'), C('#4a3f48')],
    exp: [1.0, 0.95, 0.9], bloomS: [0.62, 0.22, 0.5], bloomT: [0.82, 0.96, 0.88]
  };
  const mix3 = (arr, out) => out.setRGB(0, 0, 0).add(arr[0].clone().multiplyScalar(W.N)).add(arr[1].clone().multiplyScalar(W.D)).add(arr[2].clone().multiplyScalar(W.K));
  const num3 = a => a[0] * W.N + a[1] * W.D + a[2] * W.K;
  function applyHour() {
    U.wN.value = W.N; U.wD.value = W.D; U.wK.value = W.K;
    /* the sun climbs from below the horizon to midday, then sinks to the hero's dusk */
    if (W.K > 0) SUN.copy(SUN_D).lerp(SUN_K, W.K).normalize(); else SUN.copy(SUN_N).lerp(SUN_D, sm(0, 1, W.D)).normalize();
    mix3(PAL.hemiSky, hemi.color); mix3(PAL.hemiGnd, hemi.groundColor); hemi.intensity = num3(PAL.hemiI);
    mix3(PAL.sunC, sunL.color); sunL.intensity = num3(PAL.sunI) * sm(-0.05, 0.12, SUN.y);
    sunL.position.copy(TREE).addScaledVector(SUN, 400);
    moon.intensity = 0.35 * W.N;
    mix3(PAL.fog, scene.fog.color); scene.fog.density = num3(PAL.fogD);
    mix3(PAL.water, waterCol); sea.material.uniforms.uHaze.value.copy(scene.fog.color);
    ridgeMats.forEach(m => { mix3(PAL.ridge, m.uniforms.uCol.value); m.uniforms.uHaze.value.copy(scene.fog.color); m.uniforms.uSnow.value = W.D; m.uniforms.uFar.value = m.userData.far * (1 - 0.5 * W.D); });
    renderer.toneMappingExposure = num3(PAL.exp); bloom.strength = num3(PAL.bloomS); bloom.threshold = num3(PAL.bloomT);
    const lampOn = W.N + W.K * 0.7 + W.D * 0.12;
    lampLight.intensity = 22 * lampOn; glow.material.opacity = 0.15 + 0.55 * lampOn; glow.scale.setScalar(1.2 + 1.4 * lampOn);
    sea.material.uniforms.uLampI.value = W.N;
    stars.material.uniforms.uA.value = W.N + W.K * 0.25;
    winMat.opacity = W.N * 0.9 + W.K * 0.75;
    campus.win.emissiveIntensity = W.N * 0.9 + W.K * 0.75;
    sailMats.forEach(m => { m.emissiveIntensity = 0.35 * W.D + 0.12 * W.K; });
    clouds.forEach(c => { c.material.opacity = W.D * 0.6 + W.K * 0.3; mix3([C('#20283a'), C('#ffffff'), C('#ffb48a')], c.material.color); });
  }
  applyHour();

  /* ---------------- camera ---------------- */
  const camH = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 2400);
  let Hb = null, hf = null, hT = HERO_T0;
  const buildH = () => { if (!Hb) { Hb = buildHarbour({ reduced, allLit: true }); frameH(); } return Hb; };
  function frameH() { if (Hb) hf = heroFrame(camH, canvas.clientWidth || 1, canvas.clientHeight || 1); }
  let narrow = false;
  function frame() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    camera.aspect = w / h; narrow = camera.aspect < 1.2;
    camera.fov = narrow ? 60 : 42;
    camera.updateProjectionMatrix();
    frameH();
  }
  frame();
  const ro = new ResizeObserver(frame); ro.observe(canvas);
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = e => { ptr.tx = e.clientX / innerWidth - 0.5; ptr.ty = e.clientY / innerHeight - 0.5; };
  if (!reduced) addEventListener('pointermove', onMove);

  /* three scenes, one per tap, each flowing out of the last:
     reveal: night opens into day while the camera pulls back and up.
     dusk:   the sun goes down over the bay while we drift towards the tree.
     pan:    we look up into the evening sky (the same deep blue the harbour's sky has overhead),
             the harbour takes the place of the hill while only sky is in view,
             and we look back down onto the home page's own frame. */
  const REV = 4.6, DUSK = 5.5, UP_T = 2.6, DOWN_T = 3.0, TOP = Math.PI / 2 * 0.9;
  let t = 0, last = performance.now(), alive = true, rev = null, revK = 0, dk = null, dkK = 0, pan = null, inHarbour = false;
  const camPos = new THREE.Vector3(), camTgt = new THREE.Vector3(), dir = new THREE.Vector3(), hp = new THREE.Vector3(), hd = new THREE.Vector3();
  const KOFF = new THREE.Vector3(1.5, 0.5, 3), DRIFT = new THREE.Vector3(-0.3, 0, -1);
  const ease = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const dayTarget = () => narrow ? D_T.clone().add(new THREE.Vector3(-8, 4, 0)) : D_T;
  const nightTarget = () => narrow ? N_T.clone().add(new THREE.Vector3(0.6, 0.1, 0.4)) : N_T;
  /* tip a view direction up towards the zenith by k (0 = as it is, 1 = TOP) */
  const tilt = (d, k) => { const el = Math.asin(Math.max(-1, Math.min(1, d.y))), yaw = Math.atan2(d.x, d.z), e2 = el + (TOP - el) * k; return d.set(Math.sin(yaw) * Math.cos(e2), Math.sin(e2), Math.cos(yaw) * Math.cos(e2)); };
  function toHarbour() {
    inHarbour = true; buildH();
    pass.scene = Hb.scene; pass.camera = camH;
    renderer.toneMappingExposure = 0.78; bloom.strength = 0.42; bloom.radius = 0.18; bloom.threshold = 0.92;
  }
  function step(dt) {
    t += dt; U.uT.value = t;
    const now = performance.now();
    if (rev) { revK = Math.min(1, (now - rev.t0) / 1000 / REV); if (revK >= 1 && !rev.done) { rev.done = true; rev.res(); } }
    if (dk) dkK = Math.min(1, (now - dk.t0) / 1000 / DUSK);
    let up = 0, down = 0;
    if (pan) {
      const s = (now - pan.t0) / 1000;
      if (s < UP_T) up = ease(s / UP_T);
      else {
        if (!inHarbour) toHarbour();
        const k = Math.min(1, (s - UP_T) / DOWN_T); down = 1 - (1 - Math.pow(1 - k, 3));
        if (k >= 1 && !pan.landed) { pan.landed = true; setTimeout(() => pan.done(), 250); }
      }
    }
    if (inHarbour) {
      if (tags[0].e.style.opacity !== '0') tags.forEach(tg => { tg.e.style.opacity = '0'; });
      hT += dt; Hb.step(hT);
      heroCamPos(hf, hT, hp); camH.position.copy(hp);
      hd.copy(hf.look).sub(hp).normalize(); tilt(hd, down);
      camH.lookAt(hp.add(hd));
      return;
    }
    if (dk) { const k = sm(0, 1, dkK); W.K = k; W.D = 1 - k; W.N = 0; }
    else if (rev) { const k = sm(0.05, 0.8, revK); W.D = k; W.N = 1 - k; W.K = 0; }
    applyHour();
    if (up > 0) {
      /* meet the harbour's light on the way up */
      renderer.toneMappingExposure += (0.78 - renderer.toneMappingExposure) * up;
      bloom.strength += (0.42 - bloom.strength) * up; bloom.threshold += (0.92 - bloom.threshold) * up;
      stars.material.uniforms.uA.value *= 1 - up;
      clouds.forEach(c => { c.material.opacity *= 1 - up; });
    }
    ffMat.uniforms.uA.value = W.N + W.K * 0.5; ffMat.uniforms.uRise.value = rev ? sm(0, 0.7, revK) * (1 - W.K) : 0;
    /* the scene's own life: lantern flicker, boats, people, clouds, kites, leaves */
    const fl = 1 + Math.sin(t * 9) * 0.04 + Math.sin(t * 23 + 1) * 0.03;
    lampLight.intensity *= fl; lanternGlass.color.setRGB(2.2 * fl, 1.6 * fl, 0.8);
    boats.forEach(b => { const a = b.ph + t * b.sp; b.g.position.set(b.x + Math.cos(a) * b.r, Math.sin(t * 1.1 + b.ph) * 0.12, b.z + Math.sin(a) * b.r); b.g.rotation.set(Math.sin(t * 0.9 + b.ph) * 0.04, -a + (b.sp > 0 ? 0 : Math.PI), Math.sin(t * 1.3 + b.ph) * 0.05); });
    const day = W.D + W.K; bodyI.visible = headI.visible = day > 0.35; kites.forEach(k => { k.k.visible = k.line.visible = W.D > 0.5; });
    placePeople(dt, t);
    clouds.forEach(c => { c.position.x = c.userData.x + t * c.userData.v; });
    kites.forEach(k => { const p = new THREE.Vector3(k.from.x - 6 + Math.sin(t * 0.5 + k.ph) * 2.5, k.from.y + 16 + Math.sin(t * 0.8 + k.ph) * 1.5, k.from.z - 10); k.k.position.copy(p); k.k.rotation.set(0.3, 0.6, Math.sin(t * 1.4 + k.ph) * 0.3); k.line.geometry.setFromPoints([k.from, p]); });
    leafGroup.rotation.z = Math.sin(t * 0.7) * 0.008; leafGroup.rotation.x = Math.sin(t * 0.5 + 1) * 0.006;
    /* where we stand */
    const e = ease(revK), kd = ease(dkK);
    camPos.copy(N_P).lerp(D_P, e); camPos.y += Math.sin(Math.PI * e) * 5;
    camTgt.copy(nightTarget()).lerp(dayTarget(), sm(0, 1, e * 1.15));
    if (!rev && !reduced) camPos.z -= Math.min(t * 0.05, 0.6);
    if (revK >= 1 && !reduced) camPos.addScaledVector(DRIFT, Math.min((now - rev.t0) / 1000 - REV, 16) * 0.1);
    camPos.addScaledVector(KOFF, kd);
    if (dk && !reduced) camPos.addScaledVector(DRIFT, Math.min((now - dk.t0) / 1000 - DUSK, 12) * Math.min(1, dkK) * 0.04);
    camPos.y += Math.sin(t * 0.5) * 0.03 + up * 1.5;
    ptr.x += (ptr.tx - ptr.x) * 0.03; ptr.y += (ptr.ty - ptr.y) * 0.03;
    const calm = 1 - up;
    dir.copy(camTgt).sub(camPos).normalize().applyAxisAngle(UP, (narrow ? 0.12 : 0.26) * kd - ptr.x * 0.05 * calm); dir.y -= ptr.y * 0.03 * calm; dir.normalize();
    tilt(dir, up);
    camera.position.copy(camPos); camera.lookAt(camPos.x + dir.x * 100, camPos.y + dir.y * 100, camPos.z + dir.z * 100);
    /* the campus name tags follow their buildings while the day and the dusk are on screen */
    const show = rev ? sm(0.82, 1, revK) * (1 - sm(0, 0.25, up)) : 0;
    camera.updateMatrixWorld();
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    /* a tag never sits on the words: the text block on screen is kept clear */
    let box = null;
    if (show > 0.01) for (const sel of ['.finale__dusk', '.finale__msg']) { const te = canvas.parentElement.querySelector(sel); if (te && +getComputedStyle(te).opacity > 0.05) { box = te.getBoundingClientRect(); const cb = canvas.getBoundingClientRect(); box = { l: box.left - cb.left - 12, r: box.right - cb.left + 12, t: box.top - cb.top - 12, b: box.bottom - cb.top + 30 }; break; } }
    for (const tg of tags) {
      /* over the roof, or under the building's foot when the roof is behind the words */
      let below = false;
      tp.copy(tg.at).project(camera);
      let sx = (tp.x + 1) / 2 * cw, sy = (1 - tp.y) / 2 * ch;
      const inBox = (x, y) => box && x > box.l && x < box.r && y > box.t && y < box.b;
      if (inBox(sx, sy)) { tp.copy(tg.foot).project(camera); sx = (tp.x + 1) / 2 * cw; sy = (1 - tp.y) / 2 * ch + 16; below = true; }
      const on = show > 0.01 && tp.z < 1 && Math.abs(tp.x) < 0.96 && tp.y < 0.92 && tp.y > -0.9 && !inBox(sx, sy + (below ? 30 : 0));
      tg.e.style.opacity = on ? show.toFixed(3) : '0';
      tg.e.classList.toggle('is-below', below);
      if (on) tg.e.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, ${below ? '0' : '-100%'})`;
    }
  }
  function loop(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden) { step(dt); composer.render(); }
    requestAnimationFrame(loop);
  }
  step(0); composer.render();
  if (reduced) new ResizeObserver(() => { step(0); composer.render(); }).observe(canvas);
  else { requestAnimationFrame(loop); setTimeout(() => { if (alive) buildH(); }, 1200); }

  return {
    /* night opens into day; resolves when the camera has arrived */
    reveal() {
      return new Promise(res => {
        if (rev) return res();
        if (reduced) { rev = { t0: performance.now() - REV * 1000, done: true, res }; revK = 1; W.N = 0; W.D = 1; W.K = 0; step(0); composer.render(); return res(); }
        rev = { t0: performance.now(), done: false, res };
      });
    },
    /* the sun goes down over the bay */
    dusk() {
      if (dk) return;
      if (!rev) { rev = { t0: performance.now() - REV * 1000, done: true, res: () => {} }; revK = 1; }
      buildH();
      if (reduced) { dk = { t0: performance.now() - DUSK * 1000 }; dkK = 1; step(0); composer.render(); return; }
      dk = { t0: performance.now() };
    },
    /* up into the sky, across into the harbour, down onto the home page's frame; resolves once it has settled there */
    pan() { return new Promise(res => { if (reduced) return res(null); buildH(); if (!rev) { rev = { t0: performance.now() - REV * 1000, done: true, res: () => {} }; revK = 1; } if (!dk) { dk = { t0: performance.now() - DUSK * 1000 }; dkK = 1; } pan = { t0: performance.now(), done: res }; }); },
    /* the harbour's clock, for the home page to carry on from */
    harbourTime() { return inHarbour ? hT : null; },
    stop() { alive = false; tags.forEach(tg => tg.e.remove()); ro.disconnect(); removeEventListener('pointermove', onMove); renderer.dispose(); }
  };

  /* ---------------- helpers ---------------- */
  function radial() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,225,170,.6)'); g.addColorStop(0.5, 'rgba(255,190,120,.16)'); g.addColorStop(1, 'rgba(255,170,100,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function cloudTexture() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d'); const R = mulberry(7);
    for (let i = 0; i < 26; i++) {
      const cx = 40 + R() * 176, cy = 60 + (R() - 0.5) * 34, r = 18 + R() * 30;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
