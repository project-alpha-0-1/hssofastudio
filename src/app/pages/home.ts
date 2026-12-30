import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categories, Category } from '../core/catalogue';
import { orderMessage } from '../core/order';
import { shop } from '../core/shop.config';
import { ModelViewer } from '../ui/model-viewer';
import { Room } from '../ui/room';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ModelViewer, Room],
  template: `
    <section class="hero">
      <div class="words">
        <h1>Furniture for the room everyone sits in</h1>
        <p>
          At {{ shop.name }} you can turn any piece in 3D and choose its colour, then send us your
          order on WhatsApp. We reply with the price and delivery date.
        </p>
      </div>
      <app-room />
    </section>

    <section class="shop" aria-labelledby="shop-title">
      <h2 id="shop-title">What we sell</h2>
      <div class="grid">
        @for (c of categories; track c.slug) {
          <a [routerLink]="['/', c.slug]" [class]="c.slug">
            <app-model-viewer
              [style.background]="c.wall"
              [spec]="c.products[1].spec"
              [color]="c.products[1].finishes[0].hex"
              [label]="c.products[1].name"
              [reveal]="c.slug === 'mattresses' ? 0.8 : 0.3"
            />
            <h3>{{ c.name }}</h3>
            <p>{{ pieces(c) }}</p>
          </a>
        }
      </div>
    </section>

    <section class="how" aria-labelledby="how-title">
      <div>
        <h2 id="how-title">You order by message</h2>
        <p>
          Add what you like to your order. The site writes it out as a WhatsApp message or email,
          and you press send.
        </p>
        <p>
          We reply with the price and delivery date. No payment is taken on this site.
          <a routerLink="/contact">Contact us</a> if you would rather talk first.
        </p>
      </div>
      <figure>
        <figcaption>An example order</figcaption>
        <blockquote>{{ example }}</blockquote>
      </figure>
    </section>
  `,
  styles: `
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 2.1fr);
      align-items: center;
      background: var(--maroon);
      color: #fff;
    }
    .words {
      padding: 2rem 0 2rem var(--gutter);
    }
    h1 {
      font-size: clamp(2.4rem, 4.2vw, 4rem);
    }
    .words p {
      margin: 1.25rem 0 0;
      font-size: 1.15rem;
    }
    app-room {
      height: clamp(420px, 76vh, 780px);
    }
    .shop {
      padding: clamp(2.5rem, 5vw, 4.5rem) var(--gutter);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 2.25rem 1.5rem;
      margin-top: 1.5rem;
    }
    .grid a {
      display: flex;
      flex-direction: column;
      grid-column: 8 / -1;
      text-decoration: none;
    }
    .grid .sofas {
      grid-area: 1 / 1 / 3 / 8;
    }
    .grid .mattresses,
    .grid .pillows {
      grid-column: 1 / 6;
    }
    .grid .curtains {
      grid-area: 3 / 6 / 5 / -1;
    }
    .grid app-model-viewer {
      flex: 1 0 300px;
      height: 300px;
    }
    h3 {
      margin-top: 0.8rem;
      font-size: 1.7rem;
    }
    .grid a:hover h3 {
      text-decoration: underline;
      text-decoration-thickness: 1px;
    }
    .grid p {
      margin: 0.15rem 0 0;
      color: var(--soft);
    }
    .how {
      display: grid;
      grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
      gap: 2rem clamp(2rem, 6vw, 6rem);
      align-items: center;
      padding: clamp(2.5rem, 5vw, 4.5rem) var(--gutter);
      background: var(--marigold);
    }
    .how h2 {
      margin-bottom: 1rem;
    }
    figure {
      margin: 0;
    }
    figcaption {
      margin-bottom: 0.5rem;
      font-weight: 600;
    }
    blockquote {
      margin: 0;
      padding: clamp(1.1rem, 2.5vw, 2rem);
      background: #fff;
      white-space: pre-wrap;
    }
    @media (max-width: 900px) {
      .hero,
      .how {
        grid-template-columns: minmax(0, 1fr);
      }
      .words {
        padding: 2rem var(--gutter) 0;
      }
      app-room {
        height: clamp(320px, 62vw, 500px);
      }
    }
    @media (max-width: 640px) {
      .grid {
        display: block;
      }
      .grid a {
        margin-bottom: 2rem;
      }
      .grid app-model-viewer {
        flex: none;
      }
    }
  `,
})
export class Home {
  protected readonly categories = categories;
  protected readonly shop = shop;
  protected readonly example = orderMessage([
    {
      category: 'sofas',
      product: 'aangan',
      finish: 'Teal',
      size: '3 seater, 215 cm',
      quantity: 1,
    },
    {
      category: 'pillows',
      product: 'dhaari',
      finish: 'Mustard',
      size: '18 × 18 in',
      quantity: 2,
    },
  ]);

  /** The first word of each name: "Aangan, Haveli, Kona, Jhula". */
  protected pieces(category: Category): string {
    return category.products.map((p) => p.name.split(' ')[0]).join(', ');
  }
}
