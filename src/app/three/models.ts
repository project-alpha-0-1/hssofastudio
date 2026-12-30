import * as THREE from 'three';
import {
  add,
  bar,
  bend,
  disc,
  fabric,
  marbleMaterial,
  metal,
  pillowGeometry,
  pillowPiping,
  plain,
  smoothNormals,
  softBox,
  striped,
  tuft,
  tuftPoints,
  wood,
} from './kit';
import {
  ChairSpec,
  CurtainSpec,
  MattressSpec,
  ModelSpec,
  PillowSpec,
  SofaSpec,
  TableSpec,
} from './specs';

export interface Model {
  group: THREE.Group;
  /** Materials that follow the colour the customer picks. */
  tint: THREE.MeshStandardMaterial[];
  /** Moving part, 0 to 1: opens curtains, separates mattress layers, tucks chairs in. */
  setReveal?: (t: number) => void;
}

const lerp = THREE.MathUtils.lerp;

export function buildModel(spec: ModelSpec, color: string): Model {
  switch (spec.kind) {
    case 'sofa':
      return sofa(spec, color);
    case 'chair':
      return chair(spec, color);
    case 'table':
      return table(spec, color);
    case 'mattress':
      return mattress(spec, color);
    case 'curtain':
      return curtain(spec, color);
    case 'pillow':
      return pillow(spec, color);
  }
}

function sofa(spec: SofaSpec, color: string): Model {
  const group = new THREE.Group();
  const main = fabric(color);
  const legs = wood('#6b4428');
  const { width: w, seats } = spec;
  const depth = 0.92;
  const armW = spec.arm === 'track' ? 0.18 : spec.arm === 'roll' ? 0.22 : 0.08;
  const inner = w - 2 * armW;
  const seatW = inner / seats;
  const chaiseLen = spec.chaise ? 0.7 : 0;

  if (spec.arm === 'wood') {
    for (const s of [-1, 1]) {
      const x = s * (w / 2 - 0.04);
      bar(group, [x, 0, 0.4], [x, 0.6, 0.36], legs, 0.017, 0.026);
      bar(group, [x, 0, -0.46], [x, 0.6, -0.34], legs, 0.017, 0.026);
      add(group, softBox(0.085, 0.035, 0.88, { r: 0.016 }), legs, [x, 0.61, 0]);
      add(group, softBox(0.035, 0.07, 0.8, { r: 0.012 }), legs, [x, 0.27, 0]);
    }
    for (const z of [-0.36, 0.36]) {
      add(group, softBox(w - 0.1, 0.07, 0.035, { r: 0.012 }), legs, [0, 0.27, z]);
    }
    add(group, softBox(inner, 0.05, 0.74, { r: 0.02 }), main, [0, 0.31, 0]);
    add(group, softBox(inner, 0.06, 0.04, { r: 0.015 }), legs, [0, 0.8, -0.44], [-0.15, 0, 0]);
    for (const s of [-0.9, -0.45, 0, 0.45, 0.9]) {
      const x = (s * inner) / 2;
      bar(group, [x, 0.28, -0.36], [x, 0.8, -0.44], legs, 0.012);
    }
  } else {
    add(group, softBox(w, 0.2, depth, { r: 0.035 }), main, [0, 0.23, 0]);
    const legAt: [number, number][] = [
      [-w / 2 + 0.1, depth / 2 - 0.1],
      [w / 2 - 0.1, depth / 2 - 0.1 + chaiseLen],
      [-w / 2 + 0.1, -depth / 2 + 0.1],
      [w / 2 - 0.1, -depth / 2 + 0.1],
    ];
    legAt.forEach(([x, z]) => bar(group, [x, 0, z], [x, 0.15, z], legs, 0.018, 0.03));

    for (const s of [-1, 1]) {
      const x = s * (w / 2 - armW / 2);
      if (spec.arm === 'track') {
        add(group, softBox(armW, 0.5, depth, { r: 0.045, puff: 0.008 }), main, [x, 0.39, 0]);
      } else {
        add(group, softBox(armW - 0.05, 0.44, depth - 0.03, { r: 0.03 }), main, [x, 0.36, 0]);
        const roll = add(group, disc(0.125, depth, 0.03, 0.01), main, [x + s * 0.02, 0.6, 0]);
        roll.rotation.x = Math.PI / 2;
        add(group, new THREE.SphereGeometry(0.018, 16, 12), legs, [
          x + s * 0.02,
          0.6,
          depth / 2 + 0.008,
        ]);
      }
    }
    if (chaiseLen) {
      add(group, softBox(seatW + armW, 0.2, chaiseLen + 0.1, { r: 0.035 }), main, [
        w / 2 - (seatW + armW) / 2,
        0.23,
        depth / 2 + chaiseLen / 2 - 0.05,
      ]);
    }
    if (spec.tufted) {
      const [px, py] = [0.13, 0.12];
      const bw = w - 0.12;
      const back = new THREE.Group();
      back.position.set(0, 0.56, -depth / 2 + 0.13);
      back.rotation.x = -0.06;
      group.add(back);
      add(
        back,
        softBox(bw, 0.52, 0.2, {
          r: 0.08,
          detail: 0.018,
          deform: (p, face) => {
            if (face === 'z' && p.z > 0) p.z -= 0.032 * tuft(p.x, p.y, px, py);
          },
        }),
        main,
      );
      for (const [x, y] of tuftPoints(inner - 0.02, 0.4, px, py)) {
        add(back, new THREE.SphereGeometry(0.013, 10, 8), main, [x, y, 0.072]).scale.z = 0.5;
      }
      const top = add(back, disc(0.105, bw, 0.03, 0.01), main, [0, 0.25, -0.05]);
      top.rotation.z = Math.PI / 2;
    } else {
      add(group, softBox(w - 0.04, 0.6, 0.2, { r: 0.06 }), main, [0, 0.48, -depth / 2 + 0.1]);
    }
  }

  for (let i = 0; i < seats; i++) {
    const x = -inner / 2 + seatW * (i + 0.5);
    const long = i === seats - 1 ? chaiseLen : 0;
    add(group, softBox(seatW - 0.008, 0.17, 0.72 + long, { r: 0.05, puff: 0.022 }), main, [
      x,
      0.41,
      0.1 + long / 2,
    ]);
    if (!spec.tufted) {
      add(
        group,
        softBox(seatW - 0.015, 0.42, 0.19, { r: 0.07, puff: 0.035, axis: 'z' }),
        main,
        [x, 0.68, -0.23],
        [-0.2, 0, 0],
      );
    }
  }

  const accent = fabric(spec.accent);
  const at = inner / 2 - 0.24;
  const z = spec.tufted ? -0.08 : 0.0;
  add(group, pillowGeometry(0.44, 0.44, 0.17), accent, [-at, 0.7, z], [-0.32, 0.22, 0.08]);
  if (w > 1.7) {
    add(group, pillowGeometry(0.4, 0.4, 0.16), accent, [at, 0.68, z], [-0.32, -0.25, -0.1]);
  }
  return { group, tint: [main] };
}

