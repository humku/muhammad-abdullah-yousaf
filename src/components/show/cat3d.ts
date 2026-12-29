import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/** A cat's head modelled from simple shapes, with fur made of many thin see-through layers. The front is +z and one unit is about half a head. */
const SHELLS = 38, EYE = { x: 0.41, y: 0.1, z: 0.7, r: 0.285 };

type Part = { at: [number, number, number]; size: [number, number, number]; turn?: [number, number, number]; fur: number; kind: number; fine?: number; bend?: (v: THREE.Vector3) => void };

function part({ at, size, turn = [0, 0, 0], fur, kind, fine = 1, bend }: Part) {
  const g = new THREE.SphereGeometry(1, Math.round(56 * fine), Math.round(40 * fine)), p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); bend?.(v); p.setXYZ(i, v.x, v.y, v.z); }
  // How far inside the ear a point is, kept before the ear is moved into place.
  const inner = new Float32Array(p.count), long = new Float32Array(p.count).fill(fur), type = new Float32Array(p.count).fill(kind);
  if (kind === 1) for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); inner[i] = v.z > 0 ? Math.max(0, 1 - Math.hypot(v.x / 0.5, (v.y + 0.15) / 0.75)) : 0; }
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(...size)));
  g.computeVertexNormals();
  g.setAttribute("inner", new THREE.BufferAttribute(inner, 1)); g.setAttribute("hairs", new THREE.BufferAttribute(long, 1)); g.setAttribute("kind", new THREE.BufferAttribute(type, 1));
  return g;
}

const light = /* glsl */ `
  const vec3 KEY = vec3(-.42, .72, .55);
  float hash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`;

const furVertex = /* glsl */ `
  attribute float inner, hairs, kind, layer;
  uniform vec3 uEye;
  varying vec3 vBase, vNormal2, vView; varying float vH, vInner, vKind;
  void main() {
    vBase = position; vH = layer; vInner = inner; vKind = kind;
    vec3 a = vec3(abs(position.x), position.yz);
    float near = distance(a, uEye), l = hairs * smoothstep(.27, .52, near) * (1. - .75 * smoothstep(.1, .5, inner));
    // Fur leans away from the nose and falls a little.
    vec3 comb = normalize(vec3(position.x * 1.1, position.y * .5 - .35, -.35));
    vec3 p = position + normal * l * layer + comb * l * .75 * layer * layer;
    vec4 m = modelViewMatrix * vec4(p, 1.);
    vNormal2 = normalize(mat3(modelViewMatrix) * normalize(normal + comb * .35 * layer)); vView = normalize(-m.xyz);
    gl_Position = projectionMatrix * m;
  }`;

const furFragment = /* glsl */ `
  uniform vec3 uFur, uWhite, uPink; uniform float uPlain, uFine;
  varying vec3 vBase, vNormal2, vView; varying float vH, vInner, vKind;
  ${light}
  void main() {
    vec3 q = mat3(.36, .48, -.8, -.8, .6, 0., .48, .64, .6) * vBase * uFine, cell = floor(q); float r = hash(cell), tall = .45 + .55 * r;
    if (vH > .02) { float d = length(fract(q) - .5) * 1.5; if (vH > tall || d > (1. - vH / tall) * 1.05 + .10) discard; }
    // White blaze, muzzle and chin, with an uneven edge.
    float wob = (hash(floor(vBase * 14.)) - .5) * .07, x = abs(vBase.x) + wob;
    float blaze = (1. - smoothstep(.06, .12, x - .10 * smoothstep(.45, -.1, vBase.y))) * step(.2, vBase.z) * (1. - smoothstep(.66, .8, vBase.y));
    float jaw = smoothstep(.02, -.1, vBase.y + .22 + wob + max(0., x - .3) * .9) * smoothstep(-.1, .2, vBase.z);
    float white = max(max(blaze, jaw), step(1.5, vKind));
    vec3 c = mix(uFur, uWhite, white * (1. - uPlain) + uPlain * max(step(1.5, vKind), jaw) * .42);
    c = mix(c, uPink, smoothstep(.16, .42, vInner));
    vec3 n = normalize(vNormal2); float lit = max(0., dot(n, normalize(KEY))), edge = pow(1. - max(0., dot(n, vView)), 2.6);
    c *= 1. + .10 * white * (1. - uPlain);
    float dark = 1. - smoothstep(.1, .35, dot(c, vec3(.3, .59, .11)));
    c *= mix(.62, 1.16, vH) * (.70 + .56 * lit) * (.90 + .20 * r);
    c += dark * (vH * (.05 + .10 * lit) * (.6 + .8 * r));
    c += edge * vH * mix(vec3(.10), vec3(.46, .44, .52), dark);
    gl_FragColor = vec4(c, 1.);
  }`;

