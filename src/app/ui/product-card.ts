import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category, photo, priceLabel, Product } from '../core/catalogue';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  template: `
    <a [routerLink]="['/', category().slug, product().slug]">
      <img [src]="photo(product())" alt="" width="1200" height="900" loading="lazy" />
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
    img {
      display: block;
      width: 100%;
      height: var(--stage, auto);
      aspect-ratio: 4 / 3;
      margin-bottom: 0.9rem;
      object-fit: cover;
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
  protected readonly photo = photo;
  protected readonly price = priceLabel;

  protected names(): string {
    return this.product()
      .finishes.map((f) => f.name)
      .join(', ');
  }
}
