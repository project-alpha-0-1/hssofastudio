import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Model } from './models';

export interface ViewOptions {
  yaw?: number;
  pitch?: number;
  /** Furthest the camera may swing either side of the starting yaw. Unlimited when left out. */
  yawLimit?: number;
  /** Below 1 moves the camera closer. */
  distance?: number;
  spin?: boolean;
  /** Called after each drawn frame. */
  onFrame?: (view: View) => void;
}

const ease = (from: number, to: number, dt: number, speed = 9) =>
  Math.abs(to - from) < 0.0005 ? to : from + (to - from) * (1 - Math.exp(-speed * dt));

/** One 3D picture on the page. Drawn by the shared engine, shown on a plain 2D canvas. */
export class View {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(28, 1, 0.05, 80);
  spin: boolean;
  dirty = true;
  visible = true;
  /** Set once the graphics card has the materials ready, so drawing doesn't hold up the page. */
  compiled = false;
  drawn = false;
  readonly ready: Promise<void>;
  width = 0;
  height = 0;

  private readonly ctx: CanvasRenderingContext2D;
  private readonly key = new THREE.DirectionalLight('#fff4e2', 1.75);
  private readonly centre = new THREE.Vector3();
  private readonly reach: number;
  private readonly tall: number;
  private readonly startYaw: number;
  private readonly targetColor = new THREE.Color();
  private yaw: number;
  private yawTo: number;
  private pitch: number;
  private pitchTo: number;
  private zoom = 1;
  private zoomTo = 1;
  private reveal = 0;
  private revealTo = 0;
  private clock = 0;
  private coloring = false;

  constructor(
    private readonly engine: Engine,
    readonly canvas: HTMLCanvasElement,
    readonly model: Model,
    private readonly options: ViewOptions,
  ) {
    this.ctx = canvas.getContext('2d')!;
    this.spin = options.spin ?? false;
    this.startYaw = this.yaw = this.yawTo = options.yaw ?? 0.55;
    this.pitch = this.pitchTo = options.pitch ?? 0.3;

    const box = new THREE.Box3().setFromObject(model.group, true);
    const size = box.getSize(new THREE.Vector3());
    box.getCenter(this.centre);
    this.reach = Math.hypot(size.x, size.z) / 2;
    this.tall = size.y / 2;

    const span = Math.max(this.reach, this.tall) * 1.5;
    this.key.position.set(this.centre.x + span * 0.9, span * 2.2, this.centre.z + span * 1.3);
    this.key.target.position.copy(this.centre);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    this.key.shadow.radius = 5;
    this.key.shadow.normalBias = span * 0.006;
    this.key.shadow.bias = -0.0003;
    this.key.shadow.autoUpdate = false;
    this.key.shadow.needsUpdate = true;
    const cam = this.key.shadow.camera;
    cam.left = cam.bottom = -span * 1.25;
    cam.right = cam.top = span * 1.25;
    cam.far = span * 6;

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(span * 8, span * 8),
      new THREE.ShadowMaterial({ opacity: 0.2 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = Math.min(0, box.min.y) - 0.001;
    ground.receiveShadow = true;

    this.scene.environment = engine.environment;
    this.scene.environmentIntensity = 0.42;
    this.scene.add(model.group, this.key, this.key.target, ground);

    this.ready = engine
      .compile(this)
      .catch(() => undefined) // Drawing then compiles whatever is missing.
      .then(() => {
        this.compiled = true;
        this.wake();
      });
  }

  resize(): void {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(this.canvas.clientWidth * ratio);
    const h = Math.round(this.canvas.clientHeight * ratio);
    if (!w || !h || (w === this.width && h === this.height)) return;
    this.canvas.width = this.width = w;
    this.canvas.height = this.height = h;
    this.camera.aspect = w / h;
    this.wake();
  }

  wake(): void {
    this.dirty = true;
    this.engine.start();
  }

  /** Carries on after being off screen; redraws only if something changed meanwhile. */
  show(visible: boolean): void {
    this.visible = visible;
    if (visible) this.engine.start();
  }

  turn(dYaw: number, dPitch = 0): void {
    const limit = this.options.yawLimit;
    this.yawTo += dYaw;
    if (limit !== undefined) {
      this.yawTo = THREE.MathUtils.clamp(this.yawTo, this.startYaw - limit, this.startYaw + limit);
    }
    this.pitchTo = THREE.MathUtils.clamp(this.pitchTo + dPitch, 0.04, 1.25);
    this.wake();
  }

  zoomBy(factor: number): void {
    this.zoomTo = THREE.MathUtils.clamp(this.zoomTo * factor, 0.55, 1.35);
    this.wake();
  }

  setColor(hex: string, instant = false): void {
    this.targetColor.set(hex);
    this.coloring = true;
    if (instant) this.model.tint.forEach((m) => m.color.copy(this.targetColor));
    this.wake();
  }

  setReveal(t: number, instant = false): void {
    this.revealTo = t;
    if (instant) {
      this.reveal = t;
      this.applyReveal();
    }
    this.wake();
  }

  setSpin(on: boolean): void {
    this.spin = on;
    this.wake();
  }

  shadowsChanged(): void {
    this.key.shadow.needsUpdate = true;
  }

  /** Position of a point in the scene as fractions of the canvas, from the top left. */
  project(point: THREE.Vector3): { x: number; y: number } {
    const p = point.clone().project(this.camera);
    return { x: (p.x + 1) / 2, y: (1 - p.y) / 2 };
  }

  /** Moves everything on by dt seconds. Returns true while something is still moving. */
  update(dt: number): boolean {
    if (this.spin) {
      this.clock += dt;
      if (this.options.yawLimit === undefined) this.yawTo += dt * 0.45;
      else this.yawTo = this.startYaw + Math.sin(this.clock * 0.7) * this.options.yawLimit * 0.5;
    }
    this.yaw = ease(this.yaw, this.yawTo, dt);
    this.pitch = ease(this.pitch, this.pitchTo, dt);
    this.zoom = ease(this.zoom, this.zoomTo, dt);

    if (this.reveal !== this.revealTo) {
      this.reveal = ease(this.reveal, this.revealTo, dt, 5);
      this.applyReveal();
    }
    if (this.coloring) {
      this.coloring = false;
      const k = 1 - Math.exp(-10 * dt);
      for (const m of this.model.tint) {
        m.color.lerp(this.targetColor, k);
        const c = m.color;
        const t = this.targetColor;
        if (Math.abs(c.r - t.r) + Math.abs(c.g - t.g) + Math.abs(c.b - t.b) < 0.004) c.copy(t);
        else this.coloring = true;
      }
    }
    return (
      this.spin ||
      this.coloring ||
      this.yaw !== this.yawTo ||
      this.pitch !== this.pitchTo ||
      this.zoom !== this.zoomTo ||
      this.reveal !== this.revealTo
    );
  }

  draw(renderer: THREE.WebGLRenderer): void {
    const vertical = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const horizontal = vertical * this.camera.aspect;
    const fit =
      Math.max(
        (this.tall * Math.cos(this.pitch) + this.reach * Math.sin(this.pitch)) / vertical,
        this.reach / horizontal,
      ) +
      this.reach * 0.85;
    const dist = fit * (this.options.distance ?? 1) * this.zoom;
    const flat = Math.cos(this.pitch) * dist;
    this.camera.position.set(
      this.centre.x + Math.sin(this.yaw) * flat,
      this.centre.y + Math.sin(this.pitch) * dist,
      this.centre.z + Math.cos(this.yaw) * flat,
    );
    this.camera.lookAt(this.centre);
    this.camera.updateProjectionMatrix();

    renderer.setViewport(0, 0, this.width, this.height);
    renderer.setScissor(0, 0, this.width, this.height);
    renderer.clear();
    renderer.render(this.scene, this.camera);

    // The WebGL origin is bottom left, so this view sits at the foot of the shared canvas.
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.ctx.drawImage(
      renderer.domElement,
      0,
      renderer.domElement.height - this.height,
      this.width,
      this.height,
      0,
      0,
      this.width,
      this.height,
    );
    this.options.onFrame?.(this);
  }

  dispose(): void {
    this.engine.remove(this);
    // Materials must outlive a compile that is still running.
    void this.ready.then(() => this.free());
  }

  private free(): void {
    this.key.dispose();
    this.scene.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return;
      node.geometry.dispose();
      // Textures are shared between models and kept.
      (node.material as THREE.Material).dispose();
      if (node instanceof THREE.InstancedMesh) node.dispose();
    });
  }