function chair(spec: ChairSpec, color: string): Model {
  const group = new THREE.Group();
  const main = fabric(color);
  const frame = wood(spec.wood);

  switch (spec.style) {
    case 'dining':
      diningChair(group, frame, main);
      break;

    case 'barrel': {
      const R = 0.38;
      const shell = softBox(R * 3.7, 0.5, 0.12, {
        r: 0.055,
        detail: 0.014,
        deform: (p, face) => {
          if (face === 'z')
            p.z -= 0.014 * Math.abs(Math.cos((p.x / 0.115) * Math.PI)) ** 8 * Math.sign(p.z);
        },
      });
      add(group, bend(shell, R, 0.13), main, [0, 0.56, 0]);
      add(group, disc(0.385, 0.18, 0.04), main, [0, 0.25, 0.02]);
      add(group, disc(0.335, 0.16, 0.06, 0.03), main, [0, 0.4, 0.05]);
      add(group, disc(0.3, 0.05, 0.01), frame, [0, 0.135, 0]);
      for (const a of [0.8, 2.35, 3.95, 5.5]) {
        const [x, z] = [Math.cos(a), Math.sin(a)];
        bar(group, [x * 0.33, 0, z * 0.33], [x * 0.27, 0.13, z * 0.27], frame, 0.016, 0.026);
      }
      break;
    }

    case 'lounge': {
      for (const s of [-1, 1]) {
        const x = s * 0.35;
        bar(group, [x, 0, 0.36], [x, 0.56, 0.27], frame, 0.015, 0.024);
        bar(group, [x, 0, -0.42], [x, 0.54, -0.22], frame, 0.015, 0.024);
        add(group, softBox(0.075, 0.03, 0.7, { r: 0.014 }), frame, [x, 0.565, 0.02], [0.03, 0, 0]);
        bar(group, [x, 0.34, 0.31], [x, 0.24, -0.33], frame, 0.018);
        bar(group, [x * 0.86, 0.24, -0.24], [x * 0.86, 0.9, -0.52], frame, 0.019, 0.014);
      }
      bar(group, [-0.35, 0.33, 0.3], [0.35, 0.33, 0.3], frame, 0.018);
      bar(group, [-0.35, 0.25, -0.3], [0.35, 0.25, -0.3], frame, 0.018);
      for (const t of [0.35, 0.65, 0.95]) {
        const [y, z] = [lerp(0.24, 0.9, t), lerp(-0.24, -0.52, t)];
        bar(group, [-0.3, y, z], [0.3, y, z], frame, 0.012);
      }
      add(
        group,
        softBox(0.6, 0.13, 0.62, { r: 0.05, puff: 0.022 }),
        main,
        [0, 0.38, 0.02],
        [-0.14, 0, 0],
      );
      add(
        group,
        softBox(0.58, 0.6, 0.13, { r: 0.05, puff: 0.022, axis: 'z' }),
        main,
        [0, 0.68, -0.32],
        [-0.4, 0, 0],
      );
      break;
    }

    case 'rocker': {
      const runner = (z: number) => 0.022 + (z * z) / 2.4;
      for (const s of [-1, 1]) {
        const x = s * 0.27;
        const pts = Array.from({ length: 15 }, (_, i) => {
          const z = -0.6 + (i / 14) * 1.08;
          return new THREE.Vector3(x, runner(z), z);
        });
        add(group, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.02, 10), frame);
        for (const end of [pts[0], pts[14]]) {
          add(group, new THREE.SphereGeometry(0.02, 12, 10), frame, [end.x, end.y, end.z]);
        }
        bar(group, [x, runner(0.24), 0.24], [x * 0.95, 0.68, 0.22], frame, 0.018);
        bar(group, [x, runner(-0.24), -0.24], [x * 0.9, 0.42, -0.2], frame, 0.018);
        bar(group, [x * 0.9, 0.42, -0.2], [x * 0.95, 1.12, -0.44], frame, 0.02, 0.014);
        add(
          group,
          softBox(0.07, 0.026, 0.56, { r: 0.012 }),
          frame,
          [x, 0.69, -0.02],
          [-0.02, 0, 0],
        );
      }
      bar(group, [-0.27, 0.2, 0.24], [0.27, 0.2, 0.24], frame, 0.012);
      bar(group, [-0.27, 0.2, -0.23], [0.27, 0.2, -0.23], frame, 0.012);
      for (let i = -3; i <= 3; i++) {
        bar(group, [i * 0.062, 0.44, -0.21], [i * 0.068, 1.06, -0.43], frame, 0.009);
      }
      const crest = bend(softBox(0.58, 0.13, 0.026, { r: 0.012, deform: () => undefined }), 0.9);
      add(group, crest, frame, [0, 1.1, 0.46], [0, 0, 0]);
      add(group, softBox(0.54, 0.035, 0.5, { r: 0.015 }), frame, [0, 0.425, 0.01], [-0.05, 0, 0]);
      add(
        group,
        softBox(0.48, 0.075, 0.45, { r: 0.035, puff: 0.015 }),
        main,
        [0, 0.475, 0.02],
        [-0.05, 0, 0],
      );
      break;
    }
  }
  return { group, tint: [main] };
}

