import * as THREE from 'three';
import { categories } from '../core/catalogue';
import { buildModel, buildRoom } from './models';

function check(group: THREE.Object3D): THREE.Box3 {
  group.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    for (const name of ['position', 'normal']) {
      const bad = Array.from(node.geometry.getAttribute(name).array).some(
        (v) => !Number.isFinite(v),
      );
      if (bad) throw new Error(`${name} has invalid numbers`);
    }
  });
  return new THREE.Box3().setFromObject(group, true);
}

describe('furniture models', () => {
  // jsdom has no canvas drawing; the models then simply go without textures.
  beforeAll(() => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  });

  const all = categories.flatMap((c) => c.products.map((p) => [`${c.slug}/${p.slug}`, p] as const));

  it.each(all)('%s is sound and stands on the floor', (_, product) => {
    const model = buildModel(product.spec, product.finishes[0].hex);
    const box = check(model.group);
    if (product.spec.kind !== 'curtain') expect(Math.abs(box.min.y)).toBeLessThan(0.03);
    expect(model.tint.length).toBeGreaterThan(0);
    model.setReveal?.(1);
    check(model.group);
  });

  it('puts every category in the room', () => {
    const room = buildRoom();
    check(room.group);
    expect(Object.keys(room.parts).sort()).toEqual(categories.map((c) => c.slug).sort());
  });
});
