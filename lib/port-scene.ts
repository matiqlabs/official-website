import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/*
 * Golden-hour container terminal, built procedurally at real-world scale (metres, seconds).
 * Ocean to −Z, land to +Z, quay wall along Z = 0. Water surface at Y = −3.
 * Everything that moves: ship-to-shore cranes discharging onto terminal tractors,
 * yard gantries, highway trucks and cars, an outbound vessel.
 */

export type Anchor = { x: number; y: number; visible: boolean };
export type PortSceneMode = 'evening' | 'night';
export type PortSceneOptions = { still?: boolean; mode?: PortSceneMode; deferStart?: boolean; onFrame?: (anchors: Record<'truck' | 'vessel', Anchor>) => void; onReady?: () => void };
export type PortScene = { dispose(): void; setPaused(paused: boolean): void; setMode(mode: PortSceneMode): void };

const WATER_Y = -3;
const SUN = new THREE.Vector3(0.695, 0.072, -0.719).normalize();
const MOON_DIR = new THREE.Vector3(0.38, 0.16, -0.91).normalize();
const PAL = {
  zenith: '#1c2638', sky: '#4f5d74', horizon: '#e0a07a', glow: '#ffc98e',
  fog: '#c39a83', deep: '#0b2029', sun: '#ffb47a', hemiSky: '#98aac4', hemiGround: '#4d4038',
};
const NIGHT_PAL = {
  zenith: '#020611', sky: '#071226', horizon: '#16283f', glow: '#a9c7ff',
  fog: '#0a1526', deep: '#01050c', sun: '#b9d2ff', hemiSky: '#6685b5', hemiGround: '#202c3e',
};
const FOG = 0.00052;

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const col = (hex: string) => new THREE.Color(hex);
const ease = (x: number) => x * x * (3 - 2 * x);
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/* ---------------------------------------------------------------- geometry helpers */
type Geo = THREE.BufferGeometry;
function paint(g: Geo, hex: string) {
  const c = col(hex);
  const n = g.attributes.position.count;
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
function box(w: number, h: number, d: number, x: number, y: number, z: number, hex: string) {
  return paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), hex);
}
const UP = new THREE.Vector3(0, 1, 0);
function beam(a: [number, number, number], b: [number, number, number], w: number, hex: string, d = w) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b);
  const len = va.distanceTo(vb);
  const g = new THREE.BoxGeometry(w, len, d);
  const q = new THREE.Quaternion().setFromUnitVectors(UP, vb.clone().sub(va).normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(va.clone().add(vb).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1)));
  return paint(g, hex);
}
function cyl(r: number, h: number, x: number, y: number, z: number, hex: string, axis: 'x' | 'y' | 'z' = 'y', seg = 10) {
  const g = new THREE.CylinderGeometry(r, r, h, seg);
  if (axis === 'x') g.rotateZ(Math.PI / 2);
  if (axis === 'z') g.rotateX(Math.PI / 2);
  return paint(g.translate(x, y, z), hex);
}
// Extruded polygons for swept aircraft surfaces. Points are [x, z] for horizontal
// surfaces and [x, y] for vertical ones; both produce real bevelled-looking fins/wings.
function prismXZ(points: Array<[number, number]>, thickness: number, y: number, hex: string) {
  const shape = new THREE.Shape();
  points.forEach(([x, z], i) => i ? shape.lineTo(x, z) : shape.moveTo(x, z));
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, steps: 1 });
  g.rotateX(Math.PI / 2).translate(0, y + thickness / 2, 0);
  return paint(g, hex);
}
function prismXY(points: Array<[number, number]>, thickness: number, z: number, hex: string) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y));
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, steps: 1 });
  g.translate(0, 0, z - thickness / 2);
  return paint(g, hex);
}
function merge(parts: Geo[]) {
  const clean = parts.map(p => {
    const g = p.index ? p.toNonIndexed() : p;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
    return g;
  });
  const out = mergeGeometries(clean);
  parts.forEach(p => p.dispose());
  return out;
}