function diningChair(group: THREE.Object3D, frame: THREE.Material, seat: THREE.Material): void {
  for (const s of [-1, 1]) {
    bar(group, [s * 0.215, 0, 0.21], [s * 0.185, 0.43, 0.175], frame, 0.012, 0.02);
    bar(group, [s * 0.215, 0, -0.25], [s * 0.185, 0.45, -0.18], frame, 0.012, 0.02);
    bar(group, [s * 0.185, 0.43, -0.18], [s * 0.2, 0.84, -0.26], frame, 0.02, 0.013);
    bar(group, [s * 0.19, 0.38, 0.18], [s * 0.19, 0.38, -0.19], frame, 0.012);
  }
  bar(group, [-0.185, 0.4, 0.178], [0.185, 0.4, 0.178], frame, 0.013);
  bar(group, [-0.185, 0.4, -0.185], [0.185, 0.4, -0.185], frame, 0.013);
  add(group, softBox(0.45, 0.065, 0.43, { r: 0.03, puff: 0.012 }), seat, [0, 0.455, 0]);
  const rest = softBox(0.47, 0.17, 0.028, { r: 0.013, deform: () => undefined });
  add(group, bend(rest, 0.5), frame, [0, 0.78, 0.215], [0, 0, 0]);
}

function table(spec: TableSpec, color: string): Model {
  const group = new THREE.Group();
  const main = wood(color);
  const dark = metal();
  const seat = fabric(spec.seat);
  const { width: w, depth: d } = spec;
  const H = 0.75;
  const marble = spec.top === 'marble';
  const topMat = marble ? marbleMaterial() : main;

  if (spec.shape === 'round') add(group, disc(w / 2, 0.035, 0.012), topMat, [0, H, 0]);
  else add(group, softBox(w, 0.042, d, { r: 0.016 }), topMat, [0, H, 0]);

  const [lx, lz] = [w / 2 - 0.12, d / 2 - 0.1];
  switch (spec.base) {
    case 'legs':
      for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {
          bar(
            group,
            [x * (lx + 0.05), 0, z * (lz + 0.04)],
            [x * lx, H - 0.02, z * lz],
            main,
            0.02,
            0.036,
          );
        }
        add(group, softBox(0.024, 0.07, 2 * lz, { r: 0.008 }), main, [x * lx, H - 0.06, 0]);
      }
      for (const z of [-1, 1]) {
        add(group, softBox(2 * lx, 0.07, 0.024, { r: 0.008 }), main, [0, H - 0.06, z * lz]);
      }
      break;
    case 'trestle':
      for (const s of [-1, 1]) {
        const x = s * (w / 2 - 0.32);
        bar(group, [x, 0.02, -lz + 0.02], [x, H - 0.03, lz - 0.1], main, 0.036);
        bar(group, [x, 0.02, lz - 0.02], [x, H - 0.03, -lz + 0.1], main, 0.036);
        add(group, softBox(0.08, 0.05, d - 0.16, { r: 0.012 }), main, [x, H - 0.045, 0]);
      }
      add(group, softBox(w - 0.56, 0.08, 0.045, { r: 0.012 }), main, [0, 0.375, 0]);
      break;
    case 'pedestal': {
      const profile = [
        [0.3, 0],
        [0.3, 0.025],
        [0.2, 0.05],
        [0.075, 0.14],
        [0.055, 0.35],
        [0.07, 0.58],
        [0.2, 0.735],
      ];
      const curve = new THREE.SplineCurve(profile.map(([x, y]) => new THREE.Vector2(x, y)));
      add(group, new THREE.LatheGeometry(curve.getPoints(50), 56), main);
      break;
    }
    case 'metal':
      for (const s of [-1, 1]) {
        const x = s * (w / 2 - 0.28);
        const loop: [number, number][] = [
          [-lz + 0.04, 0.02],
          [lz - 0.04, 0.02],
          [lz - 0.04, H - 0.03],
          [-lz + 0.04, H - 0.03],
        ];
        loop.forEach(([z, y], i) => {
          const [z2, y2] = loop[(i + 1) % 4];
          const size =
            i % 2 === 0
              ? [0.055, 0.03, Math.abs(z2 - z) + 0.03]
              : [0.055, Math.abs(y2 - y) + 0.03, 0.03];
          add(group, softBox(size[0], size[1], size[2], { r: 0.004 }), dark, [
            x,
            (y + y2) / 2,
            (z + z2) / 2,
          ]);
        });
      }
      break;
  }

  // A few things on the table, for scale.
  const clay = plain('#f3efe8', 0.4);
  const vase = new THREE.SplineCurve(
    [
      [0.035, 0],
      [0.065, 0.05],
      [0.06, 0.11],
      [0.025, 0.17],
      [0.032, 0.2],
    ].map(([x, y]) => new THREE.Vector2(x, y)),
  );
  clay.side = THREE.DoubleSide;
  add(group, new THREE.LatheGeometry(vase.getPoints(24), 32), clay, [0, H + 0.02, 0]);
  const leaf = plain('#5d7a57');
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4;
    const tip: [number, number, number] = [
      Math.cos(a) * 0.1,
      H + 0.4 + (i % 3) * 0.05,
      Math.sin(a) * 0.1,
    ];
    bar(group, [0, H + 0.17, 0], tip, leaf, 0.003, 0.002);
    add(group, new THREE.SphereGeometry(0.034, 12, 8), leaf, tip, [0.4, a, 0.6]).scale.set(
      1,
      1.5,
      0.35,
    );
  }

  const chairs: { node: THREE.Group; dir: THREE.Vector3; near: number }[] = [];
  const place = (x: number, z: number, near: number, dx: number, dz: number) => {
    const node = new THREE.Group();
    diningChair(node, marble ? dark : main, seat);
    node.rotation.y = Math.atan2(-dx, -dz);
    node.position.set(x, 0, z);
    group.add(node);
    chairs.push({ node, dir: new THREE.Vector3(dx, 0, dz), near });
  };
  if (spec.shape === 'round') {
    for (let i = 0; i < spec.chairs; i++) {
      const a = ((i + 0.5) / spec.chairs) * Math.PI * 2;
      place(0, 0, w / 2 + 0.02, Math.cos(a), Math.sin(a));
    }
  } else {
    const ends = spec.chairs > 4;
    for (const s of [-1, 1]) {
      for (const x of [-1, 1]) place(x * w * 0.21, 0, d / 2 + 0.0, 0, s);
      if (ends) place(0, 0, w / 2 + 0.05, s, 0);
    }
  }
  const home = chairs.map((c) => c.node.position.clone());
  const setReveal = (t: number) =>
    chairs.forEach((c, i) =>
      c.node.position.copy(home[i]).addScaledVector(c.dir, c.near + lerp(0.24, 0.0, t)),
    );
  setReveal(0);
  return { group, tint: [main], setReveal };
}

