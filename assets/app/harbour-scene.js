/* Dermaga Harapan: the hero's 3D render. A wooden galleon moored at a timber pier at dusk, the sun
   going down behind three mountain ranges, the sea moving, and lamps on the rails, the yards and the
   pier. Everything is built in code (no model files). The poster under it stays when WebGL, the CDN
   or the module fails; under reduced motion it draws one still frame. */
import * as THREE from 'three';

const canvas = document.querySelector('[data-harbour]');
const host = canvas && canvas.closest('.hero');


async function boot() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || canvas.hasAttribute('data-still');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  /* drawn straight to the screen, with no effect passes: the lamps carry their own glow (see dots) */
  const touch = matchMedia('(pointer: coarse)').matches || matchMedia('(max-width: 1023px)').matches;
  let dpr = Math.min(devicePixelRatio || 1, touch ? 1.25 : 1.5);
  renderer.setPixelRatio(dpr);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.78;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const W = buildHarbour({ reduced });
  const scene = W.scene;
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 2400);
  /* arriving from the end of the voyage: carry on from the closing scene's clock, so the frame matches */
  let loopT = null;
  try { const v = sessionStorage.getItem('dh_loop_t'); if (v !== null) { loopT = Number(v) || null; sessionStorage.removeItem('dh_loop_t'); } } catch (e) { /* private mode */ }

  /* ---------------- framing ---------------- */
  const look = new THREE.Vector3(), camBase = new THREE.Vector3();
  function frame() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false); W.setHeight(h * dpr);
    const f = heroFrame(camera, w, h, canvas.dataset.cam);
    camBase.copy(f.base); look.copy(f.look);
    camera.position.copy(camBase); camera.lookAt(look);
  }
  frame();
  const draw = () => renderer.render(scene, camera);
  new ResizeObserver(() => { frame(); draw(); }).observe(canvas);

  /* ---------------- motion ---------------- */
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  if (!reduced) host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); ptr.tx = (e.clientX - r.left) / r.width - 0.5; ptr.ty = (e.clientY - r.top) / r.height - 0.5; });
  let running = !reduced, inView = true, t0 = performance.now(), tAcc = loopT !== null ? loopT : 0, last = t0;

  const btn = host.querySelector('[data-harbour-toggle]');
  const setBtn = () => { if (!btn) return; btn.setAttribute('aria-pressed', String(!running)); btn.querySelector('[data-label]').textContent = running ? (document.documentElement.lang === 'en' ? 'Pause' : 'Jeda') : (document.documentElement.lang === 'en' ? 'Play' : 'Putar'); };
  if (btn) { if (reduced) btn.hidden = true; btn.addEventListener('click', () => { running = !running; setBtn(); if (running) loop(); }); setBtn(); document.addEventListener('dh:lang', setBtn); }
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView && running) loop(); }).observe(host);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && running) loop(); });

  function step(t) {
    W.step(t);
    ptr.x += (ptr.tx - ptr.x) * 0.03; ptr.y += (ptr.ty - ptr.y) * 0.03;
    camera.position.set(camBase.x + ptr.x * 1.6 + Math.sin(t * 0.08) * 0.6, camBase.y - ptr.y * 0.6, camBase.z);
    camera.lookAt(look);
  }
  function loop() {
    if (loop.on) return; loop.on = true;
    const tick = now => {
      if (!running || !inView || document.hidden) { loop.on = false; return; }
      requestAnimationFrame(tick);
      if (now < hold) { last = now; n = 0; return; }            /* the page is being swiped: the picture waits, the scroll gets the whole device */
      if (touch && now - last < 30) return;                     /* 30 pictures a second are plenty for a slow swell */
      const d = now - last; last = now;
      tAcc += Math.min(0.05, d / 1000);
      step(tAcc); draw();
      /* a device that cannot keep up gets a coarser picture, and at last a still one */
      if (n++ === 0) { since = now; return; }
      if (n > 40) { const avg = (now - since) / (n - 1); n = 0; if (avg > 45) { if (++slow < 3) { dpr *= 0.75; frame(); draw(); } else { running = false; setBtn(); } } }
    };
    last = performance.now(); n = 0; requestAnimationFrame(tick);
  }
  let hold = 0, n = 0, since = 0, slow = 0;
  if (!reduced) addEventListener('scroll', () => { hold = performance.now() + 160; }, { passive: true });
  step(loopT !== null ? loopT : HERO_T0); draw();
  host.classList.add('harbour--ready');
  document.documentElement.dataset.harbour = 'ready';
  if (running) loop();
}