const eyeVertex = /* glsl */ `varying vec3 vP, vN, vV; void main() { vP = normalize(position); vN = normalize(normalMatrix * normal); vec4 m = modelViewMatrix * vec4(position, 1.); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`;
const eyeFragment = /* glsl */ `
  uniform vec3 uLook, uLid; uniform float uBlink;
  varying vec3 vP, vN, vV;
  void main() {
    vec3 f = normalize(uLook), s = normalize(cross(vec3(0., 1., 0.), f)), u = cross(f, s);
    vec2 e = vec2(dot(vP, s), dot(vP, u)); float front = step(0., dot(vP, f)), d = length(e), slit = length(e / vec2(.40, .56));
    vec3 c = mix(vec3(1., .88, .26), vec3(1., .66, .10), smoothstep(.2, .9, d)); c += .14 * smoothstep(.2, -.6, e.y);
    c = mix(c, vec3(.05, .03, .06), 1. - smoothstep(.94, 1.02, slit) * front);
    c = mix(c, vec3(.05, .03, .06), smoothstep(.88, .94, d));
    vec3 h = normalize(vec3(-.45, .7, .75)); float shine = smoothstep(.955, .97, dot(vN, h)) + .55 * smoothstep(.985, .992, dot(vN, normalize(vec3(.5, -.35, 1.))));
    c = c * (.90 + .2 * max(0., vN.y * .6 + .5)) + shine;
    float lid = smoothstep(-.02, .02, vP.y - (1.05 - 2.1 * uBlink)); c = mix(c, uLid * (.8 + .4 * vN.y), lid);
    gl_FragColor = vec4(min(c, 1.), 1.);
  }`;

export type Cat3d = { look: (x: number, y: number) => void; dye: (hex: string | null) => void; dispose: () => void };

