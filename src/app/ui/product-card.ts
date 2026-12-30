import { Component, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category, priceLabel, Product } from '../core/catalogue';
import { ModelViewer } from './model-viewer';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, ModelViewer],
  template: `
    <a
      [routerLink]="['/', category().slug, product().slug]"
      (pointerenter)="active.set(true)"
      (pointerleave)="active.set(false)"
      (focus)="active.set(true)"
      (blur)="active.set(false)"
    >
      <div class="stage" [style.background]="category().wall">
        <app-model-viewer
          [spec]="product().spec"
          [color]="product().finishes[0].hex"
          [label]="product().name"
          [spin]="active()"
          [reveal]="product().spec.kind === 'curtain' ? 0.35 : 0"
        />
      </div>
      <h3>{{ product().name }}</h3>
    </a>
    <p>{{ product().summary }}</p>
    <div class="foot">
      <span>{{ price(product().price) }}</span>
      <ul [attr.aria-label]="'Comes in ' + names()">
        @for (f of product().finishes; track f.name) {
          <li [style.background]="f.hex" [title]="f.name"></li>
        }
      </ul>
    </div>
  `,
  styles: `
    a {
      display: block;
      text-decoration: none;
    }
    .stage {
      margin-bottom: 0.9rem;
      overflow: hidden;
    }
    app-model-viewer {
      height: var(--stage, 300px);
    }
    a:hover h3 {
      text-decoration: underline;
      text-decoration-thickness: 1px;
    }
    h3 {
      font-size: 1.6rem;
    }
    p {
      margin: 0.35rem 0 0.6rem;
      color: var(--soft);
    }
    .foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-weight: 600;
    }
    ul {
      display: flex;
      gap: 0.25rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      width: 1.6rem;
      height: 1rem;
      border: 1px solid rgb(0 0 0 / 0.25);
    }
  `,
})
export class ProductCard {
  readonly category = input.required<Category>();
  readonly product = input.required<Product>();
  protected readonly active = signal(false);
  protected readonly price = priceLabel;

  protected names(): string {
    return this.product()
      .finishes.map((f) => f.name)
      .join(', ');
  }
}