function mattress(spec: MattressSpec, color: string): Model {
  const group = new THREE.Group();
  const main = fabric(color);
  const cover = fabric('#f2efe9');
  const [w, l] = [1.5, 1.95];
  const oak = wood('#b98a5a');
  const base = 0.3;

  add(group, softBox(w + 0.12, 0.09, l + 0.1, { r: 0.015 }), oak, [0, 0.23, 0]);
  for (const x of [-1, 1]) {
    for (const z of [-1, 1]) {
      bar(group, [x * 0.64, 0, z * 0.86], [x * 0.64, 0.2, z * 0.86], oak, 0.024, 0.034);
    }
  }
  add(
    group,
    softBox(w + 0.12, 0.62, 0.05, { r: 0.02 }),
    oak,
    [0, 0.55, -l / 2 - 0.07],
    [-0.06, 0, 0],
  );

  const core = spec.layers.reduce((sum, layer) => sum + layer.height, 0);
  const shell = add(group, softBox(w, core + 0.02, l, { r: 0.045, puff: 0 }), cover, [
    0,
    base - 0.02 + core / 2,
    0,
  ]);
  const band = add(group, softBox(w + 0.006, core * 0.42, l + 0.006, { r: 0.03 }), main, [
    0,
    base - 0.02 + core / 2,
    0,
  ]);

  const layers = new THREE.Group();
  group.add(layers);
  const moving: { node: THREE.Object3D; y: number; step: number }[] = [];
  let y = base - 0.02;
  [...spec.layers].reverse().forEach((layer, i) => {
    const node = new THREE.Group();
    const mid = y + layer.height / 2;
    node.position.y = mid;
    layers.add(node);
    if (layer.kind === 'spring') {
      springs(node, w - 0.1, l - 0.1, layer.height, layer.color);
    } else {
      const ribs = layer.kind === 'latex' ? 0.1 : 0.16;
      add(
        node,
        softBox(w - 0.03, layer.height - 0.004, l - 0.03, {
          r: 0.015,
          detail: 0.028,
          deform:
            layer.kind === 'foam'
              ? undefined
              : (p, face) => {
                  if (face !== 'y' || p.y < 0) return;
                  const bump =
                    layer.kind === 'latex'
                      ? Math.cos((p.x / ribs) * 6.283) * Math.cos((p.z / ribs) * 6.283)
                      : Math.sin(p.x * 97) * Math.sin(p.z * 83 + p.x * 41);
                  p.y -= 0.006 * (1 + bump);
                },
        }),
        layer.kind === 'coir' ? plain(layer.color, 1) : plain(layer.color, 0.85),
      );
    }
    moving.push({ node, y: mid, step: i });
    y += layer.height;
  });

  const top = add(
    group,
    softBox(w, 0.075, l, {
      r: 0.035,
      puff: 0.012,
      detail: 0.024,
      deform: (p, face) => {
        if (face === 'y' && p.y > 0) p.y -= 0.02 * tuft(p.x, p.z, 0.15, 0.15);
      },
    }),
    main,
    [0, y + 0.03, 0],
  );
  moving.push({ node: top, y: y + 0.03, step: spec.layers.length });

  const setReveal = (t: number) => {
    shell.visible = band.visible = t < 0.02;
    layers.visible = !shell.visible;
    moving.forEach((m) => (m.node.position.y = m.y + m.step * 0.17 * t + (m.step ? 0 : 0.05 * t)));
  };
  setReveal(0);
  return { group, tint: [main], setReveal };
}

