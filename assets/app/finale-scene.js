/* Dermaga Harapan: the arrival. Played once the student finishes the test, before the first story slide.
   One continuous first-person shot aboard our own ship, five scenes, one tap each:
   0  night, the captain's cabin below deck: a desk under the stern windows, a lantern, a map, a compass;
   1  we turn round and stand at the foot of the companion stairs, the doorway above shows the mast and a
      sky just starting to pale;
   2  we climb out through the open doors onto the deck as the sun comes up over the sea, the coast ahead;
   3  we walk forward along the deck towards the bow, the morning turning gold;
   4  we stand at the bow as the ship comes in to the harbour: a pier with people on it, a lighthouse,
      palms, a town on the shore and the six university rectorates (finale-campus.js) on the slopes behind.
   rise(): we look up into the morning sky, which the page then turns into the first story slide's colour.
   The world is built in code. Wood, sailcloth, stone and the sea's ripples carry photo-scanned CC0 textures
   (assets/app/tex, from Poly Haven; the ripple map from three.js, MIT), lit by the sky itself for reflections.
   If the textures cannot load in time, the same materials fall back to drawn wood and flat colour. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { buildCampuses, levelGround, nearSite } from './finale-campus.js';
import { furnishCabin, mooredShips } from './finale-props.js';

/* lite: the same scene for a weak device or a slow network. Small textures (tex-low, about 0.1 MB instead of 2 MB), no surface
   relief, no shadows, fewer trees, and drawn straight to the screen with painted lamp glows instead of the bloom pass.
   A device that starts with the full scene and proves too slow is moved to the same direct drawing (goDirect).
   rich: on top of the full scene, the extra look of finale-fx.js for strong devices; fxOff() takes it away again when it costs too much.
   force: keep it whatever it costs (?3d=max, for looking at it). */
