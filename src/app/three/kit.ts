import * as THREE from 'three';

/** Geometry and material helpers shared by every furniture model. Units are metres. */

type Deform = (p: THREE.Vector3, face: 'x' | 'y' | 'z') => void;

interface SoftBoxOptions {
  /** Corner radius. */
  r?: number;
  /** How far the cushion bulges, and along which axis. */
  puff?: number;
  axis?: 'y' | 'z';
  /** Grid size of the flat areas; smaller gives finer deformation. */
  detail?: number;
  deform?: Deform;
}

const clamp = THREE.MathUtils.clamp;

/** Recomputes normals and blends them where vertices share a position, hiding the seams. */
export function smoothNormals(geo: THREE.BufferGeometry): void {
  geo.computeVertexNormals();
  const pos = geo.getAttribute('position');
  const nor = geo.getAttribute('normal');
  const sums = new Map<string, THREE.Vector3>();
  const keys: string[] = [];
  const n = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    const key = [pos.getX(i), pos.getY(i), pos.getZ(i)].map((v) => Math.round(v * 5000)).join();
    keys.push(key);
    n.fromBufferAttribute(nor, i);
    const sum = sums.get(key);
    if (sum) sum.add(n);
    else sums.set(key, n.clone());
  }
  sums.forEach((v) => v.normalize());
  keys.forEach((key, i) => {
    const v = sums.get(key)!;
    nor.setXYZ(i, v.x, v.y, v.z);
  });
}