/* the harbour world, shared with the closing scene on the results page (finale-scene.js) */
export function buildHarbour({ reduced = false, allLit = false } = {}) {
  const scene = new THREE.Scene();
  const HAZE = new THREE.Color('#8a5a4a');
  scene.fog = new THREE.FogExp2(HAZE, 0.0021);
  const SUN = new THREE.Vector3(0.17, 0.043, -1).normalize();
  const rnd = mulberry(7);

  /* ---------------- shared GLSL: the sky ---------------- */
  const SKY_GLSL = `
    uniform vec3 uSun;
    vec3 skyCol(vec3 d){
      float e = clamp(d.y, -0.2, 1.0);
      float s = max(dot(normalize(d), uSun), 0.0);
      float az = max(dot(normalize(vec2(d.x, d.z)), normalize(vec2(uSun.x, uSun.z))), 0.0);
      vec3 zen = vec3(0.028, 0.055, 0.12);
      vec3 mid = vec3(0.40, 0.20, 0.16);
      vec3 hzFar = vec3(0.62, 0.32, 0.24);
      vec3 hzSun = vec3(1.0, 0.56, 0.24);
      vec3 hz = mix(hzFar, hzSun, pow(az, 6.0));
      vec3 c = mix(hz, mid, smoothstep(0.0, 0.07, e));
      c = mix(c, zen, smoothstep(0.03, 0.21, e));
      c += vec3(1.0, 0.5, 0.2) * pow(s, 22.0) * 0.5 * (1.0 - smoothstep(0.02, 0.28, e));
      c += vec3(1.0, 0.68, 0.38) * pow(s, 140.0) * 0.6;
      c += vec3(1.3, 1.0, 0.7) * smoothstep(0.99955, 0.9998, s) * 1.6;
      c += vec3(1.0, 0.74, 0.44) * (pow(s, 1100.0) * 1.5 + pow(s, 320.0) * 0.35);   /* the sun's own glow */
      c = mix(c, c * vec3(0.45, 0.55, 0.85), smoothstep(-0.25, 0.6, -d.x) * smoothstep(0.0, 0.2, e) * 0.85);
      return c;
    }`;

  /* ---------------- sky dome ---------------- */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uSun: { value: SUN } },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: SKY_GLSL + `varying vec3 vD; void main(){ gl_FragColor = vec4(skyCol(normalize(vD)), 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`
  }));
  sky.renderOrder = -10; scene.add(sky);

  /* ---------------- mountains: three ranges plus a near headland ---------------- */
  const ranges = [
    { z: -760, h: 70, base: '#6f5358', rim: 0.35, seed: 3, amp: 0.55, x0: -1400, x1: 1400, sunDip: 0.3 },
    { z: -520, h: 92, base: '#4a3f48', rim: 0.7, seed: 11, amp: 0.8, x0: -1100, x1: 1100, sunDip: 0.4 },
    { z: -330, h: 70, base: '#263040', rim: 0.45, seed: 23, amp: 1.0, x0: -900, x1: 900, sunDip: 0.75 },
    { z: -150, h: 48, base: '#141d29', rim: 0.25, seed: 41, amp: 1.0, x0: -420, x1: -10, sunDip: 0 }
  ];
  const sunX = z => SUN.x / -SUN.z * -z;
  for (const r of ranges) scene.add(ridge(r));

  function ridge(r) {
    const n = 220, pos = [], hv = [], idx = [];
    const R = mulberry(r.seed);
    const oct = Array.from({ length: 5 }, (_, i) => ({ f: (0.0025 * Math.pow(2.1, i)), p: R() * 100, a: Math.pow(0.5, i) }));
    for (let i = 0; i <= n; i++) {
      const x = r.x0 + (r.x1 - r.x0) * i / n;
      let y = 0; oct.forEach(o => y += Math.sin(x * o.f + o.p) * o.a + Math.sin(x * o.f * 1.7 + o.p * 2.3) * o.a * 0.5);
      y = r.h * (0.55 + 0.45 * y * r.amp);
      if (r.sunDip) { const d = (x - sunX(r.z)) / (Math.abs(r.z) * 0.22); y *= 1 - r.sunDip * Math.exp(-d * d); }
      if (r.z === -150) y *= Math.min(1, Math.max(0, (-x - 10) / 60)) * (1 + 0.6 * Math.max(0, (-x - 120) / 260));
      pos.push(x, -2, r.z, x, Math.max(r.z === -150 ? -1 : 2, y), r.z + (R() - 0.5) * 6); hv.push(0, 1, 1, 1);
    }
    for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aH', new THREE.Float32BufferAttribute(hv.filter((_, k) => k % 2 === 0), 1));
    g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      fog: false, uniforms: { uSun: { value: SUN }, uBase: { value: new THREE.Color(r.base) }, uRim: { value: r.rim }, uHaze: { value: HAZE }, uZ: { value: r.z } },
      vertexShader: `attribute float aH; varying float vH; varying vec3 vW; void main(){ vH = aH; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform vec3 uSun; uniform vec3 uBase; uniform float uRim; uniform vec3 uHaze; varying float vH; varying vec3 vW;
        void main(){
          vec3 d = normalize(vW - cameraPosition);
          float az = max(dot(normalize(d.xz), normalize(uSun.xz)), 0.0);
          vec3 c = uBase * (0.78 + 0.32 * vH);
          c = mix(c, uHaze * 0.9, (1.0 - vH) * 0.35);
          c += vec3(1.0, 0.55, 0.25) * pow(az, 40.0) * uRim * 0.55 * vH;
          float sg = max(dot(d, uSun), 0.0); c += vec3(1.0, 0.66, 0.36) * (pow(sg, 1100.0) * 0.8 + pow(sg, 320.0) * 0.18);   /* and its spill over the ridge */
          gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
        }`
    });
    return new THREE.Mesh(g, m);
  }

  /* ---------------- the sea ---------------- */
  const lampWorld = [];          // filled as lamps are placed; the sea glints under them
  const SHIP = { x0: -4, x1: 24, z: -9, half: 3.7 };
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3600, 3600, 1, 1), new THREE.ShaderMaterial({
    fog: false,
    uniforms: { uSun: { value: SUN }, uT: { value: 0 }, uLamps: { value: Array.from({ length: 24 }, () => new THREE.Vector3(0, -99, 0)) }, uHaze: { value: HAZE },
      uShip: { value: new THREE.Vector4(SHIP.x0, SHIP.x1, SHIP.z + SHIP.half, 4.2) } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: SKY_GLSL + `
      uniform float uT; uniform vec3 uLamps[24]; uniform vec3 uHaze; uniform vec4 uShip; varying vec3 vW;
      vec2 wave(vec2 p, vec2 dir, float f, float a, float sp){ float ph = dot(p, dir) * f + uT * sp; return dir * cos(ph) * a * f; }
      void main(){
        vec3 V = normalize(cameraPosition - vW);
        float dist = length(cameraPosition - vW);
        float fade = clamp(1.0 - dist / 520.0, 0.0, 1.0);
        vec2 p = vW.xz, g = vec2(0.0);
        g += wave(p, normalize(vec2(0.3, 1.0)), 0.21, 0.30, 0.9);
        g += wave(p, normalize(vec2(-0.7, 0.6)), 0.37, 0.16, 1.3);
        g += wave(p, normalize(vec2(0.9, 0.2)), 0.83, 0.07 * fade, 1.9);
        g += wave(p, normalize(vec2(-0.2, -1.0)), 1.71, 0.035 * fade * fade, 2.6);
        g += wave(p, normalize(vec2(0.6, -0.8)), 3.3, 0.016 * fade * fade, 3.4);
        vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 refl = skyCol(R);
        float az = max(dot(normalize(R.xz), normalize(uSun.xz)), 0.0);
        float mtn = 1.0 - smoothstep(0.035, 0.11, R.y);
        refl = mix(refl, mix(vec3(0.10, 0.12, 0.17), vec3(0.85, 0.48, 0.25), pow(az, 300.0)), mtn * 0.85);
        /* the hull's mirror image: the reflected ray meets the ship's near side under its rail */
        if (vW.z > uShip.z) {
          float t = (vW.z - uShip.z) / max(-R.z, 0.001);
          float hy = R.y * t;
          float xs = vW.x + R.x * t;
          float inside = smoothstep(uShip.x - 2.5, uShip.x + 2.5, xs) * (1.0 - smoothstep(uShip.y - 5.0, uShip.y + 3.0, xs)) * (1.0 - smoothstep(6.0, 26.0, vW.z - uShip.z));
          float k = inside * (1.0 - smoothstep(uShip.w * 0.7, uShip.w, hy)) * step(0.0, -R.z);
          refl = mix(refl, vec3(0.06, 0.045, 0.04), k * 0.9);
        }
        float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 deep = vec3(0.035, 0.06, 0.085);
        vec3 c = mix(deep, refl, clamp(fres * 1.25, 0.0, 1.0));
        float sp = pow(max(dot(R, uSun), 0.0), 1200.0) * 6.0 + pow(max(dot(R, uSun), 0.0), 90.0) * 0.26;
        c += vec3(1.0, 0.7, 0.38) * sp;
        for (int i = 0; i < 24; i++) {
          if (uLamps[i].y < -50.0) break;
          vec3 L = uLamps[i] - vW; float k = dot(R, L), d2 = dot(L, L);
          if (k < 0.0 || k * k < 0.965 * d2) continue;
          float dl = sqrt(d2);
          c += vec3(1.0, 0.62, 0.26) * pow(k / dl, 320.0) * 1.4 / (1.0 + dl * 0.12);
        }
        c *= mix(0.55, 1.0, smoothstep(-110.0, -12.0, vW.x));
        float fogF = 1.0 - exp(-pow(dist * 0.0021, 2.0));
        c = mix(c, uHaze * 0.85, fogF * 0.7);
        gl_FragColor = vec4(c, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
      }`
  }));
  sea.rotation.x = -Math.PI / 2; scene.add(sea);

  /* ---------------- materials ---------------- */
  const woodTex = makeWood();
  const hullMat = new THREE.MeshStandardMaterial({ color: '#5a3a24', map: woodTex, roughness: 0.78, metalness: 0.0 });
  const darkWood = new THREE.MeshStandardMaterial({ color: '#2a1b12', roughness: 0.9 });
  const trimMat = new THREE.MeshStandardMaterial({ color: '#b07b3a', roughness: 0.6, metalness: 0.25 });
  const deckMat = new THREE.MeshStandardMaterial({ color: '#8a6a48', map: woodTex, roughness: 0.85 });
  const spar = new THREE.MeshStandardMaterial({ color: '#3b2717', roughness: 0.8 });
  const sailTex = makeCanvas();
  const sailMat = new THREE.MeshLambertMaterial({ color: '#e6d8bd', map: sailTex, emissive: new THREE.Color('#c4713e'), emissiveMap: sailTex, emissiveIntensity: 0.2, side: THREE.DoubleSide });
  const ropeMat = new THREE.LineBasicMaterial({ color: '#1c130d', transparent: true, opacity: 0.85 });
  const windowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.35, 0.5) });

  const bulbs = [];
  /* ---------------- the galleon ---------------- */
  const ship = new THREE.Group(); scene.add(ship);
  const L = SHIP.x1 - SHIP.x0, B = SHIP.half * 2, KEEL = -2.4;
  const halfW = u => { const f = u < 0.6 ? 1 - Math.pow((0.6 - u) / 0.6, 2.4) * 0.34 : 1 - Math.pow((u - 0.6) / 0.4, 1.8); return B / 2 * Math.max(0.03, f); };
  const deckY = u => 2.5 + 1.1 * smooth(0.22, 0.0, u) + 0.9 * smooth(0.82, 1.0, u);
  const keelY = u => KEEL * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, Math.max(0, u * 1.05))));
  const sideX = t => Math.pow(Math.sin(t * Math.PI / 2), 0.62) * (1 - 0.12 * Math.pow(t, 3));
  const hullPt = (u, t, s) => new THREE.Vector3(SHIP.x0 + u * L, keelY(u) + (deckY(u) - keelY(u)) * t, SHIP.z + s * halfW(u) * sideX(t));
  {
    const NU = 48, NT = 16, pos = [], uv = [], idx = [];
    for (const s of [1, -1]) {
      const base = pos.length / 3;
      for (let i = 0; i <= NU; i++) for (let j = 0; j <= NT; j++) {
        const p = hullPt(i / NU, j / NT, s); pos.push(p.x, p.y, p.z); uv.push(i / NU * 6, j / NT * 1.2);
      }
      for (let i = 0; i < NU; i++) for (let j = 0; j < NT; j++) {
        const a = base + i * (NT + 1) + j, b = a + NT + 1;
        if (s > 0) idx.push(a, b, a + 1, a + 1, b, b + 1); else idx.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx); g.computeVertexNormals();
    ship.add(new THREE.Mesh(g, hullMat));
    /* transom */
    const tr = [], tri = []; const c = hullPt(0, 0.6, 0); tr.push(c.x, c.y, c.z);
    for (let j = 0; j <= NT; j++) { const p = hullPt(0, j / NT, 1); tr.push(p.x, p.y, p.z); }
    for (let j = NT; j >= 0; j--) { const p = hullPt(0, j / NT, -1); tr.push(p.x, p.y, p.z); }
    for (let k = 1; k < (NT + 1) * 2; k++) tri.push(0, k + 1, k);
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tr, 3)); tg.setIndex(tri); tg.computeVertexNormals();
    ship.add(new THREE.Mesh(tg, darkWood));
    /* deck */
    const dp = [], di = [];
    for (let i = 0; i <= NU; i++) { const a = hullPt(i / NU, 0.985, 1), b = hullPt(i / NU, 0.985, -1); dp.push(a.x, a.y - 0.25, a.z, b.x, b.y - 0.25, b.z); }
    for (let i = 0; i < NU; i++) { const a = i * 2; di.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); dg.setIndex(di); dg.computeVertexNormals();
    ship.add(new THREE.Mesh(dg, deckMat));
    /* wales and the rail: gilt bands along the near and far sides */
    for (const [t, r, m] of [[0.58, 0.07, trimMat], [0.8, 0.06, trimMat], [1.0, 0.09, darkWood]]) for (const s of [1, -1]) {
      const pts = []; for (let i = 0; i <= 40; i++) pts.push(hullPt(i / 40 * 0.98 + 0.005, t, s * 1.01));
      ship.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, r, 6), m));
    }
  }
  /* castles: the raised stern house with lit windows and a small forecastle */
  {
    const u0 = 0.0, u1 = 0.2, y0 = deckY(0.1) - 0.2, h = 2.3;
    const w = halfW(0.1) * 1.7;
    const box = new THREE.Mesh(new THREE.BoxGeometry((u1 - u0) * L, h, w), hullMat);
    box.position.set(SHIP.x0 + (u0 + u1) / 2 * L, y0 + h / 2, SHIP.z); ship.add(box);
    const roof = new THREE.Mesh(new THREE.BoxGeometry((u1 - u0) * L + 0.4, 0.18, w + 0.4), darkWood);
    roof.position.set(box.position.x, y0 + h + 0.09, SHIP.z); ship.add(roof);
    for (let i = 0; i < 4; i++) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.7), windowMat);
      win.position.set(SHIP.x0 + 0.8 + i * 1.25, y0 + 1.15, SHIP.z + w / 2 + 0.02); ship.add(win);
      lampWorld.push(win.position.clone());
    }
    for (let i = 0; i < 3; i++) {
      const win = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.75), windowMat);
      win.rotation.y = -Math.PI / 2; win.position.set(SHIP.x0 - 0.02, y0 + 1.1, SHIP.z - 1.2 + i * 1.2); ship.add(win);
    }
    const fu = 0.86, fh = 1.3, fw = halfW(fu) * 1.8;
    const fc = new THREE.Mesh(new THREE.BoxGeometry(0.14 * L, fh, fw), hullMat);
    fc.position.set(SHIP.x0 + fu * L, deckY(fu) - 0.15 + fh / 2, SHIP.z); ship.add(fc);
  }
  /* gun ports along the near side, some lit from inside */
  for (let i = 0; i < 11; i++) {
    const u = 0.2 + i * 0.055; const p = hullPt(u, 0.7, 1.02);
    const lit = i % 3 !== 1;
    const port = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.42), lit ? windowMat : darkWood);
    port.position.copy(p); port.lookAt(p.x, p.y, p.z + 5); ship.add(port);
    if (lit) lampWorld.push(p.clone());
  }
  /* bowsprit */
  const bowTip = new THREE.Vector3(SHIP.x1 + 8.5, deckY(1) + 4.2, SHIP.z);
  {
    const a = new THREE.Vector3(SHIP.x1 - 2, deckY(0.95) + 0.4, SHIP.z);
    ship.add(cyl(a, bowTip, 0.22, 0.1, spar));
  }
  /* masts, yards, sails */
  const masts = [{ u: 0.76, h: 19, yards: [10.5, 8, 5.6] }, { u: 0.5, h: 22.5, yards: [12, 9.2, 6.4] }, { u: 0.25, h: 15.5, yards: null }];
  const tops = [];
  const sailMeshes = [];
  masts.forEach((m, mi) => {
    const x = SHIP.x0 + m.u * L, y0 = deckY(m.u) - 0.3;
    const top = new THREE.Vector3(x, y0 + m.h, SHIP.z);
    ship.add(cyl(new THREE.Vector3(x, y0, SHIP.z), top, 0.3, 0.12, spar));
    tops.push(top);
    /* fighting top */
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.8, 0.25, 12), darkWood); plat.position.set(x, y0 + m.h * 0.55, SHIP.z); ship.add(plat);
    if (m.yards) {
      const brace = mi === 0 ? 0.62 : 0.5;
      const ys = [0.3, 0.6, 0.84].map(f => y0 + m.h * f);
      const g = new THREE.Group(); g.position.set(x, 0, SHIP.z); g.rotation.y = brace; ship.add(g);
      ys.forEach((y, k) => {
        const w = m.yards[k];
        g.add(cyl(new THREE.Vector3(0, y, -w / 2), new THREE.Vector3(0, y, w / 2), 0.13, 0.13, spar));
        /* lanterns at the yard ends */
        for (const s of [-1, 1]) { const lp = new THREE.Vector3(0, y - 0.35, s * w / 2 * 0.96); const lm = bulb(lp, 0.16, g); lm.userData.yard = true; }
        if (k === 0) {
          const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, w * 0.82, 10), sailMat);
          roll.rotation.x = Math.PI / 2; roll.position.set(0.12, y - 0.32, 0); g.add(roll);
        } else {
          const below = ys[k - 1] + 0.5, h = y - below;
          const sail = sailMesh(w * 0.86, m.yards[k - 1] * 0.86, h, 1.9 - k * 0.3);
          sail.position.set(0.25, below, 0); g.add(sail); sailMeshes.push(sail);
        }
      });
    } else {
      /* mizzen: a lateen yard and its triangular sail */
      const g = new THREE.Group(); g.position.set(x, 0, SHIP.z); ship.add(g);
      const a = new THREE.Vector3(-5.5, y0 + 3.2, 0.4), b = new THREE.Vector3(4.2, y0 + 13.5, 0.4);
      g.add(cyl(a, b, 0.12, 0.08, spar));
      g.add(lateen(a.clone().add(new THREE.Vector3(0.2, -0.1, 0)), b.clone().add(new THREE.Vector3(-0.3, -0.3, 0)), new THREE.Vector3(0.2, y0 + 2.6, 0.45), 0.9));
      bulb(b.clone().add(new THREE.Vector3(0, -0.3, 0)), 0.15, g);
    }
  });
  /* flags */
  const flags = [];
  for (const [p, w, h, col] of [[tops[1], 3.6, 0.7, '#b4440f'], [tops[0], 2.6, 0.55, '#e7d7b6'], [tops[2], 2.2, 0.5, '#b4440f']]) {
    const g = new THREE.PlaneGeometry(w, h, 24, 6); g.translate(w / 2, 0, 0);
    { /* tapered, with a swallowtail end */
      const a = g.attributes.position;
      for (let k = 0; k < a.count; k++) { const u = a.getX(k) / w, v = a.getY(k) / (h / 2); a.setX(k, a.getX(k) - Math.max(0, u - 0.7) / 0.3 * (1 - Math.abs(v)) * w * 0.2); a.setY(k, a.getY(k) * (1.25 - 0.45 * u)); }
    }
    const f = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: col, side: THREE.DoubleSide, emissive: new THREE.Color(col), emissiveIntensity: 0.2 }));
    f.position.copy(p).add(new THREE.Vector3(0, 0.2, 0)); f.rotation.y = -0.35; ship.add(f);
    flags.push({ f, w, base: g.attributes.position.array.slice() });
  }
  /* rigging: shrouds to the rails and stays between the tops */
  {
    const seg = [];
    tops.forEach((t, i) => {
      const u = masts[i].u;
      for (let k = -3; k <= 3; k++) for (const s of [1, -1]) {
        const p = hullPt(u + k * 0.012, 1, s * 1.02);
        seg.push(t.x, t.y * 0.56 + p.y * 0.44, t.z, p.x, p.y, p.z);
      }
      seg.push(t.x, t.y, t.z, (tops[i + 1] || hullPt(0.02, 1, 0)).x, (tops[i + 1] || hullPt(0.02, 1.4, 0)).y, SHIP.z);
    });
    seg.push(tops[0].x, tops[0].y, SHIP.z, bowTip.x, bowTip.y, bowTip.z);
    seg.push(tops[0].x, tops[0].y * 0.62, SHIP.z, bowTip.x - 1, bowTip.y - 0.4, bowTip.z);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(seg, 3));
    ship.add(new THREE.LineSegments(g, ropeMat));
  }

  /* ---------------- lamps: string lights, rail lights, lanterns ---------------- */
  function bulb(p, r, parent) {
    const m = new THREE.Object3D(); m.userData.r = r;   /* a place and a brightness; dots() draws them all at once */
    m.position.copy(p); (parent || ship).add(m);
    m.userData.ph = rnd() * 6.28; m.userData.amp = 0.12 + rnd() * 0.18; m.userData.on = 1; m.userData.tgt = 1; bulbs.push(m);
    return m;
  }
  const festoon = [bowTip, tops[0], tops[1], tops[2], hullPt(0.0, 1.0, 0).add(new THREE.Vector3(0, 3.2, 0))];
  for (let i = 0; i < festoon.length - 1; i++) {
    const a = festoon[i], b = festoon[i + 1], n = Math.max(6, Math.round(a.distanceTo(b) / 0.85));
    const pts = [];
    for (let k = 0; k <= n; k++) { const t = k / n; const p = a.clone().lerp(b, t); p.y -= Math.sin(Math.PI * t) * a.distanceTo(b) * 0.09; pts.push(p); if (k > 0 && k < n) bulb(p, 0.085); }
    ship.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), ropeMat));
  }
  const strung = bulbs.slice();   /* the festoon: these follow the student's lamps */
  for (let i = 0; i <= 26; i++) { const p = hullPt(0.04 + i * 0.035, 1.0, 1.03); p.y += 0.28; bulb(p, 0.075); }
  /* three stern lanterns */
  for (let i = -1; i <= 1; i++) {
    const p = new THREE.Vector3(SHIP.x0 - 0.5, deckY(0.1) + 2.9, SHIP.z + i * 1.6);
    const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 0.7, 8), windowMat); cage.position.copy(p); ship.add(cage);
    bulb(p.clone().add(new THREE.Vector3(0, 0.05, 0)), 0.2); lampWorld.push(p.clone());
  }

  /* ---------------- the pier ---------------- */
  const pier = new THREE.Group(); scene.add(pier);
  const P0 = new THREE.Vector3(19, 0, 44), P1 = new THREE.Vector3(12.5, 0, -3.2);
  const dir = P1.clone().sub(P0); const plen = dir.length(); dir.normalize();
  const side = new THREE.Vector3(-dir.z, 0, dir.x);
  const PW = 4.4, PY = 1.35;
  {
    const n = Math.floor(plen / 0.34);
    const plank = new THREE.InstancedMesh(new THREE.BoxGeometry(0.3, 0.12, PW), deckMat, n);
    const o = new THREE.Object3D(); const col = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const c = P0.clone().addScaledVector(dir, i * 0.34 + 0.17);
      o.position.set(c.x, PY + (rnd() - 0.5) * 0.03, c.z); o.rotation.set((rnd() - 0.5) * 0.02, Math.atan2(-dir.z, dir.x), (rnd() - 0.5) * 0.02);
      o.updateMatrix(); plank.setMatrixAt(i, o.matrix);
      col.setHSL(0.07 + rnd() * 0.02, 0.35, 0.3 + rnd() * 0.12); plank.setColorAt(i, col);
    }
    pier.add(plank);
    const piles = [];
    for (let d = 0; d <= plen; d += 2.7) for (const s of [-1, 1]) piles.push(P0.clone().addScaledVector(dir, d).addScaledVector(side, s * (PW / 2 + 0.05)));
    const pm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.24, 5.4, 8), darkWood, piles.length);
    piles.forEach((p, i) => { o.position.set(p.x, PY - 1.9 + (i % 2 ? 0.5 : 0.25), p.z); o.rotation.set(0, 0, (rnd() - 0.5) * 0.06); o.updateMatrix(); pm.setMatrixAt(i, o.matrix); });
    pier.add(pm);
    /* stringers under the planks */
    for (const s of [-1, 1]) {
      const a = P0.clone().addScaledVector(side, s * PW / 2).setY(PY - 0.18), b = P1.clone().addScaledVector(side, s * PW / 2).setY(PY - 0.18);
      pier.add(cyl(a, b, 0.14, 0.14, darkWood));
    }
    /* lamp posts on the sea side of the pier, each with a lantern */
    for (let d = 3; d < plen - 1; d += 6.2) {
      const base = P0.clone().addScaledVector(dir, d).addScaledVector(side, -(PW / 2 - 0.25)).setY(PY);
      const topP = base.clone().setY(PY + 3.3);
      pier.add(cyl(base, topP, 0.09, 0.07, darkWood));
      const arm = topP.clone().addScaledVector(side, 0.55);
      pier.add(cyl(topP, arm, 0.05, 0.05, darkWood));
      const lan = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.42, 0.3), windowMat); const cap = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.22, 4), darkWood); cap.rotation.y = Math.PI / 4; lan.position.copy(arm).add(new THREE.Vector3(0, -0.3, 0)); pier.add(lan); cap.position.copy(lan.position).add(new THREE.Vector3(0, 0.31, 0)); pier.add(cap);
      const bl = bulb(lan.position.clone(), 0.17, pier); bl.userData.amp = 0.25;
      lampWorld.push(lan.position.clone());
    }
    /* bollards, mooring lines, crates and barrels at the pier head */
    const head = P1.clone().addScaledVector(dir, -2.2);
    const crates = [[0.9, -1.0, 1.0], [1.7, -0.9, 0.8], [1.2, -0.1, 0.7]];
    crates.forEach(([a, s, k], i) => { const c = new THREE.Mesh(new THREE.BoxGeometry(k, k, k), hullMat); const p = head.clone().addScaledVector(dir, -a * 2).addScaledVector(side, s); c.position.set(p.x, PY + k / 2 + (i === 2 ? 0.8 : 0.06), p.z); c.rotation.y = 0.3 * i; pier.add(c); });
    for (let i = 0; i < 3; i++) { const p = head.clone().addScaledVector(dir, -6 - i * 0.8).addScaledVector(side, 1.4); const br = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1, 12), darkWood); br.position.set(p.x, PY + 0.56, p.z); pier.add(br); }
    for (const [u, d] of [[0.34, 2], [0.66, 9]]) {
      const bp = P1.clone().addScaledVector(dir, -d).addScaledVector(side, PW / 2 - 0.3).setY(PY + 0.4);
      const hp = hullPt(u, 0.95, 1.05);
      const pts = []; for (let k = 0; k <= 16; k++) { const t = k / 16; const p = bp.clone().lerp(hp, t); p.y -= Math.sin(Math.PI * t) * 0.9; pts.push(p); }
      scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), ropeMat));
    }
    /* a small rowing boat tied off the pier */
    const rb = rowboat(); rb.position.copy(P0.clone().addScaledVector(dir, 12).addScaledVector(side, -(PW / 2 + 1.6)).setY(0.15)); rb.rotation.y = Math.atan2(-dir.z, dir.x) + 0.1; scene.add(rb); rb.userData.bob = true;
    pier.userData.boat = rb;
  }

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight('#ffb98a', '#1a2330', 0.55));
  const sunL = new THREE.DirectionalLight('#ffad6b', 2.4); sunL.position.copy(SUN).multiplyScalar(200); scene.add(sunL);
  const fill = new THREE.DirectionalLight('#7a90b8', 0.55); fill.position.set(-30, 20, 60); scene.add(fill);
  const warm = [];
  for (const p of [tops[1].clone().setY(deckY(0.5) + 2), hullPt(0.12, 1, 1).add(new THREE.Vector3(0, 2.5, 1.5)), P1.clone().addScaledVector(dir, -4).setY(PY + 2.5), P1.clone().addScaledVector(dir, -14).setY(PY + 2.8)]) {
    const l = new THREE.PointLight('#ffae55', 14, 18, 1.6); l.position.copy(p); scene.add(l); warm.push(l);
  }
  sea.material.uniforms.uLamps.value.forEach((v, i) => { if (lampWorld[i]) v.copy(lampWorld[i]); });

  /* ---------------- one draw call instead of many ---------------- */
  merge(ship, new Set([...sailMeshes, ...flags.map(x => x.f)]));
  merge(pier, new Set());
  const dotMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { uH: { value: 800 } },
    vertexShader: `attribute vec3 aCol; attribute float aR; attribute float aCore; uniform float uH; varying vec3 vC; varying float vK;
      void main(){ vC = aCol; vK = aCore; vec4 m = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aR * projectionMatrix[1][1] * uH / -m.z; gl_Position = projectionMatrix * m; m.z += 0.7; vec4 q = projectionMatrix * m; gl_Position.z = q.z / q.w * gl_Position.w; }`,
    fragmentShader: `varying vec3 vC; varying float vK;
      void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard;
        float core = vK * (1.0 - smoothstep(0.17, 0.27, d)), halo = pow(1.0 - d, 2.6) * 0.2;
        gl_FragColor = vec4(vC * (core + halo), core);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const lampDots = [ship, pier].map(root => {
    const list = bulbs.filter(b => { let o = b; while (o && o !== root) o = o.parent; return !!o; });
    const p = dots(list.map(b => b.getWorldPosition(new THREE.Vector3())), list.map(b => b.userData.r * 4.6), 1);
    list.forEach((b, i) => { b.userData.i = i; b.userData.col = p.geometry.attributes.aCol.array; });
    root.add(p); return p;
  });
  scene.add(dots(lampWorld, lampWorld.map(() => 1.5), 0));
  function dots(at, size, core) {
    const g = new THREE.BufferGeometry().setFromPoints(at), k = at.length;
    g.setAttribute('aCol', new THREE.Float32BufferAttribute(Array.from({ length: k }, () => [2.4, 1.35, 0.5]).flat(), 3));
    g.setAttribute('aR', new THREE.Float32BufferAttribute(size, 1));
    g.setAttribute('aCore', new THREE.Float32BufferAttribute(new Array(k).fill(core), 1));
    const p = new THREE.Points(g, dotMat); p.frustumCulled = false; p.renderOrder = 5; return p;
  }
  /* fixed parts that share a material become one mesh */
  function merge(root, skip) {
    root.updateMatrixWorld(true);
    const by = new Map();
    root.traverse(o => { if (o.isMesh && !o.isInstancedMesh && !skip.has(o) && o.geometry.index) (by.get(o.material) || by.set(o.material, []).get(o.material)).push(o); });
    by.forEach((list, mat) => {
      if (list.length < 2) return;
      const P = [], N = [], U = [], I = [], v = new THREE.Vector3(), nm = new THREE.Matrix3(); let base = 0;
      list.forEach(o => {
        const a = o.geometry.attributes, c = a.position.count; nm.getNormalMatrix(o.matrixWorld);
        for (let i = 0; i < c; i++) {
          v.fromBufferAttribute(a.position, i).applyMatrix4(o.matrixWorld); P.push(v.x, v.y, v.z);
          v.fromBufferAttribute(a.normal, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z);
          if (a.uv) U.push(a.uv.getX(i), a.uv.getY(i)); else U.push(0, 0);
        }
        const ix = o.geometry.index; for (let i = 0; i < ix.count; i++) I.push(ix.getX(i) + base);
        base += c; o.parent.remove(o); o.geometry.dispose();
      });
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I);
      root.add(new THREE.Mesh(g, mat));
    });
  }

  /* the student's lamps: one string-light run per answered question, all of them once finished */
  (function lamps() {
    if (allLit) return;            /* the closing scene: every lamp already burns, and the home page's count is left alone */
    const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
    const res = get('dh_result'), run = get('dh_run');
    const total = 30;
    const lit = res ? total : run && run.answers ? Object.keys(run.answers).length : 0;
    const seen = Math.min(lit, Number(get('dh_lit_seen')) || 0);
    const per = strung.length / total;
    const upto = n => Math.round(n * per);
    strung.forEach((b, i) => { const on = i < upto(seen) ? 1 : 0; b.userData.on = on; b.userData.tgt = on; });
    try { localStorage.setItem('dh_lit_seen', JSON.stringify(lit)); } catch {}
    document.documentElement.dataset.shipLamps = String(lit);
    if (lit <= seen) return;
    const fresh = strung.slice(upto(seen), upto(lit));
    if (reduced) { fresh.forEach(b => { b.userData.on = b.userData.tgt = 1; }); return; }
    const gap = Math.max(25, Math.min(90, 2400 / fresh.length));
    fresh.forEach((b, i) => setTimeout(() => { b.userData.on = 2.6; b.userData.tgt = 1; }, 1400 + i * gap));
  })();

  function step(t) {
    sea.material.uniforms.uT.value = t;
    ship.position.y = Math.sin(t * 0.7) * 0.1;
    ship.rotation.x = Math.sin(t * 0.55) * 0.012;
    ship.rotation.z = Math.sin(t * 0.45 + 1) * 0.008;
    const boat = pier.userData.boat; if (boat) { boat.position.y = 0.15 + Math.sin(t * 1.1 + 2) * 0.08; boat.rotation.z = Math.sin(t * 0.9) * 0.04; }
    bulbs.forEach(b => { const f = 1 + Math.sin(t * (3 + b.userData.ph) + b.userData.ph) * b.userData.amp * 0.35 + Math.sin(t * 11 + b.userData.ph * 3) * b.userData.amp * 0.15; const u = b.userData; u.on += (u.tgt - u.on) * 0.06; const g = 0.07 + 0.93 * Math.max(0, u.on); const c = u.col, k = u.i * 3; c[k] = 3.2 * f * g; c[k + 1] = 1.9 * f * g * (0.75 + 0.25 * Math.min(1, u.on)); c[k + 2] = 0.75 * f * g; });
    lampDots.forEach(p => { p.geometry.attributes.aCol.needsUpdate = true; });
    warm.forEach((l, i) => l.intensity = 14 * (1 + Math.sin(t * 2.3 + i) * 0.06));
    flags.forEach(({ f, w, base }, i) => {
      const a = f.geometry.attributes.position;
      for (let k = 0; k < a.count; k++) { const x = base[k * 3], u = x / w; a.array[k * 3 + 2] = Math.sin(x * 2.6 - t * 4 - i) * 0.34 * u; a.array[k * 3 + 1] = base[k * 3 + 1] + Math.sin(x * 2.1 - t * 3.4 - i) * 0.13 * u - u * u * 0.3; }
      a.needsUpdate = true; f.geometry.computeVertexNormals();
    });
    sailMeshes.forEach((s, i) => s.scale.x = 1 + Math.sin(t * 0.8 + i) * 0.05);
  }
  return { scene, sea, step, setHeight: h => { dotMat.uniforms.uH.value = h; }, SUN, HAZE, woodTex, pier: { P0, P1, PY, PW } };

  /* ---------------- helpers ---------------- */
  function cyl(a, b, r0, r1, mat) {
    const len = a.distanceTo(b); const g = new THREE.CylinderGeometry(r1, r0, len, 8); g.translate(0, len / 2, 0);
    const m = new THREE.Mesh(g, mat); m.position.copy(a);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); return m;
  }
  /* a square sail full of wind: it bellies out, its sides draw in and its foot curves up between the corners */
  function sailMesh(wTop, wBot, h, belly) {
    const nx = 20, ny = 14, pos = [], uv = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
      const v = j / ny, u = i / nx; const w = (wBot + (wTop - wBot) * v) * (1 - 0.05 * Math.sin(Math.PI * v));
      const across = Math.sin(Math.PI * u);
      pos.push(Math.pow(across, 0.8) * Math.sin(Math.PI * (0.12 + v * 0.82)) * belly, v * h + across * (1 - v) * h * 0.1, (u - 0.5) * w);
      uv.push(u, v);
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; idx.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); }
    return cloth(pos, uv, idx);
  }
  /* the three-cornered mizzen sail: a and b on the yard, c at the foot */
  function lateen(a, b, c, belly) {
    const n = 14, pos = [], uv = [], idx = [], at = (i, j) => i * (i + 1) / 2 + j;
    for (let i = 0; i <= n; i++) for (let j = 0; j <= i; j++) {
      const wc = 1 - i / n, wb = j / n, wa = 1 - wc - wb;
      const p = new THREE.Vector3().addScaledVector(a, wa).addScaledVector(b, wb).addScaledVector(c, wc);
      const full = 27 * wa * wb * wc, leech = 4 * wb * wc;
      p.z += full * belly; p.x -= leech * 0.45; p.y += 4 * wa * wc * 0.35;
      pos.push(p.x, p.y, p.z); uv.push(wb * 0.9 + wc * 0.5, 1 - wc);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { idx.push(at(i, j), at(i + 1, j), at(i + 1, j + 1)); if (j < i) idx.push(at(i, j), at(i + 1, j + 1), at(i, j + 1)); }
    return cloth(pos, uv, idx);
  }
  function cloth(pos, uv, idx) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    return new THREE.Mesh(g, sailMat);
  }
  /* sailcloth drawn in code: woven strips, their seams, two rows of reef points, a hem and some weather */
  function makeCanvas() {
    const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); const R = mulberry(19);
    x.fillStyle = '#efe6d4'; x.fillRect(0, 0, S, S);
    const strip = S / 8;
    for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(${R() > 0.5 ? '120,92,60' : '255,250,238'},${0.05 + R() * 0.12})`; x.fillRect(i * strip, 0, strip, S); }
    for (let k = 0; k < 26; k++) { const px = R() * S, py = R() * S, r = 30 + R() * 90, g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, `rgba(116,84,52,${0.05 + R() * 0.1})`); g.addColorStop(1, 'rgba(116,84,52,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, r * 2, r * 2); }
    for (let k = 0; k < S; k += 2) { x.fillStyle = `rgba(90,66,40,${R() * 0.09})`; x.fillRect(0, k, S, 1); x.fillStyle = `rgba(90,66,40,${R() * 0.08})`; x.fillRect(k, 0, 1, S); }
    for (let i = 1; i < 8; i++) { x.fillStyle = 'rgba(84,58,34,.5)'; x.fillRect(i * strip - 1, 0, 2, S); x.fillStyle = 'rgba(255,248,232,.4)'; x.fillRect(i * strip + 1, 0, 2, S); }
    for (const y of [S * 0.24, S * 0.42]) { x.fillStyle = 'rgba(84,58,34,.42)'; x.fillRect(0, y, S, 3); for (let i = 0; i < 24; i++) x.fillRect((i + 0.5) * S / 24, y, 2, 20); }
    x.strokeStyle = 'rgba(84,58,34,.6)'; x.lineWidth = 9; x.strokeRect(4, 4, S - 8, S - 8);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  function rowboat() {
    const g = new THREE.Group(); const n = 14, pos = [], idx = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= 4; j++) {
      const u = i / n, t = j / 4; const w = Math.sin(Math.PI * u) * 0.9;
      for (const s of [1]) pos.push((u - 0.5) * 4.2, -0.45 + t * 0.75, s * w * Math.sin(t * Math.PI / 2));
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j; idx.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); }
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setIndex(idx); hg.computeVertexNormals();
    const m1 = new THREE.Mesh(hg, hullMat); const m2 = m1.clone(); m2.scale.z = -1; g.add(m1, m2);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 1.5), deckMat); seat.position.y = 0.1; g.add(seat);
    return g;
  }
  function makeWood() {
    const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d');
    x.fillStyle = '#8b6a4c'; x.fillRect(0, 0, 256, 256);
    const R = mulberry(5);
    for (let y = 0; y < 256; y += 16) {
      x.fillStyle = `hsl(25, 35%, ${36 + R() * 14}%)`; x.fillRect(0, y, 256, 15);
      for (let k = 0; k < 40; k++) { x.fillStyle = `rgba(40,25,15,${0.05 + R() * 0.08})`; x.fillRect(R() * 256, y + R() * 15, 30 + R() * 80, 1); }
      x.fillStyle = 'rgba(30,18,10,.55)'; x.fillRect(0, y + 15, 256, 1);
      x.fillRect((R() * 256) | 0, y, 1, 15);
    }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
}

