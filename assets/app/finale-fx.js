/* Dermaga Harapan: the richer look of the arrival cinematic, loaded only by strong devices (DH.sceneRich in core.js) and switched
   off again by finale-scene.js when the graphics card turns out to need too long for it. No extra pictures are downloaded:
   the relief is worked out from the photos the scene already has.
     relief()       surface relief on land, rocks and leaves (normal mapping), noise that breaks up repeating wood, a thin
                    rim of sky light, and sunlight shining through sailcloth and leaves. Relief is for things close by only:
                    on far land and trees it flickered
     createDof()    shallow depth of field: one distance is sharp, the rest softens gradually (blurred at half size)
     softShadows()  the sun's shadow is sharp where it touches the object and softer further away, and fades out at its border
     createAO()     ambient occlusion: corners, plank gaps and the ground under objects get darker (half size, from the depth buffer) */
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

export const FX = { uFxRim: { value: new THREE.Color('#000') }, uFxOn: { value: 1 } };

const NOISE = `
  float fxHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float fxNoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(fxHash(i), fxHash(i + vec3(1,0,0)), f.x), mix(fxHash(i + vec3(0,1,0)), fxHash(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(fxHash(i + vec3(0,0,1)), fxHash(i + vec3(1,0,1)), f.x), mix(fxHash(i + vec3(0,1,1)), fxHash(i + vec3(1,1,1)), f.x), f.y), f.z); }`;
const BUMP = `
  vec3 fxBump(vec3 N, float h, float k){ vec3 P = -vViewPosition, dx = dFdx(P), dy = dFdy(P), r1 = cross(dy, N), r2 = cross(N, dx); float det = dot(dx, r1);
    return normalize(abs(det) * N - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k); }
  float fxLum(vec3 c){ return dot(c, vec3(0.3, 0.59, 0.11)); }
  float fxTri(sampler2D t, vec3 p, vec3 w){ return fxLum(texture2D(t, p.zy).rgb) * w.x + fxLum(texture2D(t, p.xz).rgb) * w.y + fxLum(texture2D(t, p.xy).rgb) * w.z; }`;

/* o: noise (0 to 1), rim (0 to 1), through (0 to 1, light through the material), photo + tile + depth (relief from a photo, metres), paint (the photo also colours it) */
export function relief(mat, o) {
  const before = mat.onBeforeCompile, key = mat.customProgramCacheKey ? mat.customProgramCacheKey() : '';
  const f = v => Number(v).toFixed(3);
  mat.onBeforeCompile = (sh, r) => {
    before.call(mat, sh, r);
    Object.assign(sh.uniforms, FX, o.photo ? { tFx: { value: o.photo } } : {});
    sh.vertexShader = 'varying vec3 vFxP, vFxN;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        { mat4 fm = modelMatrix * instanceMatrix; vFxP = (fm * vec4(position, 1.0)).xyz; vFxN = mat3(fm) * normal; }
      #else
        vFxP = position; vFxN = normal;
      #endif`);
    let s = 'uniform vec3 uFxRim; uniform float uFxOn; varying vec3 vFxP, vFxN;\n' + (o.photo ? 'uniform sampler2D tFx;\n' : '') + sh.fragmentShader;
    s = s.replace('#include <clipping_planes_pars_fragment>', '#include <clipping_planes_pars_fragment>\n' + (o.noise ? NOISE : '') + (o.photo ? BUMP : ''));
    s = s.replace('#include <color_fragment>', '#include <color_fragment>\n float fxN = 0.5, fxH = 0.5;'
      + (o.noise ? ` if (uFxOn > 0.0) { fxN = fxNoise(vFxP * vec3(1.7, 2.3, 0.6)) * 0.65 + fxNoise(vFxP * vec3(7.0, 9.0, 2.4)) * 0.35; diffuseColor.rgb *= 1.0 + (fxN - 0.5) * uFxOn * ${f(o.noise)}; }` : '')
      + (o.photo ? ` if (uFxOn > 0.0) { vec3 w = pow(abs(normalize(vFxN)), vec3(4.0)); w /= w.x + w.y + w.z; fxH = fxTri(tFx, vFxP / ${f(o.tile)}, w); ${o.paint ? 'diffuseColor.rgb *= mix(1.0, clamp(0.7 + fxH * 0.8, 0.7, 1.25), uFxOn);' : ''} }` : ''));
    if (o.noise) s = s.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = clamp(roughnessFactor + (fxN - 0.5) * uFxOn * 0.35, 0.08, 1.0);');
    if (o.photo) s = s.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n normal = fxBump(normal, fxH, ${f(o.depth)} * uFxOn * (1.0 - smoothstep(${f(o.far * 0.3)}, ${f(o.far)}, length(vViewPosition))));`);
    if (o.through) s = s.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
      { vec3 L = directionalLights[0].direction; float back = max(0.0, dot(-normal, L)), fwd = pow(max(0.0, dot(-normalize(vViewPosition), L)), 4.0);
        reflectedLight.directDiffuse += uFxOn * directionalLights[0].color * diffuseColor.rgb * vec3(1.0, 0.82, 0.6) * (back * 0.75 + fwd * 0.5) * RECIPROCAL_PI * ${f(o.through)}; }
      #endif`);
    if (o.rim) s = s.replace('#include <opaque_fragment>', `{ float rf = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 4.0); outgoingLight += uFxOn * uFxRim * rf * ${f(o.rim)} * (diffuseColor.rgb * 0.8 + 0.08); }\n#include <opaque_fragment>`);
    sh.fragmentShader = s;
  };
  const id = 'fx' + key + JSON.stringify([o.noise, o.rim, o.through, !!o.photo, o.tile, o.depth, o.far, o.paint]);
  mat.customProgramCacheKey = () => id;
  return mat;
}