/* ---------------------------------------------------------------- textures */
function corrugationNormalMap() {
  const w = 128, c = document.createElement('canvas');
  c.width = w; c.height = 2;
  const g = c.getContext('2d')!;
  const img = g.createImageData(w, 2);
  const ribs = 16;
  for (let x = 0; x < w; x++) {
    const s = ((x / w) * ribs) % 1;
    const slope = s < 0.18 ? 1.6 : s < 0.5 ? 0 : s < 0.68 ? -1.6 : 0;
    const n = new THREE.Vector3(-slope * 0.55, 0, 1).normalize();
    for (let y = 0; y < 2; y++) {
      const i = (y * w + x) * 4;
      img.data[i] = (n.x * 0.5 + 0.5) * 255; img.data[i + 1] = 128; img.data[i + 2] = (n.z * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(3, 1);
  return t;
}
function concreteTexture() {
  const s = 512, c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d')!;
  g.fillStyle = '#8a857d'; g.fillRect(0, 0, s, s);
  const r = rng(11);
  for (let i = 0; i < 9000; i++) {
    const v = 110 + r() * 50;
    g.fillStyle = `rgba(${v},${v - 4},${v - 10},${0.05 + r() * 0.08})`;
    g.fillRect(r() * s, r() * s, 1 + r() * 3, 1 + r() * 3);
  }
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(40,36,32,${0.04 + r() * 0.06})`;
    g.beginPath(); g.ellipse(r() * s, r() * s, 10 + r() * 60, 6 + r() * 30, r() * 3, 0, 7); g.fill();
  }
  g.strokeStyle = 'rgba(40,38,34,.35)'; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * s / 4, 0); g.lineTo(i * s / 4, s); g.stroke(); g.beginPath(); g.moveTo(0, i * s / 4); g.lineTo(s, i * s / 4); g.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function roadTexture() {
  const w = 256, h = 256, c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d')!;
  g.fillStyle = '#3a3a3b'; g.fillRect(0, 0, w, h);
  const r = rng(5);
  for (let i = 0; i < 4000; i++) { const v = 45 + r() * 30; g.fillStyle = `rgba(${v},${v},${v},.25)`; g.fillRect(r() * w, r() * h, 1, 1); }
  // 26 m wide: median 4 m in the middle, three 3.6 m lanes each side
  const px = (m: number) => (m / 26) * w;
  g.fillStyle = '#4a4a44'; g.fillRect(px(11.2), 0, px(3.6), h);
  g.fillStyle = 'rgba(235,232,220,.85)';
  for (const m of [0.4, 11, 15, 25.6]) g.fillRect(px(m) - 1, 0, 2, h);
  for (const m of [4, 7.6, 18.4, 22]) for (let y = 0; y < h; y += 64) g.fillRect(px(m) - 1, y, 2, 30);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/* ---------------------------------------------------------------- shaders */
const SKY_GLSL = /* glsl */ `
uniform vec3 uZenith; uniform vec3 uSky; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uSunDir;
vec3 skyColor(vec3 d) {
  float h = d.y;
  vec3 c = mix(uHorizon, uSky, smoothstep(0.0, 0.2, h));
  c = mix(c, uZenith, smoothstep(0.18, 0.75, h));
  float s = max(dot(d, uSunDir), 0.0);
  float band = exp(-abs(h - 0.02) * 10.0);
  c += uGlow * (pow(s, 5.0) * 0.5 + pow(s, 40.0) * 0.9) * (0.35 + 0.65 * band);
  return c;
}
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, v = 0.0; for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }
`;

function skyMaterial(uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false, uniforms,
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `${SKY_GLSL}
      uniform float uTime; uniform float uNight; uniform vec3 uMoonDir; varying vec3 vDir;
      float hash31(vec3 p) { p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
      void main(){
        vec3 d = normalize(vDir);
        vec3 nightSky = mix(vec3(0.018, 0.035, 0.070), vec3(0.004, 0.010, 0.026), smoothstep(0.0, 0.65, d.y));
        nightSky += vec3(0.012, 0.022, 0.040) * exp(-abs(d.y) * 8.0);
        vec3 c = mix(skyColor(d), nightSky, uNight);
        float s = max(dot(d, uSunDir), 0.0);
        if (d.y > 0.0) {
          vec2 uv = d.xz / (d.y + 0.1);
          float n = fbm(uv * vec2(0.9, 3.6) + vec2(uTime * 0.003, 0.0));
          float cl = smoothstep(0.52, 0.85, n) * smoothstep(0.42, 0.04, d.y);
          vec3 cc = mix(uSky * 0.75, uGlow * 1.35, pow(s, 3.0) * 0.9 + 0.1);
          c = mix(c, cc, cl * 0.55 * (1.0 - uNight));
        }
        c += uGlow * (9.0 * smoothstep(0.99986, 0.99993, s) + pow(s, 900.0) * 1.4) * (1.0 - uNight);
        c = mix(c, uHorizon * 0.92, smoothstep(0.0, -0.04, d.y) * (1.0 - uNight));

        // Moon + soft halo. Fixed in the sky while the camera drifts below it.
        float md = dot(d, uMoonDir);
        float moon = smoothstep(0.99978, 0.99990, md);
        float moonHalo = pow(max(md, 0.0), 260.0);
        c += uNight * (vec3(1.25, 1.35, 1.55) * moon + vec3(0.05, 0.08, 0.14) * moonHalo);

        // Stable star field: cells on the sky direction, so stars do not swim with the camera.
        if (uNight > 0.001 && d.y > -0.02) {
          vec3 sp = d * 240.0;
          vec3 cell = floor(sp);
          vec3 f = fract(sp) - 0.5;
          float h = hash31(cell);
          float twinkle = 0.75 + 0.25 * sin(uTime * (1.0 + h * 2.0) + h * 40.0);
          float star = smoothstep(0.22, 0.0, length(f)) * step(0.975, h) * twinkle;
          c += vec3(0.75, 0.85, 1.0) * star * uNight * smoothstep(-0.02, 0.12, d.y) * 2.5;
        }
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function waterMaterial(uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `varying vec3 vWorld; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${SKY_GLSL}
      uniform float uTime; uniform vec3 uDeep; uniform vec3 uFog; uniform float uFogDensity;
      varying vec3 vWorld;
      vec2 grad(vec2 p, float dist) {
        vec2 g = vec2(0.0);
        #define W(dx, dz, L, A) { vec2 k = normalize(vec2(dx, dz)) * (6.2831853 / L); float ph = dot(k, p) - sqrt(9.81 * length(k)) * uTime; g += A * k * cos(ph) * exp(-dist / (L * 70.0)); }
        W(0.3, 1.0, 61.0, 0.55)
        W(-0.5, 1.0, 29.0, 0.30)
        W(0.9, 0.6, 13.0, 0.13)
        W(-0.2, 1.0, 6.3, 0.06)
        W(1.0, 0.2, 3.4, 0.032)
        W(-0.7, 0.7, 1.9, 0.016)
        W(0.4, 0.9, 1.1, 0.009)
        return g;
      }
      void main(){
        vec3 toCam = cameraPosition - vWorld; float dist = length(toCam); vec3 V = toCam / dist;
        vec2 g = grad(vWorld.xz, dist);
        g += (vec2(fbm(vWorld.xz * 0.08 + uTime * 0.05), fbm(vWorld.zx * 0.08 - uTime * 0.04)) - 0.5) * 0.12 * exp(-dist / 600.0);
        vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
        float ndv = max(dot(N, V), 0.0);
        float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
        vec3 R = reflect(-V, N); R.y = abs(R.y);
        vec3 refl = skyColor(R);
        vec3 body = uDeep * (0.55 + 0.45 * smoothstep(-0.2, 0.6, dot(N, uSunDir)));
        vec3 c = mix(body, refl, clamp(fres, 0.0, 1.0));
        float rs = max(dot(R, uSunDir), 0.0);
        c += uGlow * (pow(rs, 1400.0) * 70.0 + pow(rs, 160.0) * 1.6 + pow(rs, 18.0) * 0.12);
        float f = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        c = mix(c, uFog, f);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

function glowMaterial(scale: THREE.IUniform, intensity = 1) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    uniforms: { uScale: scale, uIntensity: { value: intensity }, uFogDensity: { value: FOG } },
    vertexShader: `attribute float aSize; attribute vec3 aColor; uniform float uScale; uniform float uFogDensity; varying vec3 vColor; varying float vFade;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; float d = -mv.z;
        gl_PointSize = max(aSize * uScale / d, 1.6); vColor = aColor; vFade = exp(-uFogDensity * uFogDensity * d * d * 0.6) * clamp(aSize * uScale / d / 2.0, 0.25, 1.0); }`,
    fragmentShader: `uniform float uIntensity; varying vec3 vColor; varying float vFade;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c) * 2.0; if (r > 1.0) discard;
        float a = exp(-r * r * 5.0) * 0.55 + exp(-r * r * 38.0);
        gl_FragColor = vec4(vColor * a * vFade * uIntensity, 1.0); }`,
  });
}

class Glows {
  points: THREE.Points;
  pos: Float32Array; color: Float32Array; size: Float32Array;
  n = 0;
  constructor(max: number, material: THREE.ShaderMaterial) {
    this.pos = new Float32Array(max * 3); this.color = new Float32Array(max * 3); this.size = new Float32Array(max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.color, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    g.setDrawRange(0, 0);
    this.points = new THREE.Points(g, material);
    this.points.frustumCulled = false;
  }
  add(x: number, y: number, z: number, hex: string, size: number, power = 1) {
    if (this.n >= this.pos.length / 3) return -1; // budget exhausted (lite mode) — skip
    const i = this.n++;
    const c = col(hex).multiplyScalar(power);
    this.pos.set([x, y, z], i * 3); this.color.set([c.r, c.g, c.b], i * 3); this.size[i] = size;
    this.points.geometry.setDrawRange(0, this.n);
    return i;
  }
  set(i: number, x: number, y: number, z: number) { if (i < 0) return; this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z; }
  flush() { this.points.geometry.attributes.position.needsUpdate = true; }
}

/* ---------------------------------------------------------------- palettes */
const BOX_COLORS: [string, number][] = [
  ['#3f8fb5', 3], ['#2c4f86', 3], ['#d6c592', 2], ['#2f6a48', 2], ['#cf6430', 2], ['#9a2f2b', 2], ['#a5336a', 1],
  ['#76432f', 2], ['#b5b6b2', 3], ['#dddbd3', 2], ['#2c6d80', 1], ['#4b4f55', 2], ['#b8862f', 1],
];
const BOX_TOTAL = BOX_COLORS.reduce((s, [, w]) => s + w, 0);
function boxColor(r: () => number) {
  let k = r() * BOX_TOTAL;
  for (const [hex, w] of BOX_COLORS) { k -= w; if (k <= 0) return col(hex).offsetHSL(0, (r() - 0.5) * 0.06, (r() - 0.5) * 0.07); }
  return col('#888');
}

/* ---------------------------------------------------------------- vehicles */
// Semi-trailer rig, forward = +X, origin at the rear of the trailer, ~18 m long.
function truckGeometry() {
  const P = '#ffffff', D = '#17191c', G = '#3a3d42', T = '#22262c';
  const parts = [
    box(12.4, 0.45, 2.3, 6.2, 1.15, 0, G), // trailer chassis
    box(5.4, 0.5, 2.0, 15, 0.95, 0, D),     // tractor frame
    box(2.4, 2.6, 2.5, 16.9, 2.55, 0, P),   // cab
    box(1.2, 1.5, 2.48, 15.3, 3.1, 0, P),   // sleeper
    box(0.08, 1.05, 2.2, 18.13, 2.95, 0, '#101418'), // windscreen
    box(0.2, 0.55, 2.5, 18.15, 1.45, 0, '#5d6066'),   // bumper
    box(1.2, 0.6, 0.5, 15.2, 1.2, 1.25, '#9a9ea4'),   // fuel tank
  ];
  for (const x of [1.4, 2.7, 4.0, 14.6, 17.1]) for (const z of [-1.05, 1.05]) parts.push(cyl(0.52, 0.5, x, 0.52, z, T, 'z', 12));
  return merge(parts);
}
function carGeometry() {
  const P = '#ffffff';
  return merge([
    box(4.4, 0.75, 1.8, 0, 0.62, 0, P),
    box(2.4, 0.6, 1.62, -0.2, 1.28, 0, '#1a1f26'),
    box(2.2, 0.08, 1.6, -0.2, 1.62, 0, P),
    ...[-1.4, 1.4].flatMap(x => [-0.82, 0.82].map(z => cyl(0.33, 0.25, x, 0.33, z, '#1b1d20', 'z', 10))),
  ]);
}

/* ---------------------------------------------------------------- aircraft */
// Stylized twin-engine airliner, forward = +X. One merged mesh = one draw call.
function airplaneGeometry() {
  const W = '#596573', D = '#1b2330', G = '#8f9bab';
  return merge([
    // A320neo narrow-body fuselage and nose.
    cyl(2.2, 32, 0, 0, 0, W, 'x', 10),
    paint(new THREE.ConeGeometry(2.2, 7, 10).rotateZ(-Math.PI / 2).translate(19.5, 0, 0), W),
    box(5, 0.45, 2.8, 14, 1.7, 0, G),          // flight deck glazing
    // Swept wings + A320neo-style winglets.
    prismXZ([[8, 2], [-3, 17], [-10, 17], [-6, 2], [-6, -2], [-10, -17], [-3, -17], [8, -2]], 0.5, -0.25, W),
    prismXY([[-7, 0], [-9, 3.6], [-12, 3.6], [-10, 0]], 0.28, 17, W),
    prismXY([[-7, 0], [-9, 3.6], [-12, 3.6], [-10, 0]], 0.28, -17, W),
    // Tailplanes and swept vertical stabilizer.
    prismXZ([[-9, 2], [-15, 8], [-21, 8], [-18, 2], [-18, -2], [-21, -8], [-15, -8], [-9, -2]], 0.35, 0.7, W),
    prismXY([[-9, 1], [-15, 9], [-21, 9], [-18, 1]], 0.6, 0, W),
    box(9, 1.6, 2.6, -14, 1.0, 0, D),
    box(2.0, 0.3, 1.3, -17.5, 4.3, 0, D),
    // Two high-bypass engines.
    ...[-6, 6].flatMap(z => [
      cyl(1.15, 6, 0, -2.6, z, D, 'x', 9),
      box(3.6, 1.4, 0.7, -0.3, -1.4, z, W),
    ]),
  ]);
}

/* ---------------------------------------------------------------- ship */
function buildShip(r: () => number, L: number, B: number, boxMat: THREE.Material, boxGeo: Geo, opts: { gaps?: number[] } = {}) {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  const hb = B / 2;
  shape.moveTo(-L / 2, -hb + 4);
  shape.quadraticCurveTo(-L / 2, -hb, -L / 2 + 5, -hb);
  shape.lineTo(L / 2 - 62, -hb);
  shape.bezierCurveTo(L / 2 - 22, -hb, L / 2 - 2, -B * 0.18, L / 2 + 3, 0);
  shape.bezierCurveTo(L / 2 - 2, B * 0.18, L / 2 - 22, hb, L / 2 - 62, hb);
  shape.lineTo(-L / 2 + 5, hb);
  shape.quadraticCurveTo(-L / 2, hb, -L / 2, hb - 4);
  shape.closePath();
  const H = 26;
  const hull = new THREE.ExtrudeGeometry(shape, { depth: H, steps: 26, bevelEnabled: false, curveSegments: 18 });
  hull.rotateX(-Math.PI / 2).translate(0, -12, 0);
  const pos = hull.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const red = col('#5e2420'), dark = col('#1b2026'), deck = col('#4d5258');
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const c = y > 13.9 ? deck : y < 0.6 ? red : y < 1.4 ? col('#c9c6bf') : dark;
    colors.set([c.r, c.g, c.b], i * 3);
  }
  hull.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  hull.deleteAttribute('uv');
  hull.computeVertexNormals();

  const W = '#e4e2dc', DK = '#151a20';
  const ax = -L / 2 + 30;
  const top = [
    box(18, 2, B - 6, ax, 15, 0, W),
    box(16, 30, B - 10, ax, 29, 0, W),
    box(10, 3, B + 1, ax + 2, 45.5, 0, W), // bridge wings
    box(10.2, 1.6, B + 1.1, ax + 2, 45.2, 0, DK),
    cyl(2.6, 26, -L / 2 + 13, 27, 0, '#2a2f36'),
    box(6, 3, 6, -L / 2 + 13, 40, 0, '#a8322b'),
    box(1, 10, 1, ax + 2, 52, 0, '#cfcdc6'), // mast
    box(10, 5, 14, L / 2 - 16, 15.5, 0, W), // forecastle
  ];
  for (let i = 0; i < 9; i++) top.push(box(16.3, 1, B - 9.6, ax, 16 + i * 3.1, 0, DK));
  // hatch covers
  const bays: number[] = [];
  for (let x = ax + 16; x < L / 2 - 34; x += 13.2) bays.push(x);
  bays.forEach(x => top.push(box(12.6, 1.2, B - 6, x, 14.6, 0, '#5b4a3c')));
  const superstructure = merge(top);
  const vmat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, metalness: 0.15 });
  const hullMesh = new THREE.Mesh(hull, vmat);
  const supMesh = new THREE.Mesh(superstructure, vmat);
  hullMesh.castShadow = supMesh.castShadow = true;
  hullMesh.receiveShadow = supMesh.receiveShadow = true;
  group.add(hullMesh, supMesh);

  const rows = Math.floor((B - 5) / 2.5);
  const mats: THREE.Matrix4[] = [];
  const colors2: THREE.Color[] = [];
  const m = new THREE.Matrix4();
  bays.forEach((x, bi) => {
    const mid = 1 - Math.abs(bi / (bays.length - 1) - 0.55) * 1.1;
    const base = opts.gaps?.includes(bi) ? 1 + Math.floor(r() * 2) : Math.round(4 + mid * 3 + r() * 1.5);
    for (let row = 0; row < rows; row++) {
      const edge = Math.min(row, rows - 1 - row);
      const tiers = Math.max(0, base - (edge < 1 ? 2 : edge < 2 ? 1 : 0) - (r() < 0.12 ? 1 : 0));
      for (let t = 0; t < tiers; t++) {
        m.makeTranslation(x, 16.5 + t * 2.62, (row - (rows - 1) / 2) * 2.5);
        mats.push(m.clone()); colors2.push(boxColor(r));
      }
    }
  });
  const boxes = new THREE.InstancedMesh(boxGeo, boxMat, mats.length);
  mats.forEach((mm, i) => { boxes.setMatrixAt(i, mm); boxes.setColorAt(i, colors2[i]); });
  boxes.castShadow = boxes.receiveShadow = true;
  group.add(boxes);
  return { group, bays, deckTop: (bi: number) => bi };
}

/* ---------------------------------------------------------------- ship-to-shore crane */
function stsCraneGeometry() {
  const S = '#dcd9d2', S2 = '#c9c6be', DK = '#2b2f35', BL = '#56708a';
  const p: Geo[] = [];
  for (const x of [-9, 9]) {
    p.push(beam([x, 0, 4], [x, 46, 4], 2.2, S), beam([x, 0, 34], [x, 46, 34], 2.2, S));
    p.push(beam([x, 46, 4], [x, 46, 34], 2.0, S), beam([x, 16, 4], [x, 16, 34], 1.4, S2), beam([x, 16, 4], [x, 46, 34], 0.9, S2));
    p.push(box(3, 2, 6, x, 1, 4, DK), box(3, 2, 6, x, 1, 34, DK));
    p.push(beam([x, 47, 6], [x * 0.45, 84, 24], 1.5, S), beam([x, 47, 34], [x * 0.45, 84, 24], 1.5, S));
    p.push(beam([x * 0.45, 84, 24], [x * 0.4, 49.5, -64], 0.6, S2), beam([x * 0.45, 84, 24], [x * 0.4, 49.5, 56], 0.6, S2));
  }
  p.push(beam([-9, 16, 4], [9, 16, 4], 1.6, S), beam([-9, 16, 34], [9, 16, 34], 1.6, S));
  p.push(beam([-9, 46, 4], [9, 46, 4], 1.8, S), beam([-9, 46, 34], [9, 46, 34], 1.8, S));
  p.push(beam([-4.05, 84, 24], [4.05, 84, 24], 1.2, S));
  for (const x of [-3.6, 3.6]) p.push(box(1.6, 3.2, 122, x, 49, -4, S));
  for (let z = -60; z < 56; z += 8) p.push(box(7.2, 0.4, 0.4, 0, 47.6, z, S2));
  p.push(box(12, 7, 15, 0, 54.5, 44, BL), box(12.2, 0.6, 15.2, 0, 58.2, 44, S));
  p.push(box(2.4, 0.5, 1.2, 0, 50.8, -64, '#a8322b'));
  return merge(p);
}

/* ---------------------------------------------------------------- yard gantry (RTG) */
function rtgGeometry() {
  const Y = '#d9b44a', DK = '#26292e';
  const p: Geo[] = [];
  for (const x of [-7, 7]) {
    for (const z of [-14, 14]) { p.push(beam([x, 0, z], [x, 22, z], 1.1, Y)); p.push(box(1.6, 1.4, 3.2, x, 0.7, z, DK)); }
    p.push(beam([x, 22, -14.5], [x, 22, 14.5], 1.6, Y), beam([x, 4, -14], [x, 4, 14], 0.9, Y));
  }
  for (const z of [-14, 14]) p.push(beam([-7, 21.5, z], [7, 21.5, z], 1.2, Y));
  p.push(box(4, 3, 4, 0, 24, 12, '#e8e4da'), box(2.5, 2.2, 2.5, 0, 19.5, -6, '#2f3338'));
  return merge(p);
}

/* ---------------------------------------------------------------- paths */
function loopPath(cx: number, x0: number, x1: number, z0: number, z1: number, r: number) {
  // rounded rectangle starting at (cx, z0) heading −X, counter-clockwise when viewed from above
  const path = new THREE.CurvePath<THREE.Vector3>();
  const v = (x: number, z: number) => new THREE.Vector3(x, 0, z);
  const L = (a: THREE.Vector3, b: THREE.Vector3) => path.add(new THREE.LineCurve3(a, b));
  const Q = (a: THREE.Vector3, c: THREE.Vector3, b: THREE.Vector3) => path.add(new THREE.QuadraticBezierCurve3(a, c, b));
  L(v(cx, z0), v(x0 + r, z0)); Q(v(x0 + r, z0), v(x0, z0), v(x0, z0 + r));
  L(v(x0, z0 + r), v(x0, z1 - r)); Q(v(x0, z1 - r), v(x0, z1), v(x0 + r, z1));
  L(v(x0 + r, z1), v(x1 - r, z1)); Q(v(x1 - r, z1), v(x1, z1), v(x1, z1 - r));
  L(v(x1, z1 - r), v(x1, z0 + r)); Q(v(x1, z0 + r), v(x1, z0), v(x1 - r, z0));
  L(v(x1 - r, z0), v(cx, z0));
  return path;
}

function ribbon(curve: THREE.Curve<THREE.Vector3>, width: number, segs: number, vScale: number, y: number) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const len = curve.getLength();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = curve.getPointAt(t), tan = curve.getTangentAt(t);
    const side = new THREE.Vector3(-tan.z, 0, tan.x).normalize();
    const a = p.clone().addScaledVector(side, -width / 2), b = p.clone().addScaledVector(side, width / 2);
    pos.push(a.x, y, a.z, b.x, y, b.z);
    uv.push(0, (t * len) / vScale, 1, (t * len) / vScale);
    if (i < segs) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* ================================================================== mount */
export function mountPortScene(host: HTMLElement, opts: PortSceneOptions = {}): PortScene {
  const r = rng(20260501);
  // Phones and low-core devices get a lighter render: no MSAA, no shadow pass, capped pixel ratio.
  // (The frame loop still steps quality down further if the first frames run slow.)
  const lite = window.innerWidth < 820 || (navigator.hardwareConcurrency || 8) <= 4;
  const renderer = new THREE.WebGLRenderer({ antialias: !lite, powerPreference: 'high-performance' });
  let dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(col(PAL.fog), FOG);
  const camera = new THREE.PerspectiveCamera(30, 1, 2, 12000);

  const shared = {
    uZenith: { value: col(PAL.zenith) }, uSky: { value: col(PAL.sky) }, uHorizon: { value: col(PAL.horizon) },
    uGlow: { value: col(PAL.glow) }, uSunDir: { value: SUN.clone() }, uTime: { value: 0 },
    uNight: { value: opts.mode === 'night' ? 1 : 0 }, uMoonDir: { value: MOON_DIR.clone() },
  };

  /* sky + light */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(10000, 32, 16), skyMaterial(shared));
  sky.renderOrder = -1;
  scene.add(sky);
  const hemi = new THREE.HemisphereLight(col(PAL.hemiSky), col(PAL.hemiGround), 1.05);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(col(PAL.sun), 3.0);
  const sunTarget = new THREE.Object3D();
  sunTarget.position.set(-40, 0, 140);
  sun.target = sunTarget;
  sun.position.copy(sunTarget.position).addScaledVector(SUN, 1600);
  sun.castShadow = !lite;
  sun.shadow.mapSize.set(lite ? 1024 : 2048, lite ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -760, right: 760, top: 520, bottom: -520, near: 100, far: 3400 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.6;
  scene.add(sun, sunTarget);
  // Broad, shadow-free flood fill represents the terminal's lighting grid at night.
  // It keeps vehicles and containers readable without flattening the moonlit sky.
  const flood = new THREE.DirectionalLight(col('#d7e2f5'), 0);
  flood.position.set(-300, 520, 700);
  scene.add(flood);

  /* water */
  const waterMat = waterMaterial({ ...shared, uDeep: { value: col(PAL.deep) }, uFog: { value: col(PAL.fog) }, uFogDensity: { value: FOG } });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(24000, 12000, 1, 1), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.position.set(0, WATER_Y, -6000);
  scene.add(water);

  /* land */
  const concrete = concreteTexture();
  concrete.repeat.set(220, 110);
  const groundMat = new THREE.MeshStandardMaterial({ map: concrete, roughness: 0.96, color: col('#c9c2b8') });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(8800, 4400), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, 0, 2200);
  ground.receiveShadow = true;
  scene.add(ground);
  const scrubMat = new THREE.MeshStandardMaterial({ color: col('#575338'), roughness: 1 });
  const scrub = new THREE.Mesh(new THREE.PlaneGeometry(8800, 3800), scrubMat);
  scrub.rotation.x = -Math.PI / 2;
  scrub.position.set(0, 0.03, 470 + 1900);
  scrub.receiveShadow = true;
  scene.add(scrub);

  const statics: Geo[] = [];
  statics.push(box(8800, 7, 3, 0, -3.5, -1.5, '#8d887f')); // quay wall
  for (let x = -900; x <= 900; x += 22) statics.push(box(2.2, 2.4, 1, x, -1.6, -3.4, '#1b1d20')); // fenders
  for (let x = -880; x <= 880; x += 14) statics.push(cyl(0.45, 0.9, x, 0.45, -0.6, '#2a2c30')); // bollards
  // breakwater and light
  statics.push(beam([-700, -1, -6], [-760, -1, -520], 16, '#6d685f', 6), beam([-760, -1, -520], [-380, -1, -640], 14, '#6d685f', 6));
  statics.push(cyl(2.2, 16, -380, 6, -640, '#d9d4ca'), cyl(2.3, 3, -380, 12, -640, '#a8322b'));
  // distant headland
  const ridge: Geo[] = [];
  for (let i = 0; i < 26; i++) {
    const x = 700 + i * 160 + r() * 60, h = 26 + Math.sin(i * 0.5) * 22 + r() * 24;
    ridge.push(box(260, h, 300, x, h / 2 - 3, -3000 - r() * 300, '#56606a'));
  }
  // sheds behind the yard
  for (const [x, w] of [[-980, 150], [-780, 120]] as const) {
    statics.push(box(w, 14, 46, x, 7, 384, '#8b8f93'), box(w + 2, 1.2, 48, x, 14.4, 384, '#a3a7aa'));
  }
  statics.push(box(36, 22, 24, 760, 11, 300, '#b7b3aa'));
  for (let i = 0; i < 6; i++) statics.push(box(36.4, 1, 24.4, 760, 3 + i * 3.4, 300, '#2a3038'));
  // distant city along the coast to the right
  const city: Geo[] = [];
  for (let i = 0; i < 170; i++) {
    const x = 900 + r() * 3000, z = -2700 - r() * 500, h = 12 + Math.pow(r(), 2.2) * 95, w = 18 + r() * 30;
    city.push(box(w, h, w * (0.7 + r() * 0.6), x, h / 2, z, ['#6c7076', '#7d7a74', '#5c6168'][i % 3]));
  }
  const staticMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.05 });
  const staticMesh = new THREE.Mesh(merge(statics), staticMat);
  staticMesh.castShadow = staticMesh.receiveShadow = true;
  const farMesh = new THREE.Mesh(merge([...ridge, ...city]), staticMat);
  farMesh.receiveShadow = true;
  scene.add(staticMesh, farMesh);

  /* containers */
  const boxGeo = new THREE.BoxGeometry(12.19, 2.59, 2.44);
  const boxMat = new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0.25, normalMap: corrugationNormalMap(), normalScale: new THREE.Vector2(0.9, 0.9) });

  /* glows */
  const scaleU = { value: 600 };
  const lamps = new Glows(lite ? 1200 : 2600, glowMaterial(scaleU, 1));
  const blinkMat = glowMaterial(scaleU, 1);
  const blink = new Glows(80, blinkMat);
  const moving = new Glows(lite ? 420 : 900, glowMaterial(scaleU, 1));
  scene.add(lamps.points, blink.points, moving.points);

  /* docked ship */
  const SHIP_L = 300, SHIP_B = 46, SHIP_Z = -30;
  const CRANE_X = [-108, -40, 28, 96];
  const docked = buildShip(r, SHIP_L, SHIP_B, boxMat, boxGeo, { gaps: [5, 10] });
  docked.group.position.set(-6, WATER_Y, SHIP_Z);
  scene.add(docked.group);
  lamps.add(-6 - SHIP_L / 2 + 32, WATER_Y + 56, SHIP_Z, '#ffffff', 2.2, 1.4);

  /* outbound vessel + anchored vessel */
  const outbound = buildShip(r, 280, 42, boxMat, boxGeo);
  outbound.group.position.set(0, WATER_Y, -900);
  scene.add(outbound.group);
  const anchored = buildShip(r, 240, 38, boxMat, boxGeo);
  anchored.group.position.set(380, WATER_Y, -1900);
  anchored.group.rotation.y = 0.5;
  scene.add(anchored.group);
  const navA = blink.add(0, 0, 0, '#ff5a3c', 4, 1.2);
  const navB = moving.add(0, 0, 0, '#fff4dd', 4, 1.4);

  // wake behind the outbound vessel
  const wake = new THREE.Mesh(new THREE.PlaneGeometry(520, 90, 1, 1), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: shared.uTime },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float uTime; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        float along = vUv.x; float across = abs(vUv.y - 0.5) * 2.0;
        float spread = mix(0.08, 1.0, 1.0 - along);
        float core = smoothstep(spread, spread * 0.2, across);
        float foam = n(vec2(vUv.x * 120.0 + uTime * 0.6, vUv.y * 30.0)) * n(vec2(vUv.x * 40.0, vUv.y * 12.0 - uTime * 0.2));
        float a = core * smoothstep(0.0, 0.6, along) * (0.25 + foam) * 0.42;
        gl_FragColor = vec4(vec3(0.82, 0.8, 0.76), a);
      }`,
  }));
  wake.rotation.x = -Math.PI / 2;
  scene.add(wake);

  /* ship-to-shore cranes */
  const craneMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.3 });
  const craneGeo = stsCraneGeometry();
  const trolleyGeo = merge([box(8, 2.4, 7, 0, 0, 0, '#cfcbc3'), box(3, 2.4, 2.6, 0, -2.2, 2.4, '#3b4654')]);
  const spreaderGeo = merge([box(12.6, 0.7, 2.7, 0, 0, 0, '#c99d2a'), box(2, 1.2, 1.6, 0, 0.9, 0, '#2a2c30')]);
  const cableGeo = new THREE.BoxGeometry(0.12, 1, 0.12).translate(0, -0.5, 0);
  const cableMat = new THREE.MeshBasicMaterial({ color: col('#2a2d31') });
  type Crane = { x: number; phase: number; trolley: THREE.Mesh; spreader: THREE.Mesh; cables: THREE.Mesh[] };
  const cranes: Crane[] = CRANE_X.map((x, i) => {
    const g = new THREE.Mesh(craneGeo, craneMat);
    g.position.set(x, 0, 0); g.castShadow = g.receiveShadow = true;
    const trolley = new THREE.Mesh(trolleyGeo, craneMat);
    const spreader = new THREE.Mesh(spreaderGeo, craneMat);
    trolley.castShadow = spreader.castShadow = true;
    const cables = [-3.5, 3.5].map(() => new THREE.Mesh(cableGeo, cableMat));
    scene.add(g, trolley, spreader, ...cables);
    blink.add(x, 86.5, 24, '#ff3b2f', 5, 1.3);
    blink.add(x, 51.5, -64, '#ff3b2f', 4, 1.3);
    for (const z of [-40, -20, 0]) lamps.add(x, 46.6, z, '#fff1d6', 7, 0.8);
    return { x, phase: [0.05, 0.47, 0.26, 0.71][i], trolley, spreader, cables };
  });

  /* yard */
  const yardM: THREE.Matrix4[] = [], yardC: THREE.Color[] = [];
  const m4 = new THREE.Matrix4();
  const BLOCK_Z = [84, 126, 168, 210, 252, 294];
  const BLOCK_X: number[] = [];
  for (let x = -560; x < 480; x += 98) BLOCK_X.push(x);
  for (const bz of BLOCK_Z) for (const bx of BLOCK_X) {
    if (r() < 0.08) continue;
    const density = 0.55 + r() * 0.45;
    for (let bay = 0; bay < 6; bay++) for (let row = 0; row < 8; row++) {
      const tiers = r() < density ? 1 + Math.floor(r() * 4.6) : 0;
      for (let t = 0; t < tiers; t++) {
        m4.makeTranslation(bx + bay * 13.1, 1.3 + t * 2.6, bz - 10 + row * 2.75);
        yardM.push(m4.clone()); yardC.push(boxColor(r));
      }
    }
  }
  const yard = new THREE.InstancedMesh(boxGeo, boxMat, yardM.length);
  yardM.forEach((mm, i) => { yard.setMatrixAt(i, mm); yard.setColorAt(i, yardC[i]); });
  yard.castShadow = yard.receiveShadow = true;
  scene.add(yard);

  // high-mast lighting
  const poles: Geo[] = [];
  for (let x = -600; x <= 560; x += 130) for (const z of [67, 190, 320]) {
    poles.push(cyl(0.5, 36, x, 18, z, '#5c6066', 'y', 6), box(3.2, 0.9, 1.6, x, 36, z, '#3a3d42'));
    lamps.add(x, 35.6, z, '#ffe0b0', 16, 0.9);
  }
  const poleMesh = new THREE.Mesh(merge(poles), staticMat);
  poleMesh.castShadow = true;
  scene.add(poleMesh);

  // RTGs
  const rtgGeo = rtgGeometry();
  const rtgs = [[BLOCK_X[1], BLOCK_Z[0]], [BLOCK_X[4], BLOCK_Z[1]], [BLOCK_X[6], BLOCK_Z[0]], [BLOCK_X[3], BLOCK_Z[3]], [BLOCK_X[8], BLOCK_Z[2]]].map(([x, z], i) => {
    const mesh = new THREE.Mesh(rtgGeo, craneMat);
    mesh.position.set(x + 33, 0, z);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    return { mesh, x: x + 33, speed: 0.05 + i * 0.013, phase: i * 1.7 };
  });

  /* highway */
  const hwy = new THREE.CatmullRomCurve3([
    [-1500, 452], [-800, 446], [-200, 436], [300, 432], [800, 420], [1300, 396], [1800, 366],
  ].map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal');
  const hwyLen = hwy.getLength();
  const roadTex = roadTexture();
  const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.88, emissive: col('#000000'), emissiveMap: roadTex, emissiveIntensity: 0 });
  const road = new THREE.Mesh(ribbon(hwy, 26, 420, 26, 0.06), roadMat);
  road.receiveShadow = true;
  scene.add(road);
  const shoulder = new THREE.Mesh(ribbon(hwy, 34, 420, 26, 0.04), new THREE.MeshStandardMaterial({ color: col('#6d685e'), roughness: 1 }));
  shoulder.receiveShadow = true;
  scene.add(shoulder);
  const streetPoles: Geo[] = [];
  for (let s = 0; s < hwyLen; s += 70) {
    const p = hwy.getPointAt(s / hwyLen);
    streetPoles.push(cyl(0.22, 12, p.x, 6, p.z, '#6a6e74', 'y', 5));
    lamps.add(p.x, 12, p.z, '#ffd9a0', 6, 0.75);
  }
  const streetMesh = new THREE.Mesh(merge(streetPoles), staticMat);
  scene.add(streetMesh);

  /* vehicles */
  type Veh = { kind: 'truck' | 'car'; idx: number; lane: number; dir: 1 | -1; s: number; speed: number; container: boolean; lights: number };
  const TRUCKS = 34, CARS = 46, TRACTORS = CRANE_X.length + 6;
  const truckMesh = new THREE.InstancedMesh(truckGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.25 }), TRUCKS + TRACTORS);
  const carMesh = new THREE.InstancedMesh(carGeometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.5 }), CARS);
  const dynBoxes = new THREE.InstancedMesh(boxGeo, boxMat, TRUCKS + TRACTORS + CRANE_X.length);
  for (const im of [truckMesh, carMesh, dynBoxes]) { im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im); }
  const CAB = ['#e9e7e1', '#d7d9dc', '#b13a2e', '#2f5d8a', '#e2b23a', '#e9e7e1', '#4d6b4f', '#f1efe9'];
  const CARC = ['#d9d9d6', '#1c1f24', '#8b9096', '#5a6470', '#a12f2a', '#e8e6e1', '#2a3c5c', '#bfb9ad'];

  const LANE_OFF = [3.8, 7.4, 11.0];
  const LANE_SPEED = [24, 20.5, 16.5];
  const vehicles: Veh[] = [];
  let ti = 0, ci = 0;
  for (const dir of [1, -1] as const) for (let lane = 0; lane < 3; lane++) {
    const n = 12 + Math.floor(r() * 4);
    for (let k = 0; k < n; k++) {
      const truck = lane === 2 ? r() < 0.8 : lane === 1 ? r() < 0.45 : r() < 0.1;
      const kind = truck && ti < TRUCKS ? 'truck' : ci < CARS ? 'car' : 'truck';
      if (kind === 'truck' && ti >= TRUCKS) continue;
      const idx = kind === 'truck' ? ti++ : ci++;
      const v: Veh = { kind, idx, lane, dir, s: ((k + r() * 0.4) / n) * hwyLen, speed: LANE_SPEED[lane] * (kind === 'car' ? 1.04 : 1), container: r() < 0.82, lights: 0 };
      (kind === 'truck' ? truckMesh : carMesh).setColorAt(idx, col((kind === 'truck' ? CAB : CARC)[Math.floor(r() * 8)]));
      if (kind === 'truck') dynBoxes.setColorAt(idx, boxColor(r));
      v.lights = moving.add(0, 0, 0, '#fff2d8', 2.2, 1.5);
      moving.add(0, 0, 0, '#fff2d8', 2.2, 1.5);
      moving.add(0, 0, 0, '#ff2a1a', 1.4, 1.2);
      moving.add(0, 0, 0, '#ff2a1a', 1.4, 1.2);
      vehicles.push(v);
    }
  }
  let tracked: Veh | null = null;
  const truckScreen = new Map<Veh, Anchor>();
  for (let i = TRUCKS; i < TRUCKS + TRACTORS; i++) truckMesh.setColorAt(i, col(['#e2b23a', '#e9e7e1', '#d8a52c'][i % 3]));
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = ti; i < TRUCKS; i++) { truckMesh.setMatrixAt(i, zero); dynBoxes.setMatrixAt(i, zero); }
  for (let i = ci; i < CARS; i++) carMesh.setMatrixAt(i, zero);

  // terminal tractors: one per crane (timed to the crane cycle) + free-running yard loops
  const craneLoops = CRANE_X.map(x => loopPath(x, x - 26, x + 26, 16, 60, 9));
  const yardLoops = [loopPath(-330, -478, -184, 60, 104, 10), loopPath(260, 110, 404, 104, 146, 10), loopPath(60, -86, 208, 146, 188, 10)];
  const freeTractors = Array.from({ length: 6 }, (_, k) => ({ loop: yardLoops[k % 3], u: r(), speed: 6 + r() * 2, carry: r() < 0.6, lights: 0 }));
  const tractorLights = Array.from({ length: TRACTORS }, () => {
    const i = moving.add(0, 0, 0, '#fff2d8', 1.6, 1.2);
    moving.add(0, 0, 0, '#fff2d8', 1.6, 1.2);
    moving.add(0, 0, 0, '#ffb020', 1.8, 1.4); // amber beacon
    return i;
  });
  for (let k = 0; k < freeTractors.length; k++) dynBoxes.setColorAt(TRUCKS + CRANE_X.length + k, boxColor(r));

  /* aircraft: a single merged mesh crossing high above the terminal */
  const airplaneMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, metalness: 0.12, emissive: col('#101923'), emissiveIntensity: 0.22, fog: false });
  const airplane = new THREE.Mesh(airplaneGeometry(), airplaneMat);
  airplane.scale.setScalar(1.05);
  scene.add(airplane);
  const planeRed = moving.add(0, 0, 0, '#ff3b30', 3.2, 1.4);
  const planeGreen = moving.add(0, 0, 0, '#42e58b', 3.2, 1.4);
  const planeStrobe = blink.add(0, 0, 0, '#ffffff', 3.8, 1.5);

  // Fading wingtip contrails: one line-segment draw call, no texture.
  const contrailGeo = new THREE.BufferGeometry();
  contrailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3).setUsage(THREE.DynamicDrawUsage));
  contrailGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array([
    0.72, 0.80, 0.90, 0, 0, 0,
    0.72, 0.80, 0.90, 0, 0, 0,
  ]), 3));
  const contrailMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const contrails = new THREE.LineSegments(contrailGeo, contrailMat);
  contrails.frustumCulled = false;
  scene.add(contrails);

  /* placement helpers */
  const q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), tmp = new THREE.Vector3(), fwd = new THREE.Vector3();
  const rigM = new THREE.Matrix4(), boxOff = new THREE.Matrix4().makeTranslation(6.2, 2.7, 0), off = new THREE.Vector3();
  function placeRig(meshIdx: number, boxIdx: number, p: THREE.Vector3, heading: number, carry: boolean, lightIdx: number, beacon = false) {
    q.setFromAxisAngle(UP, heading);
    // origin is the rear of the trailer; position p is the rig centre
    off.set(-9, 0, 0).applyQuaternion(q);
    tmp.copy(p).add(off);
    rigM.compose(tmp, q, sc);
    truckMesh.setMatrixAt(meshIdx, rigM);
    dynBoxes.setMatrixAt(boxIdx, carry ? rigM.clone().multiply(boxOff) : zero);
    fwd.set(1, 0, 0).applyQuaternion(q);
    const side = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const front = tmp.clone().addScaledVector(fwd, 18.3), rear = tmp.clone().addScaledVector(fwd, -0.1);
    moving.set(lightIdx, front.x + side.x * 0.95, 1.2, front.z + side.z * 0.95);
    moving.set(lightIdx + 1, front.x - side.x * 0.95, 1.2, front.z - side.z * 0.95);
    if (beacon) moving.set(lightIdx + 2, tmp.x + fwd.x * 16.5, 4.3, tmp.z + fwd.z * 16.5);
    else { moving.set(lightIdx + 2, rear.x + side.x * 1.05, 1.1, rear.z + side.z * 1.05); moving.set(lightIdx + 3, rear.x - side.x * 1.05, 1.1, rear.z - side.z * 1.05); }
  }
  const carM = new THREE.Matrix4();
  function placeCar(v: Veh, p: THREE.Vector3, heading: number) {
    q.setFromAxisAngle(UP, heading);
    carM.compose(p, q, sc);
    carMesh.setMatrixAt(v.idx, carM);
    fwd.set(1, 0, 0).applyQuaternion(q);
    const side = new THREE.Vector3(-fwd.z, 0, fwd.x);
    moving.set(v.lights, p.x + fwd.x * 2.25 + side.x * 0.7, 0.75, p.z + fwd.z * 2.25 + side.z * 0.7);
    moving.set(v.lights + 1, p.x + fwd.x * 2.25 - side.x * 0.7, 0.75, p.z + fwd.z * 2.25 - side.z * 0.7);
    moving.set(v.lights + 2, p.x - fwd.x * 2.25 + side.x * 0.7, 0.8, p.z - fwd.z * 2.25 + side.z * 0.7);
    moving.set(v.lights + 3, p.x - fwd.x * 2.25 - side.x * 0.7, 0.8, p.z - fwd.z * 2.25 - side.z * 0.7);
  }
  const headingOf = (t: THREE.Vector3) => Math.atan2(-t.z, t.x);

  /* crane cycle (P seconds). Discharge: ship → tractor waiting under the crane. */
  const P = 42;
  const SAFE = 40, LANE_Z = 16, DROP = 1.42;
  function craneState(t: number, c: Crane) {
    const cyc = t / P + c.phase;
    const k = cyc - Math.floor(cyc);
    const n = Math.floor(cyc);
    const cr = rng(n * 97 + Math.round(c.x));
    const shipZ = SHIP_Z - 16 + Math.floor(cr() * 13) * 2.5;
    const pickY = WATER_Y + 15.2 + (3 + Math.floor(cr() * 3)) * 2.62;
    const seg = (a: number, b: number) => ease(clamp01((k - a) / (b - a)));
    let z = shipZ, y = SAFE, carry = false;
    if (k < 0.1) { y = SAFE + (pickY - SAFE) * seg(0, 0.1); }
    else if (k < 0.14) { y = pickY; }
    else if (k < 0.26) { y = pickY + (SAFE - pickY) * seg(0.14, 0.26); carry = true; }
    else if (k < 0.44) { z = shipZ + (LANE_Z - shipZ) * seg(0.26, 0.44); carry = true; y = SAFE - Math.sin(seg(0.26, 0.44) * Math.PI) * 1.5; }
    else if (k < 0.56) { z = LANE_Z; y = SAFE + (DROP - SAFE) * seg(0.44, 0.56); carry = true; }
    else if (k < 0.6) { z = LANE_Z; y = DROP; carry = k < 0.58; }
    else if (k < 0.7) { z = LANE_Z; y = DROP + (SAFE - DROP) * seg(0.6, 0.7); }
    else if (k < 0.88) { z = LANE_Z + (shipZ - LANE_Z) * seg(0.7, 0.88); }
    // pendulum sway while travelling with a load
    const sway = Math.sin(t * 1.3 + c.x) * 0.25 * (carry ? 1 : 0.5);
    return { k, n, z, y, carry, sway, color: boxColor(cr) };
  }

  /* camera */
  const CAM = { pos: new THREE.Vector3(-520, 70, 690), look: new THREE.Vector3(-50, 12, -210) };
  // Landscape framing is the art-directed baseline; portrait keeps its direction
  // line but moves the camera down it so the terminal fills the narrow frame.
  const CAM_BASE = { pos: CAM.pos.clone(), look: CAM.look.clone() };
  const pointer = new THREE.Vector2(0, 0), pointerS = new THREE.Vector2(0, 0);
  const onPointer = (e: PointerEvent) => pointer.set(e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5);
  window.addEventListener('pointermove', onPointer, { passive: true });

  let w = 0, h = 0;
  function resize() {
    w = host.clientWidth; h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the composition on narrow screens by widening the vertical FOV
    const a = w / h;
    camera.fov = a < 0.62 ? 56 : a < 1 ? 48 : a < 1.4 ? 36 : 30;
    if (a < 0.9) {
      // portrait: slide the camera toward its look target so the port is not a distant strip
      CAM.pos.copy(CAM_BASE.pos).lerp(CAM_BASE.look, 0.18);
    } else {
      CAM.pos.copy(CAM_BASE.pos);
    }
    camera.updateProjectionMatrix();
    scaleU.value = (h * renderer.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  const anchors: Record<'truck' | 'vessel', Anchor> = { truck: { x: 0, y: 0, visible: false }, vessel: { x: 0, y: 0, visible: false } };
  const proj = new THREE.Vector3();
  function project(v: THREE.Vector3, a: Anchor) {
    proj.copy(v).project(camera);
    a.visible = proj.z < 1 && Math.abs(proj.x) < 0.98 && Math.abs(proj.y) < 0.98;
    a.x = (proj.x * 0.5 + 0.5) * w; a.y = (-proj.y * 0.5 + 0.5) * h;
  }

  /* lighting palettes: Evening is the original look; Night is a cool moonlit version. */
  const lightPalette = {
    zenith: [col(PAL.zenith), col(NIGHT_PAL.zenith)] as const,
    sky: [col(PAL.sky), col(NIGHT_PAL.sky)] as const,
    horizon: [col(PAL.horizon), col(NIGHT_PAL.horizon)] as const,
    glow: [col(PAL.glow), col(NIGHT_PAL.glow)] as const,
    fog: [col(PAL.fog), col(NIGHT_PAL.fog)] as const,
    deep: [col(PAL.deep), col(NIGHT_PAL.deep)] as const,
    sun: [col(PAL.sun), col(NIGHT_PAL.sun)] as const,
    hemiSky: [col(PAL.hemiSky), col(NIGHT_PAL.hemiSky)] as const,
    hemiGround: [col(PAL.hemiGround), col(NIGHT_PAL.hemiGround)] as const,
    ground: [col('#c9c2b8'), col('#66748b')] as const,
    scrub: [col('#575338'), col('#2b384b')] as const,
    materialTint: [col('#ffffff'), col('#aab6c8')] as const,
  };
  const lightDir = new THREE.Vector3();
  let mode: PortSceneMode = opts.mode ?? 'evening';
  let night = mode === 'night' ? 1 : 0;
  let nightTarget = night;
  let appliedNight = -1;
  function applyLighting(k: number) {
    if (Math.abs(k - appliedNight) < 0.0005) return;
    appliedNight = k;
    const mix = (pair: readonly [THREE.Color, THREE.Color], out: THREE.Color) => out.copy(pair[0]).lerp(pair[1], k);
    mix(lightPalette.zenith, shared.uZenith.value);
    mix(lightPalette.sky, shared.uSky.value);
    mix(lightPalette.horizon, shared.uHorizon.value);
    mix(lightPalette.glow, shared.uGlow.value);
    mix(lightPalette.fog, (scene.fog as THREE.FogExp2).color);
    mix(lightPalette.deep, waterMat.uniforms.uDeep.value as THREE.Color);
    mix(lightPalette.fog, waterMat.uniforms.uFog.value as THREE.Color);
    mix(lightPalette.sun, sun.color);
    mix(lightPalette.hemiSky, hemi.color);
    mix(lightPalette.hemiGround, hemi.groundColor);
    mix(lightPalette.ground, groundMat.color);
    mix(lightPalette.scrub, scrubMat.color);
    mix(lightPalette.materialTint, boxMat.color);
    mix(lightPalette.materialTint, staticMat.color);
    mix(lightPalette.materialTint, craneMat.color);
    shared.uNight.value = k;
    lightDir.copy(SUN).lerp(MOON_DIR, k).normalize();
    shared.uSunDir.value.copy(lightDir);
    sun.position.copy(sunTarget.position).addScaledVector(lightDir, 1600);
    sun.intensity = THREE.MathUtils.lerp(3.0, 0.85, k);
    hemi.intensity = THREE.MathUtils.lerp(1.05, 0.80, k);
    flood.intensity = 1.15 * k;
    renderer.toneMappingExposure = THREE.MathUtils.lerp(1.05, 0.98, k);
    (scene.fog as THREE.FogExp2).density = THREE.MathUtils.lerp(FOG, 0.00068, k);
    waterMat.uniforms.uFogDensity.value = (scene.fog as THREE.FogExp2).density;
    roadMat.emissive.set('#8fa8cc');
    roadMat.emissiveIntensity = 0.45 * k;
    (lamps.points.material as THREE.ShaderMaterial).uniforms.uIntensity.value = THREE.MathUtils.lerp(1, 2.8, k);
    (moving.points.material as THREE.ShaderMaterial).uniforms.uIntensity.value = THREE.MathUtils.lerp(1, 1.6, k);
    contrailMat.opacity = THREE.MathUtils.lerp(0.28, 0.12, k);
  }

  /* frame */
  const T0 = 28;
  function update(t: number, dt = 0) {
    shared.uTime.value = t;
    night += (nightTarget - night) * Math.min(1, dt * 2.4);
    if (Math.abs(nightTarget - night) < 0.001) night = nightTarget;
    applyLighting(night);

    // camera: slow drift + pointer parallax
    pointerS.lerp(pointer, 0.03);
    camera.position.set(CAM.pos.x + Math.sin(t * 0.021) * 46 + pointerS.x * 26, CAM.pos.y + Math.sin(t * 0.017) * 6 - pointerS.y * 10, CAM.pos.z + Math.sin(t * 0.013) * 18);
    camera.lookAt(CAM.look.x + Math.sin(t * 0.021) * 20, CAM.look.y, CAM.look.z);
    sky.position.copy(camera.position);

    // outbound vessel
    const ox = -600 + ((t * 6.5 + 1420) % 3200);
    outbound.group.position.x = ox;
    outbound.group.position.y = WATER_Y + Math.sin(t * 0.5) * 0.25;
    outbound.group.rotation.z = Math.sin(t * 0.37) * 0.004;
    wake.position.set(ox - 140 - 260, WATER_Y + 0.05, -900);
    blink.set(navA, ox - 140 + 30, WATER_Y + 58, -900);
    moving.set(navB, ox + 140, WATER_Y + 20, -900);
    blinkMat.uniforms.uIntensity.value = Math.sin(t * 3.2) > 0.3 ? 1 : 0.12;
    tmp.set(ox, WATER_Y + 64, -900);
    project(tmp, anchors.vessel);
    if (anchors.vessel.x < w * 0.5 || anchors.vessel.x > w * 0.95) anchors.vessel.visible = false;

    // airliner crossing high above the terminal (one draw call + three navigation lights)
    const planeX = -2400 + ((t * 125 + 3400) % 4800);
    const planeY = 245 + Math.sin(t * 0.18) * 10;
    const planeZ = -1250 + Math.sin(t * 0.05) * 80;
    airplane.position.set(planeX, planeY, planeZ);
    airplane.rotation.z = 0.025 + Math.sin(t * 0.16) * 0.012;
    airplane.rotation.x = Math.sin(t * 0.21) * 0.035;
    moving.set(planeRed, planeX - 10, planeY, planeZ + 18);
    moving.set(planeGreen, planeX - 10, planeY, planeZ - 18);
    blink.set(planeStrobe, planeX - 22, planeY + 8, planeZ);
    const cp = contrailGeo.attributes.position as THREE.BufferAttribute;
    cp.setXYZ(0, planeX - 10, planeY + 1, planeZ + 18);
    cp.setXYZ(1, planeX - 220, planeY + 7, planeZ + 18);
    cp.setXYZ(2, planeX - 10, planeY + 1, planeZ - 18);
    cp.setXYZ(3, planeX - 220, planeY + 7, planeZ - 18);
    cp.needsUpdate = true;

    // cranes + their tractors
    cranes.forEach((c, i) => {
      const s = craneState(t, c);
      c.trolley.position.set(c.x, 46.8, s.z);
      c.spreader.position.set(c.x + s.sway * 0.2, s.y + 2.59 + 0.4, s.z + s.sway);
      c.cables.forEach((cb, j) => {
        const len = 46.8 - (s.y + 2.59 + 0.8);
        cb.position.set(c.x + (j ? 3.5 : -3.5), 45.6, s.z);
        cb.scale.set(1, Math.max(len, 0.1), 1);
        cb.lookAt(c.spreader.position.x + (j ? 3.5 : -3.5), c.spreader.position.y, c.spreader.position.z);
        cb.rotateX(-Math.PI / 2);
        cb.scale.set(1, Math.max(cb.position.distanceTo(c.spreader.position), 0.1), 1);
      });
      const bi = TRUCKS + i;
      if (s.carry) {
        m4.compose(tmp.set(c.x + s.sway * 0.2, s.y + 1.3, s.z + s.sway), q.identity(), sc);
        dynBoxes.setMatrixAt(TRUCKS + TRACTORS + i, m4);
        dynBoxes.setColorAt(TRUCKS + TRACTORS + i, s.color);
      } else dynBoxes.setMatrixAt(TRUCKS + TRACTORS + i, zero);

      // tractor: waits under the crane for k ∈ [0.40, 0.62], then drives the loop
      const loop = craneLoops[i];
      const k = s.k;
      const drive = k >= 0.62 ? (k - 0.62) / 0.78 : k < 0.4 ? (k + 0.38) / 0.78 : 0;
      const u = ease(clamp01(drive * 1.02)) * 0.9 + clamp01(drive) * 0.1;
      const p = loop.getPointAt(Math.min(u, 0.9999));
      const tan = loop.getTangentAt(Math.min(u, 0.9999));
      const loaded = (k >= 0.58 && k < 0.62) || (drive > 0 && u < 0.5 && k >= 0.62);
      if (loaded) dynBoxes.setColorAt(bi, s.color);
      placeRig(TRUCKS + i, bi, p, headingOf(tan), loaded, tractorLights[i], true);
    });
    freeTractors.forEach((f, k) => {
      const len = f.loop.getLength();
      const u = ((f.u + (t * f.speed) / len) % 1 + 1) % 1;
      const p = f.loop.getPointAt(u), tan = f.loop.getTangentAt(u);
      placeRig(TRUCKS + CRANE_X.length + k, TRUCKS + CRANE_X.length + k, p, headingOf(tan), f.carry, tractorLights[CRANE_X.length + k], true);
    });

    // RTGs
    rtgs.forEach(g => { g.mesh.position.x = g.x + Math.sin(t * g.speed + g.phase) * 28; });

    // highway traffic
    for (const v of vehicles) {
      let s = (v.s + v.dir * v.speed * t) % hwyLen;
      if (s < 0) s += hwyLen;
      const u = s / hwyLen;
      const p = hwy.getPointAt(u);
      const tan = hwy.getTangentAt(u);
      if (v.dir < 0) tan.negate();
      const side = new THREE.Vector3(-tan.z, 0, tan.x);
      p.addScaledVector(side, LANE_OFF[v.lane]);
      p.y = 0.08;
      if (v.kind === 'truck') {
        placeRig(v.idx, v.idx, p, headingOf(tan), v.container, v.lights);
        if (v.container) { tmp.copy(p).setY(9); const a = truckScreen.get(v) ?? { x: 0, y: 0, visible: false }; project(tmp, a); truckScreen.set(v, a); }
      } else placeCar(v, p, headingOf(tan));
    }

    const cur = tracked ? truckScreen.get(tracked) : undefined;
    if (!cur || !cur.visible || cur.x < w * 0.5 || cur.x > w * 0.95) {
      tracked = null;
      let best = Infinity;
      truckScreen.forEach((a, v) => { if (!a.visible || a.x < w * 0.56 || a.x > w * 0.9 || a.y > h * 0.9) return; const d = Math.abs(a.x - w * 0.74); if (d < best) { best = d; tracked = v; } });
    }
    const chosen = tracked ? truckScreen.get(tracked) : undefined;
    anchors.truck.visible = !!chosen?.visible; if (chosen) { anchors.truck.x = chosen.x; anchors.truck.y = chosen.y; }
    truckMesh.instanceMatrix.needsUpdate = true;
    carMesh.instanceMatrix.needsUpdate = true;
    dynBoxes.instanceMatrix.needsUpdate = true;
    if (dynBoxes.instanceColor) dynBoxes.instanceColor.needsUpdate = true;
    moving.flush(); blink.flush();
  }

  /* Compile all scene shaders up front. This runs while the canvas is still hidden,
     so the first visible render does not pay a shader-compile hitch. */
  renderer.compile(scene, camera);

  /* loop */
  let raf = 0, paused = Boolean(opts.deferStart), running = false, last = performance.now(), t = T0, ready = false;
  const warmup: number[] = [];
  let warmStart = 0;
  function frame(now: number) {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    t += dt;
    update(t, dt);
    renderer.render(scene, camera);
    opts.onFrame?.(anchors);
    if (!ready) {
      // Settle quality while the canvas is still invisible (it fades in on onReady),
      // so viewers never see a resolution or shadow "pop" mid-session.
      if (!warmStart) warmStart = now;
      warmup.push(dt);
      const settled = warmup.length >= 12 || now - warmStart > 700;
      if (settled && warmup.length >= 6) {
        const avg = warmup.slice(2).reduce((a, b) => a + b, 0) / (warmup.length - 2);
        const before = dpr;
        if (avg > 0.045) dpr = 1; else if (avg > 0.03) dpr = Math.min(dpr, 1.25);
        if (dpr !== before) { renderer.setPixelRatio(dpr); resize(); }
        if (avg > 0.05) {
          renderer.shadowMap.enabled = false;
          sun.castShadow = false;
          scene.traverse(o => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m) m.needsUpdate = true; });
        }
      }
      ready = true; opts.onReady?.();
    }
    raf = requestAnimationFrame(frame);
  }
  function start() { if (running || paused || opts.still) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  if (opts.still) {
    update(T0); renderer.render(scene, camera); opts.onFrame?.(anchors); opts.onReady?.();
    ro.disconnect();
    const still = new ResizeObserver(() => { resize(); update(T0); renderer.render(scene, camera); opts.onFrame?.(anchors); });
    still.observe(host);
    return { setPaused() {}, setMode(m) { mode = m; nightTarget = night = m === 'night' ? 1 : 0; update(T0); renderer.render(scene, camera); }, dispose() { still.disconnect(); window.removeEventListener('pointermove', onPointer); cleanup(); } };
  }

  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) start(); else stop(); });
  io.observe(host);
  const onVis = () => { if (document.hidden) stop(); else start(); };
  document.addEventListener('visibilitychange', onVis);

  // Mobile GPUs drop WebGL contexts under memory pressure. Without these listeners the
  // canvas goes permanently blank on phones — with them, three.js re-uploads and we resume.
  const dom = renderer.domElement;
  const onCtxLost = (e: Event) => { e.preventDefault(); stop(); };
  const onCtxRestored = () => {
    scene.traverse(o => {
      const m = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      (Array.isArray(m) ? m : m ? [m] : []).forEach(mm => { if (mm) mm.needsUpdate = true; });
    });
    start();
  };
  dom.addEventListener('webglcontextlost', onCtxLost);
  dom.addEventListener('webglcontextrestored', onCtxRestored);

  function cleanup() {
    scene.traverse(o => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
      (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach(mm => {
        Object.values(mm).forEach(v => { if (v instanceof THREE.Texture) v.dispose(); });
        mm.dispose();
      });
    });
    dom.removeEventListener('webglcontextlost', onCtxLost);
    dom.removeEventListener('webglcontextrestored', onCtxRestored);
    renderer.dispose();
    renderer.domElement.remove();
  }

  return {
    setPaused(p) { paused = p; if (p) stop(); else start(); },
    setMode(m) {
      mode = m;
      nightTarget = m === 'night' ? 1 : 0;
      // If motion is paused there is no frame loop to animate the transition, so apply it now.
      if (paused) { night = nightTarget; applyLighting(night); update(t, 0); renderer.render(scene, camera); }
    },
    dispose() { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('pointermove', onPointer); cleanup(); },
  };
}
