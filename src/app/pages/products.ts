import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categories } from '../core/catalogue';
import { CategoryNav } from '../ui/category-nav';
import { ProductCard } from '../ui/product-card';

@Component({
  selector: 'app-products',
  imports: [RouterLink, CategoryNav, ProductCard],
  template: `
    <app-category-nav />
    <h1>Our products</h1>
    @for (c of categories; track c.slug) {
      <section [attr.aria-labelledby]="c.slug">
        <div class="head">
          <h2 [id]="c.slug">{{ c.name }}</h2>
          <a [routerLink]="['/', c.slug]"
            >See all {{ c.products.length }} {{ c.name.toLowerCase() }}</a
          >
        </div>
        <div class="grid">
          @for (p of c.products.slice(0, 4); track p.slug) {
            <app-product-card [category]="c" [product]="p" />
          }
        </div>
      </section>
    }
  `,
  styles: `
    h1 {
      padding: clamp(1.75rem, 4vw, 3rem) var(--edge) 0;
    }
    section {
      padding: 2.25rem var(--edge);
    }
    section:last-child {
      padding-bottom: 5rem;
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.25rem 2rem;
      margin-bottom: 1.25rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 2.25rem 1.5rem;
    }
    @media (max-width: 1100px) {
      .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 560px) {
      .grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class Products {
  protected readonly categories = categories;
}