function springs(parent: THREE.Object3D, w: number, l: number, h: number, color: string): void {
  const [nx, nz] = [11, 14];
  const r = 0.046;
  const pts = Array.from({ length: 41 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2 * 4;
    return new THREE.Vector3(Math.cos(a) * r, (i / 40 - 0.5) * (h - 0.012), Math.sin(a) * r);
  });
  const coil = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.005, 5);
  const mesh = new THREE.InstancedMesh(coil, metal(color), nx * nz);
  mesh.castShadow = true;
  const m = new THREE.Matrix4();
  for (let i = 0; i < nx * nz; i++) {
    const x = ((i % nx) / (nx - 1) - 0.5) * (w - 2 * r);
    const z = (Math.floor(i / nx) / (nz - 1) - 0.5) * (l - 2 * r);
    mesh.setMatrixAt(i, m.makeTranslation(x, 0, z));
  }
  parent.add(mesh);
}

/** One curtain panel. Local x runs from the outer edge (0) towards the middle of the window. */
function drape(width: number, height: number, folds: number, amp: number, waist: number) {
  const geo = new THREE.PlaneGeometry(width, height, 220, 48);
  const pos = geo.getAttribute('position');
  const uv = geo.getAttribute('uv');
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) / width + 0.5;
    const down = 0.5 - pos.getY(i) / height;
    const pull = waist * Math.exp(-(((down - 0.62) / (down < 0.62 ? 0.3 : 0.22)) ** 2));
    const wave = Math.sin(u * folds * Math.PI * 2 + Math.sin(down * 3 + u * 5) * 0.45);
    const depth = amp * (0.75 + 0.45 * down) * (1 - 0.35 * pull);
    pos.setXYZ(
      i,
      u * width * (1 - pull),
      -down * height,
      wave * depth + 0.012 * Math.sin(u * 23 + down * 4),
    );
    uv.setXY(i, u * width * 1.6, -down * height);
  }
  smoothNormals(geo);
  return geo;
}