/** A rounded, optionally puffed box: the base of cushions, planks and panels. */
export function softBox(w: number, h: number, d: number, o: SoftBoxOptions = {}) {
  const r = Math.min(o.r ?? 0.04, w / 2, h / 2, d / 2);
  const shaped = !!(o.puff || o.deform);
  const detail = o.detail ?? 0.06;
  const K = 4;
  const mids = [w, h, d].map((s) => (shaped ? clamp(Math.round((s - 2 * r) / detail), 6, 120) : 1));
  const segs = mids.map((m) => m + 2 * K);
  const geo = new THREE.BoxGeometry(w, h, d, segs[0], segs[1], segs[2]);
  const pos = geo.getAttribute('position');
  const nor = geo.getAttribute('normal');
  const uv = geo.getAttribute('uv');
  const size = [w, h, d];
  const p = new THREE.Vector3();
  const inner = new THREE.Vector3();

  // Packs K of the grid lines into each rounded corner.
  const remap = (v: number, axis: number) => {
    const s = size[axis];
    const i = Math.round((v / s + 0.5) * segs[axis]);
    if (i <= K) return -s / 2 + (i / K) * r;
    if (i >= segs[axis] - K) return s / 2 - ((segs[axis] - i) / K) * r;
    return -s / 2 + r + ((i - K) / mids[axis]) * (s - 2 * r);
  };

  for (let i = 0; i < pos.count; i++) {
    p.set(remap(pos.getX(i), 0), remap(pos.getY(i), 1), remap(pos.getZ(i), 2));
    const face = Math.abs(nor.getX(i)) > 0.5 ? 'x' : Math.abs(nor.getY(i)) > 0.5 ? 'y' : 'z';

    // Texture runs along the longer side of each face, so wood grain follows the plank.
    const [a, b] = face === 'x' ? [2, 1] : face === 'y' ? [0, 2] : [0, 1];
    const [u, v] = size[a] >= size[b] ? [a, b] : [b, a];
    uv.setXY(i, p.getComponent(u), p.getComponent(v));

    inner.set(
      clamp(p.x, r - w / 2, w / 2 - r),
      clamp(p.y, r - h / 2, h / 2 - r),
      clamp(p.z, r - d / 2, d / 2 - r),
    );
    p.sub(inner).setLength(r).add(inner);

    if (o.puff) {
      const cx = Math.cos((p.x / w) * Math.PI);
      if (o.axis === 'z') p.z += o.puff * ((2 * p.z) / d) * cx * Math.cos((p.y / h) * Math.PI);
      else p.y += o.puff * ((2 * p.y) / h) * cx * Math.cos((p.z / d) * Math.PI);
    }
    o.deform?.(p, face);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  smoothNormals(geo);
  return geo;
}

/** Wraps a flat panel round a vertical cylinder; the panel's +z side faces inwards. */
export function bend(geo: THREE.BufferGeometry, radius: number, dropEnds = 0) {
  const pos = geo.getAttribute('position');
  geo.computeBoundingBox();
  const { min, max } = geo.boundingBox!;
  for (let i = 0; i < pos.count; i++) {
    const height = (pos.getY(i) - min.y) / (max.y - min.y);
    const angle = pos.getX(i) / radius;
    const r = radius - pos.getZ(i);
    const drop = height * dropEnds * THREE.MathUtils.smoothstep(Math.abs(angle), 0.6, 1.9);
    pos.setXYZ(i, r * Math.sin(angle), pos.getY(i) - drop, -r * Math.cos(angle));
  }
  smoothNormals(geo);
  return geo;
}

/** Diamond tufting. Returns how deep the fabric is pulled in at (x, y). */
export function tuft(x: number, y: number, px: number, py: number): number {
  const u = (x / px + y / py) / 2;
  const v = (x / px - y / py) / 2;
  const line = (t: number) => Math.exp(-(((t - Math.round(t)) / 0.12) ** 2));
  const a = line(u);
  const b = line(v);
  return 0.35 * (a + b) + 0.65 * a * b;
}

/** Positions where the tufting lines cross, for buttons. */
export function tuftPoints(w: number, h: number, px: number, py: number): [number, number][] {
  const points: [number, number][] = [];
  for (let u = -20; u <= 20; u++) {
    for (let v = -20; v <= 20; v++) {
      const x = px * (u + v);
      const y = py * (u - v);
      if (Math.abs(x) < w / 2 && Math.abs(y) < h / 2) points.push([x, y]);
    }
  }
  return points;
}

/** A stuffed cushion with pinched corners, standing in the XY plane. */
export function pillowGeometry(w: number, h: number, t: number) {
  const N = 36;
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (const side of [1, -1]) {
    const start = position.length / 3;
    for (let j = 0; j <= N; j++) {
      for (let i = 0; i <= N; i++) {
        // Sine spacing puts more of the grid at the edge, where it curves most.
        const u = Math.sin((i / N - 0.5) * Math.PI);
        const v = Math.sin((j / N - 0.5) * Math.PI);
        const swell = Math.pow(Math.max(0, (1 - u * u) * (1 - v * v)), 0.42);
        position.push(
          (w / 2) * u * (1 - 0.09 * (1 - v * v) * u * u),
          (h / 2) * v * (1 - 0.09 * (1 - u * u) * v * v),
          (side * swell * t) / 2,
        );
        uv.push(u / 2 + 0.5, v / 2 + 0.5);
      }
    }
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const a = start + j * (N + 1) + i;
        const quad = [a, a + 1, a + N + 2, a, a + N + 2, a + N + 1];
        index.push(...(side === 1 ? quad : quad.reverse()));
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  smoothNormals(geo);
  return geo;
}

/** Tube that follows the edge of a pillow of the same size. */
export function pillowPiping(w: number, h: number, r: number) {
  const pts: THREE.Vector3[] = [];
  const edge = (s: number) => 1 - 0.09 * (1 - s * s);
  for (let k = 0; k < 4; k++) {
    for (let i = 0; i < 14; i++) {
      const s = -1 + (2 * i) / 14;
      const [x, y] = [
        [s, -edge(s)],
        [edge(s), s],
        [-s, edge(s)],
        [-edge(s), -s],
      ][k];
      pts.push(new THREE.Vector3((x * w) / 2, (y * h) / 2, 0));
    }
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 120, r, 8, true);
}

/** Solid of revolution with rounded rims: round seats, table tops, bases. */
export function disc(radius: number, h: number, round: number, puff = 0, segments = 64) {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0.0001, -h / 2)];
  const r = Math.min(round, h / 2);
  for (let i = 0; i <= 8; i++) {
    const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2(radius - r + r * Math.cos(a), -h / 2 + r + r * Math.sin(a)));
  }
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * (Math.PI / 2);
    pts.push(new THREE.Vector2(radius - r + r * Math.cos(a), h / 2 - r + r * Math.sin(a)));
  }
  for (let i = 1; i <= 8; i++) {
    const s = 1 - i / 8;
    pts.push(
      new THREE.Vector2(
        Math.max(0.0001, (radius - r) * s),
        h / 2 + puff * Math.cos((s * Math.PI) / 2),
      ),
    );
  }
  const geo = new THREE.LatheGeometry(pts, segments);
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i), pos.getZ(i));
  return geo;
}