  private applyReveal(): void {
    this.model.setReveal?.(this.reveal);
    this.shadowsChanged();
  }
}

/**
 * One WebGL context for the whole site. Browsers allow only a handful, so each product card
 * gets a 2D canvas and this renderer draws into all of them. It idles when nothing moves.
 */
export class Engine {
  readonly environment: THREE.Texture;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly views = new Set<View>();
  private frame = 0;
  private last = 0;
  private scrolledAt = -Infinity;

  constructor() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(1);
    this.renderer.setScissorTest(true);
    this.renderer.autoClear = false;
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.setSize(16, 16, false);
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();
    window.addEventListener('scroll', () => (this.scrolledAt = performance.now()), {
      passive: true,
    });
    this.renderer.domElement.addEventListener('webglcontextrestored', () => {
      this.views.forEach((v) => {
        v.shadowsChanged();
        v.wake();
      });
    });
  }

  add(canvas: HTMLCanvasElement, model: Model, options: ViewOptions = {}): View {
    const view = new View(this, canvas, model, options);
    this.views.add(view);
    view.resize();
    return view;
  }

  async compile(view: View): Promise<void> {
    await this.renderer.compileAsync(view.scene, view.camera);
  }

  remove(view: View): void {
    this.views.delete(view);
  }

  start(): void {
    if (this.frame) return;
    this.last = performance.now();
    this.frame = requestAnimationFrame(this.tick);
  }

  private readonly tick = (now: number): void => {
    this.frame = 0;
    const dt = Math.min((now - this.last) / 1000, 0.05);
    this.last = now;
    let busy = false;
    let firstDraw = false;
    const scrolling = now - this.scrolledAt < 150;

    for (const view of this.views) {
      if (!view.width || !view.compiled || (view.drawn && !view.visible)) continue;
      // First draws are slow, so they happen early, even off screen, and one per frame. Turning waits for scrolling to end.
      if (view.drawn ? scrolling && view.spin : firstDraw) {
        busy = true;
        continue;
      }
      const moving = view.update(dt);
      if (moving || view.dirty) {
        this.fit(view);
        view.draw(this.renderer);
        view.dirty = false;
        firstDraw ||= !view.drawn;
        view.drawn = true;
      }
      busy ||= moving;
    }
    if (busy) this.frame = requestAnimationFrame(this.tick);
  };

  /** Grows the shared canvas when a view needs more room. It never shrinks, to avoid churn. */
  private fit(view: View): void {
    const { width, height } = this.renderer.domElement;
    if (view.width > width || view.height > height) {
      this.renderer.setSize(Math.max(width, view.width), Math.max(height, view.height), false);
    }
  }
}
