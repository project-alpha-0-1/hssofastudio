import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categories, Category, featured, photo } from '../core/catalogue';
import { ProductCard } from '../ui/product-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  template: `
    <section class="hero">
      <div class="words">
        <h1>Furniture for the room everyone sits in</h1>
        <p>
          We make sofas, chairs, dining tables, mattresses and curtains to order in Bhiwandi. Pick a
          piece, or send us your own design.
        </p>
        <div class="go">
          <a class="btn light" routerLink="/products">See our products</a>
          <a class="btn line" routerLink="/bulk-orders">Bulk and custom orders</a>
        </div>
      </div>
      <img
        src="assets/images/home.webp"
        alt="A living room with a pale sofa, wooden armchairs and a red patterned rug"
        width="2000"
        height="1125"
        fetchpriority="high"
      />
    </section>

    <section class="wrap" aria-labelledby="shop-title">
      <div class="head">
        <h2 id="shop-title">What we make</h2>
        <p>Choose the size, fabric and finish of every piece.</p>
      </div>
      <div class="shop">
        @for (c of categories; track c.slug) {
          <a [routerLink]="['/', c.slug]">
            <img [src]="photo(c.products[0])" alt="" width="1200" height="900" loading="lazy" />
            <h3>{{ c.name }}</h3>
            <p>{{ pieces(c) }}</p>
          </a>
        }
      </div>
    </section>

    <section class="tint" aria-labelledby="featured-title">
      <div class="wrap">
        <div class="head">
          <h2 id="featured-title">Featured pieces</h2>
          <a routerLink="/products">See all products</a>
        </div>
        <div class="cards">
          @for (f of featured; track f.product.slug) {
            <app-product-card [category]="f.category" [product]="f.product" />
          }
        </div>
      </div>
    </section>

    <section class="bulk" aria-labelledby="bulk-title">
      <img
        src="assets/images/products/subah.webp"
        alt="A white dining table with matching chairs beside a window"
        width="1200"
        height="900"
        loading="lazy"
      />
      <div>
        <h2 id="bulk-title">Bulk orders and custom designs</h2>
        <p>
          Furnishing a hotel, a restaurant, an office or a whole home? We take large orders, and we
          make pieces from your photo, sketch or drawing in the size and fabric you choose.
        </p>
        <a class="btn light" routerLink="/bulk-orders">Plan a bulk order</a>
      </div>
    </section>
  `,
  styles: `
    img {
      display: block;
      width: 100%;
      object-fit: cover;
    }
    .hero,
    .bulk {
      display: grid;
      align-items: center;
      background: var(--brand);
      color: #fff;
    }
    .hero {
      grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
    }
    .words {
      padding: 3rem clamp(1.5rem, 4vw, 4.5rem) 3rem var(--edge);
    }
    h1 {
      font-size: clamp(2.4rem, 3.9vw, 3.75rem);
    }
    .words p,
    .bulk p {
      max-width: 46ch;
      margin: 1.5rem 0 2.25rem;
      font-size: 1.15rem;
    }
    .go {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }
    .hero img {
      height: clamp(480px, 82vh, 800px);
    }
    .wrap {
      padding: clamp(3.5rem, 8vw, 7rem) var(--edge);
    }
    .head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 0.5rem 2rem;
      margin-bottom: clamp(1.5rem, 3vw, 2.75rem);
    }
    .head p {
      margin: 0;
      color: var(--soft);
    }
    h2 {
      font-size: clamp(1.8rem, 3vw, 2.75rem);
    }
    /* Two large photos, then four small ones, all in the photos' own 4:3 shape. */
    .shop {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: clamp(2.25rem, 4vw, 3.5rem) clamp(1.25rem, 2.2vw, 2rem);
    }
    .shop a {
      text-decoration: none;
    }
    .shop a:nth-child(-n + 2) {
      grid-column: span 2;
    }
    .shop img {
      height: auto;
      aspect-ratio: 4 / 3;
    }
    h3 {
      margin-top: 1.1rem;
      font-size: 1.45rem;
    }
    .shop a:nth-child(-n + 2) h3 {
      font-size: 1.9rem;
    }
    .shop a:hover h3 {
      text-decoration: underline;
      text-decoration-thickness: 1px;
    }
    .shop p {
      margin: 0.3rem 0 0;
      color: var(--soft);
    }
    .tint {
      background: #f4f5f1;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: clamp(2.25rem, 4vw, 3.5rem) clamp(1.25rem, 2.2vw, 2rem);
    }
    .bulk {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .bulk img {
      height: clamp(320px, 42vw, 620px);
    }
    .bulk div {
      padding: 3rem var(--edge) 3rem clamp(1.5rem, 6vw, 6rem);
    }
    @media (max-width: 1100px) {
      .cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 860px) {
      .hero,
      .bulk {
        grid-template-columns: minmax(0, 1fr);
      }
      .words,
      .bulk div {
        padding: 2.75rem var(--gutter);
      }
      .hero img,
      .bulk img {
        height: auto;
        aspect-ratio: 4 / 3;
      }
      .shop {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 560px) {
      .cards {
        grid-template-columns: minmax(0, 1fr);
      }
      .shop h3 {
        margin-top: 0.8rem;
        font-size: 1.25rem;
      }
    }
  `,
})
export class Home {
  protected readonly categories = categories;
  protected readonly featured = featured;
  protected readonly photo = photo;

  /** The first word of the first few names: "Aangan, Haveli, Kona and 5 more". */
  protected pieces(category: Category): string {
    const names = category.products.map((p) => p.name.split(' ')[0]);
    return `${names.slice(0, 3).join(', ')} and ${names.length - 3} more`;
  }
}
