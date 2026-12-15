/* Dermaga Harapan: the closing scene. We have landed on an island at dusk: a sand beach under our feet,
   the rowing boat pulled up on it, a lighthouse on the rocks whose beam sweeps around, three mountain
   ranges and the sun going down over the sea. Same sky, sea and light as the hero's harbour, built in
   code. Palms, flowering bushes, a campfire, torches up to the lighthouse and fireflies keep it warm.
   start() returns a small API: pan() turns the camera from right to left, faster and faster, and at the
   fastest point of the turn the frame becomes the home page's harbour (the same world, built by
   harbour-scene.js), still turning, until it settles exactly on the home page's opening frame. It
   resolves with the harbour's clock, so the home page can carry on from the same moment. */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildHarbour, heroFrame, heroCamPos, HERO_T0 } from './harbour-scene.js';

export async function start(canvas, { reduced = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.9;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const HAZE = new THREE.Color('#9a5f48');
  scene.fog = new THREE.FogExp2(HAZE, 0.0024);
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.1, 2400);
  const SUN = new THREE.Vector3(-0.08, 0.045, -1).normalize();
  const rnd = mulberry(19);

  /* ---------------- sky (the hero's sky, a few stars on top) ---------------- */
  const SKY_GLSL = `
    uniform vec3 uSun;
    vec3 skyCol(vec3 d){
      float e = clamp(d.y, -0.2, 1.0);
      float s = max(dot(normalize(d), uSun), 0.0);
      float az = max(dot(normalize(vec2(d.x, d.z)), normalize(vec2(uSun.x, uSun.z))), 0.0);
      vec3 zen = vec3(0.028, 0.055, 0.12);
      vec3 mid = vec3(0.52, 0.25, 0.17);
      vec3 hzFar = vec3(0.78, 0.40, 0.26);
      vec3 hzSun = vec3(1.0, 0.56, 0.24);
      vec3 hz = mix(hzFar, hzSun, pow(az, 6.0));
      vec3 c = mix(hz, mid, smoothstep(0.0, 0.07, e));
      c = mix(c, zen, smoothstep(0.05, 0.30, e));
      c += vec3(1.0, 0.5, 0.2) * pow(s, 22.0) * 0.5 * (1.0 - smoothstep(0.02, 0.28, e));
      c += vec3(1.0, 0.68, 0.38) * pow(s, 140.0) * 0.6;
      c += vec3(1.3, 1.0, 0.7) * smoothstep(0.99955, 0.9998, s) * 1.6;
      c = mix(c, c * vec3(0.45, 0.55, 0.85), smoothstep(-0.25, 0.6, d.x) * smoothstep(0.0, 0.2, e) * 0.35);
      return c;
    }`;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 48, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uSun: { value: SUN } },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: SKY_GLSL + `varying vec3 vD; void main(){ gl_FragColor = vec4(skyCol(normalize(vD)), 1.0); }`
  }));
  sky.renderOrder = -10; scene.add(sky);
  {
    const n = 260, pos = [], ph = [];
    for (let i = 0; i < n; i++) {
      const az = rnd() * Math.PI * 2, el = 0.16 + Math.pow(rnd(), 0.7) * 1.2;
      pos.push(Math.cos(az) * Math.cos(el) * 1500, Math.sin(el) * 1500, Math.sin(az) * Math.cos(el) * 1500); ph.push(rnd() * 6.28);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aP', new THREE.Float32BufferAttribute(ph, 1));
    var stars = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, fog: false, uniforms: { uT: { value: 0 } },
      vertexShader: `attribute float aP; uniform float uT; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vA = (0.45 + 0.55 * sin(uT * 1.3 + aP * 7.0)) * smoothstep(120.0, 700.0, position.y); gl_PointSize = 1.6 + 1.2 * fract(aP); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.0, 0.93, 0.85), vA * smoothstep(0.5, 0.1, d)); }`
    }));
    stars.renderOrder = -9; scene.add(stars);
  }

  /* ---------------- mountains ---------------- */
  const ranges = [
    { z: -760, h: 74, base: '#8d6a66', rim: 1.0, seed: 5, amp: 0.55, x0: -1500, x1: 1500, sunDip: 0.55 },
    { z: -520, h: 96, base: '#4a3f48', rim: 0.7, seed: 13, amp: 0.8, x0: -1200, x1: 1200, sunDip: 0.45 },
    { z: -330, h: 64, base: '#263040', rim: 0.45, seed: 29, amp: 1.0, x0: -1000, x1: 1000, sunDip: 0.8 }
  ];
  const sunX = z => SUN.x / -SUN.z * -z;
  for (const r of ranges) scene.add(ridge(r));
  function ridge(r) {
    const n = 240, pos = [], hv = [], idx = [];
    const R = mulberry(r.seed);
    const oct = Array.from({ length: 5 }, (_, i) => ({ f: (0.0025 * Math.pow(2.1, i)), p: R() * 100, a: Math.pow(0.5, i) }));
    for (let i = 0; i <= n; i++) {
      const x = r.x0 + (r.x1 - r.x0) * i / n;
      let y = 0; oct.forEach(o => y += Math.sin(x * o.f + o.p) * o.a + Math.sin(x * o.f * 1.7 + o.p * 2.3) * o.a * 0.5);
      y = r.h * (0.55 + 0.45 * y * r.amp);
      if (r.sunDip) { const d = (x - sunX(r.z)) / (Math.abs(r.z) * 0.22); y *= 1 - r.sunDip * Math.exp(-d * d); }
      pos.push(x, -2, r.z, x, Math.max(2, y), r.z + (R() - 0.5) * 6); hv.push(0, 1);
    }
    for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aH', new THREE.Float32BufferAttribute(hv, 1));
    g.setIndex(idx);
    return new THREE.Mesh(g, new THREE.ShaderMaterial({
      fog: false, uniforms: { uSun: { value: SUN }, uBase: { value: new THREE.Color(r.base) }, uRim: { value: r.rim }, uHaze: { value: HAZE } },
      vertexShader: `attribute float aH; varying float vH; varying vec3 vW; void main(){ vH = aH; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform vec3 uSun; uniform vec3 uBase; uniform float uRim; uniform vec3 uHaze; varying float vH; varying vec3 vW;
        void main(){ vec3 d = normalize(vW - cameraPosition); float az = max(dot(normalize(d.xz), normalize(uSun.xz)), 0.0);
          vec3 c = uBase * (0.78 + 0.32 * vH); c = mix(c, uHaze * 0.9, (1.0 - vH) * 0.35);
          c += vec3(1.0, 0.55, 0.25) * pow(az, 40.0) * uRim * 0.55 * vH; gl_FragColor = vec4(c, 1.0); }`
    }));
  }

  /* ---------------- the lighthouse: where it stands, where its lamp is ---------------- */
  const LH = new THREE.Vector3(30, 0, -14);
  const LAMP = LH.clone().setY(22.4);

  /* ---------------- the sea ---------------- */
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3600, 3600, 1, 1), new THREE.ShaderMaterial({
    fog: false,
    uniforms: { uSun: { value: SUN }, uT: { value: 0 }, uHaze: { value: HAZE }, uLamp: { value: LAMP }, uBeam: { value: new THREE.Vector2(1, 0) } },
    vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: SKY_GLSL + `
      uniform float uT; uniform vec3 uHaze; uniform vec3 uLamp; uniform vec2 uBeam; varying vec3 vW;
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
        float fres = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec3 c = mix(vec3(0.035, 0.06, 0.085), refl, clamp(fres * 1.25, 0.0, 1.0));
        c += vec3(1.0, 0.7, 0.38) * (pow(max(dot(R, uSun), 0.0), 1200.0) * 4.0 + pow(max(dot(R, uSun), 0.0), 90.0) * 0.15);
        vec3 L = uLamp - vW; float dl = length(L);
        c += vec3(1.0, 0.82, 0.5) * pow(max(dot(R, L / dl), 0.0), 260.0) * 2.4 / (1.0 + dl * 0.04);
        /* the beam's path across the water: a soft band where it points */
        vec2 q = vW.xz - uLamp.xz; float qa = dot(normalize(q), uBeam);
        c += vec3(1.0, 0.8, 0.5) * smoothstep(0.985, 1.0, qa) * 0.22 * exp(-length(q) * 0.006);
        float fogF = 1.0 - exp(-pow(dist * 0.0021, 2.0));
        c = mix(c, uHaze * 0.85, fogF * 0.7);
        gl_FragColor = vec4(c, 1.0);
      }`
  }));
  sea.rotation.x = -Math.PI / 2; scene.add(sea);

  /* ---------------- the beach we stand on ---------------- */
  /* height of the ground: a beach that slopes into the sea along a curved shore, rising at the back and to the right where the rocks are */
  const shoreZ = x => 6 + Math.sin(x * 0.045) * 4 + Math.sin(x * 0.13 + 1) * 1.2 - Math.max(0, x - 14) * 0.9;
  const groundH = (x, z) => {
    const d = z - shoreZ(x);                       // >0 on land, <0 under water
    let h = Math.min(d, 10) * 0.07 + Math.max(0, d - 10) * 0.012 + Math.sin(x * 0.21) * 0.08 + Math.sin(z * 0.33 + x * 0.1) * 0.06;
    return d < 0 ? d * 0.08 : h;
  };
  {
    const W = 220, D = 120, nx = 180, nz = 90, pos = [], col = [], idx = [];
    const sand = new THREE.Color('#d8a36b'), wet = new THREE.Color('#6a4632'), dry = new THREE.Color('#efc58f');
    const c = new THREE.Color();
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const x = -W / 2 + W * i / nx + 10, z = -20 + D * j / nz;
      const y = groundH(x, z); pos.push(x, y, z);
      const d = z - shoreZ(x);
      c.copy(wet).lerp(sand, smooth(0, 3.5, d)).lerp(dry, smooth(6, 30, d) * 0.6);
      const n = (rnd() - 0.5) * 0.06; c.offsetHSL(0, 0, n);
      col.push(c.r, c.g, c.b);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; idx.push(a, a + nx + 1, a + 1, a + 1, a + nx + 1, a + nx + 2); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })));
    /* a thin line of foam where the water meets the sand */
    const fp = []; for (let x = -100; x <= 60; x += 0.8) fp.push(new THREE.Vector3(x, 0.06, shoreZ(x) - 0.4));
    var foam = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fp), 300, 0.16, 4), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 0.9, 0.78), transparent: true, opacity: 0.55 }));
    scene.add(foam);
  }

  /* ---------------- rocks under the lighthouse, and a few on the beach ---------------- */
  const rockMat = new THREE.MeshStandardMaterial({ color: '#2b2a31', roughness: 0.92, flatShading: true });
  const rock = (p, s, sy = 1, rot = 0) => {
    const g = new THREE.IcosahedronGeometry(1, 1); const a = g.attributes.position;
    for (let i = 0; i < a.count; i++) { const k = 0.75 + rnd() * 0.45; a.setXYZ(i, a.getX(i) * k, a.getY(i) * k, a.getZ(i) * k); }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, rockMat); m.position.copy(p); m.scale.set(s, s * sy, s); m.rotation.y = rot; scene.add(m); return m;
  };
  rock(LH.clone().setY(-1), 11, 0.42); rock(LH.clone().add(new THREE.Vector3(-8, -1.4, 4)), 6, 0.5, 1); rock(LH.clone().add(new THREE.Vector3(7, -1.6, 5)), 7, 0.45, 2);
  rock(LH.clone().add(new THREE.Vector3(-13, -0.6, 10)), 3.2, 0.6, 0.4); rock(LH.clone().add(new THREE.Vector3(-3, -0.2, 12)), 2.4, 0.7);
  rock(new THREE.Vector3(-24, 0.2, 16), 1.6, 0.6); rock(new THREE.Vector3(-21, 0, 18), 0.9, 0.7); rock(new THREE.Vector3(9, 0.3, 21), 1.1, 0.6); rock(new THREE.Vector3(7.5, groundH(7.5, 31) - 0.2, 31), 0.7, 0.6, 2); rock(new THREE.Vector3(-14, groundH(-14, 26), 26), 1.0, 0.55, 1);

  /* ---------------- the lighthouse ---------------- */
  const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.2, 3.2, 1.8) });
  const beamPivot = new THREE.Group();
  {
    const lh = new THREE.Group(); lh.position.copy(LH); scene.add(lh);
    const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
    for (let i = 0; i < 6; i++) { x.fillStyle = i % 2 ? '#b8452c' : '#efe3cc'; x.fillRect(0, i * 256 / 6, 64, 256 / 6); }
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 2.1, 17, 24, 1, true), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }));
    tower.position.y = 3.5 + 8.5; lh.add(tower);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(2.9, 3.3, 1.4, 20), rockMat); base.position.y = 3.6; lh.add(base);
    const dark = new THREE.MeshStandardMaterial({ color: '#1c1f27', roughness: 0.6, metalness: 0.3 });
    const gallery = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.35, 24), dark); gallery.position.y = 20.6; lh.add(gallery);
    const rail = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.05, 6, 32), dark); rail.rotation.x = Math.PI / 2; rail.position.y = 21.5; lh.add(rail);
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 2.1, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.8, 0.9) })); glass.position.y = 21.8; lh.add(glass);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.55, 1.6, 16), dark); roof.position.y = 23.6; lh.add(roof);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), dark); knob.position.y = 24.5; lh.add(knob);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), glowMat); lamp.position.y = 21.9; lh.add(lamp);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.95, 0.4) })); door.position.set(-0.6, 5.2, 1.95); door.lookAt(-6, 5.2, 30); lh.add(door);
    for (const y of [9, 14]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.7), door.material); const r = 1.35 + (2.1 - 1.35) * (1 - (y - 3.5) / 17) + 0.02; w.position.set(-r * 0.45, y, r * 0.89); w.lookAt(-r * 4, y, r * 8); lh.add(w); }
    /* the beam: two soft cones sweeping round, drawn additively */
    beamPivot.position.y = 21.9; lh.add(beamPivot);
    const beamMat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      uniforms: { uI: { value: 1 } },
      vertexShader: `varying vec2 vU; varying vec3 vN; varying vec3 vV; void main(){ vU = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vV = normalize(-mv.xyz); vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uI; varying vec2 vU; varying vec3 vN; varying vec3 vV; void main(){ float along = vU.y; float edge = pow(abs(dot(vN, vV)), 1.6); float a = edge * pow(along, 1.4) * 0.34 * uI; gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * a, a); }`
    });
    for (const s of [1, -1]) {
      const g = new THREE.CylinderGeometry(0.4, 12, 150, 28, 1, true); g.translate(0, -75, 0);
      const m = new THREE.Mesh(g, beamMat); m.rotation.z = s * Math.PI / 2; m.rotation.y = 0; beamPivot.add(m);
    }
  }
  const lampLight = new THREE.PointLight('#ffcf8a', 30, 46, 1.4); lampLight.position.copy(LAMP); scene.add(lampLight);
  /* the flare when the beam faces us */
  const flare = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial(), color: new THREE.Color(1.0, 0.85, 0.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  flare.position.copy(LAMP); flare.scale.setScalar(10); scene.add(flare);

  /* ---------------- the boat we came in, pulled up on the sand ---------------- */
  const hullMat = new THREE.MeshStandardMaterial({ color: '#5a3a24', roughness: 0.82 });
  const deckMat = new THREE.MeshStandardMaterial({ color: '#8a6a48', roughness: 0.85 });
  {
    const b = rowboat(); const p = new THREE.Vector3(-5.5, 0, 22); b.position.set(p.x, groundH(p.x, p.z) + 0.28, p.z); b.rotation.set(0.04, 0.75, 0.1); scene.add(b);
    const lan = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.4, 0.28), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.5, 0.6) })); lan.position.set(-3.1, groundH(-3.1, 23.6) + 0.22, 23.6); scene.add(lan);
    const ll = new THREE.PointLight('#ffae55', 5, 9, 1.6); ll.position.copy(lan.position).add(new THREE.Vector3(0, 0.6, 0)); scene.add(ll);
  }
  /* grass tufts in the dry sand */
  {
    const pos = [];
    for (let k = 0; k < 140; k++) {
      const x = -70 + rnd() * 100, z = 12 + rnd() * 16; if (z - shoreZ(x) < 7 || Math.abs(x + 2) < 10) continue;
      const y = groundH(x, z);
      for (let b = 0; b < 5; b++) { const a = rnd() * 6.28, h = 0.5 + rnd() * 0.9, l = 0.25 + rnd() * 0.3; pos.push(x, y, z, x + Math.cos(a) * l, y + h, z + Math.sin(a) * l); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#7a7038' })));
  }

  /* ---------------- palms, bushes in flower ---------------- */
  const trunkMat = new THREE.MeshStandardMaterial({ color: '#6e4a30', roughness: 0.9, flatShading: true });
  const leafMats = ['#3f5f2c', '#4f6e32', '#5b7a36'].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, side: THREE.DoubleSide, flatShading: true }));
  const nutMat = new THREE.MeshStandardMaterial({ color: '#4a3220', roughness: 0.7 });
  const palms = [];
  function palm(x, z, h, lean, dir) {
    const g = new THREE.Group(); g.position.set(x, groundH(x, z) - 0.15, z); g.rotation.y = dir; scene.add(g);
    const pts = []; for (let i = 0; i <= 10; i++) { const u = i / 10; pts.push(new THREE.Vector3(lean * h * u * u, h * u, Math.sin(u * 2.4) * 0.25)); }
    const curve = new THREE.CatmullRomCurve3(pts), S = 28, R = 7;
    const tube = new THREE.TubeGeometry(curve, S, 1, R), a = tube.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i <= S; i++) {
      const u = i / S; curve.getPointAt(u, c); const r = 0.34 * (1 - u * 0.42) + 0.035 * Math.max(0, Math.sin(u * 70));
      for (let j = 0; j <= R; j++) { const k = i * (R + 1) + j; v.fromBufferAttribute(a, k).sub(c).multiplyScalar(r).add(c); a.setXYZ(k, v.x, v.y, v.z); }
    }
    tube.computeVertexNormals(); g.add(new THREE.Mesh(tube, trunkMat));
    const top = curve.getPointAt(1), crown = new THREE.Group(); crown.position.copy(top); g.add(crown);
    const n = 10;
    for (let k = 0; k < n; k++) {
      const ang = k / n * Math.PI * 2 + rnd() * 0.35, L = h * (0.36 + rnd() * 0.14), droop = 0.75 + rnd() * 0.5, up = rnd() * 0.25;
      const seg = 9, pos = [], idx = [];
      for (let i = 0; i <= seg; i++) {
        const u = i / seg, w = L * 0.13 * Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.08)), 0.7) + 0.02;
        const cx = Math.cos(ang) * L * u, cz = Math.sin(ang) * L * u, cy = (up + 0.55 * u - droop * u * u) * L * 0.6;
        const px = -Math.sin(ang), pz = Math.cos(ang);
        pos.push(cx + px * w, cy - w * 0.45, cz + pz * w, cx, cy, cz, cx - px * w, cy - w * 0.45, cz - pz * w);
      }
      for (let i = 0; i < seg; i++) { const b = i * 3; idx.push(b, b + 3, b + 1, b + 1, b + 3, b + 4, b + 1, b + 4, b + 2, b + 2, b + 4, b + 5); }
      const fg = new THREE.BufferGeometry(); fg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); fg.setIndex(idx); fg.computeVertexNormals();
      const m = new THREE.Mesh(fg, leafMats[k % 3]); m.userData.ph = rnd() * 6.28; crown.add(m);
    }
    for (let k = 0; k < 3; k++) { const nut = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), nutMat); nut.position.set(Math.cos(k * 2.1) * 0.3, -0.35, Math.sin(k * 2.1) * 0.3); crown.add(nut); }
    palms.push({ crown, ph: rnd() * 6.28 });
  }
  /* left of us, framing the beach; behind the fire; at the foot of the lighthouse rocks; more along the shore the camera turns to */
  palm(-19, 25, 9.5, 0.32, -0.2); palm(-23.5, 20, 11, 0.22, 0.4); palm(-14, 17.5, 7.5, 0.18, 0.9);
  palm(12, 13, 8.5, 0.26, Math.PI + 0.3); palm(28, 13, 10.5, 0.22, -0.3); palm(8, 8.5, 6.5, 0.3, Math.PI + 0.8);
  palm(-36, 19, 10, 0.28, 0.1); palm(-44, 23, 8, 0.2, -0.5); palm(-52, 17, 11.5, 0.3, 0.3); palm(-63, 21, 9, 0.24, 0.6); palm(-72, 15, 10, 0.3, 0.2);

  const bushMats = ['#3b5230', '#4a6136', '#566c3a'].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.9, flatShading: true }));
  const fpos = [], fcol = [], petals = ['#ff7a59', '#ffb347', '#ff5f8a', '#ffe08a', '#ff9a6b'].map(c => new THREE.Color(c));
  function bush(x, z, s) {
    const y = groundH(x, z);
    for (let k = 0; k < 4; k++) {
      const r = s * (0.55 + rnd() * 0.5), m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), bushMats[k % 3]);
      m.position.set(x + (rnd() - 0.5) * s * 1.4, y + r * 0.55, z + (rnd() - 0.5) * s); m.scale.set(r, r * 0.8, r); m.rotation.set(rnd() * 3, rnd() * 3, 0); scene.add(m);
      for (let f = 0; f < 7; f++) { const a = rnd() * 6.28, e = rnd() * 1.2; fpos.push(m.position.x + Math.cos(a) * Math.cos(e) * r, m.position.y + Math.sin(e) * r * 0.8, m.position.z + Math.sin(a) * Math.cos(e) * r); const col = petals[Math.floor(rnd() * petals.length)]; fcol.push(col.r * 1.3, col.g * 1.3, col.b * 1.3); }
    }
  }
  [[-16, 22, 1.6], [-26, 26, 2], [-11, 19, 1.1], [-30, 17, 1.8], [-40, 20, 2.2], [-48, 25, 1.7], [-58, 20, 2], [-68, 24, 2.3],
   [13, 15, 1.4], [21, 11, 1.8], [24, 5, 2.1], [9, 10, 1.1], [-7, 17, 0.9]].forEach(b => bush(b[0], b[1], b[2]));
  {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(fpos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(fcol, 3));
    scene.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 0.26, vertexColors: true, sizeAttenuation: true })));
  }

  /* ---------------- the campfire beside us, and torches up the path to the lighthouse ---------------- */
  const flameTex = flameTexture();
  const flames = [];
  const flame = (p, s) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: flameTex, color: new THREE.Color(2.4, 1.3, 0.6), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sp.position.copy(p); sp.center.set(0.5, 0.1); sp.userData = { s, ph: rnd() * 6.28 }; scene.add(sp); flames.push(sp); return sp; };
  const FIRE = new THREE.Vector3(-2.2, 0, 29.5); FIRE.y = groundH(FIRE.x, FIRE.z);
  {
    const stoneMat = new THREE.MeshStandardMaterial({ color: '#5a4a44', roughness: 0.9, flatShading: true });
    for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, st = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 0), stoneMat); st.position.set(FIRE.x + Math.cos(a) * 0.75, FIRE.y + 0.08, FIRE.z + Math.sin(a) * 0.75); st.scale.y = 0.7; scene.add(st); }
    const logMat = new THREE.MeshStandardMaterial({ color: '#3e2a1c', roughness: 0.9 });
    for (const r of [0.5, -0.6, 1.6]) { const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.3, 6), logMat); lg.rotation.set(Math.PI / 2 - 0.25, r, 0); lg.position.set(FIRE.x, FIRE.y + 0.18, FIRE.z); scene.add(lg); }
    const ember = new THREE.Mesh(new THREE.CircleGeometry(0.5, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.8, 0.25) })); ember.rotation.x = -Math.PI / 2; ember.position.set(FIRE.x, FIRE.y + 0.05, FIRE.z); scene.add(ember);
    flame(FIRE.clone().setY(FIRE.y + 0.1), 1.35); flame(FIRE.clone().add(new THREE.Vector3(0.18, 0.1, 0.1)), 0.85); flame(FIRE.clone().add(new THREE.Vector3(-0.2, 0.1, -0.05)), 0.9);
  }
  const fireLight = new THREE.PointLight('#ff8a3a', 16, 22, 1.5); fireLight.position.copy(FIRE).setY(FIRE.y + 1); scene.add(fireLight);
  /* sparks rising from the fire */
  const SPK = 36, spk = new Float32Array(SPK * 3), spkL = Array.from({ length: SPK }, () => ({ life: rnd() * 1.6, vx: 0, vz: 0, vy: 0 }));
  const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute('position', new THREE.BufferAttribute(spk, 3));
  scene.add(new THREE.Points(sparkGeo, new THREE.PointsMaterial({ size: 0.07, color: new THREE.Color(3, 1.4, 0.4), sizeAttenuation: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })));
  {
    const A = new THREE.Vector3(3, 0, 25), B = new THREE.Vector3(19, 0, 15), poleMat = new THREE.MeshStandardMaterial({ color: '#4a3220', roughness: 0.9 });
    for (const k of [0.1, 0.42, 0.74]) {
      const p = A.clone().lerp(B, k); p.y = groundH(p.x, p.z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.9, 6), poleMat); pole.position.set(p.x, p.y + 0.95, p.z); scene.add(pole);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.25, 8), poleMat); cup.position.set(p.x, p.y + 1.95, p.z); scene.add(cup);
      flame(new THREE.Vector3(p.x, p.y + 2.0, p.z), 0.75);
    }
    const tl = new THREE.PointLight('#ff9a4a', 6, 14, 1.6); tl.position.copy(A.clone().lerp(B, 0.42)).setY(groundH(11, 20) + 2.2); scene.add(tl);
  }
  /* fireflies over the grass and bushes */
  const FF = 80, ffPos = [], ffPh = [];
  for (let k = 0; k < FF; k++) { const x = -60 + rnd() * 90, z = 9 + rnd() * 24; if (z - shoreZ(x) < 3) { k--; continue; } ffPos.push(x, groundH(x, z) + 0.5 + rnd() * 2.6, z); ffPh.push(rnd() * 6.28); }
  const ffGeo = new THREE.BufferGeometry(); ffGeo.setAttribute('position', new THREE.Float32BufferAttribute(ffPos, 3)); ffGeo.setAttribute('aP', new THREE.Float32BufferAttribute(ffPh, 1));
  const ffMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { uT: { value: 0 } },
    vertexShader: `attribute float aP; uniform float uT; varying float vA; void main(){ vec3 p = position + vec3(sin(uT*0.4+aP*3.0)*0.8, sin(uT*0.7+aP)*0.35, cos(uT*0.33+aP*2.0)*0.8); vec4 mv = modelViewMatrix * vec4(p,1.0); vA = pow(0.5 + 0.5 * sin(uT * 1.7 + aP * 5.0), 3.0); gl_PointSize = 90.0 / -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vec3(1.6, 1.3, 0.5) * vA, vA * smoothstep(0.5, 0.0, d)); }`
  });
  scene.add(new THREE.Points(ffGeo, ffMat));

  /* ---------------- light ---------------- */
  scene.add(new THREE.HemisphereLight('#ffc493', '#3a2a28', 0.95));
  const sunL = new THREE.DirectionalLight('#ffb070', 2.7); sunL.position.copy(SUN).multiplyScalar(200); scene.add(sunL);
  const fill = new THREE.DirectionalLight('#7a90b8', 0.5); fill.position.set(40, 30, 60); scene.add(fill);

  /* ---------------- post ---------------- */
  const composer = new EffectComposer(renderer);
  const pass = new RenderPass(scene, camera); composer.addPass(pass);
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), 0.55, 0.3, 0.88); composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* ---------------- camera: standing on the beach, facing the sea and the lighthouse ---------------- */
  const EYE = new THREE.Vector3(-2, 0, 40); EYE.y = groundH(EYE.x, EYE.z) + 2.1;
  let yaw0 = 0, yaw = 0, pitch = 0.035, dolly = 0;
  /* the home page's harbour, built once the island is on screen; its camera ends on the hero's frame */
  const camH = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 2400);
  let H = null, hf = null, hT = HERO_T0;
  const buildH = () => { if (!H) { H = buildHarbour({ reduced, allLit: true }); frameH(); } return H; };
  function frameH() { if (H) hf = heroFrame(camH, canvas.clientWidth || 1, canvas.clientHeight || 1); }
  function frame() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    camera.aspect = w / h;
    camera.fov = camera.aspect >= 1.2 ? 40 : 58;
    /* narrow screens turn a little right so the lighthouse stays in frame */
    yaw0 = camera.aspect >= 1.2 ? -0.16 : -0.34;
    pitch = camera.aspect >= 1.2 ? 0.035 : 0.1;
    camera.updateProjectionMatrix();
    frameH();
  }
  frame(); yaw = yaw0;
  const ro = new ResizeObserver(() => { const was = yaw - yaw0; frame(); yaw = yaw0 + was; }); ro.observe(canvas);
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = e => { ptr.tx = e.clientX / innerWidth - 0.5; ptr.ty = e.clientY / innerHeight - 0.5; };
  if (!reduced) addEventListener('pointermove', onMove);

  /* the whip: A seconds of turning left, faster and faster, on the island; then B seconds on the harbour,
     slowing to a stop on the hero's frame. The speeds match at the cut, and the frame blurs with the speed. */
  const A = 1.25, TURN = 1.35, B = 1.7, OFF = TURN * 3 / A * B / 3;
  let t = 0, last = performance.now(), alive = true, whip = null, inHarbour = false;
  const beamDir = new THREE.Vector3(), toCam = new THREE.Vector3(), hp = new THREE.Vector3(), hd = new THREE.Vector3();
  function toHarbour() {
    inHarbour = true; buildH();
    pass.scene = H.scene; pass.camera = camH;
    renderer.toneMappingExposure = 0.78; bloom.strength = 0.42; bloom.radius = 0.18; bloom.threshold = 0.92;
  }
  function step(dt) {
    t += dt;
    let speed = 0;
    if (whip) {
      const s = (performance.now() - whip.t0) / 1000;
      if (s < A) { const k = s / A; yaw = whip.from + TURN * k * k * k; dolly = whip.d0 + k * k * 1.5; speed = TURN * 3 * k * k / A; }
      else {
        if (!inHarbour) toHarbour();
        const k = Math.min(1, (s - A) / B); whip.off = -OFF * Math.pow(1 - k, 3); speed = OFF * 3 * Math.pow(1 - k, 2) / B;
        if (k >= 1 && !whip.landed) { whip.landed = true; setTimeout(() => whip.done(), 250); }
      }
    }
    canvas.style.filter = speed > 0.25 ? `blur(${Math.min(9, (speed - 0.25) * 3).toFixed(2)}px)` : '';
    if (inHarbour) {
      hT += dt; H.step(hT);
      heroCamPos(hf, hT, hp); camH.position.copy(hp);
      hd.copy(hf.look).sub(hp).applyAxisAngle(THREE.Object3D.DEFAULT_UP, whip ? whip.off : 0);
      camH.lookAt(hp.add(hd));
      return;
    }
    sea.material.uniforms.uT.value = t;
    stars.material.uniforms.uT.value = t;
    ffMat.uniforms.uT.value = t;
    const ang = reduced ? 2.2 : t * 0.55;
    beamPivot.rotation.y = ang;
    beamDir.set(Math.cos(ang), 0, -Math.sin(ang));
    sea.material.uniforms.uBeam.value.set(beamDir.x, beamDir.z);
    toCam.copy(camera.position).sub(LAMP).setY(0).normalize();
    const face = Math.max(0, beamDir.dot(toCam)), back = Math.max(0, -beamDir.dot(toCam));
    const f = Math.pow(Math.max(face, back), 14);
    flare.material.opacity = 0.35 + f * 0.9; flare.scale.setScalar(8 + f * 26);
    lampLight.intensity = 26 + f * 30;
    foam.material.opacity = 0.42 + Math.sin(t * 0.9) * 0.12;
    /* fire, torches, sparks, palms in the breeze */
    flames.forEach(fl => { const u = fl.userData, q = 1 + Math.sin(t * 9 + u.ph) * 0.08 + Math.sin(t * 23 + u.ph * 2) * 0.05; fl.scale.set(u.s * 0.55 * (2 - q), u.s * q, 1); });
    fireLight.intensity = 15 + Math.sin(t * 11) * 2 + Math.sin(t * 27 + 1) * 1.5;
    spkL.forEach((p, i) => {
      p.life -= dt;
      if (p.life <= 0) { p.life = 1 + rnd() * 0.9; p.vx = (rnd() - 0.5) * 0.4; p.vz = (rnd() - 0.5) * 0.4; p.vy = 1.2 + rnd() * 1.2; spk[i * 3] = FIRE.x; spk[i * 3 + 1] = FIRE.y + 0.4; spk[i * 3 + 2] = FIRE.z; }
      spk[i * 3] += (p.vx + Math.sin(t * 3 + i) * 0.2) * dt; spk[i * 3 + 1] += p.vy * dt; spk[i * 3 + 2] += p.vz * dt;
    });
    sparkGeo.attributes.position.needsUpdate = true;
    palms.forEach(p => { p.crown.rotation.z = Math.sin(t * 0.8 + p.ph) * 0.035; p.crown.rotation.x = Math.sin(t * 0.6 + p.ph * 2) * 0.025; });
    if (!whip && !reduced) dolly = Math.min(dolly + dt * 0.22, 1.6);
    ptr.x += (ptr.tx - ptr.x) * 0.03; ptr.y += (ptr.ty - ptr.y) * 0.03;
    const yy = yaw + ptr.x * 0.05, pp = pitch - ptr.y * 0.03;
    camera.position.set(EYE.x - Math.sin(yaw) * dolly * 0.3, EYE.y + Math.sin(t * 0.5) * 0.05, EYE.z - dolly);
    camera.lookAt(camera.position.x + Math.sin(yy) * -100, camera.position.y + Math.sin(pp) * 100, camera.position.z - Math.cos(yy) * 100);
  }
  function loop(now) {
    if (!alive) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!document.hidden) { step(dt); composer.render(); }
    requestAnimationFrame(loop);
  }
  step(0); composer.render();
  if (reduced) { /* one still frame, redrawn on resize */ new ResizeObserver(() => { step(0); composer.render(); }).observe(canvas); }
  else { requestAnimationFrame(loop); setTimeout(() => { if (alive) buildH(); }, 900); }

  return {
    /* turn from right to left into the home page's frame; resolves once it has settled there */
    pan() { return new Promise(res => { if (reduced) return res(null); buildH(); whip = { t0: performance.now(), from: yaw, d0: dolly, off: -OFF, done: res }; }); },
    /* the harbour's clock, for the home page to carry on from */
    harbourTime() { return inHarbour ? hT : null; },
    stop() { alive = false; ro.disconnect(); removeEventListener('pointermove', onMove); renderer.dispose(); }
  };

  /* ---------------- helpers ---------------- */
  function radial() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,230,190,.55)'); g.addColorStop(1, 'rgba(255,200,140,0)');
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function flameTexture() {
    const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(32, 96, 2, 32, 80, 60); g.addColorStop(0, 'rgba(255,250,220,1)'); g.addColorStop(0.25, 'rgba(255,190,90,.9)'); g.addColorStop(0.6, 'rgba(255,110,40,.35)'); g.addColorStop(1, 'rgba(255,80,20,0)');
    x.fillStyle = g; x.beginPath(); x.moveTo(32, 4); x.bezierCurveTo(52, 50, 60, 90, 32, 124); x.bezierCurveTo(4, 90, 12, 50, 32, 4); x.fill();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  function rowboat() {
    const g = new THREE.Group(); const n = 14, pos = [], idx = [];
    for (let i = 0; i <= n; i++) for (let j = 0; j <= 4; j++) { const u = i / n, tt = j / 4; const w = Math.sin(Math.PI * u) * 0.9; pos.push((u - 0.5) * 4.2, -0.45 + tt * 0.75, w * Math.sin(tt * Math.PI / 2)); }
    for (let i = 0; i < n; i++) for (let j = 0; j < 4; j++) { const a = i * 5 + j; idx.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); }
    const hg = new THREE.BufferGeometry(); hg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); hg.setIndex(idx); hg.computeVertexNormals();
    const m1 = new THREE.Mesh(hg, hullMat); const m2 = m1.clone(); m2.scale.z = -1; g.add(m1, m2);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 1.5), deckMat); seat.position.y = 0.1; g.add(seat);
    const oar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6), deckMat); oar.rotation.z = 1.2; oar.rotation.y = 0.4; oar.position.set(0.4, 0.3, 0.9); g.add(oar);
    return g;
  }
}

function smooth(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
