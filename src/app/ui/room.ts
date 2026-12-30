import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { categories } from '../core/catalogue';
import type { View } from '../three/engine';
import { load3d, prefersStill } from '../three/load';

/** The cut-away home: one piece per category, each with a tag that links to its page. */
@Component({
  selector: 'app-room',
  imports: [RouterLink],
  template: `
    <canvas
      #canvas
      role="img"
      aria-label="A furnished room in 3D with a sofa, tub chair, dining table, bed and curtains"
      (pointerdown)="grab($event)"
      (pointermove)="drag($event)"
      (pointerup)="held = undefined"
      (pointercancel)="held = undefined"
    ></canvas>
    @for (c of categories; track c.slug) {
      <a
        #tag
        [class.ready]="ready()"
        [routerLink]="['/', c.slug]"
        (pointerenter)="lifted = c.slug; wake()"
        (pointerleave)="lifted = undefined; wake()"
        (focus)="lifted = c.slug; wake()"
        (blur)="lifted = undefined; wake()"
        >{{ c.name }}</a
      >
    }
  `,
  styles: `
    :host {
      position: relative;
      display: block;
      overflow: hidden;
    }
    canvas {
      display: block;
      width: 100%;
      height: 100%;
      cursor: grab;
      touch-action: pan-y;
    }
    canvas:active {
      cursor: grabbing;
    }
    a {
      position: absolute;
      top: 0;
      left: 0;
      padding: 0.35rem 0.8rem;
      background: #fff;
      color: var(--ink);
      font-size: 0.95rem;
      font-weight: 600;
      text-decoration: none;
      white-space: nowrap;
      visibility: hidden;
    }
    a.ready {
      visibility: visible;
    }
    a:hover,
    a:focus-visible {
      background: var(--marigold);
    }
    @media (max-width: 600px) {
      a {
        padding: 0.3rem 0.55rem;
        font-size: 0.78rem;
      }
    }
  `,
})
export class Room {
  protected readonly categories = categories;
  protected readonly ready = signal(false);
  protected lifted?: string;
  protected held?: { x: number; y: number };
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly tags = viewChildren<unknown, ElementRef<HTMLElement>>('tag', {
    read: ElementRef,
  });
  private view?: View;

  constructor() {
    let destroyed = false;
    const cleanup: (() => void)[] = [];
    inject(DestroyRef).onDestroy(() => {
      destroyed = true;
      cleanup.forEach((fn) => fn());
      this.view?.dispose();
    });

    afterNextRender(async () => {
      try {
        const { engine, buildRoom } = await load3d();
        if (destroyed) return;
        const room = buildRoom();
        const el = this.canvas().nativeElement;
        const view = engine.add(el, room, {
          yaw: 0.5,
          pitch: 0.55,
          yawLimit: 0.45,
          distance: 0.94,
          onFrame: () => {
            this.ready.set(true);
            let moving = false;
            categories.forEach((c, i) => {
              const part = room.parts[c.slug];
              const to = this.lifted === c.slug ? 0.16 : 0;
              const gap = to - part.node.position.y;
              if (Math.abs(gap) > 0.002) {
                part.node.position.y += prefersStill() ? gap : gap * 0.2;
                moving = true;
              }
              const at = view.project(part.anchor);
              this.tags()[i].nativeElement.style.transform =
                `translate(${at.x * el.clientWidth}px, ${at.y * el.clientHeight}px) translate(-50%, -50%)`;
            });
            if (moving) {
              view.shadowsChanged();
              requestAnimationFrame(() => view.wake());
            }
          },
        });
        this.view = view;
        const sizes = new ResizeObserver(() => view.resize());
        sizes.observe(el);
        cleanup.push(() => sizes.disconnect());
      } catch (error) {
        // The category grid below covers the same links.
        console.warn('3D view unavailable', error);
      }
    });
  }

  protected wake(): void {
    this.view?.wake();
  }

  protected grab(event: PointerEvent): void {
    this.held = { x: event.clientX, y: event.clientY };
    this.canvas().nativeElement.setPointerCapture(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    if (!this.held) return;
    this.view?.turn((this.held.x - event.clientX) * 0.005, 0);
    this.held = { x: event.clientX, y: event.clientY };
  }
}