/* the hero's framing, also where the closing scene's camera lands. cam: '', 'stern' or 'pier' */
export const HERO_T0 = 3.2;
export function heroFrame(camera, w, h, cam = '') {
  const base = new THREE.Vector3(), look = new THREE.Vector3();
  camera.aspect = w / h;
  const a = camera.aspect;
  let off = null;
  if (cam === 'stern') { camera.fov = 38; base.set(-15, 6.2, 9); look.set(-3.5, 5.4, -9); }
  else if (cam === 'pier') { camera.fov = 46; base.set(22.5, 3.4, 33); look.set(11.5, 7.5, -6); }
  else if (a >= 1.25) {
    /* wide: the ship sits on the right half, the calm dark left carries the words */
    const k = Math.max(1, 1.78 / a);   /* narrower windows step back, so masts and bowsprit always stay whole */
    camera.fov = 34; base.set(-14, 8.8, -9 + 72 * k); look.set(-5.8, 8.6, -8); off = [-0.015, -0.04];
  } else { camera.fov = 44; base.set(8, 7.5, 44); look.set(11, 9.5, -8); }
  if (off) camera.setViewOffset(w, h, w * off[0], h * off[1], w, h); else camera.clearViewOffset();
  camera.updateProjectionMatrix();
  return { base, look, fov: camera.fov, off: off || [0, 0] };
}
/* where the hero's camera stands at time t (its slow drift), without the pointer */
export function heroCamPos(f, t, out = new THREE.Vector3()) { return out.set(f.base.x + Math.sin(t * 0.08) * 0.6, f.base.y, f.base.z); }


function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

/* started last, so every export above (HERO_T0 among them) is initialised first */
if (canvas && host) boot().catch(e => { console.warn('harbour:', e); host.classList.add('harbour--failed'); });