function curtain(spec: CurtainSpec, color: string): Model {
  const group = new THREE.Group();
  const white = plain('#fbfaf7', 0.5);
  const [ww, wh] = [1.6, 1.55];
  const cy = 1.4;
  for (const x of [-ww / 2, 0, ww / 2]) {
    add(group, softBox(0.07, wh + 0.07, 0.07, { r: 0.008 }), white, [x, cy, -0.1]);
  }
  for (const dy of [-wh / 2, wh * 0.22, wh / 2]) {
    add(group, softBox(ww + 0.07, 0.07, 0.07, { r: 0.008 }), white, [0, cy + dy, -0.1]);
  }
  add(group, softBox(ww + 0.3, 0.045, 0.12, { r: 0.012 }), white, [0, cy - wh / 2 - 0.05, -0.1]);
  const sky = new THREE.MeshBasicMaterial({ color: '#dcebf3' });
  const glass = add(group, new THREE.PlaneGeometry(ww, wh), sky, [0, cy, -0.12]);
  sky.side = THREE.DoubleSide;
  glass.castShadow = false;

  const main = fabric(color, { side: THREE.DoubleSide, sheen: 0.15 });

  if (spec.style === 'roman') {
    const count = 6;
    const slat = 0.31;
    const topY = 2.28;
    add(group, softBox(1.84, 0.07, 0.07, { r: 0.012 }), main, [0, topY + 0.02, 0.04]);
    const slats = Array.from({ length: count }, () =>
      add(
        group,
        softBox(1.8, slat + 0.02, 0.018, {
          r: 0.008,
          detail: 0.03,
          deform: (p) => {
            p.z += 0.045 * Math.sin(((0.5 - p.y / slat) * Math.PI) / 1.15);
          },
        }),
        main,
      ),
    );
    const setReveal = (t: number) =>
      slats.forEach((s, i) => {
        s.position.set(
          0,
          topY - slat / 2 - i * lerp(slat * 0.94, 0.055, t),
          0.03 + i * lerp(0.002, 0.014, t),
        );
      });
    setReveal(0);
    return { group, tint: [main], setReveal };
  }

  const railY = 2.42;
  const railZ = 0.12;
  const brass = metal('#b08a4e');
  bar(group, [-1.28, railY, railZ], [1.28, railY, railZ], brass, 0.016);
  for (const s of [-1, 1]) {
    add(group, new THREE.SphereGeometry(0.036, 24, 16), brass, [s * 1.3, railY, railZ]);
    bar(group, [s * 1.2, railY, -0.1], [s * 1.2, railY, railZ], brass, 0.01);
  }

  const sheer = spec.style === 'sheer';
  const tied = spec.style === 'tieback';
  if (sheer) {
    main.transparent = true;
    main.opacity = 0.62;
    main.depthWrite = false;
  }
  const width = 1.2;
  const panels: THREE.Mesh[] = [];
  const rings: { mesh: THREE.Mesh; side: number; u: number }[] = [];
  for (const s of [-1, 1]) {
    const geo = drape(width, 2.36, sheer ? 11 : 8, sheer ? 0.028 : 0.045, tied ? 0.62 : 0);
    const mesh = add(group, geo, main, [s * -1.2, railY - 0.03, railZ]);
    if (s === -1) mesh.rotation.y = Math.PI;
    panels.push(mesh);
    if (tied) {
      const band = add(group, new THREE.TorusGeometry(0.2, 0.022, 12, 40), brass, [
        s * -1.0,
        railY - 0.03 - 2.36 * 0.62,
        railZ,
      ]);
      band.rotation.x = Math.PI / 2;
      band.scale.set(1.14, 0.42, 1);
    }
    for (let i = 0; i < 9; i++) {
      const ring = add(group, new THREE.TorusGeometry(0.026, 0.005, 8, 24), brass, [
        0,
        railY - 0.008,
        railZ,
      ]);
      ring.rotation.y = Math.PI / 2;
      rings.push({ mesh: ring, side: s, u: (i + 0.25) / 9 });
    }
  }
  const place = (t: number) => {
    const scale = lerp(1, 0.36, t);
    panels.forEach((p) => p.scale.set(scale, 1, lerp(1, 1.5, t)));
    rings.forEach((r) => (r.mesh.position.x = r.side * (-1.2 + r.u * width * scale)));
  };
  place(0);
  return { group, tint: [main], setReveal: tied ? undefined : place };
}