export async function start(canvas, { reduced = false, lite = false, rich = false, force = false } = {}) {
  const fx = rich && !lite ? await import('./finale-fx.js').catch(() => null) : null;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, lite ? 1.25 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const TEX = await loadTextures(renderer, lite);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(new THREE.Color('#08101e'), 0.0016);
  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.05, 5000);
  const rnd = mulberry(31);
  const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  /* ---------------- the hour: 0 night, 1 before dawn, 2 first light, 3 sunrise, 4 early gold; it stays warm to the end ---------------- */
  const C = s => new THREE.Color(s);
  const HOURS = [
    { zen: C('#040916'), hor: C('#0f1a33'), glow: C('#24304e'), glowI: 0, sunI: 0, stars: 1, moon: 1, sunY: -0.18, fog: C('#070e1c'), fogD: 0.0016, water: C('#020610'), hemiS: C('#2a3a62'), hemiG: C('#0b0d12'), hemiI: 0.4, sunC: C('#000000'), sunL: 0, exp: 1.1, bloom: 0.5, lamps: 1 },
    { zen: C('#1a2b5c'), hor: C('#6c5f8e'), glow: C('#f09a6a'), glowI: 0.7, sunI: 0, stars: 0.6, moon: 0.5, sunY: -0.05, fog: C('#3a3a5e'), fogD: 0.0016, water: C('#101c3c'), hemiS: C('#6a76a6'), hemiG: C('#1e1c26'), hemiI: 0.8, sunC: C('#ff9468'), sunL: 0.3, exp: 1.05, bloom: 0.55, lamps: 1 },
    { zen: C('#2c4a80'), hor: C('#e9a07e'), glow: C('#ff9a58'), glowI: 1, sunI: 1, stars: 0.15, moon: 0, sunY: 0.0, fog: C('#c88a78'), fogD: 0.0018, water: C('#24405e'), hemiS: C('#ffc8a8'), hemiG: C('#6a5040'), hemiI: 1.2, sunC: C('#ff9a5c'), sunL: 1.6, exp: 1.0, bloom: 0.6, lamps: 0.9 },
    { zen: C('#3e66a0'), hor: C('#f4b98e'), glow: C('#ffad68'), glowI: 1, sunI: 1, stars: 0, moon: 0, sunY: 0.05, fog: C('#d8a48a'), fogD: 0.0015, water: C('#2c5672'), hemiS: C('#ffd2b0'), hemiG: C('#7a5e48'), hemiI: 1.45, sunC: C('#ffac70'), sunL: 2.3, exp: 0.96, bloom: 0.5, lamps: 0.75 },
    { zen: C('#4a78b4'), hor: C('#f7c99c'), glow: C('#ffbf7a'), glowI: 0.95, sunI: 1, stars: 0, moon: 0, sunY: 0.1, fog: C('#e0b896'), fogD: 0.0011, water: C('#2e6684'), hemiS: C('#ffdcbc'), hemiG: C('#86704e'), hemiI: 1.55, sunC: C('#ffbd84'), sunL: 2.6, exp: 0.94, bloom: 0.45, lamps: 0.6 },
    { zen: C('#5a88c0'), hor: C('#f8d4ac'), glow: C('#ffcc8c'), glowI: 0.85, sunI: 1, stars: 0, moon: 0, sunY: 0.13, fog: C('#e6c4a2'), fogD: 0.001, water: C('#30708c'), hemiS: C('#ffe2c4'), hemiG: C('#8a7852'), hemiI: 1.6, sunC: C('#ffc890'), sunL: 2.7, exp: 0.94, bloom: 0.42, lamps: 0.5 }
  ];
  const SUN_AZ = new THREE.Vector2(0.3, -0.95).normalize();
  const SUN = new THREE.Vector3(), MOON = V(-0.3, 0.07, 1).normalize();
  const U = { uSun: { value: SUN }, uMoon: { value: MOON }, uZen: { value: C('#000') }, uHor: { value: C('#000') }, uGlow: { value: C('#000') }, uGlowI: { value: 0 }, uSunI: { value: 0 }, uMoonI: { value: 1 }, uT: { value: 0 } };

  /* ---------------- sky ---------------- */
  const SKY_GLSL = `
    uniform vec3 uSun, uMoon, uZen, uHor, uGlow; uniform float uGlowI, uSunI, uMoonI;
    vec3 skyCol(vec3 d){
      float e = clamp(d.y, -0.2, 1.0);
      vec3 c = mix(uHor, uZen, pow(smoothstep(-0.02, 0.55, e), 0.65));
      float s = max(dot(d, uSun), 0.0);
      float az = max(dot(normalize(d.xz + 1e-5), normalize(uSun.xz + 1e-5)), 0.0);
      float low = 1.0 - smoothstep(-0.02, 0.34, e);
      c = mix(c, uGlow, pow(az, 3.0) * low * uGlowI * 0.85);
      c += uGlow * pow(s, 10.0) * 0.4 * uGlowI;
      c += vec3(1.0, 0.82, 0.55) * pow(s, 180.0) * 0.9 * uSunI;
      c += vec3(1.7, 1.45, 1.1) * smoothstep(0.99935, 0.9997, s) * 3.0 * uSunI;
      float m = max(dot(d, uMoon), 0.0);
      c += vec3(0.95, 0.97, 1.0) * smoothstep(0.99975, 0.9999, m) * 0.75 * uMoonI + vec3(0.25, 0.32, 0.5) * pow(m, 60.0) * 0.12 * uMoonI;
      return c;
    }`;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(4200, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms: U,
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: SKY_GLSL + `varying vec3 vD; void main(){ gl_FragColor = vec4(skyCol(normalize(vD)), 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`
  }));
  sky.renderOrder = -10; scene.add(sky);
  const starMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, uniforms: { uT: U.uT, uA: { value: 1 } },
    vertexShader: `attribute float aP; uniform float uT; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vA = (0.5 + 0.5 * sin(uT * 1.3 + aP * 7.0)) * smoothstep(60.0, 700.0, position.y); gl_PointSize = 1.4 + 1.6 * fract(aP * 3.1); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uA; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.0, 0.95, 0.88), vA * uA * smoothstep(0.5, 0.1, d));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`
  });
  {
    const pos = [], ph = [];
    for (let i = 0; i < 900; i++) { const az = rnd() * 6.283, el = 0.04 + Math.pow(rnd(), 0.8) * 1.45; pos.push(Math.cos(az) * Math.cos(el) * 3800, Math.sin(el) * 3800, Math.sin(az) * Math.cos(el) * 3800); ph.push(rnd() * 6.28); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aP', new THREE.Float32BufferAttribute(ph, 1));
    const st = new THREE.Points(g, starMat); st.renderOrder = -9; scene.add(st);
  }

  /* ---------------- the sea ---------------- */
  const waterCol = C('#000');
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(9000, 9000, 1, 1), new THREE.ShaderMaterial({
    fog: false, uniforms: Object.assign({ uWater: { value: waterCol }, uHaze: { value: C('#000') }, uFogD: { value: 0.001 }, uNor: { value: TEX.water_nor || null }, uHasNor: { value: TEX.water_nor ? 1 : 0 } }, U),
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: SKY_GLSL + `
      uniform float uT, uFogD, uHasNor; uniform vec3 uWater, uHaze; uniform sampler2D uNor; varying vec3 vW;
      vec2 wave(vec2 p, vec2 dir, float f, float a, float sp){ float ph = dot(p, dir) * f + uT * sp; return dir * cos(ph) * a * f; }
      void main(){
        vec3 V = normalize(cameraPosition - vW); float dist = length(cameraPosition - vW);
        float fade = clamp(1.0 - dist / 600.0, 0.0, 1.0), near = exp(-dist / 70.0);
        vec2 p = vW.xz, g = vec2(0.0);
        g += wave(p, normalize(vec2(0.3, 1.0)), 0.16, 0.34, 0.9);
        g += wave(p, normalize(vec2(-0.7, 0.6)), 0.33, 0.18, 1.3);
        g += wave(p, normalize(vec2(0.9, 0.2)), 0.79, 0.09 * fade, 1.9);
        g += wave(p, normalize(vec2(-0.2, -1.0)), 1.63, 0.05 * fade * fade, 2.7);
        vec2 rip = vec2(0.0);
        if (uHasNor > 0.5) {
          vec3 a = texture2D(uNor, p * 0.045 + vec2(uT * 0.012, uT * 0.018)).rgb * 2.0 - 1.0;
          vec3 b = texture2D(uNor, p * 0.011 - vec2(uT * 0.006, uT * 0.004)).rgb * 2.0 - 1.0;
          vec3 c2 = texture2D(uNor, p * 0.17 + vec2(-uT * 0.03, uT * 0.02)).rgb * 2.0 - 1.0;
          rip = (a.xy * 0.5 + b.xy * 0.5 + c2.xy * 0.3 * near) * mix(0.06, 0.3, near);
        }
        g *= mix(0.3, 1.0, near);
        vec3 N = normalize(vec3(-g.x + rip.x, 1.0, -g.y + rip.y));
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        /* small waves seen from afar mirror a wide patch of sky, not one point of it: blend towards the low sky */
        vec3 Rl = normalize(vec3(R.x, R.y * 0.45 + 0.03, R.z));
        vec3 c = mix(uWater, mix(skyCol(Rl), skyCol(R), 0.35), clamp(fres * 1.05, 0.0, 0.8));
        c += vec3(1.0, 0.8, 0.55) * (pow(max(dot(R, uSun), 0.0), 700.0) * 3.0 + pow(max(dot(R, uSun), 0.0), 50.0) * 0.18) * uSunI * step(0.0, uSun.y);
        c += vec3(0.85, 0.9, 1.0) * pow(max(dot(R, uMoon), 0.0), 400.0) * 0.8 * uMoonI;
        c = mix(c, uHaze, (1.0 - exp(-pow(dist * uFogD, 2.0))) * 0.85);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  sea.rotation.x = -Math.PI / 2; scene.add(sea);

  /* ---------------- materials ---------------- */
  const woodTex = makeWood();
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o });
  /* a textured material: photo maps when they loaded, the drawn wood otherwise. tile: metres one texture covers */
  const KIT = (set, tinted, plain, o = {}, tile = 2.4) => {
    const d = TEX[set + '_diff'];
    const { noWood, ...rest } = o;
    const m = M(d ? tinted : plain, Object.assign(d ? { map: d, normalMap: TEX[set + '_nor'] || null, roughnessMap: TEX[set + '_arm'] || null, aoMap: TEX[set + '_arm'] || null, aoMapIntensity: 0.8 } : { map: noWood ? null : woodTex }, rest));
    m.userData.tile = tile;
    if (fx && d) { fx.relief(m, { noise: 0.5, rim: 0.12, through: set === 'linen' ? 1.3 : 0 }); if (m.normalMap && set !== 'linen') m.normalScale.setScalar(1.25); }
    return m;
  };
  const deckMat = KIT('deck', '#f1e2cf', '#bf9468', {}, 2.2);
  const plankMat = KIT('planks', '#d9c6b2', '#7a5638', { side: THREE.DoubleSide }, 2.4);
  const darkWood = KIT('planks', '#6e5646', '#3a271a', { roughness: 0.9 }, 2.4);
  const midWood = KIT('table', '#a88a6c', '#5e4129', {}, 1.6);
  const tableMat = KIT('table', '#e8d6c0', '#7a5534', {}, 1.4);
  const hullMat = KIT('planks', '#9c7c62', '#4a3020', { side: THREE.DoubleSide }, 2.4);
  const brass = M('#b88a3e', { roughness: 0.38, metalness: 0.75 });
  const iron = M('#2a2a2c', { roughness: 0.6, metalness: 0.5 });
  const sailMat = KIT('linen', '#f6eedf', '#eee4cf', { roughness: 0.95, side: THREE.DoubleSide, noWood: true, normalScale: new THREE.Vector2(0.6, 0.6) }, 1.2);
  const ropeMat = new THREE.LineBasicMaterial({ color: '#2b2016', transparent: true, opacity: 0.8 });
  const bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.6, 0.6) });
  const glassMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.25, 0.55) });

  const ship = new THREE.Group(); scene.add(ship);
  const add = (geo, mat, x = 0, y = 0, z = 0, parent = ship, shadow = true) => { if (mat && mat.userData && mat.userData.tile) worldUV(geo, mat.userData.tile); const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (shadow) { m.castShadow = true; m.receiveShadow = true; } parent.add(m); return m; };
  const box = (w, h, d, mat, x, y, z, parent) => add(new THREE.BoxGeometry(w, h, d), mat, x, y, z, parent);
  const cyl = (a, b, r0, r1, mat, parent = ship, seg = 8) => {
    const len = a.distanceTo(b), g = new THREE.CylinderGeometry(r1, r0, len, seg); g.translate(0, len / 2, 0);
    const m = new THREE.Mesh(g, mat); m.position.copy(a); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); m.castShadow = true; parent.add(m); return m;
  };
  const bulbs = [];
  const bulb = (p, r = 0.07, parent = ship) => { const b = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), bulbMat); b.position.copy(p); parent.add(b); bulbs.push(b); return b; };

  /* ---------------- the ship, in its own frame: bow towards -z, main deck at y = 0, sea at y = -3.2 ---------------- */
  const FREE = 3.2, BOW = -19, STERN = 15.6, FCZ = -11.8, FCH = 0.45;
  const hb = z => z > 10 ? 4.2 - (z - 10) / 5.6 * 0.9 : z > -5 ? 4.2 : 4.2 * Math.sqrt(Math.max(0, (z - BOW) / (-5 - BOW)));
  const deckH = z => z < FCZ ? FCH : 0;
  const zs = []; for (let z = BOW; z <= STERN + 1e-6; z += 0.25) zs.push(+z.toFixed(3));
  zs.push(FCZ - 0.02, FCZ + 0.02); zs.sort((a, b) => a - b);
  /* a strip between two rails of points, as one mesh */
  function strip(A, B, mat, uvs, double = false) {
    const pos = [], uv = [], idx = [];
    A.forEach((a, i) => { const b = B[i]; pos.push(a.x, a.y, a.z, b.x, b.y, b.z); const u = uvs ? uvs(a, b, i) : [i / A.length, 0, i / A.length, 1]; uv.push(...u); if (i) { const k = (i - 1) * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, double ? Object.assign(mat.clone(), { side: THREE.DoubleSide }) : mat); m.castShadow = true; m.receiveShadow = true; ship.add(m); return m;
  }
  const deckUV = (a, b) => [a.z / 2.2, a.x / 2.2, b.z / 2.2, b.x / 2.2];
  {
    /* the deck, with the companion-way hole between z 4.2 and 8.6 */
    const HL = 0.8;
    const L1 = [], L2 = [], R1 = [], R2 = [];
    zs.forEach(z => { const w = hb(z), y = deckH(z), c = Math.min(HL, w); L1.push(V(-w, y, z)); L2.push(V(-c, y, z)); R1.push(V(c, y, z)); R2.push(V(w, y, z)); });
    strip(L2, L1, deckMat, deckUV); strip(R2, R1, deckMat, deckUV);
    for (const part of [zs.filter(z => z <= 4.2), zs.filter(z => z >= 8.6)]) {
      const A = [], B = []; part.forEach(z => { const c = Math.min(HL, hb(z)), y = deckH(z); A.push(V(c, y, z)); B.push(V(-c, y, z)); }); strip(A, B, deckMat, deckUV);
    }
    /* bulwarks, inside face, the rail on top, and the hull's outer shell down into the sea */
    for (const s of [-1, 1]) {
      const lo = [], hi = [], out = [], waist = [], keel = [], o = 0.07 * s;   /* the shell stays clear of the inner wall: where the two crossed, a saw-toothed seam showed */
      zs.forEach(z => { const w = hb(z) * s, y = deckH(z); lo.push(V(w, y, z)); hi.push(V(w, y + 1.0, z)); out.push(V(w * 1.02 + o, y + 1.0, z)); waist.push(V(w * 1.02 + o, y - 0.3, z)); keel.push(V(w * 0.78, -FREE - 0.8, z)); });
      strip(lo, hi, plankMat, (a, b, i) => [a.z / 2.4, 0, b.z / 2.4, 1.0 / 2.4]);
      strip(keel, waist, hullMat, (a, b) => [a.z / 2.4, 0, b.z / 2.4, 3.7 / 2.4]); strip(waist, out, hullMat, (a, b) => [a.z / 2.4, 3.7 / 2.4, b.z / 2.4, 5 / 2.4]);
      const rail = new THREE.CatmullRomCurve3(zs.filter((z, i) => i % 3 === 0 || z === STERN).map(z => V(hb(z) * s * 1.01, deckH(z) + 1.05, z)), false, 'catmullrom', 0);
      add(new THREE.TubeGeometry(rail, 260, 0.09, 6), midWood);
      for (let z = BOW + 3; z < STERN; z += 1.6) if (Math.abs(z - FCZ) > 0.3) box(0.16, 1.0, 0.16, darkWood, hb(z) * s * 0.985, deckH(z) + 0.5, z);
    }
    /* the forecastle's front face, a short ladder up to it, the stern rail */
    const fw = hb(FCZ);
    box(fw * 2 - 0.1, FCH, 0.12, plankMat, 0, FCH / 2, FCZ + 0.05);
    box(1.4, 0.06, 0.4, midWood, 1.6, 0.22, FCZ + 0.4);
    box(hb(STERN) * 2, 1.0, 0.14, plankMat, 0, 0.5, STERN);
  }

  /* ---------------- the cabin below deck at the stern ---------------- */
  const CF = -2.7, CC = -0.25, CZ0 = 8.6, CZ1 = STERN, CW = 3.0;
  {
    add(new THREE.PlaneGeometry(CW * 2, CZ1 - CZ0).rotateX(-Math.PI / 2), KIT('deck', '#a88a72', '#6e4e32', {}, 2.2), 0, CF, (CZ0 + CZ1) / 2);
    add(new THREE.PlaneGeometry(CW * 2, CZ1 - CZ0).rotateX(Math.PI / 2), KIT('planks', '#8a705e', '#4a3423', {}, 2.4), 0, CC, (CZ0 + CZ1) / 2);
    for (let z = CZ0 + 0.6; z < CZ1; z += 1.3) box(CW * 2, 0.22, 0.2, darkWood, 0, CC - 0.11, z);
    for (const s of [-1, 1]) { const w = add(new THREE.PlaneGeometry(CZ1 - CZ0, CC - CF).rotateY(-s * Math.PI / 2), plankMat, s * CW, (CF + CC) / 2, (CZ0 + CZ1) / 2); w.material = plankMat; }
    /* forward wall with the doorway to the stairs */
    const wh = CC - CF;
    box(CW - 0.6, wh, 0.12, plankMat, -(CW + 0.6) / 2, (CF + CC) / 2, CZ0);
    box(CW - 0.6, wh, 0.12, plankMat, (CW + 0.6) / 2, (CF + CC) / 2, CZ0);
    for (const s of [-1, 1]) box(0.14, wh, 0.2, darkWood, s * 0.67, (CF + CC) / 2, CZ0);
    /* aft wall: three tall windows */
    const WB = -1.85, WT = -0.5, wins = [-1.75, 0, 1.75], WW = 1.3;
    box(CW * 2, WB - CF, 0.14, plankMat, 0, (CF + WB) / 2, CZ1 - 0.07);
    box(CW * 2, CC - WT, 0.14, plankMat, 0, (WT + CC) / 2, CZ1 - 0.07);
    const piers = [[-CW, -1.75 - WW / 2], [-1.75 + WW / 2, -WW / 2], [WW / 2, 1.75 - WW / 2], [1.75 + WW / 2, CW]];
    piers.forEach(([a, b]) => box(b - a, WT - WB, 0.16, plankMat, (a + b) / 2, (WB + WT) / 2, CZ1 - 0.07));
    wins.forEach(x => {
      for (const dx of [-WW / 2, -WW / 6, WW / 6, WW / 2]) box(0.06, WT - WB, 0.08, darkWood, x + dx, (WB + WT) / 2, CZ1 - 0.1);
      for (const y of [WB, (WB + WT) / 2, WT]) box(WW, 0.06, 0.08, darkWood, x, y, CZ1 - 0.1);
    });
    box(CW * 2, 0.1, 0.4, darkWood, 0, WB - 0.03, CZ1 - 0.28);
    /* the desk and what lies on it */
    const DY = CF + 0.78, DZ = CZ1 - 0.95;
    box(3.0, 0.08, 1.15, tableMat, 0, DY, DZ);
    box(2.9, 0.7, 0.9, midWood, 0, DY - 0.39, DZ + 0.1);
    for (const s of [-1, 1]) { box(0.7, 0.18, 0.02, darkWood, s * 0.75, DY - 0.2, DZ - 0.36); add(new THREE.SphereGeometry(0.03, 8, 6), brass, s * 0.75, DY - 0.2, DZ - 0.38); }
    const top = DY + 0.04;
    /* the open book */
    const pageTex = canvasTex(256, 180, x => { x.fillStyle = '#efe2c4'; x.fillRect(0, 0, 256, 180); x.strokeStyle = 'rgba(70,50,30,.55)'; x.lineWidth = 1.2; for (let y = 22; y < 165; y += 11) { x.beginPath(); x.moveTo(14, y); x.lineTo(14 + 90 + Math.sin(y) * 14, y); x.moveTo(142, y); x.lineTo(142 + 92 + Math.cos(y) * 12, y); x.stroke(); } x.fillStyle = 'rgba(60,40,20,.25)'; x.fillRect(126, 0, 4, 180); });
    const book = new THREE.Group(); book.position.set(-0.75, top, DZ - 0.05); book.rotation.y = 0.12; ship.add(book);
    for (const s of [-1, 1]) { const p = add(new THREE.BoxGeometry(0.42, 0.04, 0.56), M('#6b2f22'), s * 0.21, 0.02, 0, book); p.rotation.z = s * 0.06; const pg = add(new THREE.PlaneGeometry(0.4, 0.52).rotateX(-Math.PI / 2), M('#ffffff', { map: pageTex, roughness: 0.95 }), s * 0.2, 0.05 + 0.012, 0, book); pg.rotation.z = s * 0.06; pg.geometry.attributes.uv.array.forEach((v, i, a) => { if (i % 2 === 0) a[i] = s < 0 ? v * 0.5 : 0.5 + v * 0.5; }); }
    /* the chart, a rolled one beside it, dividers */
    const chart = canvasTex(320, 200, x => {
      x.fillStyle = '#eadcb8'; x.fillRect(0, 0, 320, 200);
      x.strokeStyle = 'rgba(120,86,50,.5)'; x.lineWidth = 1; for (let i = 0; i < 320; i += 40) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 200); x.stroke(); } for (let i = 0; i < 200; i += 40) { x.beginPath(); x.moveTo(0, i); x.lineTo(320, i); x.stroke(); }
      x.fillStyle = 'rgba(120,96,60,.35)'; [[70, 60, 30], [210, 120, 44], [260, 50, 20]].forEach(([a, b, r]) => { x.beginPath(); x.ellipse(a, b, r, r * 0.6, 0.4, 0, 7); x.fill(); });
      x.strokeStyle = 'rgba(170,70,30,.85)'; x.lineWidth = 2.5; x.setLineDash([7, 6]); x.beginPath(); x.moveTo(30, 170); x.bezierCurveTo(110, 90, 160, 170, 205, 118); x.stroke();
      x.setLineDash([]); x.beginPath(); x.moveTo(198, 111); x.lineTo(212, 125); x.moveTo(212, 111); x.lineTo(198, 125); x.stroke();
    });
    const map = add(new THREE.PlaneGeometry(0.95, 0.6).rotateX(-Math.PI / 2), M('#ffffff', { map: chart, roughness: 0.95 }), 0.25, top + 0.006, DZ + 0.02); map.rotation.y = -0.06;
    cyl(V(0.74, top + 0.05, DZ - 0.25), V(0.9, top + 0.05, DZ + 0.3), 0.05, 0.05, M('#8c7a56'));
    const dv = new THREE.Group(); dv.position.set(0.3, top + 0.02, DZ + 0.05); ship.add(dv);
    cyl(V(0, 0, 0), V(0.16, 0, -0.2), 0.008, 0.004, brass, dv); cyl(V(0, 0, 0), V(0.22, 0, -0.08), 0.008, 0.004, brass, dv);
    /* compass */
    const face = canvasTex(128, 128, x => { x.fillStyle = '#f0e4c6'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.strokeStyle = '#6b4a2a'; x.lineWidth = 2; x.beginPath(); x.arc(64, 64, 52, 0, 7); x.stroke(); x.fillStyle = '#7a2e1e'; x.beginPath(); x.moveTo(64, 14); x.lineTo(72, 64); x.lineTo(64, 114); x.lineTo(56, 64); x.fill(); x.fillStyle = '#2b2b2b'; x.beginPath(); x.moveTo(14, 64); x.lineTo(64, 58); x.lineTo(114, 64); x.lineTo(64, 70); x.fill(); });
    add(new THREE.CylinderGeometry(0.13, 0.14, 0.05, 24), brass, -1.25, top + 0.025, DZ - 0.2);
    add(new THREE.CylinderGeometry(0.115, 0.115, 0.002, 24), M('#ffffff', { map: face }), -1.25, top + 0.052, DZ - 0.2).rotation.y = 0.4;
    /* spyglass, ink and quill */
    cyl(V(0.95, top + 0.05, DZ - 0.35), V(1.4, top + 0.05, DZ - 0.15), 0.045, 0.035, brass);
    cyl(V(1.4, top + 0.05, DZ - 0.15), V(1.32, top + 0.05, DZ - 0.19), 0.03, 0.03, M('#3b2a1e'));
    add(new THREE.CylinderGeometry(0.05, 0.06, 0.08, 10), M('#1c1c22', { roughness: 0.3 }), -0.2, top + 0.04, DZ - 0.38);
    const quill = new THREE.Shape(); quill.moveTo(0, 0); quill.quadraticCurveTo(0.05, 0.18, 0.012, 0.34); quill.quadraticCurveTo(-0.03, 0.16, 0, 0);
    const q = add(new THREE.ShapeGeometry(quill), M('#f4efe6', { side: THREE.DoubleSide }), -0.2, top + 0.08, DZ - 0.38); q.rotation.set(0, 0.6, -0.35);
    /* the lantern on the desk */
    const lan = new THREE.Group(); lan.position.set(1.05, top, DZ - 0.05); ship.add(lan);
    add(new THREE.CylinderGeometry(0.11, 0.13, 0.04, 12), brass, 0, 0.02, 0, lan);
    add(new THREE.CylinderGeometry(0.085, 0.085, 0.2, 12), glassMat, 0, 0.14, 0, lan, false);
    for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + 0.4; add(new THREE.BoxGeometry(0.012, 0.22, 0.012), brass, Math.cos(a) * 0.1, 0.14, Math.sin(a) * 0.1, lan); }
    add(new THREE.ConeGeometry(0.12, 0.09, 12), brass, 0, 0.29, 0, lan);
    add(new THREE.TorusGeometry(0.04, 0.008, 6, 12), brass, 0, 0.36, 0, lan);
    /* shelves, books and a sea chest */
    const bookC = ['#7a2f24', '#2d4a6a', '#4f6b3a', '#8a6a2a', '#5a3a5a'];
    for (const s of [-1, 1]) {
      box(0.32, 0.04, 2.2, darkWood, s * (CW - 0.17), -1.0, 12.2);
      for (let i = 0; i < 9; i++) { const h = 0.22 + rnd() * 0.1; box(0.2, h, 0.08 + rnd() * 0.04, M(bookC[i % 5]), s * (CW - 0.17), -1.0 + 0.02 + h / 2, 11.3 + i * 0.2); }
      const wl = new THREE.Group(); wl.position.set(s * (CW - 0.12), -0.85, 10.2); ship.add(wl);
      add(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 10), glassMat, 0, 0, 0, wl, false); add(new THREE.ConeGeometry(0.09, 0.08, 10), brass, 0, 0.12, 0, wl); add(new THREE.CylinderGeometry(0.08, 0.06, 0.04, 10), brass, 0, -0.1, 0, wl);
    }
    box(1.1, 0.55, 0.6, KIT('table', '#b08a66', '#6a4428', {}, 1.2), -2.1, CF + 0.28, 10.0); box(1.14, 0.08, 0.64, iron, -2.1, CF + 0.5, 10.0);
    box(1.6, 0.04, 1.1, M('#7a2e26', { roughness: 1 }), 0, CF + 0.02, 11.4);
  }
  const PROP = { midWood, darkWood, tableMat, deckMat, brass, iron, glassMat, sailMat, ropeMat };
  furnishCabin({ ship, add, box, cyl, M, KIT, mats: PROP, canvasTex, rnd: mulberry(77), CF, CC, CZ0, CZ1, CW });
  const deskLamp = new THREE.PointLight('#ffb25c', 5, 9, 1.6); deskLamp.position.set(1.05, CF + 0.97, CZ1 - 1.0); ship.add(deskLamp);
  const cabinFill = new THREE.PointLight('#ff9a4a', 3.2, 9, 1.4); cabinFill.position.set(0, -0.6, 11.6); ship.add(cabinFill);

  /* ---------------- the companion stairs and the doorway onto the deck ---------------- */
  {
    for (const s of [-1, 1]) add(new THREE.PlaneGeometry(4.4, -CF).rotateY(-s * Math.PI / 2), plankMat, s * 0.8, CF / 2, 6.4);
    for (let i = 0; i < 9; i++) {
      const y = CF + (i + 1) * 0.3, z = 8.3 - i * 0.46;
      box(1.6, 0.07, 0.5, deckMat, 0, y - 0.035, z - 0.05);
      box(1.6, 0.3, 0.04, darkWood, 0, y - 0.18, z + 0.2);
    }
    /* the landing at the top joins the deck, and the stairwell is closed below: on a tall phone screen the sky showed through here */
    box(1.64, 0.07, 0.54, deckMat, 0, -0.038, 4.2);   /* the deck's last row of points is at z 4.0 */
    box(1.7, -CF, 0.06, darkWood, 0, CF / 2 - 0.04, 3.97); box(1.7, 0.06, 4.7, darkWood, 0, CF - 0.03, 6.3);
    for (const s of [-1, 1]) {
      const a = V(s * 0.66, CF + 1.0, 8.7), b = V(s * 0.66, 1.0, 4.2);
      cyl(a, b, 0.04, 0.04, midWood);
      for (const p of [a, b]) add(new THREE.CylinderGeometry(0.055, 0.055, 0.1, 10), brass, p.x, p.y, p.z);
      for (let k = 0; k <= 3; k++) { const p = a.clone().lerp(b, k / 3); box(0.04, 0.9, 0.04, midWood, p.x, p.y - 0.45, p.z); }
    }
    /* the little deck-house over the stairs: side walls, roof, the back, and the front with two doors swung open */
    const HZ0 = 3.4, HZ1 = 8.6, HH = 2.3, HW = 1.0;
    for (const s of [-1, 1]) box(0.1, HH, HZ1 - HZ0, plankMat, s * HW, HH / 2, (HZ0 + HZ1) / 2);
    box(HW * 2 + 0.3, 0.1, HZ1 - HZ0 + 0.3, darkWood, 0, HH + 0.05, (HZ0 + HZ1) / 2);
    box(HW * 2, HH, 0.1, plankMat, 0, HH / 2, HZ1);
    box(HW * 2, HH - 2.1, 0.1, plankMat, 0, 2.1 + (HH - 2.1) / 2, HZ0);
    for (const s of [-1, 1]) box(0.12, 2.1, 0.16, darkWood, s * (HW - 0.06), 1.05, HZ0);
    for (const s of [-1, 1]) {
      const d = new THREE.Group(); d.position.set(s * 0.94, 0, HZ0 - 0.05); d.rotation.y = s * -2.45; ship.add(d);
      add(new THREE.BoxGeometry(0.92, 2.05, 0.06), plankMat, -s * 0.46, 1.03, 0, d);
      for (const y of [0.45, 1.6]) add(new THREE.BoxGeometry(0.94, 0.1, 0.08), darkWood, -s * 0.46, y, 0, d);
      add(new THREE.TorusGeometry(0.05, 0.012, 6, 12), iron, -s * 0.8, 1.0, -0.06, d);
      /* a lamp each side of the doorway */
      const l = new THREE.Group(); l.position.set(s * 1.12, 1.9, HZ0 - 0.14); ship.add(l);
      add(new THREE.BoxGeometry(0.16, 0.22, 0.16), glassMat, 0, 0, 0, l, false); add(new THREE.ConeGeometry(0.14, 0.1, 4).rotateY(Math.PI / 4), iron, 0, 0.16, 0, l);
    }
    const stairLamp = new THREE.Group(); stairLamp.position.set(0.72, -0.4, 6.4); ship.add(stairLamp);
    add(new THREE.CylinderGeometry(0.06, 0.06, 0.15, 10), glassMat, 0, 0, 0, stairLamp, false); add(new THREE.ConeGeometry(0.08, 0.07, 10), brass, 0, 0.11, 0, stairLamp);
  }
  const stairL = new THREE.PointLight('#ffae5a', 4, 7, 1.4); stairL.position.set(0.5, -0.4, 6.4); ship.add(stairL);
  /* strong devices: the stair lamp dimmed, and its light spread from the middle of the stairwell, so the walls have no hard bright spot */
  const stairFill = new THREE.PointLight('#ffb878', 0, 8, 1.0); stairFill.position.set(0, -0.2, 7.2); if (fx) ship.add(stairFill);
  let stairSoft = 0;
  const doorL = new THREE.PointLight('#ffae5a', 3, 9, 1.6); doorL.position.set(0, 1.9, 3.0); ship.add(doorL);

  /* ---------------- masts, yards, sails, rigging ---------------- */
  const MASTS = [{ z: 11.5, h: 15, y0: 0, yards: null }, { z: -1, h: 24, y0: 0, yards: [[8, 13], [13, 10.5], [18, 7.5]] }, { z: -9.5, h: 20, y0: 0, yards: [[7, 11], [11.5, 9], [15.5, 6.5]] }];
  const tops = [];
  MASTS.forEach(m => {
    const top = V(0, m.y0 + m.h, m.z); tops.push(top);
    cyl(V(0, -0.3, m.z), top, 0.34, 0.14, midWood);
    add(new THREE.CylinderGeometry(1.1, 0.9, 0.22, 14), darkWood, 0, m.h * 0.55, m.z);
    if (!m.yards) return;
    m.yards.forEach(([y, w], k) => {
      cyl(V(-w / 2, y, m.z - 0.35), V(w / 2, y, m.z - 0.35), 0.13, 0.13, midWood);
      for (const s of [-1, 1]) bulb(V(s * w / 2 * 0.96, y - 0.3, m.z - 0.35), 0.1);
      if (k === 0) { const roll = add(new THREE.CylinderGeometry(0.32, 0.32, w * 0.84, 10).rotateZ(Math.PI / 2), sailMat, 0, y - 0.35, m.z - 0.25); roll.castShadow = true; }
      else {
        const [yb, wb] = m.yards[k - 1];
        const sail = sailMesh(w * 0.9, wb * 0.88, y - yb - 0.4, 1.1 - k * 0.2); sail.position.set(0, yb + 0.25, m.z - 0.45); ship.add(sail);
      }
    });
  });
  {
    const seg = [];
    MASTS.forEach((m, i) => {
      const t = tops[i], ty = m.h * 0.55;
      const sh = [];
      for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) { const z = m.z + k * 0.55, p = V(hb(z) * s * 1.0, deckH(z) + 1.05, z); seg.push(0, ty, m.z, p.x, p.y, p.z); seg.push(0, t.y, m.z, 0, ty, m.z); sh.push({ s, p }); }
      /* ratlines between neighbouring shrouds */
      for (const s of [-1, 1]) {
        const ss = sh.filter(o => o.s === s).map(o => o.p);
        for (let k = 0; k < ss.length - 1; k++) for (let f = 0.08; f < 0.92; f += 0.07) {
          const a = ss[k].clone().lerp(V(0, ty, m.z), f), b = ss[k + 1].clone().lerp(V(0, ty, m.z), f); seg.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      }
    });
    seg.push(...tops[2].toArray(), 0, 4.4, -27.5, ...tops[1].toArray(), ...tops[2].toArray(), ...tops[0].toArray(), ...tops[1].toArray());
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    ship.add(new THREE.LineSegments(g, ropeMat));
  }
  /* bowsprit */
  cyl(V(0, FCH - 0.6, -12.2), V(0, 4.4, -27.5), 0.28, 0.1, midWood);
  /* string lights: bowsprit to the fore top, to the main top, to the mizzen, down to the stern; and along both rails */
  const festoon = [V(0, 4.3, -27.2), tops[2], tops[1], tops[0], V(0, 2.2, STERN)];
  for (let i = 0; i < festoon.length - 1; i++) {
    const a = festoon[i], b = festoon[i + 1], n = Math.max(8, Math.round(a.distanceTo(b) / 0.9)), pts = [];
    for (let k = 0; k <= n; k++) { const t = k / n, p = a.clone().lerp(b, t); p.y -= Math.sin(Math.PI * t) * a.distanceTo(b) * 0.08; pts.push(p); if (k && k < n) bulb(p, 0.09); }
    ship.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), ropeMat));
  }
  for (const s of [-1, 1]) for (let z = BOW + 2.5; z < STERN - 0.5; z += 1.15) bulb(V(hb(z) * s * 1.01, deckH(z) + 1.22, z), 0.055);
  /* deck lanterns at the forecastle, a hatch, cannons, barrels, coils of rope */
  const foreL = [];
  for (const s of [-1, 1]) {
    const p = V(s * hb(FCZ - 0.6) * 0.9, FCH, FCZ - 0.6);
    cyl(p, p.clone().setY(FCH + 1.25), 0.05, 0.04, darkWood);
    add(new THREE.BoxGeometry(0.2, 0.26, 0.2), glassMat, p.x, FCH + 1.42, p.z, ship, false); add(new THREE.ConeGeometry(0.17, 0.12, 4).rotateY(Math.PI / 4), iron, p.x, FCH + 1.61, p.z);
    const l = new THREE.PointLight('#ffae5a', 2.6, 9, 1.6); l.position.set(p.x, FCH + 1.4, p.z); if (!lite) { ship.add(l); foreL.push(l); }
  }
  {
    const grate = canvasTex(128, 128, x => { x.fillStyle = '#3a2618'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#8a6440'; for (let i = 0; i < 128; i += 16) { x.fillRect(i, 0, 10, 128); x.fillRect(0, i, 128, 10); } });
    grate.wrapS = grate.wrapT = THREE.RepeatWrapping; grate.repeat.set(3, 3);
    box(2.2, 0.25, 2.6, M('#ffffff', { map: grate }), 0, 0.12, -5.2);
    for (const [x, z, r] of [[-3.4, -3, 1], [3.4, -3, -1], [-3.4, 5.6, 1], [3.4, 5.6, -1]]) {
      const c = new THREE.Group(); c.position.set(x, 0, z); ship.add(c);
      add(new THREE.BoxGeometry(0.9, 0.35, 1.3), darkWood, 0, 0.2, 0, c);
      const barrel = add(new THREE.CylinderGeometry(0.14, 0.2, 1.7, 10).rotateZ(Math.PI / 2), iron, r * 0.45, 0.58, 0, c);
      for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 10).rotateZ(Math.PI / 2), darkWood, 0, 0.2, s * 0.55, c).rotation.x = Math.PI / 2;
      void barrel;
    }
    for (const [x, z] of [[-2.9, -7.4], [-2.5, -6.7], [3.0, 1.6], [-3.0, 2.2]]) { add(new THREE.CylinderGeometry(0.33, 0.33, 0.9, 12), KIT('table', '#b08a66', '#6b4a2e', {}, 0), x, 0.45, z); add(new THREE.TorusGeometry(0.33, 0.03, 6, 16).rotateX(Math.PI / 2), iron, x, 0.7, z); }
    for (const [x, z] of [[2.4, -7.6], [-1.6, 1.8], [2.8, FCZ - 2]]) for (let k = 0; k < 3; k++) add(new THREE.TorusGeometry(0.32 - k * 0.07, 0.045, 6, 18).rotateX(Math.PI / 2), M('#a58a5c'), x, deckH(z) + 0.05 + k * 0.06, z);
  }

  let houseMat = null;
  const shore = new THREE.Group(); scene.add(shore);   /* everything on land, so it can be left out while we are below deck */
  /* ---------------- what a working deck carries: capstan, fife and pin rails, deadeyes, the bell, anchors, a boat, cargo ---------------- */
  {
    const rope = M('#9c8058', { roughness: 1 });
    const crate0 = () => KIT('planks', '#c9a886', '#8a6440', {}, 1.0);
    /* a coil of rope hung on a pin: several thin loops, slightly offset, drooping */
    const coil = (x, y, z, ry = 0, r = 0.13) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; ship.add(g); for (let k = 0; k < 5; k++) { const t = add(new THREE.TorusGeometry(r * (1 - k * 0.04), 0.012, 4, 18), rope, (k - 2) * 0.012, -k * 0.012, (k % 2) * 0.01, g); t.scale.set(1, 1.7, 1); } return g; };
    const lathe = (pts, mat, x, y, z, parent = ship) => add(new THREE.LatheGeometry(pts.map(([r, h]) => new THREE.Vector2(r, h)), 16), mat, x, y, z, parent);
    /* the capstan before the foremast: a waisted drum on a step, a cap, ribs round it */
    lathe([[0.62, 0], [0.62, 0.14], [0.36, 0.16], [0.3, 0.5], [0.36, 0.82], [0.5, 0.84], [0.5, 0.98], [0, 1.0]], midWood, 0, 0, -7.2);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const r = add(new THREE.BoxGeometry(0.07, 0.62, 0.12), darkWood, Math.cos(a) * 0.34, 0.5, -7.2 + Math.sin(a) * 0.34); r.rotation.y = -a; }
    for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4; add(new THREE.CylinderGeometry(0.045, 0.045, 0.1, 6), brass, Math.cos(a) * 0.42, 0.93, -7.2 + Math.sin(a) * 0.42); }
    /* collars where the masts go through the deck, and cleats on them */
    MASTS.forEach(m => { const y = deckH(m.z); add(new THREE.TorusGeometry(0.42, 0.09, 8, 18).rotateX(Math.PI / 2), darkWood, 0, y + 0.06, m.z); for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.08, 0.06, 0.32), midWood, s * 0.33, y + 1.3, m.z); });
    /* the fife rail round the mainmast, its pins and hanging coils */
    const pins = (x0, x1, y, z, axis) => { for (let t = 0.1; t < 0.95; t += 0.16) { const px = axis === 'x' ? x0 + (x1 - x0) * t : x0, pz = axis === 'x' ? z : z + (x1 - z) * 0; add(new THREE.CylinderGeometry(0.022, 0.03, 0.34, 6), midWood, px, y + 0.1, pz); } };
    for (const [x, z] of [[-0.8, -1.7], [0.8, -1.7], [-0.8, -0.3], [0.8, -0.3]]) box(0.12, 0.9, 0.12, darkWood, x, 0.45, z);
    box(1.8, 0.09, 0.16, midWood, 0, 0.88, -1.7); box(1.8, 0.09, 0.16, midWood, 0, 0.88, -0.3);
    pins(-0.75, 0.75, 0.88, -1.7, 'x'); pins(-0.75, 0.75, 0.88, -0.3, 'x');
    for (const [x, z] of [[-0.45, -1.8], [0.25, -1.8], [0.55, -0.2]]) coil(x, 0.66, z);
    /* pin rails along the bulwarks by the shrouds, with coils hung on them */
    for (const s of [-1, 1]) for (const [z0, z1] of [[-2.8, 0.8], [-10.6, -8.0], [9.6, 12.8]]) {
      const zc = (z0 + z1) / 2, x = s * (hb(zc) - 0.16), y = deckH(zc) + 0.72;
      box(0.1, 0.08, z1 - z0, midWood, x, y, zc);
      for (let z = z0 + 0.2; z < z1; z += 0.3) add(new THREE.CylinderGeometry(0.02, 0.028, 0.3, 6), midWood, x, y + 0.08, z);
      for (let z = z0 + 0.5; z < z1; z += 1.1) coil(x - s * 0.05, y - 0.16, z, Math.PI / 2);
    }
    /* deadeyes and chain plates outside the rail where the shrouds come down */
    MASTS.forEach(m => { for (const s of [-1, 1]) for (let k = -2; k <= 2; k++) { const z = m.z + k * 0.55, x = s * hb(z) * 1.04, y = deckH(z) + 0.95; add(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 10).rotateZ(Math.PI / 2), darkWood, x, y, z); box(0.03, 0.9, 0.06, iron, x + s * 0.02, y - 0.5, z); } });
    /* the ship's bell on its belfry at the forecastle */
    const bel = new THREE.Group(); bel.position.set(-0.15, FCH, FCZ - 0.75); ship.add(bel);
    for (const s of [-1, 1]) add(new THREE.BoxGeometry(0.1, 1.15, 0.1), midWood, s * 0.3, 0.58, 0, bel);
    add(new THREE.BoxGeometry(0.75, 0.1, 0.14), midWood, 0, 1.18, 0, bel); add(new THREE.ConeGeometry(0.42, 0.22, 4).rotateY(Math.PI / 4), darkWood, 0, 1.34, 0, bel);
    lathe([[0, 0], [0.04, 0], [0.06, -0.04], [0.11, -0.2], [0.17, -0.32], [0.18, -0.36], [0, -0.36]], brass, 0, 1.12, 0, bel);
    for (let k = 0; k < 3; k++) add(new THREE.TorusGeometry(0.34 - k * 0.08, 0.05, 6, 18).rotateX(Math.PI / 2), rope, -1.55, FCH + 0.05 + k * 0.06, -13.6);
    { const b = box(0.7, 0.55, 0.6, crate0(), 1.75, FCH + 0.28, -13.2); b.rotation.y = 0.3; }
    /* catheads and anchors hung at the bow */
    for (const s of [-1, 1]) {
      const z = -15.4, w = hb(z), top = FCH + 1.0;
      cyl(V(s * (w - 0.6), top, z + 0.2), V(s * (w + 0.9), top + 0.15, z - 0.3), 0.13, 0.12, darkWood);
      const a = new THREE.Group(); a.position.set(s * (w + 0.75), top - 0.2, z - 0.25); a.rotation.z = s * 0.12; ship.add(a);
      add(new THREE.CylinderGeometry(0.06, 0.07, 2.4, 8), iron, 0, -1.2, 0, a);
      add(new THREE.TorusGeometry(0.9, 0.07, 6, 16, Math.PI), iron, 0, -1.6, 0, a).rotation.set(0, Math.PI / 2, Math.PI);
      for (const t of [-1, 1]) add(new THREE.ConeGeometry(0.16, 0.34, 4), iron, 0, -1.7 + 0.2, t * 0.9, a).rotation.x = t * 0.9;
      add(new THREE.BoxGeometry(0.12, 0.12, 1.6), darkWood, 0, -0.12, 0, a);
      add(new THREE.TorusGeometry(0.14, 0.03, 6, 12), iron, 0, 0.08, 0, a);
    }
    /* a ship's boat upside down on chocks, lashed to the deck */
    {
      const bt = new THREE.Group(); bt.position.set(-2.35, 0, -0.15); ship.add(bt);
      const hull = add(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hullMat, 0, 0.42, 0, bt); hull.scale.set(0.75, 0.45, 2.0);
      add(new THREE.TorusGeometry(1, 0.035, 6, 24).rotateX(Math.PI / 2), midWood, 0, 0.42, 0, bt).scale.set(0.75, 1, 2.0);
      add(new THREE.BoxGeometry(0.06, 0.06, 4.2), darkWood, 0, 0.88, 0, bt);
      for (const z of [-1.2, 1.2]) { box(1.3, 0.42, 0.22, darkWood, 0, 0.21, z, bt); cyl(V(-0.8, 0.02, z), V(0.8, 0.02, z), 0.02, 0.02, rope, bt); }
      for (const z of [-0.6, 0.6]) { const pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12 * Math.PI; pts.push(V(-Math.cos(t) * 0.8, 0.42 + Math.sin(t) * 0.48, z)); } bt.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), ropeMat)); }
    }
    /* cargo: lashed crates, sacks, buckets */
    const crate = KIT('planks', '#c9a886', '#8a6440', {}, 1.0);
    for (const [x, y, z, sz, r] of [[-2.55, 0, -10.2, 0.9, 0.1], [-2.35, 0.9, -10.25, 0.7, 0.35], [-2.0, 0, -9.3, 0.75, -0.2], [2.5, 0, 7.4, 0.8, 0.2], [2.4, 0.8, 7.5, 0.6, -0.1]]) {
      const b = box(sz, sz, sz, crate, x, y + sz / 2, z); b.rotation.y = r;
      for (const t of [-0.3, 0.3]) { const band = box(sz + 0.02, 0.05, sz + 0.02, iron, x, y + sz / 2 + t * sz, z); band.rotation.y = r; }
    }
    const sackM = M('#b8a07a', { roughness: 1 });
    for (const [x, z] of [[-1.55, -10.0], [-1.35, -9.5], [2.9, 8.5], [-3.1, 3.6]]) { const sk = add(lumpy(1), sackM, x, 0.22, z); sk.scale.set(0.32, 0.26, 0.42); sk.rotation.y = x * 3; }
    for (const [x, z] of [[3.25, -1.4], [-3.25, 4.4], [3.3, 8.4]]) { add(new THREE.CylinderGeometry(0.17, 0.13, 0.32, 12, 1, true), KIT('table', '#a88262', '#6b4a2e', { side: THREE.DoubleSide }, 0), x, 0.16, z); add(new THREE.TorusGeometry(0.17, 0.015, 4, 14).rotateX(Math.PI / 2), iron, x, 0.28, z); }
  }

  /* ---------------- the coast: a bay, the town, the rectorates on the slopes, hills behind ---------------- */
  const SHIFT = 60;   /* the campus sites (finale-campus.js) are moved 60 m towards the sea */
  const shoreZ = x => -150 + 14 * Math.sin(x * 0.013 + 0.5) + 7 * Math.sin(x * 0.037);
  function H(x, z) {
    const sz = shoreZ(x), land = sm(sz + 10, sz - 16, z);
    let h = -7 + 14 * land;
    h += 70 * sm(-270, -560, z) * (0.75 + 0.25 * Math.sin(x * 0.009));
    h += 48 * sm(170, 430, Math.abs(x)) * sm(-100, -320, z) + 30 * sm(300, 700, Math.abs(x)) * sm(60, -200, z);
    h += 15 * Math.exp(-(((x - 74) / 30) ** 2 + ((z + 92) / 22) ** 2));
    h += (2.6 * Math.sin(x * 0.031 + z * 0.017) + 1.6 * Math.sin(x * 0.07 - z * 0.05) + 0.9 * Math.sin(x * 0.17 + z * 0.13)) * land;
    return levelGround(x, z - SHIFT, h);
  }
  const nearCampus = (x, z, p) => nearSite(x, z - SHIFT, p);
  {
    const NX = 240, NZ = 160, pos = [], col = [], idx = [];
    const gx = u => 1000 * Math.sign(u) * Math.pow(Math.abs(u), 1.7);
    const gz = v => -40 - 1100 * Math.pow(v, 1.6);
    const sand = C('#e2cf9e'), g1 = C('#4c8a30'), g2 = C('#8ab64a'), rock = C('#8f8a80'), c = C('#000');
    for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NX; i++) {
      const x = gx(i / NX * 2 - 1), z = gz(j / NZ), h = H(x, z);
      pos.push(x, h, z);
      c.copy(g1).lerp(g2, (Math.sin(x * 0.05) * Math.sin(z * 0.06) * 0.5 + 0.5) * 0.7 + (rnd() - 0.5) * 0.15);
      if (h < 2.6) c.lerp(sand, 1 - sm(1.2, 2.6, h));
      if (h < 0) c.copy(sand).multiplyScalar(0.55);
      c.lerp(rock, sm(85, 120, h) * 0.6);
      col.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i; idx.push(a, a + 1, a + NX + 1, a + 1, a + NX + 2, a + NX + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    /* how much sand, grass and bare rock each point of the land shows: sand at the water, rock high up and on steep ground */
    const mix = [], nn = g.attributes.normal;
    for (let i = 0; i < pos.length / 3; i++) {
      const h = pos[i * 3 + 1], steep = 1 - nn.getY(i);
      const sa = 1 - sm(1.0, 3.6, h), ro = Math.min(1, sm(40, 110, h) * 0.8 + sm(0.18, 0.45, steep)) * (1 - sa);
      mix.push(sa, Math.max(0, 1 - sa - ro), ro);
    }
    g.setAttribute('aMix', new THREE.Float32BufferAttribute(mix, 3));
    const landMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 });
    if (TEX.ground_grass_diff && TEX.ground_sand_diff && TEX.ground_rock_diff) {
      landMat.onBeforeCompile = sh => {
        Object.assign(sh.uniforms, { tG: { value: TEX.ground_grass_diff }, tS: { value: TEX.ground_sand_diff }, tR: { value: TEX.ground_rock_diff } });
        sh.vertexShader = 'attribute vec3 aMix;\nvarying vec3 vMix;\nvarying vec2 vGround;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vMix = aMix; vGround = (modelMatrix * vec4(position, 1.0)).xz;');
        sh.fragmentShader = 'uniform sampler2D tG, tS, tR;\nvarying vec3 vMix;\nvarying vec2 vGround;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
          {
            /* two scales of each photo, so the repeat does not show; its brightness carries the detail, the vertex colour the hue */
            vec3 g = texture2D(tG, vGround / 38.0).rgb * 0.55 + texture2D(tG, vGround / 9.0).rgb * 0.45;
            vec3 sd = texture2D(tS, vGround / 22.0).rgb;
            vec3 r = texture2D(tR, vGround / 30.0).rgb * 0.6 + texture2D(tR, vGround / 7.0).rgb * 0.4;
            float lg = dot(g, vec3(0.3, 0.59, 0.11)) / max(0.02, dot(texture2D(tG, vGround / 38.0, 12.0).rgb, vec3(0.3, 0.59, 0.11)));
            vec3 grass = diffuseColor.rgb * mix(1.0, lg, mix(0.6, 0.22, smoothstep(40.0, 220.0, length(vViewPosition))));
            diffuseColor.rgb = grass * vMix.y + mix(diffuseColor.rgb, sd, 0.8) * vMix.x + mix(diffuseColor.rgb, r, 0.6) * vMix.z;
          }`);
      };
    }
    const land = new THREE.Mesh(g, landMat); land.receiveShadow = true; shore.add(land);
  }
  /* far ranges */
  const ridgeMats = [];
  for (const r of [{ z: -1500, h: 300, seed: 5, x: 2600, far: 0.55 }, { z: -1150, h: 200, seed: 13, x: 2000, far: 0.32 }]) {
    const n = 280, pos = [], hv = [], idx = [], R = mulberry(r.seed);
    const oct = Array.from({ length: 5 }, (_, i) => ({ f: 0.0018 * Math.pow(2.1, i), p: R() * 100, a: Math.pow(0.5, i) }));
    for (let i = 0; i <= n; i++) {
      const x = -r.x + 2 * r.x * i / n; let y = 0; oct.forEach(o => y += Math.sin(x * o.f + o.p) * o.a + Math.abs(Math.sin(x * o.f * 1.7 + o.p * 2.3)) * o.a * 0.6);
      pos.push(x, -20, r.z, x, r.h * (0.55 + y * 0.3), r.z); hv.push(0, 1); if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aH', new THREE.Float32BufferAttribute(hv, 1)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({ fog: false, uniforms: { uCol: { value: C('#000') }, uHaze: { value: C('#000') }, uFar: { value: r.far } },
      vertexShader: `attribute float aH; varying float vH; void main(){ vH = aH; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uCol, uHaze; uniform float uFar; varying float vH; void main(){ vec3 c = uCol * (0.78 + 0.3 * vH); c = mix(c, uHaze, uFar + (1.0 - vH) * 0.3); gl_FragColor = vec4(c, 1.0);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
    ridgeMats.push(m); scene.add(new THREE.Mesh(g, m));
  }
  /* the six rectorates */
  const campus = buildCampuses(H); campus.group.position.z = SHIFT; campus.group.updateMatrixWorld(true); shore.add(campus.group);
  /* nothing on the shore casts: the shadow map only covers the water round the ship, and their long dawn shadows were cut off in a straight line across the pier */
  /* the harbour: a stone pier with lamp posts and people waiting, a breakwater with the lighthouse, flags */
  const PIER = { x: -34, z0: -156, z1: -36, w: 7, y: 2.2 };
  const harbour = new THREE.Group(); shore.add(harbour);
  const stone = KIT('stone', '#f0e8dc', '#cfc8b8', { roughness: 0.95, noWood: true }, 4), stoneD = KIT('stone', '#a09888', '#8d877a', { noWood: true }, 4);
  {
    const len = PIER.z1 - PIER.z0;
    add(new THREE.BoxGeometry(PIER.w, PIER.y + 4, len), stone, PIER.x, (PIER.y - 4) / 2, (PIER.z0 + PIER.z1) / 2, harbour);
    add(new THREE.BoxGeometry(PIER.w + 0.4, 0.5, len), stoneD, PIER.x, PIER.y - 1.1, (PIER.z0 + PIER.z1) / 2, harbour);
    for (let z = PIER.z1 + 3; z > PIER.z0 + 5; z -= 9) {
      for (const s of [-1, 1]) add(new THREE.CylinderGeometry(0.25, 0.3, 0.7, 10), iron, PIER.x + s * (PIER.w / 2 - 0.5), PIER.y + 0.35, z, harbour);
      const lp = V(PIER.x + PIER.w / 2 - 0.4, PIER.y, z + 4.5); cyl(lp, lp.clone().setY(PIER.y + 4), 0.08, 0.06, iron, harbour);
      add(new THREE.BoxGeometry(0.3, 0.4, 0.3), glassMat, lp.x, PIER.y + 4.2, lp.z, harbour, false); bulb(V(lp.x, PIER.y + 4.2, lp.z), 0.13, harbour);
    }
    for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(1.1, 1.1, 1.1), KIT('planks', '#c8a888', '#8a6440', {}, 1.1), PIER.x - 2 + i * 1.2, PIER.y + 0.55, PIER.z1 - 12 - (i % 2) * 1.2, harbour);
    /* breakwater and lighthouse */
    const bw = new THREE.CatmullRomCurve3([V(64, 0, -150), V(44, 0, -132), V(25, 0, -114), V(15, 0, -105)]);
    const rockG = new THREE.IcosahedronGeometry(1, 0), rocks = new THREE.InstancedMesh(rockG, rocky(M('#7d7a72', { flatShading: true })), 110), d = new THREE.Object3D();
    for (let i = 0; i < 110; i++) { const p = bw.getPointAt(i / 110); d.position.set(p.x + (rnd() - 0.5) * 7, 0.2 + rnd() * 1.4, p.z + (rnd() - 0.5) * 7); d.scale.set(1.6 + rnd() * 1.6, 1.1 + rnd() * 1.2, 1.6 + rnd() * 1.6); d.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); d.updateMatrix(); rocks.setMatrixAt(i, d.matrix); }
    rocks.castShadow = rocks.receiveShadow = true; harbour.add(rocks);
    const LH = V(14, 1.2, -103);
    add(new THREE.CylinderGeometry(4.2, 4.6, 2, 18), stone, LH.x, LH.y, LH.z, harbour);
    add(new THREE.CylinderGeometry(1.9, 2.8, 17, 18), M('#f4f1ea', { roughness: 0.7 }), LH.x, LH.y + 9.5, LH.z, harbour);
    add(new THREE.CylinderGeometry(2.7, 2.5, 0.4, 18), M('#3a3f46'), LH.x, LH.y + 18.2, LH.z, harbour);
    add(new THREE.CylinderGeometry(1.4, 1.4, 2.2, 14), glassMat, LH.x, LH.y + 19.5, LH.z, harbour, false);
    add(new THREE.ConeGeometry(1.8, 1.8, 14), M('#a8442e'), LH.x, LH.y + 21.5, LH.z, harbour);
    add(new THREE.TorusGeometry(2.6, 0.06, 6, 24).rotateX(Math.PI / 2), iron, LH.x, LH.y + 19.2, LH.z, harbour);
    for (let k = 0; k < 4; k++) add(new THREE.BoxGeometry(0.5, 1.1, 0.1), M('#3a3f46'), LH.x + Math.cos(k * 1.57 + 0.78) * 2.05, LH.y + 6 + k * 3, LH.z + Math.sin(k * 1.57 + 0.78) * 2.05, harbour);
    harbour.userData.lh = V(LH.x, LH.y + 19.5, LH.z);
  }
  const beamMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.3, 0.8), transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(7, 120, 20, 1, true).translate(0, -60, 0).rotateZ(Math.PI / 2), beamMat);
  beam.position.copy(harbour.userData.lh); scene.add(beam);
  const lhGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial(), color: new THREE.Color(1.6, 1.25, 0.8), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); lhGlow.position.copy(harbour.userData.lh); lhGlow.scale.setScalar(16); scene.add(lhGlow);
  /* trees, palms along the shore, and the town */
  {
    const d = new THREE.Object3D();
    const taken = [];   /* where the houses stand, so nothing grows or is built through them */
    const clear = (x, z, r) => !taken.some(o => (x - o.x) ** 2 + (z - o.z) ** 2 < (r + o.r) ** 2);
    /* houses: white walls, terracotta roofs, crowded round the pier and thinning up the slopes */
    /* a painted facade, drawn here (no file): plinth, two rows of shuttered windows, a door; some windows lit at dawn */
    const facade = canvasTex(256, 256, x => {
      x.fillStyle = '#ffffff'; x.fillRect(0, 0, 256, 256);
      x.fillStyle = '#d8d0c4'; x.fillRect(0, 226, 256, 30); x.fillStyle = '#e9e3d8'; x.fillRect(0, 0, 256, 10);
      const win = (wx, wy, w, h) => { x.fillStyle = '#5a3a26'; x.fillRect(wx - 9, wy - 2, 7, h + 4); x.fillRect(wx + w + 2, wy - 2, 7, h + 4); x.fillStyle = '#f2ece2'; x.fillRect(wx - 3, wy - 3, w + 6, h + 6); x.fillStyle = '#2c3440'; x.fillRect(wx, wy, w, h); x.fillStyle = '#f2ece2'; x.fillRect(wx + w / 2 - 1.5, wy, 3, h); x.fillRect(wx, wy + h / 2 - 1.5, w, 3); x.fillStyle = '#cfc6b8'; x.fillRect(wx - 5, wy + h + 3, w + 10, 5); };
      [40, 112, 184].forEach(wx => win(wx, 40, 34, 46));
      [40, 184].forEach(wx => win(wx, 134, 34, 50));
      x.fillStyle = '#6b4128'; x.fillRect(110, 128, 38, 98); x.fillStyle = '#4e2e1c'; x.fillRect(114, 132, 14, 90); x.fillRect(130, 132, 14, 90); x.fillStyle = '#c9a24a'; x.fillRect(132, 178, 4, 4);
    });
    const facadeGlow = canvasTex(256, 256, x => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.fillStyle = '#ffb060'; x.fillRect(112, 40, 34, 46); x.fillRect(40, 134, 34, 50); });
    houseMat = M('#ffffff', { map: facade, emissive: new THREE.Color('#ffb060'), emissiveMap: facadeGlow, emissiveIntensity: 0.8 });
    const HN = 260, walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), houseMat, HN);
    const roofs = new THREE.InstancedMesh(new THREE.ConeGeometry(0.75, 1, 4).rotateY(Math.PI / 4).translate(0, 0.5, 0), M('#ffffff', { flatShading: true }), HN);
    const wc = ['#f4efe4', '#efe4cf', '#f7ead8', '#e8e0d2'].map(C), rc = ['#b4533a', '#a5462f', '#c0643f', '#8c3b2a'].map(C); let hN = 0;
    for (let tries = 0; tries < 9000 && hN < HN; tries++) {
      const x = -220 + rnd() * 420, z = shoreZ(x) - 4 - Math.pow(rnd(), 1.6) * 150, h = H(x, z);
      if (h < 2 || h > 60 || nearCampus(x, z, 6) || Math.abs(x - PIER.x) < 6) continue;
      const w = 4 + rnd() * 4, hh = 3.2 + rnd() * 3.6, ry = (rnd() - 0.5) * 0.5, dep = w * (0.8 + rnd() * 0.4);
      if (!clear(x, z, w * 0.78)) continue;
      taken.push({ x, z, r: w * 0.78 });
      d.position.set(x, h - 0.4, z); d.rotation.set(0, ry, 0); d.scale.set(w, hh, dep); d.updateMatrix(); walls.setMatrixAt(hN, d.matrix); walls.setColorAt(hN, wc[hN % 4]);
      d.position.set(x, h - 0.4 + hh, z); d.scale.set(w * 1.22, 1.4 + w * 0.2, dep * 1.22); d.updateMatrix(); roofs.setMatrixAt(hN, d.matrix); roofs.setColorAt(hN, rc[hN % 4]);
      hN++;
    }
    walls.count = roofs.count = hN; shore.add(walls, roofs);
    const N = lite ? 1500 : 4200, tops = new THREE.InstancedMesh(lumpy(1), leafy(M('#ffffff', { roughness: 0.9 }), 6), N);
    const tc = ['#3d6e2a', '#4b7d30', '#5f9036', '#78a040', '#2f5f28'].map(C); let k = 0;
    for (let tries = 0; tries < 30000 && k < N; tries++) {
      const x = (rnd() * 2 - 1) * 700, z = -170 - rnd() * 700, h = H(x, z);
      if (h < 4.5 || h > 125 || nearCampus(x, z, 6)) continue;
      if (Math.abs(x - PIER.x) < 40 && z > -200) continue;
      const s = 2.6 + rnd() * 3 + h * 0.015; if (!clear(x, z, s * 0.9)) continue; d.position.set(x, h + s * 0.8, z); d.scale.set(s, s * (1.1 + rnd() * 0.5), s); d.rotation.set(0, rnd() * 3, 0); d.updateMatrix(); tops.setMatrixAt(k, d.matrix); tops.setColorAt(k, tc[Math.floor(rnd() * tc.length)]); k++;
    }
    tops.count = k; shore.add(tops);
    /* low bushes between the trees and along the shore, and loose rocks on the slopes */
    const B = lite ? 900 : 3200, bush = new THREE.InstancedMesh(lumpy(0), leafy(M('#ffffff', { roughness: 0.95 }), 3), B);
    const bc = ['#3a6626', '#4f7a2c', '#668c34', '#7d8f3a', '#5a7030'].map(C); let b = 0;
    for (let tries = 0; tries < 30000 && b < B; tries++) {
      const x = (rnd() * 2 - 1) * 520, z = -150 - Math.pow(rnd(), 1.4) * 520, h = H(x, z);
      if (h < 2.4 || h > 115 || nearCampus(x, z, 3) || Math.abs(x - PIER.x) < 6) continue;
      const s = 0.8 + rnd() * 1.6; if (!clear(x, z, s * 0.6)) continue; d.position.set(x, h + s * 0.25, z); d.scale.set(s * 1.4, s * 0.7, s * 1.2); d.rotation.set(0, rnd() * 3, 0); d.updateMatrix(); bush.setMatrixAt(b, d.matrix); bush.setColorAt(b, bc[Math.floor(rnd() * bc.length)]); b++;
    }
    bush.count = b; bush.receiveShadow = true; shore.add(bush);
    const RK = lite ? 220 : 700, rk = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), rocky(M('#ffffff', { roughness: 0.95, flatShading: true })), RK);
    const rc2 = ['#8b8578', '#9a9384', '#7a756a', '#a7a092'].map(C); let q = 0;
    for (let tries = 0; tries < 20000 && q < RK; tries++) {
      const x = (rnd() * 2 - 1) * 600, z = -140 - rnd() * 600, h = H(x, z);
      if (h < 1.2 || nearCampus(x, z, 2) || Math.abs(x - PIER.x) < 6 || !clear(x, z, 0)) continue;
      if (h > 8 && h < 40 && rnd() < 0.7) continue;
      const s = 0.5 + Math.pow(rnd(), 2) * 3; d.position.set(x, h + s * 0.2, z); d.scale.set(s * (0.8 + rnd() * 0.6), s * (0.5 + rnd() * 0.4), s * (0.8 + rnd() * 0.6)); d.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3); d.updateMatrix(); rk.setMatrixAt(q, d.matrix); rk.setColorAt(q, rc2[q % 4]); q++;
    }
    rk.count = q; rk.receiveShadow = true; shore.add(rk);
    /* palms */
    const P = 90, trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.34, 1, 6).translate(0, 0.5, 0), M('#8a6a48'), P);
    const frond = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 6, 6).translate(0, -0.5, 0), M('#4f8a2e', { side: THREE.DoubleSide, flatShading: true }), P * 6);
    let n = 0, f = 0;
    for (let tries = 0; tries < 4000 && n < P; tries++) {
      const x = (rnd() * 2 - 1) * 260, z = shoreZ(x) - 6 - rnd() * 24, h = H(x, z);
      if (h < 1.5 || h > 14 || nearCampus(x, z, 3) || (Math.abs(x - PIER.x) < 5) || !clear(x, z, 1.5)) continue;
      const th = 7 + rnd() * 5, lean = (rnd() - 0.5) * 0.35;
      d.position.set(x, h - 0.3, z); d.rotation.set(lean, rnd() * 3, lean * 0.5); d.scale.set(1, th, 1); d.updateMatrix(); trunk.setMatrixAt(n, d.matrix);
      const top = V(0, th, 0).applyEuler(new THREE.Euler(lean, 0, lean * 0.5)).add(V(x, h - 0.3, z));
      for (let i = 0; i < 6; i++) { d.position.copy(top); d.rotation.set(1.9 + rnd() * 0.3, i / 6 * 6.28 + rnd() * 0.4, 0, 'YXZ'); d.scale.set(0.95, 3.8 + rnd(), 0.2); d.updateMatrix(); frond.setMatrixAt(f++, d.matrix); }
      n++;
    }
    trunk.count = n; frond.count = f; shore.add(trunk, frond);
  }
  /* flags: Dermaga Harapan's own on the pier head, the red and white on the shore */
  const flags = [];
  const logoFlag = (() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 342; const x = c.getContext('2d');
    x.fillStyle = '#24408e'; x.fillRect(0, 0, 512, 342); x.fillStyle = '#f6f1e6'; x.fillRect(14, 14, 484, 314);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const img = new Image(); img.onload = () => { const w = 330, h = w * 440 / 660; x.drawImage(img, (512 - w) / 2, (342 - h) / 2, w, h); t.needsUpdate = true; };
    img.src = new URL('../brand/logo.svg', import.meta.url).href;
    return t;
  })();
  for (const [x, z, y, logo] of [[PIER.x + 2.9, PIER.z1 - 18, PIER.y, true], [PIER.x - 2.9, PIER.z1 - 18, PIER.y, true], [6, -158, H(6, -158)], [-70, -150, H(-70, -150)]]) {
    cyl(V(x, y, z), V(x, y + 9, z), 0.09, 0.06, M('#dcdcdc', { metalness: 0.4, roughness: 0.4 }), harbour);
    const g = new THREE.PlaneGeometry(3, 2, 12, 2).translate(1.5, 0, 0);
    let mat;
    if (logo) mat = new THREE.MeshStandardMaterial({ map: logoFlag, side: THREE.DoubleSide, roughness: 0.85 });
    else {
      const cols = [], pa = g.attributes.position;
      for (let i = 0; i < pa.count; i++) { const top = pa.getY(i) > 0; cols.push(...(top ? [0.85, 0.1, 0.12] : [0.97, 0.97, 0.95])); }
      g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      mat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 });
    }
    const f = new THREE.Mesh(g, mat); f.position.set(x, y + 8, z); f.rotation.y = -0.6; harbour.add(f);
    flags.push({ f, base: g.attributes.position.array.slice() });
  }
  /* people on the pier, a few waving */
  const people = [];
  {
    const clothes = ['#e0533a', '#2f6fb3', '#f2c230', '#f4f1ea', '#1f9a8a', '#e27ba0', '#f08a4b', '#6b4fa0'].map(C);
    for (let i = 0; i < 16; i++) {
      const p = new THREE.Group(), x = PIER.x + (rnd() - 0.5) * (PIER.w - 1.6), z = PIER.z1 - 7 - rnd() * 30;
      p.position.set(x, PIER.y, z); p.rotation.y = Math.atan2(-22 - x, -12 - z) + (rnd() - 0.5) * 0.6; p.scale.setScalar(0.95 + rnd() * 0.15);
      add(new THREE.CylinderGeometry(0.22, 0.3, 1.1, 8), M(clothes[i % clothes.length]), 0, 0.55, 0, p);
      add(new THREE.SphereGeometry(0.19, 10, 8), M('#b07a52'), 0, 1.33, 0, p);
      const arm = new THREE.Group(); arm.position.set(0.26, 1.0, 0); p.add(arm);
      add(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 6).translate(0, 0.3, 0), M(clothes[i % clothes.length]), 0, 0, 0, arm);
      arm.rotation.z = -2.6; harbour.add(p); people.push({ p, arm, wave: i % 3 !== 2, ph: rnd() * 6 });
    }
  }
  /* ships that arrived before us, made fast on both sides of the pier */
  const moored = mooredShips({ harbour, add, cyl, M, KIT, mats: PROP, canvasTex, rnd: mulberry(58), PIER });
  /* small boats in the bay, gulls */
  const boats = [];
  {
    const hullM = M('#f2efe8', { roughness: 0.6 }), hullG = new THREE.SphereGeometry(1, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    const sailG = new THREE.BufferGeometry(); sailG.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.4, 0, 0, 5, 0, 2.2, 0.4, 0], 3)); sailG.computeVertexNormals();
    for (let i = 0; i < 9; i++) {
      const b = new THREE.Group(), x = -150 + rnd() * 300, z = -40 - rnd() * 90; if (Math.abs(x + 22) < 30) continue;
      const hull = new THREE.Mesh(hullG, hullM); hull.scale.set(1, 0.7, 3); b.add(hull);
      const sc = ['#f6f1e6', '#f3c3a1', '#9fd0cf', '#f2d27a'][i % 4];
      b.add(new THREE.Mesh(sailG, M(sc, { side: THREE.DoubleSide })));
      b.position.set(x, 0.1, z); b.rotation.y = rnd() * 6; scene.add(b); boats.push({ b, x, z, ph: rnd() * 6 });
    }
  }
  const gulls = [];
  {
    const wing = new THREE.BufferGeometry(); wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, -0.9, 0.1, 0.2, 0, 0, 0.35, 0, 0, 0, 0.9, 0.1, 0.2, 0, 0, 0.35], 3)); wing.computeVertexNormals();
    const gm = M('#f5f3ee', { side: THREE.DoubleSide });
    for (let i = 0; i < 10; i++) { const g = new THREE.Mesh(wing.clone(), gm); g.scale.setScalar(1.4); scene.add(g); gulls.push({ g, base: wing.attributes.position.array.slice(), r: 20 + rnd() * 40, y: 14 + rnd() * 18, sp: 0.2 + rnd() * 0.15, ph: rnd() * 6, cx: -10 + (rnd() - 0.5) * 60, cz: -90 - rnd() * 60 }); }
  }
  /* clouds */
  const cloudTex = cloudTexture(), clouds = [];
  for (let i = 0; i < 16; i++) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: cloudTex, transparent: true, depthWrite: false, opacity: 0, fog: false }));
    const x = -2000 + rnd() * 4000, z = -1500 - rnd() * 1200; sp.position.set(x, 420 + rnd() * 300, z); const s = 260 + rnd() * 340; sp.scale.set(s * 1.9, s * 0.65, 1);
    sp.userData.x = x; sp.userData.v = 1.5 + rnd() * 2; scene.add(sp); clouds.push(sp);
  }

  /* the ship and the rectorates are hundreds of small parts that never move against each other: joined into one mesh per material,
     the graphics card gets a few dozen drawing orders per picture in place of more than a thousand */
  /* a soft painted glow round every lamp, shown only when there is no bloom pass */
  const glowMat = new THREE.PointsMaterial({ map: radial(), color: '#ffc27a', size: 1.5, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const glows = [ship, harbour].map(par => {
    const at = bulbs.filter(b => b.parent === par).flatMap(b => b.position.toArray());
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
    const p = new THREE.Points(g, glowMat); p.visible = lite; par.add(p); return p;
  });
  bake(ship); bake(campus.group); moored.forEach(o => bake(o.g));

  /* ---------------- light ---------------- */
  const hemi = new THREE.HemisphereLight('#2a3a62', '#0b0d12', 0.3); scene.add(hemi);
  const sunL = new THREE.DirectionalLight('#fff', 0); scene.add(sunL, sunL.target);
  sunL.castShadow = (!reduced || !!fx) && !lite; sunL.shadow.mapSize.set(2048, 2048); sunL.shadow.bias = -0.0004; sunL.shadow.normalBias = 0.03;
  Object.assign(sunL.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 400 });
  if (fx) { fx.softShadows(76, 399); sunL.shadow.radius = 4; sunL.shadow.mapSize.set(3072, 3072); Object.assign(sunL.shadow.camera, { left: -38, right: 38, top: 38, bottom: -38 }); }
  const moonL = new THREE.DirectionalLight('#6d84bb', 0.4); scene.add(moonL);

  /* ---------------- post ---------------- */
  /* the chain draws into its own buffer, which needs its own edge smoothing: without it thin window bands and railings crawl */
  let composer = null, bloom = null, ao = null, dof = null, fxLive = !!fx, fxK = fx ? 1 : 0;
  if (!lite) {
  const [{ EffectComposer }, { RenderPass }, { UnrealBloomPass }, { OutputPass }] = await Promise.all(['EffectComposer', 'RenderPass', 'UnrealBloomPass', 'OutputPass'].map(n => import(`three/addons/postprocessing/${n}.js`)));
  composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: matchMedia('(pointer: coarse)').matches ? 2 : 4, ...(fx ? { depthTexture: new THREE.DepthTexture(4, 4) } : {}) }));
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.addPass(new RenderPass(scene, camera));
  if (fx) { ao = fx.createAO(camera); composer.addPass(ao); dof = fx.createDof(camera); composer.addPass(dof); }
  bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.7, 0.45, 0.82); composer.addPass(bloom);
  composer.addPass(new OutputPass());
  }
  /* the extra look off: no new shaders to build, so it can also be done while the scene plays; then it fades out over a second (fxK), with no jump in the light */
  const fxSet = k => { fxK = k; fx.FX.uFxOn.value = k; if (ao) { ao.strength.value = k; ao.enabled = dof.enabled = k > 0; } if (k <= 0) sunL.shadow.radius = 1; };
  const fxOff = (slowly = false) => { if (!fxLive) return; fxLive = false; if (!slowly) fxSet(0); };
  if (fx) fx.FX.uFxOn.value = 1;
  /* one picture: through the bloom chain, or straight to the screen */
  const draw = () => { if (composer) composer.render(); else renderer.render(scene, camera); };
  const goDirect = () => { if (!composer) return; fxOff(); if (ao) { ao.dispose(); dof.dispose(); } ao = null; composer.dispose(); composer = null; sunL.castShadow = false; renderer.shadowMap.enabled = false; glows.forEach(g => { g.visible = true; }); };

  const H5 = HOURS.length - 1;
  const tmpC = C('#000');
  const mixC = (key, h, out) => { const i = Math.min(H5 - 1, Math.floor(h)), f = h - i; return out.copy(HOURS[i][key]).lerp(HOURS[i + 1][key], f); };
  const mixN = (key, h) => { const i = Math.min(H5 - 1, Math.floor(h)), f = h - i; return HOURS[i][key] + (HOURS[i + 1][key] - HOURS[i][key]) * f; };
  let lampK = 1;
  function applyHour(h) {
    h = Math.max(0, Math.min(H5, h));
    const sy = mixN('sunY', h); SUN.set(SUN_AZ.x * Math.cos(Math.asin(sy)), sy, SUN_AZ.y * Math.cos(Math.asin(sy))).normalize();
    mixC('zen', h, U.uZen.value); mixC('hor', h, U.uHor.value); mixC('glow', h, U.uGlow.value);
    U.uGlowI.value = mixN('glowI', h); U.uSunI.value = mixN('sunI', h); U.uMoonI.value = mixN('moon', h); starMat.uniforms.uA.value = mixN('stars', h);
    mixC('fog', h, scene.fog.color); scene.fog.density = mixN('fogD', h);
    mixC('water', h, waterCol); sea.material.uniforms.uHaze.value.copy(scene.fog.color); sea.material.uniforms.uFogD.value = scene.fog.density;
    mixC('hemiS', h, hemi.color); mixC('hemiG', h, hemi.groundColor); hemi.intensity = mixN('hemiI', h);
    mixC('sunC', h, sunL.color); sunL.intensity = mixN('sunL', h) * sm(-0.06, 0.05, SUN.y);
    moonL.intensity = 0.4 * mixN('moon', h); moonL.position.copy(MOON).multiplyScalar(100);
    renderer.toneMappingExposure = mixN('exp', h); if (bloom) bloom.strength = mixN('bloom', h);
    glowMat.opacity = 0.5 * lampK;
    if (fx) fx.FX.uFxRim.value.copy(U.uHor.value).lerp(U.uGlow.value, U.uGlowI.value * 0.6);
    ridgeMats.forEach(m => { m.uniforms.uCol.value.copy(mixC('hemiG', h, tmpC)).lerp(U.uHor.value, 0.25); m.uniforms.uHaze.value.copy(scene.fog.color); });
    lampK = mixN('lamps', h);
    const day = sm(1.5, 3, h);
    campus.glows.forEach(m => { m.emissiveIntensity = 0.9 * (1 - day); });
    if (houseMat) houseMat.emissiveIntensity = 0.9 * (1 - sm(1.5, 3.6, h));
    beamMat.opacity = 0.24 * (1 - sm(1.6, 2.6, h)); lhGlow.material.opacity = 0.9 * (1 - sm(1.8, 3.2, h)) + 0.1;
    clouds.forEach(c => { c.material.opacity = sm(1, 2.5, h) * 0.38; c.material.color.copy(U.uGlow.value).lerp(C('#ffffff'), sm(2, 4, h)); });
  }

  /* the sky lights the scene and shows in wood, brass and glass: one reflection map per hour, made once */
  const pmrem = new THREE.PMREMGenerator(renderer), envScene = new THREE.Scene();
  envScene.add(new THREE.Mesh(sky.geometry, sky.material));
  const envs = HOURS.map((_, i) => { applyHour(i); return pmrem.fromScene(envScene, 0, 1, 5000).texture; });
  pmrem.dispose();
  const ENV_I = [0.35, 0.45, 0.6, 0.7, 0.75, 0.8];

  /* ---------------- the five frames and the walk between them (ship frame; yaw 0 looks to the stern) ---------------- */
  /* f: what is in focus, in metres; a: how blurred the far distance gets, as a part of the picture's height (strong devices only) */
  const KEYS = [
    { p: V(0, -0.98, 11.5), yaw: 0, pitch: -0.12, hour: 0, z: 700, f: 3.0, a: 0.009 },
    { p: V(0, -0.7, 8.3), yaw: Math.PI, pitch: 0.4, hour: 1, z: 640, f: 3.6, a: 0.008 },
    { p: V(0.5, 1.66, 3.6), yaw: Math.PI - 0.17, pitch: 0.05, hour: 2, z: 560, f: 5.5, a: 0.0085 },
    { p: V(2.0, 1.7, -4.4), yaw: Math.PI - 0.03, pitch: 0.1, hour: 3, z: 380, f: 8.5, a: 0.0075 },
    { p: V(0.3, 2.35, -14.0), yaw: Math.PI - 0.05, pitch: 0.02, hour: 4, z: -8, f: 42, a: 0.005 }
  ];
  /* waypoints the camera walks through on the way to each frame, and how long each walk takes */
  const PATHS = [
    null,
    { via: [V(0, -1.0, 10.6), V(0, -1.0, 9.4), V(0, -0.85, 8.7)], T: 4.6, walk: 0.5 },
    { via: [V(0, -0.2, 7.3), V(0, 0.9, 5.6), V(0.05, 1.64, 4.3)], T: 5.6, walk: 1 },
    { via: [V(0.6, 1.68, 2.4), V(1.4, 1.68, 0.6), V(1.9, 1.7, -1.8)], T: 5.6, walk: 1 },
    { via: [V(1.9, 1.7, -7.6), V(1.6, 1.7, -10.6), V(1.2, 2.05, -11.8), V(0.7, 2.3, -13.0)], T: 7.5, walk: 1 }
  ];
  /* with the extra look the light comes in a little higher and from the side of the visible sun, so rails, masts and people throw long shadows across the deck and the pier */
  /* at the pier the shadow map moves ahead of the bow, over the people waiting there */
  const KEYSUN = V(0, 1, 0), TOPIER = V(-4, 0, -30);
  let narrow = false, warming = false;
  function frame() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false); if (composer) composer.setSize(w, h);
    camera.aspect = w / h; narrow = camera.aspect < 1;
    /* keep about 74 degrees across on a phone held upright, 50 degrees tall on a wide screen */
    camera.fov = narrow ? Math.min(80, 2 * Math.atan(Math.tan(37 * Math.PI / 180) / camera.aspect) * 180 / Math.PI) : 50;
    camera.updateProjectionMatrix();
  }
  frame();
  const ro = new ResizeObserver(frame); ro.observe(canvas);
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = e => { ptr.tx = e.clientX / innerWidth - 0.5; ptr.ty = e.clientY / innerHeight - 0.5; };
  if (!reduced) addEventListener('pointermove', onMove);

  const ease = x => x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const easeIO = x => x * x * (3 - 2 * x);
  let pr = renderer.getPixelRatio(), shadowTick = 0;
  renderer.shadowMap.autoUpdate = false;
  let stage = 0, move = null, rise = null, t = 0, last = performance.now(), alive = true, holdT = 0, bobPh = 0;
  const cur = { p: KEYS[0].p.clone(), yaw: KEYS[0].yaw, pitch: KEYS[0].pitch, hour: 0, z: KEYS[0].z, f: KEYS[0].f, a: KEYS[0].a };
  const shipPos = new THREE.Vector3(), q = new THREE.Quaternion(), e3 = new THREE.Euler(), camW = new THREE.Vector3(), dirL = new THREE.Vector3();
  function step(dt) {
    t += dt; U.uT.value = t;
    /* a walk is timed by the frames shown, not by the clock: a slow frame then never makes the camera jump */
    if (move) move.el += dt; if (rise) rise.el += dt;
    if (move) {
      const k = Math.min(1, move.el / move.T), a = KEYS[move.from], b = KEYS[move.to];
      const e = ease(k);
      move.curve.getPointAt(easeIO(k), cur.p);
      cur.yaw = a.yaw + (b.yaw - a.yaw) * e; cur.pitch = a.pitch + (b.pitch - a.pitch) * e;
      if (move.to === 1) { const turn = sm(0, 0.75, k); cur.yaw = a.yaw + (b.yaw - a.yaw) * easeIO(turn); cur.pitch = a.pitch + (b.pitch - a.pitch) * sm(0.35, 1, k); }
      cur.f = a.f * Math.pow(b.f / a.f, e); cur.a = a.a + (b.a - a.a) * e;
      cur.hour = a.hour + (b.hour - a.hour) * sm(0.05, 0.95, k);
      cur.z = a.z + (b.z - a.z) * (move.to === 4 ? 1 - Math.pow(1 - k, 2.2) : e);
      bobPh += dt * 7.5 * move.walk * Math.sin(Math.PI * Math.min(1, k * 1.08));
      if (k >= 1) { const r = move.res; stage = move.to; move = null; holdT = 0; r(); }
    } else holdT += dt;
    /* the ship keeps sailing while we wait, and comes to rest at the pier */
    const creep = stage < 4 && !move ? Math.min(holdT, 25) * 1.2 : 0;
    const docked = stage === 4 && !move ? 1 : move && move.to === 4 ? sm(0.5, 1, move.el / move.T) : 0;
    let hour = cur.hour;
    let lookUp = 0;
    if (rise) { const k = Math.min(1, rise.el / rise.T); lookUp = ease(k); hour = 4 + sm(0, 1, k); if (k >= 1 && !rise.done) { rise.done = true; rise.res(); } }
    applyHour(hour);
    if (fxK > 0 && !fxLive) fxSet(Math.max(0, fxK - dt / 1.2));
    /* below deck the shore cannot be seen, so it is not drawn; the sun's shadows are drawn only once there is sun, every other frame */
    shore.visible = warming || cur.p.y > -0.65;
    if (warming || (sunL.intensity > 0.04 && (fxK > 0 || shadowTick++ % 2 === 0))) renderer.shadowMap.needsUpdate = true;
    { const i = Math.min(H5, Math.round(hour)); scene.environment = envs[i]; scene.environmentIntensity = ENV_I[i] * (1 - 0.36 * fxK); hemi.intensity *= 0.7 - 0.24 * fxK; sunL.intensity *= 1 + (2.2 - 0.8 * sm(2, 3.2, hour)) * fxK; }
    shipPos.set(-22, FREE + Math.sin(t * 0.7) * 0.12 * (1 - docked * 0.6), cur.z - creep);
    ship.position.copy(shipPos);
    e3.set(Math.sin(t * 0.55) * 0.012 * (1 - docked * 0.6), 0, Math.sin(t * 0.45 + 1) * 0.016 * (1 - docked * 0.6)); ship.quaternion.setFromEuler(e3);
    ship.updateMatrixWorld(true);
    /* the camera, in the ship's frame, with a walking sway and the pointer's small pull */
    ptr.x += (ptr.tx - ptr.x) * 0.04; ptr.y += (ptr.ty - ptr.y) * 0.04;
    const bob = Math.sin(bobPh) * 0.035, sway = Math.sin(bobPh * 0.5) * 0.02;
    /* held upright, the last frame turns a little to the left, so the pier and the ships along it are in the picture */
    const aside = narrow ? 0.24 * (stage === 4 && !move ? 1 : move && move.to === 4 ? sm(0.35, 1, move.el / move.T) : 0) * (1 - lookUp) : 0;
    const yaw = cur.yaw + aside - ptr.x * 0.12 * (1 - lookUp) - 0.55 * lookUp, pitch = cur.pitch - ptr.y * 0.06 * (1 - lookUp) + (Math.PI / 2 * 0.92 - cur.pitch) * lookUp;
    camW.set(cur.p.x + sway, cur.p.y + bob + lookUp * 0.4, cur.p.z).applyMatrix4(ship.matrixWorld);
    dirL.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).applyQuaternion(ship.quaternion);
    /* the near plane moves out once we are in the open: depth is then fine enough that windows on the far shore do not flicker */
    const near = 0.06 + 0.44 * sm(2.5, -4, cur.p.z);
    if (Math.abs(near - camera.near) > 0.002) { camera.near = near; camera.updateProjectionMatrix(); }
    camera.position.copy(camW); camera.lookAt(camW.x + dirL.x, camW.y + dirL.y, camW.z + dirL.z);
    /* below deck the lamplight is soft: less shade in the corners, and no sun coming through the walls */
    if (ao) { const below = 1 - sm(-0.5, 0.9, cur.p.y); ao.strength.value = fxK * (1 - 0.6 * below); if (fxK > 0) sunL.intensity *= 1 - below; stairSoft = fxK * below; }
    if (dof) { dof.focus.value = cur.f; dof.aperture.value = cur.a * fxK * (1 - lookUp); }
    /* the sun's shadow follows the ship */
    sunL.target.position.copy(shipPos); if (fxK > 0) sunL.target.position.addScaledVector(TOPIER, docked * fxK);
    sunL.position.copy(sunL.target.position).addScaledVector(fxK > 0 ? KEYSUN.set(0.74, 0.48 + SUN.y, -0.5).normalize().lerp(SUN, 1 - fxK).normalize() : SUN, 150); sunL.target.updateMatrixWorld();
    /* life: lamps, flicker, sea, flags, people, boats, gulls, clouds, the lighthouse beam */
    const fl = 1 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23 + 1) * 0.03;
    bulbMat.color.setRGB(2.6 * lampK * fl, 1.6 * lampK * fl, 0.6 * lampK);
    glassMat.color.setRGB(1.8 * fl * (0.5 + 0.5 * lampK), 1.25 * fl * (0.5 + 0.5 * lampK), 0.55 * (0.5 + 0.5 * lampK));
    deskLamp.intensity = 7 * fl; cabinFill.intensity = 4.6 * fl; stairL.intensity = (4 - 2.2 * stairSoft) * fl; stairFill.intensity = 1.5 * stairSoft * fl; doorL.intensity = 3 * lampK * fl; foreL.forEach(l => { l.intensity = 2.6 * lampK * fl; });
    flags.forEach(({ f, base }, i) => { const a = f.geometry.attributes.position; for (let k = 0; k < a.count; k++) { const x = base[k * 3]; a.array[k * 3 + 2] = Math.sin(x * 2 - t * 4 - i) * 0.18 * (x / 3); } a.needsUpdate = true; });
    const greet = sm(0.3, 1, docked);
    people.forEach(o => { o.arm.rotation.z = o.wave ? -2.6 + Math.sin(t * 6 + o.ph) * 0.45 * greet : -0.2; });
    moored.forEach(o => { const k = o.big ? 1 : 1.8; o.g.position.y = Math.sin(t * 0.8 + o.ph) * 0.06 * k; o.g.rotation.z = Math.sin(t * 0.6 + o.ph) * 0.009 * k; });
    boats.forEach(o => { o.b.position.y = 0.1 + Math.sin(t * 1.1 + o.ph) * 0.12; o.b.rotation.z = Math.sin(t * 0.9 + o.ph) * 0.05; });
    gulls.forEach(o => { const a = o.ph + t * o.sp; o.g.position.set(o.cx + Math.cos(a) * o.r, o.y + Math.sin(t * 0.7 + o.ph) * 2, o.cz + Math.sin(a) * o.r); o.g.rotation.y = -a; const w = o.g.geometry.attributes.position, fl2 = Math.sin(t * 7 + o.ph) * 0.35; w.array[4] = 0.1 + fl2; w.array[13] = 0.1 + fl2; w.needsUpdate = true; o.g.visible = cur.hour > 2.2; });
    clouds.forEach(c => { c.position.x = c.userData.x + t * c.userData.v; });
    beam.rotation.y = t * 0.6;
  }
  /* while it plays: a device that cannot keep up gets a smaller picture, step by step, never a frozen one */
  let slowMs = 0, slowN = 0, heavy = 0;
  function pace(ms) {
    if (ms > 400) return;
    slowMs += ms; if (++slowN < 40) return;
    const avg = slowMs / slowN; slowMs = slowN = 0;
    /* the extra look goes only when it stays slow (under 40 pictures a second, twice in a row), not for one hitch on the stairs */
    heavy = avg > 25 ? heavy + 1 : 0;
    if (heavy > 1 && fxLive && !force) { fxOff(true); canvas.dataset.look += ' off'; return; }
    if (avg > 40 && pr > 0.55) { size(Math.max(0.55, pr * 0.8)); step(0); draw(); }
  }
  const size = v => { pr = v; renderer.setPixelRatio(v); if (composer) composer.setPixelRatio(v); frame(); };
  function loop(now) {
    if (!alive) return;
    const raw = now - last, dt = Math.min(composer ? 0.05 : 0.1, raw / 1000); last = now;
    if (!document.hidden) { step(dt); draw(); pace(raw); }
    requestAnimationFrame(loop);
  }
  /* everything the camera will meet is prepared now, behind the black opening line: textures sent to the graphics card, materials
     compiled, and one picture drawn from each of the five places. Left to the walk itself, this is what made the turn to the stairs stutter. */
  await (async () => {
    warming = true;
    const rest = () => new Promise(r => setTimeout(r, 0)), px = new Uint8Array(4), gl = renderer.getContext();
    const shot = () => { step(0); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); };
    const stand = k => { Object.assign(cur, { p: k.p.clone(), yaw: k.yaw, pitch: k.pitch, hour: k.hour, z: k.z, f: k.f, a: k.a }); };
    for (const k of Object.keys(TEX)) { renderer.initTexture(TEX[k]); await rest(); }
    step(0);
    try { await renderer.compileAsync(scene, camera); } catch (e) { /* compiled on first use instead */ }
    for (const k of KEYS) { stand(k); shot(); await rest(); }
    /* the turn itself, a few steps of it */
    for (const f of [0.25, 0.5, 0.75]) { stand(Object.assign({}, KEYS[1], { p: KEYS[0].p.clone().lerp(KEYS[1].p, f), yaw: Math.PI * f, hour: f })); shot(); await rest(); }
    /* only a device that is slow here, and that a smaller picture really helps, gets one */
    /* the middle one of five, so one hitch elsewhere on the device does not decide */
    const cost = async () => { let ms = 0; for (const k of [KEYS[2], KEYS[4]]) { stand(k); shot(); shot(); const T = []; for (let i = 0; i < 5; i++) { const a = performance.now(); shot(); T.push(performance.now() - a); } ms = Math.max(ms, T.sort((x, y) => x - y)[2]); await rest(); } return ms; };
    let ms = reduced && !fxLive ? 0 : await cost();
    const msRich = ms;
    for (let tries = 0; tries < 3 && ms > 15 && pr > 1; tries++) {
      const was = pr; size(Math.max(1, pr * Math.max(0.65, Math.sqrt(13 / ms))));
      const now = await cost(); if (now > ms * 0.9) { size(was); break; }
      ms = now;
    }
    /* the extra look (about a fifth more work) stays only where a picture is still ready in time; measured here one picture at a time with every shadow redrawn, so slower than it plays. pace() keeps watching afterwards */
    if (fxLive && !force && ms > 24) { fxOff(); ms = await cost(); }
    if (composer && ms > 34) { goDirect(); step(0); try { await renderer.compileAsync(scene, camera); } catch (e) { /* on first use */ } for (const k of KEYS) { stand(k); shot(); await rest(); } ms = await cost(); }
    if (!composer && ms > 26) size(Math.max(0.6, Math.min(pr, pr * Math.sqrt(22 / ms))));
    canvas.dataset.look = `${composer ? (fxLive ? 'rich' : 'full') : 'direct'} ${fx ? msRich.toFixed(1) + '/' : ''}${ms.toFixed(1)}ms pr${pr.toFixed(2)}`;
    stand(KEYS[0]); t = 0; warming = false; renderer.shadowMap.needsUpdate = true;
  })();
  last = performance.now();
  step(0); draw();
  if (reduced) new ResizeObserver(() => { step(0); draw(); }).observe(canvas);
  else requestAnimationFrame(loop);

  return {
    /* walk on to frame i (1 to 4); resolves on arrival. instant: cut straight there (reduced motion) */
    go(i, instant = reduced) {
      return new Promise(res => {
        if (i <= stage || move) return res();
        const from = stage, b = KEYS[i];
        if (instant) { Object.assign(cur, { p: b.p.clone(), yaw: b.yaw, pitch: b.pitch, hour: b.hour, z: b.z, f: b.f, a: b.a }); stage = i; holdT = 0; step(0); draw(); return res(); }
        const pts = [cur.p.clone(), ...PATHS[i].via, b.p.clone()];
        const startZ = cur.z; KEYS[from] = Object.assign({}, KEYS[from], { z: startZ - Math.min(holdT, 25) * 1.2 });
        move = { from, to: i, el: 0, T: PATHS[i].T, walk: PATHS[i].walk, curve: new THREE.CatmullRomCurve3(pts, false, 'centripetal'), res };
      });
    },
    /* look up into the morning sky; resolves once only sky is in view */
    rise() { return new Promise(res => { if (reduced) return res(); rise = { el: 0, T: 2.8, res, done: false }; }); },
    stop() { alive = false; ro.disconnect(); removeEventListener('pointermove', onMove); envs.forEach(e => e.dispose()); if (ao) { ao.dispose(); dof.dispose(); } if (composer) composer.dispose(); renderer.dispose(); }
  };

  /* ---------------- helpers ---------------- */
  /* join a group's still meshes, one per material; lights, lines and instanced meshes stay as they are */
  function bake(group) {
    group.updateMatrixWorld(true);
    const inv = group.matrixWorld.clone().invert(), sets = new Map();
    group.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material) || !o.visible) return;
      const at = Object.keys(o.geometry.attributes).sort().join();
      const key = [o.material.uuid, o.castShadow, o.receiveShadow, o.renderOrder, at].join('|');
      if (!sets.has(key)) sets.set(key, []); sets.get(key).push(o);
    });
    sets.forEach(list => {
      if (list.length < 2) return;
      const geos = list.map(o => { const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)); return g; });
      const g = mergeGeometries(geos); if (!g) return;
      const f = list[0], m = new THREE.Mesh(g, f.material); m.castShadow = f.castShadow; m.receiveShadow = f.receiveShadow; m.renderOrder = f.renderOrder;
      list.forEach(o => o.removeFromParent()); group.add(m); geos.forEach(x => x.dispose());
    });
  }
  /* bare stone: grain and relief from the rock photo, on strong devices */
  function rocky(mat) { return fx && TEX.ground_rock_diff ? fx.relief(mat, { photo: TEX.ground_rock_diff, tile: 6, depth: 0.25, far: 90, rim: 0.12, paint: true }) : mat; }
  /* tree crowns: leaf clusters from the grass photo, laid on from three sides, and shade gathering underneath */
  function leafy(mat, tile) {
    const tex = TEX.ground_grass_diff; if (!tex) return mat;
    mat.onBeforeCompile = sh => {
      sh.uniforms.tLeaf = { value: tex };
      sh.vertexShader = 'varying vec3 vLeafP, vLeafN;\nvarying float vLeafY;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        { mat4 lm = modelMatrix * instanceMatrix; vLeafP = (lm * vec4(position, 1.0)).xyz; vLeafN = normalize(mat3(lm) * normal); vLeafY = position.y; }`);
      sh.fragmentShader = 'uniform sampler2D tLeaf;\nvarying vec3 vLeafP, vLeafN;\nvarying float vLeafY;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        {
          vec3 w = pow(abs(normalize(vLeafN)), vec3(3.0)); w /= w.x + w.y + w.z; vec3 q = vLeafP / ${tile.toFixed(1)};
          vec3 l = texture2D(tLeaf, q.zy).rgb * w.x + texture2D(tLeaf, q.xz).rgb * w.y + texture2D(tLeaf, q.xy).rgb * w.z;
          float k = dot(l, vec3(0.3, 0.59, 0.11)) / max(0.02, dot(texture2D(tLeaf, q.xz, 12.0).rgb, vec3(0.3, 0.59, 0.11)));
          diffuseColor.rgb *= clamp(mix(1.0, k, mix(0.8, 0.25, smoothstep(40.0, 220.0, length(vViewPosition)))), 0.4, 1.6) * mix(0.5, 1.12, smoothstep(-0.7, 0.8, vLeafY));
        }`);
    };
    mat.customProgramCacheKey = () => 'leafy' + tile;
    if (fx) fx.relief(mat, { through: 0.45 });
    return mat;
  }
  function sailMesh(wTop, wBot, h, belly) {
    const nx = 10, ny = 8, pos = [], idx = [];
    const uv = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const v = j / ny, u = i / nx, w = wBot + (wTop - wBot) * v; pos.push((u - 0.5) * w, v * h, -Math.sin(Math.PI * u) * Math.sin(Math.PI * (0.12 + v * 0.76)) * belly); uv.push((u - 0.5) * w / 1.2, v * h / 1.2); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; idx.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, sailMat); m.castShadow = true; return m;
  }
  function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function makeWood() {
    return canvasTex(256, 256, x => {
      x.fillStyle = '#8b6a4c'; x.fillRect(0, 0, 256, 256); const R = mulberry(5);
      for (let y = 0; y < 256; y += 16) {
        x.fillStyle = `hsl(28, 38%, ${40 + R() * 16}%)`; x.fillRect(0, y, 256, 15);
        for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(40,25,15,${0.05 + R() * 0.08})`; x.fillRect(R() * 256, y + R() * 15, 30 + R() * 80, 1); }
        x.fillStyle = 'rgba(30,18,10,.5)'; x.fillRect(0, y + 15, 256, 1); x.fillRect((R() * 256) | 0, y, 1, 15);
      }
    });
  }
  function radial() { return canvasTex(128, 128, x => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,225,170,.55)'); g.addColorStop(0.55, 'rgba(255,190,120,.12)'); g.addColorStop(1, 'rgba(255,170,100,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }); }
  function cloudTexture() {
    return canvasTex(256, 128, x => { const R = mulberry(7); for (let i = 0; i < 26; i++) { const cx = 40 + R() * 176, cy = 60 + (R() - 0.5) * 34, r = 18 + R() * 30, g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); } });
  }
}

