import {
  afterNextRender,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { inTurn, load3d, prefersStill } from '../three/load';
import type { View } from '../three/engine';
import { ModelSpec } from '../three/specs';

type Loaded = Awaited<ReturnType<typeof load3d>>;

/** A furniture piece in 3D. Cards turn on hover; the interactive version can be dragged. */
@Component({
  selector: 'app-model-viewer',
  template: `
    <canvas
      #canvas
      role="img"
      [attr.aria-label]="label()"
      [attr.tabindex]="interactive() ? 0 : null"
      [class.grab]="interactive()"
      [class.ready]="state() === 'ready'"
      (pointerdown)="grab($event)"
      (pointermove)="drag($event)"
      (pointerup)="release()"
      (pointercancel)="release()"
      (keydown)="key($event)"
    ></canvas>
    @if (state() === 'failed') {
      <p>3D view needs WebGL, which this browser has turned off.</p>
    }
  `,
  styles: `
    :host {
      position: relative;
      display: block;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      opacity: 0;
      transition: opacity 0.4s;
    }
    .ready {
      opacity: 1;
    }
    .grab {
      cursor: grab;
      touch-action: pan-y;
    }
    .grab:active {
      cursor: grabbing;
    }
    p {
      position: absolute;
      inset: 0;
      display: grid;
      place-items: center;
      margin: 0;
      padding: 1rem;
      text-align: center;
    }
  `,
})
export class ModelViewer {
  readonly spec = input.required<ModelSpec>();
  readonly color = input.required<string>();
  readonly label = input.required<string>();
  readonly interactive = input(false);
  readonly spin = input(false);
  /** 0 to 1, for models with a moving part. */
  readonly reveal = input(0);

  protected readonly state = signal<'loading' | 'ready' | 'failed'>('loading');
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly loaded = signal<Loaded | undefined>(undefined);
  private view?: View;
  private held?: { x: number; y: number };
  private touched = false;
  private onScreen = true;
  private closed = false;

  constructor() {
    const cleanup: (() => void)[] = [];
    inject(DestroyRef).onDestroy(() => {
      this.closed = true;
      cleanup.forEach((fn) => fn());
      this.view?.dispose();
    });

    afterNextRender(async () => {
      try {
        const loaded = await load3d();
        if (this.closed) return;
        const el = this.canvas().nativeElement;
        const sizes = new ResizeObserver(() => this.view?.resize());
        sizes.observe(el);
        const seen = new IntersectionObserver(([entry]) => {
          this.onScreen = entry.isIntersecting;
          this.view?.show(this.onScreen);
        });
        seen.observe(el);
        cleanup.push(
          () => sizes.disconnect(),
          () => seen.disconnect(),
        );
        this.loaded.set(loaded);
      } catch (error) {
        console.warn('3D view unavailable', error);
        if (!this.closed) this.state.set('failed');
      }
    });

    effect(() => {
      const loaded = this.loaded();
      const spec = this.spec();
      if (!loaded) return;
      // Skipped if the page closed or the piece changed while waiting.
      void inTurn(() => {
        if (!this.closed && untracked(this.spec) === spec)
          untracked(() => this.build(loaded, spec));
      }).catch((error) => {
        console.warn('3D view unavailable', error);
        if (!this.closed) this.state.set('failed');
      });
    });
    effect(() => {
      const color = this.color();
      this.view?.setColor(color, prefersStill());
    });
    effect(() => {
      const reveal = this.reveal();
      this.view?.setReveal(reveal, prefersStill());
    });
    effect(() => {
      const spin = this.spin();
      this.view?.setSpin(spin && !this.touched && !prefersStill());
    });
  }

  /** Used by the zoom buttons on the product page. */
  zoom(factor: number): void {
    this.view?.zoomBy(factor);
  }

  private build({ engine, buildModel }: Loaded, spec: ModelSpec): void {
    this.view?.dispose();
    this.touched = false;
    const model = buildModel(spec, this.color());
    model.setReveal?.(this.reveal());
    const flat = spec.kind === 'curtain';
    const view = engine.add(this.canvas().nativeElement, model, {
      yaw: flat ? 0.32 : spec.kind === 'pillow' ? 0.35 : 0.6,
      pitch: { curtain: 0.06, table: 0.42, mattress: 0.42, pillow: 0.38, sofa: 0.27, chair: 0.25 }[
        spec.kind
      ],
      yawLimit: flat ? 0.75 : spec.kind === 'mattress' ? 1.1 : undefined,
      spin: this.spin() && !prefersStill(),
    });
    this.view = view;
    view.setReveal(this.reveal(), true);
    view.visible = this.onScreen;
    void view.ready.then(() => {
      if (this.view === view && !this.closed) this.state.set('ready');
    });
  }

  protected grab(event: PointerEvent): void {
    if (!this.interactive()) return;
    this.held = { x: event.clientX, y: event.clientY };
    this.canvas().nativeElement.setPointerCapture(event.pointerId);
    this.stopSpin();
  }

  protected drag(event: PointerEvent): void {
    if (!this.held) return;
    this.view?.turn((this.held.x - event.clientX) * 0.009, (event.clientY - this.held.y) * 0.006);
    this.held = { x: event.clientX, y: event.clientY };
  }

  protected release(): void {
    this.held = undefined;
  }

  protected key(event: KeyboardEvent): void {
    const step = {
      ArrowLeft: [-0.25, 0],
      ArrowRight: [0.25, 0],
      ArrowUp: [0, 0.15],
      ArrowDown: [0, -0.15],
    }[event.key];
    if (!step || !this.interactive()) return;
    event.preventDefault();
    this.stopSpin();
    this.view?.turn(step[0], step[1]);
  }

  private stopSpin(): void {
    this.touched = true;
    this.view?.setSpin(false);
  }
}
