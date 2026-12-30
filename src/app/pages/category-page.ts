import { Component, computed, input } from '@angular/core';
import { findCategory } from '../core/catalogue';
import { CategoryNav } from '../ui/category-nav';
import { ProductCard } from '../ui/product-card';

@Component({
  selector: 'app-category-page',
  imports: [CategoryNav, ProductCard],
  template: `
    <app-category-nav />
    <header>
      <h1>{{ data().name }}</h1>
      <p>{{ data().intro }}</p>
    </header>
    <div class="grid">
      @for (p of data().products; track p.slug) {
        <app-product-card [category]="data()" [product]="p" />
      }
    </div>
  `,
  styles: `
    header {
      padding: clamp(1.75rem, 4vw, 3rem) var(--edge) 1.75rem;
    }
    p {
      max-width: 42ch;
      margin: 0.6rem 0 0;
      font-size: 1.15rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 3rem 1.5rem;
      padding: 0 var(--edge) 5rem;
    }
    app-product-card {
      --stage: clamp(300px, 36vw, 500px);
      grid-column: span 5;
    }
    app-product-card:nth-child(4n + 1),
    app-product-card:nth-child(4n) {
      grid-column: span 7;
    }
    @media (max-width: 760px) {
      .grid app-product-card {
        grid-column: 1 / -1;
      }
    }
  `,
})
export class CategoryPage {
  readonly category = input.required<string>();
  /** The route only matches categories that exist. */
  protected readonly data = computed(() => findCategory(this.category())!);
}