/* a wider search first finds how far away the thing casting the shadow is; the further, the softer. Used where a light asks for shadow.radius 2 or more */
export function softShadows(boxMetres, depthMetres) {
  const C = THREE.ShaderChunk; if (C.shadowmap_pars_fragment.includes('fxSoft')) return;
  C.shadowmap_pars_fragment = C.shadowmap_pars_fragment.replace('float getShadow(', 'float getShadowPlain(').replace('vec2 cubeToUV(', `
  vec2 fxDisk(int i, float n, float a){ float r = sqrt((float(i) + 0.5) / n), t = float(i) * 2.39996323 + a; return vec2(cos(t), sin(t)) * r; }
  float fxCompare(sampler2D m, vec2 size, vec2 uv, float z){ vec2 p = uv * size - 0.5, f = fract(p); p = (floor(p) + 0.5) / size; vec2 e = 1.0 / size;
    return mix(mix(texture2DCompare(m, p, z), texture2DCompare(m, p + vec2(e.x, 0.0), z), f.x), mix(texture2DCompare(m, p + vec2(0.0, e.y), z), texture2DCompare(m, p + e, z), f.x), f.y); }
  float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) { /* fxSoft */
    if (shadowRadius < 2.0) return getShadowPlain(shadowMap, shadowMapSize, shadowIntensity, shadowBias, shadowRadius, shadowCoord);
    vec3 c = shadowCoord.xyz / shadowCoord.w; c.z += shadowBias;
    vec2 e = min(c.xy, 1.0 - c.xy); float edge = smoothstep(0.0, 0.12, min(e.x, e.y));
    if (edge <= 0.0 || c.z > 1.0) return 1.0;
    /* no random turn per pixel: that showed as grain on bright cloth. Each reading is blended from its four neighbours instead */
    float near = 0.0, n = 0.0, px = 1.0 / shadowMapSize.x;
    for (int i = 0; i < 9; i++) { float d = unpackRGBAToDepth(texture2D(shadowMap, c.xy + fxDisk(i, 9.0, 0.4) * ${(0.35 / boxMetres).toFixed(6)})); if (d < c.z) { near += d; n += 1.0; } }
    if (n < 0.5) return 1.0;
    float gap = (c.z - near / n) * ${depthMetres.toFixed(1)};
    float r = clamp(gap * 0.018, 0.0, 0.22) / ${boxMetres.toFixed(1)} + px * 1.6, lit = 0.0;
    for (int i = 0; i < 14; i++) { lit += fxCompare(shadowMap, shadowMapSize, c.xy + fxDisk(i, 14.0, 0.0) * r, c.z); }
    return mix(1.0, lit / 14.0, shadowIntensity * edge);
  }
  vec2 cubeToUV(`);
}