export function createCat(host: HTMLElement, still: boolean, live: (on: boolean) => void): Cat3d {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, premultipliedAlpha: true });
  // Drawn larger than shown, so single hairs stay smooth at a small size. A big head stops at about 1700 pixels, which is sharp enough and still quick.
  renderer.setPixelRatio(Math.min(4, Math.max(1, devicePixelRatio) * 2, 1700 / Math.max(1, host.clientWidth))); renderer.setSize(host.clientWidth, host.clientHeight, false);
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const big = host.clientWidth > 200, room = big ? 1.3 : 1, shells = big ? 54 : SHELLS; // Seen up close, the fur needs finer and denser hairs.
  const canvas = renderer.domElement; canvas.className = "cat-3d";
  // A big head turns far enough for its whiskers to reach past the edge, so its picture is drawn wider than its place.
  if (big) Object.assign(canvas.style, { inset: `${(1 - room) * 50}%`, width: `${room * 100}%`, height: `${room * 100}%` });
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera((Math.atan(Math.tan(27 * Math.PI / 360) * room) * 360) / Math.PI, 1, 0.1, 20), head = new THREE.Group();
  camera.position.set(0, 0.2, 6.45); camera.lookAt(0, 0.17, 0); scene.add(head);

  const ear = (q: number): Part => ({ at: [q * 0.7, 0.86, -0.06], size: [0.42, 0.62, 0.2], turn: [-0.12, q * 0.28, q * -0.36], fur: 0.13, kind: 1, fine: 0.75, bend: (v) => { const t = (v.y + 1) / 2; v.x *= 1.12 - 0.72 * t; v.z *= 1.1 - 0.5 * t; if (v.z > 0) v.z -= 0.95 * Math.max(0, 1 - Math.hypot(v.x / 0.6, (v.y + 0.15) / 0.85)); } });
  const body = mergeGeometries([
    part({ at: [0, 0, 0], size: [1.13, 0.94, 0.93], fur: 0.195, kind: 0, bend: (v) => { const low = Math.max(0, 0.25 - v.y); v.x *= 1 + 0.11 * low * (1.4 - low); } }),
    part(ear(-1)), part(ear(1)),
    ...[-1, 1].map((q) => part({ at: [q * 0.175, -0.36, 0.8], size: [0.27, 0.215, 0.22], fur: 0.075, kind: 2, fine: 0.5 })),
    part({ at: [0, -0.58, 0.68], size: [0.25, 0.17, 0.2], fur: 0.09, kind: 2, fine: 0.4 }),
  ])!;
  const layers = new Float32Array(shells).map((_, i) => i / (shells - 1));
  const furred = new THREE.InstancedBufferGeometry(); furred.index = body.index; Object.assign(furred.attributes, body.attributes);
  furred.setAttribute("layer", new THREE.InstancedBufferAttribute(layers, 1)); furred.instanceCount = shells;
  const pink = new THREE.Color().setRGB(1, 0.62, 0.7), raw = (hex: string) => { const n = parseInt(hex.slice(1), 16); return new THREE.Color().setRGB((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
  const fur = new THREE.ShaderMaterial({ vertexShader: furVertex, fragmentShader: furFragment, side: THREE.DoubleSide, uniforms: { uFur: { value: raw("#2f2b36") }, uWhite: { value: raw("#fffaf4") }, uPink: { value: pink }, uPlain: { value: 0 }, uFine: { value: big ? 46 : 30 }, uEye: { value: new THREE.Vector3(EYE.x, EYE.y, EYE.z + 0.1) } } });
  const coat = new THREE.Mesh(furred, fur); coat.frustumCulled = false; head.add(coat);

  const eye = new THREE.ShaderMaterial({ vertexShader: eyeVertex, fragmentShader: eyeFragment, uniforms: { uLook: { value: new THREE.Vector3(0, 0, 1) }, uLid: { value: raw("#2f2b36") }, uBlink: { value: 0 } } });
  const ball = new THREE.SphereGeometry(EYE.r, 40, 30);
  [-1, 1].forEach((q) => { const m = new THREE.Mesh(ball, eye); m.position.set(q * EYE.x, EYE.y, EYE.z); m.scale.set(1, 1.04, 1); head.add(m); });

  const soft = (hex: string, shine: number) => new THREE.MeshPhongMaterial({ color: raw(hex), specular: new THREE.Color(shine, shine, shine), shininess: 50 });
  const sun = new THREE.DirectionalLight(0xffffff, 2.1); sun.position.set(-3, 5, 5); scene.add(sun, new THREE.AmbientLight(0xffffff, 1.7));
  const noseShape = new THREE.SphereGeometry(0.135, 28, 20), np = noseShape.attributes.position;
  for (let i = 0; i < np.count; i++) { const y = np.getY(i); np.setX(i, np.getX(i) * (y > 0 ? 1.12 : 1.12 + y * 5)); np.setY(i, y * 0.74); }
  noseShape.computeVertexNormals();
  const pinkSkin = soft("#ff8fab", 0.35), line = soft("#4a2f38", 0), hair = soft("#f4efe9", 0.1), nose = new THREE.Mesh(noseShape, pinkSkin); nose.position.set(0, -0.2, 1.02); head.add(nose);
  const tube = (pts: number[][], r: number, m: THREE.Material) => head.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...(p as [number, number, number])))), 16, r, 6), m));
  tube([[0, -0.28, 1.06], [0, -0.35, 1.08], [0, -0.41, 1.06]], 0.017, line);
  [-1, 1].forEach((q) => {
    tube([[0, -0.41, 1.06], [q * 0.07, -0.485, 1.08], [q * 0.17, -0.49, 1.08], [q * 0.25, -0.43, 1.03]], 0.017, line);
    [[-0.24, 0.02], [-0.33, -0.09], [-0.42, -0.21]].forEach(([y, end]) => tube([[q * 0.33, y, 0.96], [q * 0.8, y + 0.04 + end * 0.2, 1.02], [q * 1.24, y + end, 0.86]], 0.0115, hair));
  });

  const now = { x: 0, y: 0 }, to = { x: 0, y: 0 }; let frame = 0, blink = 0, wait = 0;
  const draw = (t = performance.now()) => {
    now.x += (to.x - now.x) * 0.16; now.y += (to.y - now.y) * 0.16;
    if (!still) head.rotation.set(now.y * 0.42, now.x * 0.62, now.x * -0.05);
    eye.uniforms.uLook.value.set(now.x * 0.2, -now.y * 0.24, 1);
    const b = blink ? (t - blink) / 210 : 2; eye.uniforms.uBlink.value = b < 1 ? Math.sin(Math.max(0, b) * Math.PI) : 0; if (b >= 1) blink = 0;
    renderer.render(scene, camera);
    frame = blink || Math.abs(to.x - now.x) + Math.abs(to.y - now.y) > 0.003 ? requestAnimationFrame(draw) : 0;
  };
  const wake = () => { frame ||= requestAnimationFrame(draw); };
  const next = () => { wait = window.setTimeout(() => { if (!document.hidden) { blink = performance.now(); wake(); } next(); }, 2600 + Math.random() * 4200); };
  if (!still) next();
  // The graphics card can drop a drawing, for example after sleep. The picture stands in until it is back.
  canvas.addEventListener("webglcontextlost", () => live(false));
  canvas.addEventListener("webglcontextrestored", () => { live(true); wake(); });
  host.append(canvas); draw();
  return {
    look: (x, y) => { to.x = x; to.y = y; wake(); },
    dye: (hex) => {
      const c = raw(hex ?? "#2f2b36"), l = c.r * 0.3 + c.g * 0.59 + c.b * 0.11; if (l < 0.17) c.addScalar(0.17 - l);
      fur.uniforms.uFur.value.copy(c); fur.uniforms.uPlain.value = hex ? 1 : 0; eye.uniforms.uLid.value.copy(c); hair.color.copy(raw(hex && l > 0.6 ? "#6f6672" : "#f4efe9")); wake();
    },
    dispose: () => { cancelAnimationFrame(frame); clearTimeout(wait); canvas.remove(); scene.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material)?.dispose?.(); }); renderer.dispose(); renderer.forceContextLoss(); },
  };
}