function pillow(spec: PillowSpec, color: string): Model {
  const group = new THREE.Group();
  const main = fabric(color);
  const accent = fabric(spec.accent);

  switch (spec.shape) {
    case 'square': {
      const front = striped(color);
      const back = add(
        group,
        pillowGeometry(0.5, 0.5, 0.2),
        accent,
        [0.1, 0.24, -0.12],
        [-0.2, -0.12, 0],
      );
      back.add(new THREE.Mesh(pillowPiping(0.5, 0.5, 0.005), accent));
      const f = add(
        group,
        pillowGeometry(0.42, 0.42, 0.17),
        front,
        [-0.1, 0.2, 0.08],
        [-0.26, 0.2, 0],
      );
      f.add(new THREE.Mesh(pillowPiping(0.42, 0.42, 0.005), accent));
      return { group, tint: [front] };
    }
    case 'bed': {
      add(group, pillowGeometry(0.7, 0.46, 0.19), main, [0, 0.095, 0], [-Math.PI / 2, 0, 0.06]);
      const top = add(
        group,
        pillowGeometry(0.7, 0.46, 0.19),
        main,
        [0.02, 0.25, 0],
        [-Math.PI / 2, 0.03, -0.12],
      );
      top.add(new THREE.Mesh(pillowPiping(0.7, 0.46, 0.004), accent));
      break;
    }
    case 'bolster': {
      const roll = add(group, disc(0.11, 0.7, 0.05, 0.012), main, [0, 0.11, 0.05], [0, 0.18, 0]);
      roll.rotation.set(0, 0.18, Math.PI / 2);
      for (const x of [-0.24, 0.24]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.006, 10, 48), accent);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = x;
        roll.add(ring);
      }
      for (const y of [-0.355, 0.36]) {
        const button = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 12), accent);
        button.position.y = y;
        roll.add(button);
      }
      const second = add(group, disc(0.09, 0.52, 0.045, 0.01), accent, [0.02, 0.09, -0.17]);
      second.rotation.set(0, 0.05, Math.PI / 2);
      break;
    }
    case 'round': {
      // The weave stretches on a radial shape, so this one is left smooth like velvet.
      main.bumpMap = null;
      const geo = disc(0.23, 0.15, 0.075, 0.012, 256);
      const pos = geo.getAttribute('position');
      for (let i = 0; i < pos.count; i++) {
        const [x, y, z] = [pos.getX(i), pos.getY(i), pos.getZ(i)];
        const r = Math.hypot(x, z);
        const dip = 1 - 0.55 * Math.exp(-((r / 0.05) ** 2));
        const pleat =
          1 + 0.05 * Math.cos(Math.atan2(z, x) * 32) * THREE.MathUtils.smoothstep(r, 0.02, 0.12);
        pos.setY(i, y * dip * pleat);
      }
      smoothNormals(geo);
      const button = (mesh: THREE.Mesh) => {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.022, 20, 14), accent);
        b.position.y = 0.045;
        b.scale.y = 0.6;
        mesh.add(b);
      };
      button(add(group, geo, main, [0, 0.075, 0.06]));
      button(add(group, geo, main, [0.03, 0.235, -0.27], [1.15, 0, 0]));
      break;
    }
  }
  return { group, tint: [main] };
}