export function createAO(camera) {
  const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  const HEAD = `varying vec2 vUv; uniform sampler2D tDepth; uniform mat4 uInv; uniform vec2 uPx;
    /* read at the middle of a depth point, and placed there: half-way readings fell on either side by turns and drew stripes on slanted walls */
    vec3 at(vec2 uv){ vec2 n = vec2(textureSize(tDepth, 0)); uv = (floor(uv * n) + 0.5) / n; vec4 p = uInv * vec4(vec3(uv, texture2D(tDepth, uv).x) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }`;
  const mk = (frag, uniforms, extra = {}) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
  const inv = { value: camera.projectionMatrixInverse }, depth = { value: null }, strength = { value: 1 }, px = { value: new THREE.Vector2() };
  const opt = { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const A = new THREE.WebGLRenderTarget(4, 4, opt), B = new THREE.WebGLRenderTarget(4, 4, opt);
  const find = mk(HEAD + `uniform float uScale;
    void main(){
      vec3 P = at(vUv); float dist = -P.z;
      if (dist > 130.0) { gl_FragColor = vec4(1.0); return; }
      vec3 l = P - at(vUv - vec2(uPx.x, 0.0)), r = at(vUv + vec2(uPx.x, 0.0)) - P, d = P - at(vUv - vec2(0.0, uPx.y)), u = at(vUv + vec2(0.0, uPx.y)) - P;
      vec3 N = normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(d.z) < abs(u.z) ? d : u));
      float R = min(0.4 + dist * 0.045, 3.0), sr = min(R * uScale / dist, 0.16), s = 0.0;
      vec2 c = mod(floor(gl_FragCoord.xy), 4.0), g = mod(c, 2.0), e = floor(c * 0.5);
      float a = 6.2831853 / 16.0 * (4.0 * (2.0 * abs(g.x - g.y) + g.y) + 2.0 * abs(e.x - e.y) + e.y);
      for (int i = 0; i < 12; i++) {
        float k = (float(i) + 0.5) / 12.0, t = a + float(i) * 2.39996323;
        vec3 v = at(vUv + vec2(cos(t) * uPx.x / uPx.y, sin(t)) * sr * k) - P; float vv = dot(v, v), f = max(0.0, 1.0 - vv / (R * R));
        s += f * max(0.0, dot(v, N) / sqrt(vv + 1e-5) - 0.16 - dist * 0.0004);
      }
      float ao = pow(clamp(1.0 - s / 12.0 * 3.6, 0.0, 1.0), 1.5);
      gl_FragColor = vec4(vec3(mix(ao, 1.0, smoothstep(50.0, 130.0, dist))), 1.0);
    }`, { tDepth: depth, uInv: inv, uPx: px, uScale: { value: 1 } });
  const blur = mk(HEAD + `uniform sampler2D tAO;
    void main(){ float z = at(vUv).z, s = 0.0, w = 0.0;
      for (int y = -2; y < 2; y++) for (int x = -2; x < 2; x++) { vec2 q = vUv + (vec2(float(x), float(y)) + 0.5) * uPx; float k = max(1e-3, 1.0 - abs(at(q).z - z) / (0.05 - z * 0.02)); s += texture2D(tAO, q).x * k; w += k; }
      gl_FragColor = vec4(vec3(s / w), 1.0); }`, { tDepth: depth, uInv: inv, uPx: px, tAO: { value: A.texture } });
  /* laid over the picture by multiplying; the shade is a dark warm blue, not black */
  const lay = mk('varying vec2 vUv; uniform sampler2D tAO; uniform float uK; void main(){ float a = mix(1.0, texture2D(tAO, vUv).x, uK); gl_FragColor = vec4(mix(vec3(0.13, 0.11, 0.16), vec3(1.0), a), 1.0); }', { tAO: { value: B.texture }, uK: strength },
    { transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.DstColorFactor, blendDst: THREE.ZeroFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
  const quad = new FullScreenQuad();
  const pass = new Pass(); pass.needsSwap = false;
  pass.setSize = (w, h) => { w = Math.max(1, Math.round(w / 2)); h = Math.max(1, Math.round(h / 2)); A.setSize(w, h); B.setSize(w, h); px.value.set(1 / w, 1 / h); };
  pass.render = (renderer, write, read) => {
    depth.value = read.depthTexture; find.uniforms.uScale.value = camera.projectionMatrix.elements[5] * 0.5;
    const auto = renderer.autoClear; renderer.autoClear = false;
    quad.material = find; renderer.setRenderTarget(A); quad.render(renderer);
    quad.material = blur; renderer.setRenderTarget(B); quad.render(renderer);
    quad.material = lay; renderer.setRenderTarget(read); quad.render(renderer);
    renderer.autoClear = auto;
  };
  pass.strength = strength;
  pass.dispose = () => { A.dispose(); B.dispose(); [find, blur, lay].forEach(m => m.dispose()); quad.dispose(); };
  return pass;
}

export function createDof(camera) {
  const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
  /* blur radius as a part of the picture's height: 0 at the focus, growing to uA in the far distance; in front of the focus it stays milder */
  const HEAD = `varying vec2 vUv; uniform sampler2D tDepth, tColor; uniform vec2 uNF; uniform float uFocus, uA;
    float distAt(vec2 uv){ float z = texture2D(tDepth, uv).x * 2.0 - 1.0; return 2.0 * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)); }
    float coc(float d){ return d > uFocus ? uA * (1.0 - uFocus / d) : min(uA * 0.6, uA * 0.22 * (uFocus / d - 1.0)); }`;
  const mk = (frag, uniforms) => new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending });
  const depth = { value: null }, color = { value: null }, nf = { value: new THREE.Vector2() }, focus = { value: 5 }, aperture = { value: 0 }, limit = { value: 1 }, asp = { value: 1 }, px = { value: new THREE.Vector2() };
  const base = { tDepth: depth, tColor: color, uNF: nf, uFocus: focus, uA: { value: 0 } };
  const opt = { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const H = new THREE.WebGLRenderTarget(4, 4, opt), B = new THREE.WebGLRenderTarget(4, 4, opt);
  /* half size: colour (very bright spots held back, or they turn into blotches) and distance */
  const half = mk(HEAD + 'void main(){ gl_FragColor = vec4(min(texture2D(tColor, vUv).rgb, vec3(5.0)), distAt(vUv)); }', base);
  /* a neighbour counts only as far as its own blur reaches; one behind this point never reaches further than this point's own blur, so sharp edges keep clear of halos */
  const blur = mk(HEAD + `uniform sampler2D tHalf; uniform float uAsp;
    void main(){
      vec4 m = texture2D(tHalf, vUv); float c0 = coc(m.a), n = 1.0, reach = 0.0; vec3 s = m.rgb;
      for (int i = 0; i < 32; i++) {
        float k = sqrt((float(i) + 0.5) / 32.0) * uA, t = float(i) * 2.39996323;
        vec4 q = texture2D(tHalf, vUv + vec2(cos(t) / uAsp, sin(t)) * k); float c = coc(q.a);
        if (q.a > m.a) c = min(c, c0 * 1.5); else if (q.a < m.a * 0.9 && q.a < uFocus) reach += smoothstep(k * 0.7, k * 1.1, c);
        float w = smoothstep(k * 0.75, k * 1.15, c); s += mix(s / n, q.rgb, w); n += 1.0;
      }
      gl_FragColor = vec4(s / n, clamp(reach / 32.0 * 2.0, 0.0, 1.0));
    }`, Object.assign({ tHalf: { value: H.texture }, uAsp: asp }, base));
  const join = mk(HEAD + `uniform sampler2D tBlur; uniform vec2 uPx;
    void main(){ vec4 b = texture2D(tBlur, vUv); vec2 o = uPx * 0.8;
      /* the nearest thing around this point decides, so thin ropes stay whole instead of breaking into dashes */
      float d = min(distAt(vUv), min(min(distAt(vUv + vec2(o.x, o.y)), distAt(vUv - vec2(o.x, o.y))), min(distAt(vUv + vec2(o.x, -o.y)), distAt(vUv + vec2(-o.x, o.y)))));
      float r = coc(d) / uPx.y; gl_FragColor = vec4(mix(texture2D(tColor, vUv).rgb, b.rgb, max(smoothstep(0.8, 2.6, r), b.a)), 1.0); }`, Object.assign({ tBlur: { value: B.texture }, uPx: px }, base));
  const quad = new FullScreenQuad(), pass = new Pass();
  pass.focus = focus; pass.aperture = aperture;
  pass.setSize = (w, h) => { px.value.set(1 / w, 1 / h); asp.value = w / h; limit.value = Math.min(1, w / h * 1.3); w = Math.max(1, Math.round(w / 2)); h = Math.max(1, Math.round(h / 2)); H.setSize(w, h); B.setSize(w, h); };
  pass.render = (renderer, write, read) => {
    depth.value = read.depthTexture; color.value = read.texture; nf.value.set(camera.near, camera.far); base.uA.value = Math.max(1e-5, aperture.value * limit.value);
    const auto = renderer.autoClear; renderer.autoClear = false;
    quad.material = half; renderer.setRenderTarget(H); quad.render(renderer);
    quad.material = blur; renderer.setRenderTarget(B); quad.render(renderer);
    quad.material = join; renderer.setRenderTarget(write); quad.render(renderer);
    renderer.autoClear = auto;
  };
  pass.dispose = () => { H.dispose(); B.dispose(); [half, blur, join].forEach(m => m.dispose()); quad.dispose(); };
  return pass;
}