/* boxes and planes get texture coordinates in metres, so a plank is the same size on every surface */
function worldUV(geo, tile) {
  if (geo.userData.worldUV) return; geo.userData.worldUV = true;
  const P = geo.parameters || {}, uv = geo.attributes.uv; if (!uv) return;
  if (geo.type === 'BoxGeometry') {
    const dims = [[P.depth, P.height], [P.depth, P.height], [P.width, P.depth], [P.width, P.depth], [P.width, P.height], [P.width, P.height]];
    const per = uv.count / 6;
    for (let i = 0; i < uv.count; i++) { const [a, b] = dims[Math.floor(i / per)]; uv.setXY(i, uv.getX(i) * a / tile, uv.getY(i) * b / tile); }
  } else if (geo.type === 'PlaneGeometry') {
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * P.width / tile, uv.getY(i) * P.height / tile);
  } else if (geo.type === 'CylinderGeometry' && tile) {
    const c = Math.PI * (P.radiusTop + P.radiusBottom);
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * c / tile, uv.getY(i) * P.height / tile);
  }
  uv.needsUpdate = true;
}
/* the CC0 texture set; whatever has not arrived within a few seconds is left out */
async function loadTextures(renderer, lite) {
  const names = ['deck_diff', 'deck_nor', 'deck_arm', 'planks_diff', 'planks_nor', 'planks_arm', 'table_diff', 'table_nor', 'table_arm', 'linen_diff', 'linen_nor', 'stone_diff', 'stone_nor', 'water_nor', 'ground_grass_diff', 'ground_sand_diff', 'ground_rock_diff'].filter(n => !lite || n.endsWith('_diff') || n === 'water_nor');
  const out = {}, loader = new THREE.TextureLoader(), an = Math.min(lite ? 2 : 8, renderer.capabilities.getMaxAnisotropy());
  const all = Promise.all(names.map(n => loader.loadAsync(new URL(`${lite ? 'tex-low' : 'tex'}/${n}.jpg`, import.meta.url).href).then(t => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = an; if (n.endsWith('_diff')) t.colorSpace = THREE.SRGBColorSpace; out[n] = t;
  }).catch(() => {})));
  await Promise.race([all, new Promise(r => setTimeout(r, 9000))]);
  return out;
}

/* a round but uneven blob for tree crowns, with soft normals */
function lumpy(detail) {
  const g = new THREE.IcosahedronGeometry(1, detail), a = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3();
  for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).normalize(); n.setXYZ(i, v.x, v.y, v.z); const k = 1 + 0.16 * Math.sin(v.x * 5.1 + v.y * 3.3) * Math.cos(v.z * 4.7 - v.y * 2.1); a.setXYZ(i, v.x * k, v.y * k, v.z * k); }
  return g;
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