export type RoomPart = 'sofas' | 'chairs' | 'dining-tables' | 'mattresses' | 'curtains' | 'pillows';

export interface Room extends Model {
  parts: Record<RoomPart, { node: THREE.Group; anchor: THREE.Vector3 }>;
}

/** The cut-away home on the landing page, with one piece from each category. */
export function buildRoom(): Room {
  const group = new THREE.Group();
  const [W, D, H] = [8, 5.6, 2.75];
  const floor = wood('#c79f74');
  for (let i = 0; i < 14; i++) {
    const depth = D / 14;
    const plank = add(group, softBox(W, 0.08, depth - 0.006, { r: 0.006 }), floor, [
      0,
      -0.04,
      -D / 2 + depth * (i + 0.5),
    ]);
    plank.castShadow = false;
  }
  const wall = plain('#e3a495', 0.95);
  const side = plain('#efb640', 0.95);
  const cap = plain('#fbfaf7', 0.7);
  add(group, new THREE.BoxGeometry(W + 0.12, H, 0.12), wall, [-0.06, H / 2 - 0.08, -D / 2 - 0.06]);
  add(group, new THREE.BoxGeometry(0.12, H, D), side, [-W / 2 - 0.06, H / 2 - 0.08, 0]);
  add(group, new THREE.BoxGeometry(W, 0.12, 0.025), cap, [0, 0.06, -D / 2 + 0.012]);
  add(group, new THREE.BoxGeometry(0.025, 0.12, D), cap, [-W / 2 + 0.012, 0.06, 0]);

  const parts = {} as Room['parts'];
  const put = (
    key: RoomPart,
    model: Model,
    at: [number, number, number],
    ry: number,
    anchor: [number, number, number],
  ) => {
    const node = new THREE.Group();
    model.group.position.set(...at);
    model.group.rotation.y = ry;
    node.add(model.group);
    group.add(node);
    parts[key] = { node, anchor: new THREE.Vector3(...anchor) };
  };

  const rug = plain('#f1e7d6', 1);
  add(group, disc(1.15, 0.02, 0.008), rug, [-2.0, 0.01, -0.3]).castShadow = false;

  put(
    'sofas',
    sofa({ kind: 'sofa', width: 2.1, seats: 3, arm: 'track', accent: '#e3b04b' }, '#2f6f73'),
    [-2.35, 0, -2.2],
    0,
    [-2.35, 1.5, -2.2],
  );
  put(
    'chairs',
    chair({ kind: 'chair', style: 'barrel', wood: '#7a4e2d' }, '#d9704a'),
    [-3.05, 0, 0.35],
    1.15,
    [-3.05, 1.3, 0.35],
  );
  const drapes = curtain({ kind: 'curtain', style: 'pleat' }, '#f0dcc8');
  drapes.setReveal?.(0.75);
  put('curtains', drapes, [0.35, 0, -D / 2 + 0.17], 0, [0.35, 2.75, -D / 2 + 0.3]);
  const bed = mattress(
    { kind: 'mattress', layers: [{ kind: 'foam', height: 0.18, color: '#ffffff' }] },
    '#c5d0ea',
  );
  put('mattresses', bed, [2.75, 0, -1.65], 0, [2.75, 0.35, -0.45]);
  const cushions = new THREE.Group();
  const white = fabric('#ffffff');
  const plum = fabric('#8a4f6d');
  for (const x of [-0.38, 0.38]) {
    add(cushions, pillowGeometry(0.64, 0.44, 0.18), white, [x, 0.76, -0.72], [-0.55, 0, 0]);
  }
  add(cushions, pillowGeometry(0.42, 0.42, 0.16), plum, [0, 0.76, -0.5], [-0.6, 0, 0.06]);
  put('pillows', { group: cushions, tint: [] }, [2.75, 0, -1.65], 0, [2.75, 1.5, -2.6]);
  put(
    'dining-tables',
    table(
      {
        kind: 'table',
        shape: 'round',
        width: 1.15,
        depth: 1.15,
        base: 'pedestal',
        top: 'wood',
        chairs: 4,
        seat: '#e9e2d6',
      },
      '#8d5a34',
    ),
    [0.55, 0, 1.15],
    0.2,
    [0.55, 1.65, 1.15],
  );
  return { group, tint: [], parts };
}