/* ---------- Materials ---------- */

const textures = new Map<string, THREE.Texture>();

/** Draws a texture once and reuses it. Returns null where there is no 2D canvas (unit tests). */
function drawn(
  key: string,
  repeat: number,
  draw: (ctx: CanvasRenderingContext2D, s: number) => void,
): THREE.Texture | null {
  const hit = textures.get(key);
  if (hit) return hit;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  draw(ctx, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
  textures.set(key, tex);
  return tex;
}

const weave = () =>
  drawn('weave', 5, (ctx, s) => {
    const cell = 8;
    for (let y = 0; y < s; y += cell) {
      for (let x = 0; x < s; x += cell) {
        const over = (x / cell + y / cell) % 2 === 0;
        const v = (over ? 175 : 105) + Math.random() * 40;
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(x, y, cell, cell);
      }
    }
  });

const grain = () => {
  const tex = drawn('grain', 1, (ctx, s) => {
    ctx.fillStyle = '#e9e4dd';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 150; i++) {
      const y = Math.random() * s;
      const k = 1 + Math.floor(Math.random() * 2);
      const amp = 2 + Math.random() * 5;
      const phase = Math.random() * 6;
      ctx.strokeStyle = `rgba(70,45,25,${0.05 + Math.random() * 0.2})`;
      ctx.lineWidth = 0.6 + Math.random() * 2.2;
      ctx.beginPath();
      // Whole sine periods, so the texture tiles without a visible join.
      for (let x = 0; x <= s; x += 8) {
        ctx.lineTo(x, y + amp * Math.sin((x / s) * Math.PI * 2 * k + phase));
      }
      ctx.stroke();
    }
  });
  if (tex) {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.repeat.set(0.8, 2.5);
  }
  return tex;
};

const marble = () => {
  const tex = drawn('marble', 0.7, (ctx, s) => {
    ctx.fillStyle = '#f4f3f0';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 16; i++) {
      let x = Math.random() * s;
      let y = 0;
      ctx.strokeStyle = `rgba(110,115,125,${0.08 + Math.random() * 0.25})`;
      ctx.lineWidth = 0.8 + Math.random() * 2.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      while (y < s) {
        x += (Math.random() - 0.35) * 46;
        y += 10 + Math.random() * 26;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  if (tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

const stripes = () => {
  const tex = drawn('stripes', 1, (ctx, s) => {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = '#8f8a86';
    for (const [x, w] of [
      [96, 14],
      [122, 40],
      [174, 14],
      [324, 14],
      [350, 40],
      [402, 14],
    ]) {
      ctx.fillRect(x, 0, w, s);
    }
  });
  if (tex) tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
};

export const fabric = (color: string, extra: THREE.MeshPhysicalMaterialParameters = {}) =>
  new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.92,
    bumpMap: weave(),
    bumpScale: 0.6,
    sheen: 0.35,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color(color).lerp(new THREE.Color('#ffffff'), 0.5),
    ...extra,
  });

export const striped = (color: string) => fabric(color, { map: stripes(), bumpMap: null });

export const wood = (color: string) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.55, map: grain() });

export const marbleMaterial = () =>
  new THREE.MeshPhysicalMaterial({ roughness: 0.22, clearcoat: 0.5, map: marble() });

export const metal = (color = '#34373b') =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.6 });

export const plain = (color: string, roughness = 0.8) =>
  new THREE.MeshStandardMaterial({ color, roughness });

/* ---------- Scene helpers ---------- */

type Vec = [number, number, number];

export function add(
  parent: THREE.Object3D,
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  at: Vec = [0, 0, 0],
  rot: Vec = [0, 0, 0],
): THREE.Mesh {
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(...at);
  mesh.rotation.set(...rot);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/** A round bar from a to b, optionally tapered. */
export function bar(
  parent: THREE.Object3D,
  a: Vec,
  b: Vec,
  mat: THREE.Material,
  ra = 0.02,
  rb = ra,
): THREE.Mesh {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const dir = to.clone().sub(from);
  const mesh = add(parent, new THREE.CylinderGeometry(rb, ra, dir.length(), 18), mat);
  mesh.position.copy(from).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}
