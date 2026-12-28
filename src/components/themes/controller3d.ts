import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** A PS5 controller at its real size: 160 x 106 x 66 mm. One unit is one millimetre. */
const COLS = 360, ROWS = 275, STEP = 4;          // grid over a 1440 x 1100 px artboard
const ART_W = 1440, ART_H = 1100, PX_PER_MM = 7, TALL = 106 / 108;
const DIR = "/t/spin/";

type Side = "front" | "back";
type Shape = Record<Side, THREE.BufferGeometry>;

function buildSide(data: Int16Array, side: Side): THREE.BufferGeometry {
  const n = COLS * ROWS, front = side === "front";
  const zFront = data.subarray(0, n), zBack = data.subarray(n, 2 * n);
  const slideX = data.subarray(2 * n, 3 * n), slideY = data.subarray(3 * n, 4 * n);
  const snapX = data.subarray(4 * n, 5 * n), snapY = data.subarray(5 * n, 6 * n);
  const lean = front ? 6 : 8, leanX = data.subarray(lean * n, (lean + 1) * n), leanY = data.subarray((lean + 1) * n, (lean + 2) * n);
  const z = front ? zFront : zBack;
  const position = new Float32Array(n * 3), normal = new Float32Array(n * 3), art = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const px = (i % COLS) * STEP + snapX[i] / 100, py = Math.floor(i / COLS) * STEP + snapY[i] / 100;
    position.set([(px - ART_W / 2) / PX_PER_MM, ((ART_H / 2 - py) / PX_PER_MM) * TALL, z[i] / 200], i * 3);
    const nx = leanX[i] / 30000, ny = leanY[i] / 30000;
    normal.set([nx, ny, Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)) * (front ? 1 : -1)], i * 3);
    const u = (px + slideX[i] / 100) / ART_W;
    art.set([front ? u : 1 - u, 1 - (py + slideY[i] / 100) / ART_H], i * 2);
  }
  const index: number[] = [];
  const solid = (i: number) => zFront[i] !== zBack[i];
  for (let y = 0; y < ROWS - 1; y++) for (let x = 0; x < COLS - 1; x++) {
    const a = y * COLS + x, b = a + 1, c = a + COLS, d = c + 1;
    if (!(solid(a) || solid(b) || solid(c) || solid(d))) continue;
    if (front) index.push(a, c, b, b, c, d); else index.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(position, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(art, 2));
  g.setIndex(index);
  g.setAttribute("normal", new THREE.BufferAttribute(normal, 3));
  return g;
}

let shape: Promise<Shape> | undefined;
const loadShape = () => (shape ??= fetch(`${DIR}shape.dat`).then((r) => new Response(r.body!.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()).then((b) => {
  const data = new Int16Array(b);
  return { front: buildSide(data, "front"), back: buildSide(data, "back") };
}));

/** fetch gets another design ready. wear puts it on, and says false while it is still on its way. */
export type Viewer = { turn: (degrees: number) => void; fetch: (id: string) => void; wear: (id: string) => boolean; resize: () => void; dispose: () => void };

export async function createViewer(host: HTMLElement, id: string): Promise<Viewer> {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  const loader = new THREE.TextureLoader();
  const load = async (file: string, colour = false) => {
    const t = await loader.loadAsync(DIR + file);
    if (colour) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return t;
  };
  const trash: { dispose: () => void }[] = [renderer];
  try {
    const [geo, ...maps] = await Promise.all([loadShape(), load(`${id}-f3d.webp`, true), load(`${id}-b3d.webp`, true), load("finish-f.webp"), load("finish-b.webp")]);
    const scene = new THREE.Scene(), body = new THREE.Group();
    const pmrem = new THREE.PMREMGenerator(renderer), env = pmrem.fromScene(new RoomEnvironment(), 0.03);
    scene.environment = env.texture; scene.environmentIntensity = 0.62;
    const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(-120, 220, 260);
    const rim = new THREE.DirectionalLight(0xffffff, 0.7); rim.position.set(240, 60, -40);
    scene.add(key, rim, body);
    (["front", "back"] as Side[]).forEach((side, i) => {
      const finish = maps[i + 2];
      const material = new THREE.MeshPhysicalMaterial({
        map: maps[i], 
        roughnessMap: finish, roughness: 1, clearcoatMap: finish, clearcoat: 0.7, clearcoatRoughness: 0.12,
      });
      const mesh = new THREE.Mesh(geo[side], material);
      mesh.position.z = 8; // turn around the middle of the body, not the front face
      body.add(mesh); trash.push(material);
    });
    trash.push(...maps, env, pmrem);

    const skins = new Map<string, THREE.Texture[] | null>([[id, [maps[0], maps[1]]]]);
    const materials = body.children.map((m) => (m as THREE.Mesh).material as THREE.MeshPhysicalMaterial);
    let gone = false;
    const fetchSkin = (next: string) => {
      if (skins.has(next)) return;
      skins.set(next, null);
      Promise.all([load(`${next}-f3d.webp`, true), load(`${next}-b3d.webp`, true)]).then((pair) => {
        if (gone) return pair.forEach((t) => t.dispose());
        pair.forEach((t) => renderer.initTexture(t)); trash.push(...pair); skins.set(next, pair);
      }, () => skins.delete(next));
    };
    const wear = (next: string) => {
      const pair = skins.get(next);
      if (!pair) { fetchSkin(next); return false; }
      materials.forEach((m, i) => { m.map = pair[i]; });
      return true;
    };

    const camera = new THREE.PerspectiveCamera(22, 1, 50, 2000);
    let angle = 0;
    const draw = () => { body.rotation.set(0.13, (angle * Math.PI) / 180, 0); renderer.render(scene, camera); };
    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const half = Math.tan((camera.fov * Math.PI) / 360);
      camera.position.z = Math.max(82 / half, 100 / (half * camera.aspect)) + 20;
      camera.position.y = 0; camera.setViewOffset(w, h, 0, h * 0.03, w, h);
      draw();
    };
    resize();
    host.append(canvas);
    return { turn: (d) => { angle = d; draw(); }, fetch: fetchSkin, wear, resize, dispose: () => { gone = true; canvas.remove(); trash.forEach((t) => t.dispose()); } };
  } catch (e) { trash.forEach((t) => t.dispose()); throw e; }
}
